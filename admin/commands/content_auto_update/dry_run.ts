import { BaseCommand, flags } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'
import { isWithinWindow } from '../../app/utils/update_window.js'

/**
 * Exercise the content auto-update decision pipeline WITHOUT ever dispatching a
 * real download.
 *
 *   # Prove the core selection/eligibility/window logic deterministically
 *   # (no network/DB):
 *   node ace content-auto-update:dry-run --scenarios
 *
 *   # Evaluate what the next run would do against the currently-persisted
 *   # available-update state (run a "Check for Content Updates" first to refresh
 *   # it), forcing the feature on and overriding the cap:
 *   node ace content-auto-update:dry-run --force-enabled --cap=20 --window-start=00:00 --window-end=23:59
 */
export default class ContentAutoUpdateDryRun extends BaseCommand {
  static commandName = 'content-auto-update:dry-run'
  static description = 'Simule la chaîne de décision de mise à jour automatique du contenu (ne lance jamais de téléchargement)'

  @flags.boolean({ description: 'Exécute la série de scénarios déterministes intégrée, puis quitte' })
  declare scenarios: boolean

  @flags.boolean({ description: 'Ignore le réglage d\'activation enregistré et considère la fonction comme activée' })
  declare forceEnabled: boolean

  @flags.string({ description: 'Remplace le délai de carence (en heures)' })
  declare cooloff: string

  @flags.string({ description: 'Remplace le début de la plage horaire (HH:MM)' })
  declare windowStart: string

  @flags.string({ description: 'Remplace la fin de la plage horaire (HH:MM)' })
  declare windowEnd: string

  @flags.string({ description: 'Remplace le plafond de données par plage horaire, en Go (0 = illimité)' })
  declare cap: string

  @flags.string({ description: 'Remplace le nombre d\'octets déjà consommés sur cette plage' })
  declare usedBytes: string

  @flags.string({ description: 'Simule l\'horloge à cet horodatage ISO' })
  declare now: string

  static options: CommandOptions = {
    startApp: true,
  }

  async run() {
    const { DateTime } = await import('luxon')
    const { DownloadService } = await import('#services/download_service')
    const { QueueService } = await import('#services/queue_service')
    const { ContentAutoUpdateService } = await import('#services/content_auto_update_service')

    const svc = new ContentAutoUpdateService(new DownloadService(QueueService.getInstance()))

    if (this.scenarios) {
      const ok = this.runScenarios(svc, DateTime)
      if (!ok) this.exitCode = 1
      return
    }

    const BYTES_PER_GB = 1024 * 1024 * 1024
    const overrides: Record<string, any> = {}
    if (this.forceEnabled) overrides.forceEnabled = true
    if (this.cooloff) overrides.cooloffHours = Number(this.cooloff)
    if (this.windowStart) overrides.windowStart = this.windowStart
    if (this.windowEnd) overrides.windowEnd = this.windowEnd
    if (this.cap) overrides.maxBytesPerWindow = Math.round(Number(this.cap) * BYTES_PER_GB)
    if (this.usedBytes) overrides.windowBytesUsed = Number(this.usedBytes)
    if (this.now) overrides.now = DateTime.fromISO(this.now)

    this.logger.info('Simulation de la mise à jour automatique du contenu (aucun téléchargement ne sera lancé)...')
    const d = await svc.dryRun(overrides)

    this.logger.log('')
    this.logger.log(`  Activée : ${d.enabled}`)
    this.logger.log(
      `  Plage : ${d.config.windowStart}-${d.config.windowEnd} ` +
        `(actuellement ${d.withinWindow ? 'dedans' : 'dehors'})`
    )
    this.logger.log(`  Délai de carence (heures) : ${d.config.cooloffHours}`)
    this.logger.log(
      `  Plafond de données : ${d.config.maxBytesPerWindow > 0 ? d.config.maxBytesPerWindow + ' octets' : 'illimité'}`
    )
    this.logger.log(`  Éligibles : ${d.eligibleCount}`)
    this.logger.log(`  Serait lancé : ${d.selection.selected.map((c) => c.resource.resource_id).join(', ') || '—'}`)
    this.logger.log(
      `  Ignorées (plafond) : ${d.selection.skippedOversize.map((c) => c.resource.resource_id).join(', ') || '—'}`
    )
    this.logger.log(
      `  Reportées (budget) : ${d.selection.deferred.map((c) => c.resource.resource_id).join(', ') || '—'}`
    )
    this.logger.log('')
  }

  /**
   * Deterministic acceptance suite over the pure decision helpers — no network
   * or dispatch. Mirrors the per-resource eligibility, cap selection, and window
   * branches reviewers care about.
   */
  private runScenarios(svc: any, DateTime: any): boolean {
    const now = DateTime.fromISO('2026-06-04T03:00:00Z')
    const daysAgo = (d: number) => now.minus({ days: d })
    const hoursAgo = (h: number) => now.minus({ hours: h })

    const res = (o: Record<string, any> = {}) => ({
      resource_id: 'res',
      version: '2024-01',
      available_update_version: null,
      available_update_size_bytes: null,
      available_update_first_seen_at: null,
      auto_update_disabled_reason: null,
      auto_update_consecutive_failures: 0,
      installed_at: daysAgo(100),
      ...o,
    })
    const cand = (id: string, size: number, installedAt: any = daysAgo(100)) => ({
      resource: res({ resource_id: id }),
      version: '2024-06',
      download_url: `(test)`,
      size_bytes: size,
      installed_at: installedAt,
    })

    let passed = 0
    let failed = 0
    const report = (ok: boolean, message: string) => {
      this.logger.log(`  ${ok ? this.colors.green('✓') : this.colors.red('✗')} ${message}`)
      ok ? passed++ : failed++
    }

    this.logger.log('')
    this.logger.log('Scénarios d\'éligibilité :')
    report(
      svc.resourceEligibility(res(), 72, now).eligible === false,
      'aucune mise à jour disponible → non éligible'
    )
    report(
      svc.resourceEligibility(
        res({ available_update_version: '2024-06', available_update_first_seen_at: hoursAgo(10) }),
        72,
        now
      ).eligible === false,
      'en délai de carence → non éligible'
    )
    report(
      svc.resourceEligibility(
        res({ available_update_version: '2024-06', available_update_first_seen_at: daysAgo(5) }),
        72,
        now
      ).eligible === true,
      'délai de carence passé → éligible'
    )
    report(
      svc.resourceEligibility(
        res({
          available_update_version: '2024-06',
          available_update_first_seen_at: daysAgo(30),
          auto_update_disabled_reason: 'disabled',
        }),
        72,
        now
      ).eligible === false,
      'désactivé automatiquement → non éligible'
    )

    this.logger.log('')
    this.logger.log('Scénarios de choix sous plafond :')
    {
      const s = svc.selectUnderCap([cand('a', 1000), cand('b', 2000)], 10000, 0)
      report(s.selected.length === 2, 'sous le plafond, tout est retenu')
    }
    {
      const s = svc.selectUnderCap([cand('huge', 50000)], 20000, 0)
      report(
        s.selected.length === 0 && s.skippedOversize.length === 1,
        'fichier trop volumineux → ignoré, jamais retenu'
      )
    }
    {
      const s = svc.selectUnderCap([cand('mid', 8000)], 10000, 5000)
      report(s.selected.length === 0 && s.deferred.length === 1, 'au-delà du budget restant → reporté')
    }
    {
      const s = svc.selectUnderCap([cand('a', 0)], 10000, 0)
      report(s.selected.length === 0 && s.deferred.length === 1, 'taille inconnue → reporté')
    }
    {
      const s = svc.selectUnderCap([cand('big', 9_999_999_999)], 0, 0)
      report(s.selected.length === 1, 'cap 0 → unlimited')
    }

    this.logger.log('')
    this.logger.log('Scénarios de plage horaire :')
    report(
      isWithinWindow('02:00', '05:00', DateTime.fromISO('2026-06-04T03:00:00')) === true,
      'normal 02:00-05:00 @ 03:00 → in'
    )
    report(
      isWithinWindow('22:00', '02:00', DateTime.fromISO('2026-06-04T01:00:00')) === true,
      'wrap 22:00-02:00 @ 01:00 → in'
    )
    report(
      isWithinWindow('22:00', '02:00', DateTime.fromISO('2026-06-04T12:00:00')) === false,
      'wrap 22:00-02:00 @ 12:00 → out'
    )

    this.logger.log('')
    if (failed === 0) {
      this.logger.success(`Les ${passed} scénarios sont passés`)
    } else {
      this.logger.error(`${failed} scénario(s) en échec, ${passed} réussi(s)`)
    }
    return failed === 0
  }
}
