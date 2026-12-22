import { BaseCommand, args, flags } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'

/**
 * Diff an eval report against a baseline and fail on regression.
 *
 * This is the "did my change help?" command, and the one CI would call.
 *
 *   node ace eval:compare tests/eval/baselines/<fp>/retrieval.json tests/eval/reports/latest.json
 *   node ace eval:compare base.json current.json --tolerance=0.05
 *   node ace eval:compare --promote=retrieval tests/eval/reports/latest.json
 */
export default class EvalCompare extends BaseCommand {
  static commandName = 'eval:compare'
  static description = 'Compare un rapport d\'évaluation à une référence ; code de sortie non nul en cas de régression'

  @args.string({ description: 'Rapport JSON de référence (ou rapport à promouvoir, avec --promote)' })
  declare baseline: string

  @args.string({ description: 'Rapport JSON actuel', required: false })
  declare current: string

  @flags.string({ description: 'Tolérance de régression par mesure (par défaut : 0.02)' })
  declare tolerance: string

  @flags.string({
    description: 'Promeut le rapport donné en référence enregistrée sous ce nom, puis quitte',
  })
  declare promote: string

  @flags.boolean({ description: 'Affiche le tableau complet des mesures, pas seulement les régressions' })
  declare verbose: boolean

  /**
   * Deliberately does not boot the application.
   *
   * Comparing two report files is pure I/O — it needs no MySQL, no Redis, no
   * Qdrant, and no Ollama. Keeping it that way is what lets CI run the gate on
   * a committed baseline without standing up the whole stack, and it avoids the
   * app's noisy Redis teardown on exit.
   */
  static options: CommandOptions = {
    startApp: false,
  }

  async run() {
    const { EvalReportService } = await import('#services/eval_report_service')
    const { compareReports, DEFAULT_TOLERANCE } = await import('../../app/utils/eval/report.js')
    const service = new EvalReportService()

    try {
      if (this.promote) {
        const report = await service.read(this.baseline)
        const path = await service.promoteToBaseline(report, this.promote)
        this.logger.success(`Promu en référence : ${path}`)
        this.logger.info(`Empreinte du corpus : ${report.meta.corpusFingerprint}`)
        this.logger.info('Enregistrez ce fichier dans le dépôt pour que toute l\'équipe se mesure aux mêmes chiffres.')
        return
      }

      if (!this.current) {
        this.logger.error('Deux chemins de rapport sont nécessaires (ou --promote=<nom> avec un seul).')
        this.exitCode = 1
        return
      }

      const [baseline, current] = await Promise.all([
        service.read(this.baseline),
        service.read(this.current),
      ])
      const tolerance = this.tolerance ? Number.parseFloat(this.tolerance) : DEFAULT_TOLERANCE
      const result = compareReports(baseline, current, tolerance)

      if (!result.comparable) {
        // Refusing is the correct outcome, not a failure of the tool — diffing
        // runs from different corpora would manufacture a regression.
        this.logger.error('Les rapports ne sont pas comparables :')
        this.logger.error(`  ${result.incomparableReason}`)
        this.exitCode = 1
        return
      }

      this.logger.info(
        `référence ${short(baseline.meta.gitSha)} (${baseline.meta.createdAt}) -> actuel ${short(current.meta.gitSha)} (${current.meta.createdAt})`
      )
      this.logger.info(`corpus ${current.meta.corpusFingerprint} · tolérance ${tolerance}`)
      if (current.meta.gitDirty) {
        this.logger.warning('Le rapport actuel a été produit à partir d\'un arbre de travail modifié.')
      }
      this.logger.info('')

      const rows = this.verbose
        ? [...result.deltas].sort((a, b) => (a.improvement ?? 0) - (b.improvement ?? 0))
        : [...result.regressions, ...result.improvements]

      if (rows.length === 0) {
        this.logger.success('Aucune mesure n\'est sortie de la marge de tolérance.')
      } else {
        for (const d of rows) {
          const line = `  ${d.metric.padEnd(24)} ${fmt(d.baseline)} -> ${fmt(d.current)}  ${signed(d.delta)}`
          if (d.regressed) this.logger.error(`${line} EN RÉGRESSION`)
          else if ((d.improvement ?? 0) > tolerance) this.logger.success(`${line} en progrès`)
          else this.logger.info(line)
        }
      }

      this.logger.info('')
      if (result.regressions.length > 0) {
        this.logger.error(
          `${result.regressions.length} mesure(s) en régression au-delà de la tolérance de ${tolerance}.`
        )
        this.exitCode = 1
      } else {
        this.logger.success(
          `Aucune régression. ${result.improvements.length} mesure(s) en progrès au-delà de la tolérance.`
        )
      }
    } catch (error) {
      this.logger.error(error instanceof Error ? error.message : String(error))
      this.exitCode = 1
    }
  }
}

const fmt = (v: number | null) => (v === null ? '   n/a' : v.toFixed(4).padStart(6))
const signed = (v: number | null) => (v === null ? '     ' : `${v >= 0 ? '+' : ''}${v.toFixed(4)}`)
const short = (sha: string | null) => (sha ? sha.slice(0, 7) : 'unknown')
