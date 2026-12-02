import logger from '@adonisjs/core/services/logger'
import type { ApplicationService } from '@adonisjs/core/types'

/**
 * Ensures the nomad_qdrant container has the `unless-stopped` restart policy.
 *
 * Existing installations may have been created before this policy was enforced
 * in the service seeder. Docker allows updating a container's restart policy
 * without recreating it via the container.update() API.
 *
 * This provider runs once on every admin startup. If the policy is already
 * correct, the check is a no-op.
 */
export default class QdrantRestartPolicyProvider {
  constructor(protected app: ApplicationService) {}

  async boot() {
    if (this.app.getEnvironment() !== 'web') return

    setImmediate(async () => {
      try {
        const Service = (await import('#models/service')).default
        const { SERVICE_NAMES } = await import('../constants/service_names.js')
        const Docker = (await import('dockerode')).default

        const qdrantService = await Service.query()
          .where('service_name', SERVICE_NAMES.QDRANT)
          .first()

        if (!qdrantService?.installed) {
          logger.info('[QdrantRestartPolicyProvider] Qdrant n\'est pas installé — vérification de la politique de redémarrage ignorée.')
          return
        }

        const docker = new Docker({ socketPath: '/var/run/docker.sock' })
        const containers = await docker.listContainers({ all: true })
        const containerInfo = containers.find((c) => c.Names.includes(`/${SERVICE_NAMES.QDRANT}`))

        if (!containerInfo) {
          logger.warn('[QdrantRestartPolicyProvider] Conteneur Qdrant introuvable — vérification de la politique de redémarrage ignorée.')
          return
        }

        const container = docker.getContainer(containerInfo.Id)
        const inspected = await container.inspect()
        const currentPolicy = inspected.HostConfig?.RestartPolicy?.Name

        if (currentPolicy === 'unless-stopped') {
          logger.info('[QdrantRestartPolicyProvider] Qdrant a déjà la politique de redémarrage unless-stopped — rien à changer.')
          return
        }

        logger.info(`[QdrantRestartPolicyProvider] La politique de redémarrage de Qdrant est "${currentPolicy ?? 'aucune'}" — passage à unless-stopped.`)
        await container.update({ RestartPolicy: { Name: 'unless-stopped', MaximumRetryCount: 0 } })
        logger.info('[QdrantRestartPolicyProvider] Politique de redémarrage de Qdrant mise à jour.')
      } catch (err: any) {
        logger.error(`[QdrantRestartPolicyProvider] Échec de la mise à jour de la politique de redémarrage de Qdrant : ${err.message}`)
        // Non-fatal: the container will still run, just without auto-restart on crash.
      }
    })
  }
}
