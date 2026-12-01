import logger from '@adonisjs/core/services/logger'
import type { ApplicationService } from '@adonisjs/core/types'

/**
 * Detects Ollama's silent CPU fallback after admin / host restart, and auto-remediates
 * it on NVIDIA.
 *
 * Detects the condition from Ollama's own "inference compute" startup log line:
 * if Ollama is expected on a GPU (see resolveExpectedGpuVendor) but loaded a CPU-only
 * backend, passthrough is broken. On NVIDIA, nomad_ollama is recreated.
 * This single signal covers two NVIDIA failure modes:
 *   1. nomad_ollama was created CPU-only because the nvidia runtime was registered
 *      only AFTER the AI Assistant was first installed (DockerService attaches a
 *      GPU DeviceRequest only when 'nvidia' is in docker.info().Runtimes at install
 *      time). Common on a host where the runtime was added later.
 *   2. After an update or container recreate, DeviceRequests still lists the nvidia
 *      driver but the toolkit binding inside the container is torn, and Ollama
 *      silently falls back to CPU.
 *
 * PR #208 added detection + a one-click "Fix: Reinstall AI Assistant" banner; this
 * provider performs that click automatically on admin boot.
 *
 * AMD is detect-only. The usual cause there is a missing HSA override for an iGPU
 * outside ROCm's allowlist (e.g. gfx1103), which a reinstall rebuilds unchanged. The
 * provider logs whether a reinstall would change the container and leaves the
 * reinstall to the user; SystemService surfaces the same state as passthrough_failed.
 *
 * Guards:
 *   - One-shot per admin boot. The provider runs once on startup; if the recreate
 *     itself fails the banner remains as a fallback.
 *   - Cooldown: will not auto-reinstall more than once within
 *     AUTO_REMEDIATE_COOLDOWN_MS, to avoid a reinstall loop when the GPU cannot be
 *     accelerated (e.g. an architecture Ollama has no kernels for).
 *   - Opt-out via KV `ai.autoFixGpuPassthrough = false`.
 *   - Skipped entirely when nomad_ollama is not expected on a GPU.
 */
export default class GpuPassthroughRemediationProvider {
  constructor(protected app: ApplicationService) {}

  async boot() {
    if (this.app.getEnvironment() !== 'web') return

    setImmediate(async () => {
      try {
        const KVStore = (await import('#models/kv_store')).default
        const { DockerService } = await import('#services/docker_service')
        const { SERVICE_NAMES } = await import('../constants/service_names.js')
        const Docker = (await import('dockerode')).default

        const enabledRaw = await KVStore.getValue('ai.autoFixGpuPassthrough')
        if (String(enabledRaw) === 'false') {
          logger.info(
            '[GpuPassthroughRemediationProvider] Réparation automatique désactivée par réglage KV — ignorée.'
          )
          return
        }

        const docker = new Docker({ socketPath: '/var/run/docker.sock' })
        const dockerInfo = await docker.info()
        const runtimes = dockerInfo.Runtimes || {}

        const containers = await docker.listContainers({ all: false })
        const ollama = containers.find((c) => c.Names.includes(`/${SERVICE_NAMES.OLLAMA}`))

        if (!ollama) {
          logger.info(
            '[GpuPassthroughRemediationProvider] nomad_ollama ne tourne pas — ignoré.'
          )
          return
        }

        const container = docker.getContainer(ollama.Id)
        const inspect = await container.inspect()
        const {
          classifyOllamaComputeBackend,
          diffAmdOllamaConfig,
          readOllamaStartupLogs,
          resolveExpectedGpuVendor,
        } = await import('#services/ollama_compute')

        // The container's own GPU config decides the vendor. The KV AMD type only
        // matters when no container exists, which the return above rules out.
        const vendor = resolveExpectedGpuVendor({
          hasNvidiaRuntime: 'nvidia' in runtimes,
          amdConfigured: false,
          container: inspect,
        })

        if (!vendor) {
          logger.info(
            '[GpuPassthroughRemediationProvider] nomad_ollama n\'est pas configuré pour une carte graphique — ignoré.'
          )
          return
        }

        // Probe: read Ollama's own "inference compute" startup line from its logs.
        // This is the ground truth for whether Ollama loaded a GPU backend, and it
        // catches every failure mode:
        //   - nomad_ollama created CPU-only because the nvidia runtime was registered
        //     only AFTER first install (Ollama logs library=cpu), and
        //   - DeviceRequests present but the toolkit binding tore after a recreate,
        //     where Ollama silently falls back to CPU (also library=cpu), and
        //   - a ROCm container on an AMD GPU that ROCm could not initialize.
        // The previous implementation probed by exec'ing `nvidia-smi` inside the
        // container, but a CPU-only container does not ship nvidia-smi, so the exec
        // returned an error string that the alphabetic-output check mistook for
        // "healthy" — a false negative that suppressed all auto-remediation.
        const backend = classifyOllamaComputeBackend(await readOllamaStartupLogs(container, inspect))

        if (backend === 'gpu') {
          logger.info(
            '[GpuPassthroughRemediationProvider] Ollama utilise un moteur sur carte graphique — rien à faire.'
          )
          return
        }

        if (backend === 'unknown') {
          logger.info(
            '[GpuPassthroughRemediationProvider] Pas encore de ligne "inference compute" dans les journaux de nomad_ollama — ignoré.'
          )
          return
        }

        if (vendor === 'amd') {
          const amdEnabledRaw = await KVStore.getValue('ai.amdGpuAcceleration')
          if (String(amdEnabledRaw) === 'false') {
            logger.info(
              '[GpuPassthroughRemediationProvider] Ollama tourne sur le processeur et l\'accélération AMD est désactivée par ai.amdGpuAcceleration — ignoré.'
            )
            return
          }

          const hsaOverride = await new DockerService().getAmdHsaOverride()
          const drift = diffAmdOllamaConfig(inspect, hsaOverride)
          if (drift.length > 0) {
            logger.warn(
              '[GpuPassthroughRemediationProvider] Carte graphique AMD configurée, mais Ollama s\'est rabattu sur le processeur. ' +
                `Une réinstallation modifierait le conteneur (${drift.join('; ')}). ` +
                'Utilisez « Correctif : réinstaller l\'Assistant IA » pour l\'appliquer.'
            )
          } else {
            logger.warn(
              '[GpuPassthroughRemediationProvider] Carte graphique AMD configurée, mais Ollama s\'est rabattu sur le processeur, et une ' +
                'réinstallation reconstruirait le même conteneur. S\'il s\'agit d\'une puce intégrée hors de la liste ROCm ' +
                'prise en charge, utilisez « Correctif : définir le forçage GFX » dans les Réglages (par ex. 11.0.0 pour un 780M/gfx1103).'
            )
          }
          return
        }

        // NVIDIA DeviceRequests without a registered runtime: a reinstall would come up
        // CPU-only, since DockerService attaches the GPU only when the runtime is present.
        if (!('nvidia' in runtimes)) {
          logger.warn(
            '[GpuPassthroughRemediationProvider] nomad_ollama demande une carte graphique NVIDIA, mais aucun runtime NVIDIA ' +
              'n\'est enregistré auprès de Docker. Réinstallez NVIDIA Container Toolkit ; réinstallation automatique ignorée.'
          )
          return
        }

        // backend === 'cpu': an NVIDIA runtime is registered but Ollama still runs on
        // CPU. Cooldown: don't auto-reinstall more than once within the window. A
        // reinstall that fails to move Ollama onto the GPU (e.g. an architecture
        // Ollama has no kernels for) would otherwise trigger a reinstall every boot.
        const remediatedAtRaw = await KVStore.getValue('gpu.autoRemediatedAt')
        const remediatedAtMs = remediatedAtRaw ? new Date(String(remediatedAtRaw)).getTime() : NaN
        const withinCooldown =
          Number.isFinite(remediatedAtMs) && Date.now() - remediatedAtMs < AUTO_REMEDIATE_COOLDOWN_MS
        if (withinCooldown) {
          logger.warn(
            `[GpuPassthroughRemediationProvider] Ollama tourne sur le processeur, mais la réparation automatique a déjà eu lieu dans les ${AUTO_REMEDIATE_COOLDOWN_MS / 60000} dernières minutes (à ${remediatedAtRaw}). Ignoré pour éviter une boucle de réinstallation ; la bannière « Correctif : réinstaller l'Assistant IA » reste disponible.`
          )
          return
        }

        logger.warn(
          '[GpuPassthroughRemediationProvider] Runtime NVIDIA enregistré, mais Ollama s\'est rabattu sur le processeur. ' +
            'Réinstallation automatique de nomad_ollama ; les volumes et les modèles installés sont conservés.'
        )

        const dockerService = new DockerService()
        const result = await dockerService.forceReinstall(SERVICE_NAMES.OLLAMA)

        if (result.success) {
          await KVStore.setValue('gpu.autoRemediatedAt', new Date().toISOString())
          logger.info(
            '[GpuPassthroughRemediationProvider] Réinstallation forcée de nomad_ollama terminée.'
          )
        } else {
          logger.error(
            `[GpuPassthroughRemediationProvider] Échec de la réinstallation forcée : ${result.message}. ` +
              'L\'utilisateur peut toujours cliquer sur la bannière « Correctif : réinstaller l\'Assistant IA ».'
          )
        }
      } catch (err: any) {
        logger.error(
          `[GpuPassthroughRemediationProvider] Échec de la vérification de réparation automatique : ${err?.message ?? err}`
        )
      }
    })
  }
}

/**
 * Minimum gap between automatic nomad_ollama reinstalls triggered by this
 * provider. Bounds a reinstall loop when the GPU cannot be accelerated.
 */
const AUTO_REMEDIATE_COOLDOWN_MS = 60 * 60 * 1000 // 1 hour
