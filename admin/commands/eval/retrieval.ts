import { BaseCommand, flags } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'
import type { RetrievalAggregate } from '../../app/utils/eval/retrieval_metrics.js'

/**
 * Score NOMAD's retrieval against the frozen golden set.
 *
 * No chat model is involved, so this is deterministic and hardware-independent:
 * a movement in these numbers is a code change, not a slow machine or an unlucky
 * sample. It is the fast inner loop for anything touching chunking, embedding,
 * thresholds, or reranking.
 *
 *   node ace eval:retrieval
 *   node ace eval:retrieval --ablate                 # is the reranker helping?
 *   node ace eval:retrieval --threshold=0.5          # sweep the Qdrant cutoff
 *   node ace eval:retrieval --min-final-score=0.6    # sweep the post-rerank floor
 *   node ace eval:retrieval --tag=multi-hop          # one slice only
 */
export default class EvalRetrieval extends BaseCommand {
  static commandName = 'eval:retrieval'
  static description = 'Note la recherche RAG sur le jeu de référence (déterministe, sans modèle de discussion)'

  @flags.string({ description: 'Segments à récupérer par requête (par défaut : la valeur de production)' })
  declare topK: string

  @flags.string({ description: 'Score de similarité minimal (par défaut : la valeur de production)' })
  declare threshold: string

  @flags.string({
    description:
      'Seuil de pertinence après reclassement ; les segments en dessous sont écartés (par défaut : la valeur de production). ' +
      'Lit RAG_MIN_FINAL_SCORE, jamais le réglage rag.minRelevance — voir EvalRetrievalService.',
  })
  declare minFinalScore: string

  @flags.string({
    description:
      'Lance le contrôle de pertinence de la recherche sur ce modèle après le seuil (par défaut : désactivé, pour garder ce niveau sans modèle)',
  })
  declare judgeModel: string

  @flags.boolean({ description: 'Note aussi les ordres bruts : dense, reclassé et diversifié' })
  declare ablate: boolean

  @flags.string({
    description:
      'Séries de questions de référence à lancer, séparées par des virgules, par nom de fichier sans .jsonl (par défaut : core). ' +
      'Les séries supplémentaires sont facultatives, pour ne pas déplacer les chiffres sur lesquels une référence a été établie.',
  })
  declare suite: string

  @flags.string({ description: 'Ne lance que les questions de référence portant cette étiquette' })
  declare tag: string

  @flags.boolean({ description: 'Affiche chaque question en échec et ce qu\'elle a récupéré' })
  declare verbose: boolean

  @flags.boolean({ description: 'Laisse actifs les journaux de débogage de l\'application (très verbeux)' })
  declare debug: boolean

  @flags.boolean({ description: 'Écrit un rapport JSON et Markdown dans tests/eval/reports/' })
  declare report: boolean

  @flags.string({
    description:
      "Écrit dans ce fichier JSON, pour chaque question de référence, l'ensemble des candidats avant le seuil (scores bonifiés et cosinus), " +
      'pour simuler hors ligne un filtre de pertinence',
  })
  declare dump: string

  static options: CommandOptions = {
    startApp: true,
  }

  async run() {
    const { EvalCorpusService } = await import('#services/eval_corpus_service')
    const { EvalRetrievalService } = await import('#services/eval_retrieval_service')
    const { EvalReportService } = await import('#services/eval_report_service')
    const { quietLogging } = await import('../../app/utils/eval/quiet.js')

    const corpusService = await this.app.container.make(EvalCorpusService)
    const retrievalService = await this.app.container.make(EvalRetrievalService)
    const reportService = await this.app.container.make(EvalReportService)
    const restoreLogging = quietLogging(this.debug)

    try {
      const chunks = await retrievalService.assertCorpusReady()
      const fingerprint = await corpusService.fingerprint()
      let goldens = await corpusService.loadGoldens(this.suite ? this.suite.split(',').map((s) => s.trim()) : undefined)

      if (this.tag) {
        goldens = goldens.filter((g) => g.tags.includes(this.tag))
        if (goldens.length === 0) {
          this.logger.error(`Aucune question de référence ne porte l'étiquette "${this.tag}"`)
          this.exitCode = 1
          return
        }
      }

      this.logger.info(`Corpus ${fingerprint} · ${chunks} segments · ${goldens.length} cas de référence`)
      this.logger.info('')

      const started = Date.now()
      const result = await retrievalService.run(goldens, {
        topK: this.topK ? Number.parseInt(this.topK, 10) : undefined,
        scoreThreshold: this.threshold ? Number.parseFloat(this.threshold) : undefined,
        minFinalScore: this.minFinalScore ? Number.parseFloat(this.minFinalScore) : undefined,
        ablate: this.ablate,
        dump: Boolean(this.dump),
        judgeModel: this.judgeModel || undefined,
      })
      const elapsed = ((Date.now() - started) / 1000).toFixed(1)

      this.logger.info(
        `Paramètres : topK=${result.params.topK} seuil=${result.params.scoreThreshold} ` +
          `minFinalScore=${result.params.minFinalScore}  (${elapsed}s)`
      )
      if (result.judge) {
        const j = result.judge
        this.logger.info(
          `Contrôle de pertinence : ${j.model} · ${j.calls} appels · ${j.rejected} segment(s) rejeté(s) · ` +
            `${j.failures} laissés passer sur échec · moyenne ${Math.round(j.meanMs)}ms, maximum ${Math.round(j.maxMs)}ms`
        )
      }
      this.logger.info('')
      this.printAggregate('OVERALL', result.overall, result.params.kValues)

      if (result.unresolvedChunks > 0) {
        // Every retrieved chunk should belong to the eval corpus. Anything else
        // means the collection filter leaked and the numbers above describe a
        // corpus nobody chose.
        this.logger.error(
          `${result.unresolvedChunks} segment(s) récupéré(s) n'appartenaient pas au corpus d'évaluation — le filtre de collection a fui.`
        )
        this.exitCode = 1
      }

      this.printThresholdGuidance(result.overall)

      if (result.ablation) {
        this.logger.info('')
        this.logger.info('=== Ablation par étape (chaque heuristique mérite-t-elle sa place ?) ===')
        const k = result.params.kValues.includes(5) ? 5 : result.params.kValues[0]
        const row = (name: string, agg: RetrievalAggregate) =>
          this.logger.info(
            `  ${name.padEnd(14)} recall@${k}=${fmt(agg.recall[k])}  ndcg@${k}=${fmt(agg.ndcg[k])}  mrr=${fmt(agg.mrr)}  prec@${k}=${fmt(agg.precision[k])}`
          )
        row('dense seul', result.ablation.dense)
        row('+ reclassement', result.ablation.reranked)
        row('+ diversité', result.ablation.diversified)
        this.explainAblation(result.ablation, k)
      }

      this.logger.info('')
      this.logger.info('=== Par étiquette ===')
      for (const [tag, agg] of Object.entries(result.byTag).sort()) {
        const k = result.params.kValues.includes(5) ? 5 : result.params.kValues[0]
        // A refusal-only tag has no recall to report; what it has is the leak rate,
        // which is the number #1341 is about.
        const leak =
          agg.nonEmptyRateOnRefusal === null ? '' : `  leaked=${pct(agg.nonEmptyRateOnRefusal)}`
        this.logger.info(
          `  ${tag.padEnd(20)} n=${String(agg.cases).padStart(3)}  recall@${k}=${fmt(agg.recall[k])}  ndcg@${k}=${fmt(agg.ndcg[k])}${leak}`
        )
      }

      const k = result.params.kValues.includes(5) ? 5 : result.params.kValues[0]
      const misses = result.cases.filter((c) => !c.expectRefusal && (c.recall[k] ?? 1) < 1)
      this.logger.info('')
      this.logger.info(`${misses.length} questions sur ${result.overall.answerable} avec réponse possible manquées à k=${k}`)

      if (this.verbose && misses.length > 0) {
        this.logger.info('')
        this.logger.info('=== Manqués ===')
        for (const miss of misses) {
          this.logger.info(`  ${miss.id}`)
          this.logger.info(`    attendu : ${miss.relevantDocIds.join(', ') || '(aucun)'}`)
          this.logger.info(`    trouvé : ${miss.retrievedDocIds.join(', ') || '(rien)'}`)
        }
      } else if (misses.length > 0) {
        this.logger.info('Relancez avec --verbose pour voir quelles questions et ce qu\'elles ont récupéré.')
      }

      // The other failure: a question the corpus cannot answer that retrieved
      // something anyway. Each of these becomes a citation the user sees.
      const leaks = result.cases.filter((c) => c.expectRefusal && !c.empty)
      if (leaks.length > 0) {
        this.logger.info('')
        this.logger.info(`${leaks.length} question(s) hors corpus ont quand même récupéré quelque chose`)
        if (this.verbose) {
          this.logger.info('')
          this.logger.info('=== Fuites ===')
          for (const leak of leaks) {
            this.logger.info(`  ${leak.id}`)
            const top = leak.top
              ? `  (meilleur : final=${leak.top.score.toFixed(3)} sémantique=${leak.top.semanticScore?.toFixed(3) ?? 'n/a'})`
              : ''
            this.logger.info(`    trouvé : ${leak.retrievedDocIds.join(', ')}${top}`)
          }
        }
      }

      if (this.dump && result.pools) {
        const { writeFile } = await import('node:fs/promises')
        await writeFile(this.dump, JSON.stringify({ fingerprint, params: result.params, pools: result.pools }, null, 2))
        this.logger.info('')
        this.logger.success(`Ensembles de candidats écrits : ${this.dump}`)
      }

      if (this.report) {
        const meta = await reportService.buildMeta('retrieval', fingerprint, {
          ...result.params,
          tag: this.tag ?? null,
        })
        const doc = reportService.fromRetrieval(meta, result)
        const slug = `retrieval-${meta.createdAt.replace(/[:.]/g, '-')}`
        const path = await reportService.write(doc, slug, renderRetrievalMarkdown(doc, result, misses))
        this.logger.info('')
        this.logger.success(`Rapport écrit : ${path}`)
      }
    } catch (error) {
      this.logger.error(error instanceof Error ? error.message : String(error))
      this.exitCode = 1
    } finally {
      restoreLogging()
    }
  }

  private printAggregate(label: string, agg: RetrievalAggregate, kValues: number[]) {
    this.logger.info(`=== ${label} (${agg.answerable} avec réponse possible sur ${agg.cases}) ===`)
    const row = (name: string, values: Record<number, number | null>) =>
      this.logger.info(
        `  ${name.padEnd(10)} ${kValues.map((k) => `@${k}=${fmt(values[k])}`).join('  ')}`
      )
    row('recall', agg.recall)
    row('réussite', agg.hitRate)
    row('precision', agg.precision)
    row('ndcg', agg.ndcg)
    this.logger.info(`  mrr        ${fmt(agg.mrr)}`)
  }

  /**
   * Turn the score distributions into an actual recommendation. The raw
   * percentiles are the evidence; this is the reading of them, which is what
   * the threshold constants have never had.
   *
   * Printed per axis, because the two cutoffs filter different numbers:
   * `--threshold` is applied by Qdrant to the raw cosine score, and
   * `--min-final-score` is applied after reranking. Reading one off the other's
   * percentiles is wrong by the reranker's boost factor.
   */
  private printThresholdGuidance(agg: RetrievalAggregate) {
    this.logger.info('')
    this.logger.info('=== Séparation des scores (comment étalonner les seuils) ===')
    this.printAxis(
      'semantic, pre-rerank  — calibrates --threshold',
      agg.relevantScores,
      agg.irrelevantScores
    )
    this.printAxis(
      'final, post-rerank    — calibrates --min-final-score',
      agg.relevantFinalScores,
      agg.irrelevantFinalScores
    )
    if (agg.emptyRateOnAnswerable !== null && agg.emptyRateOnAnswerable > 0) {
      this.logger.warning(
        `  ${pct(agg.emptyRateOnAnswerable)} des questions avec réponse possible n'ont rien récupéré — le seuil est peut-être trop haut.`
      )
    }
    if (agg.nonEmptyRateOnRefusal !== null && agg.nonEmptyRateOnRefusal > 0) {
      this.logger.warning(
        `  ${pct(agg.nonEmptyRateOnRefusal)} des questions hors corpus ont quand même récupéré quelque chose — c'est ce contexte qui produit des réponses fausses mais assurées.`
      )
    }
  }

  /** One axis of the separation table, plus the reading of it. */
  private printAxis(
    label: string,
    rel: RetrievalAggregate['relevantScores'],
    irr: RetrievalAggregate['irrelevantScores']
  ) {
    if (!rel && !irr) return
    this.logger.info(`  ${label}`)
    const row = (name: string, d: NonNullable<typeof rel>) =>
      this.logger.info(
        `    ${name.padEnd(18)} n=${d.count} min=${d.min.toFixed(3)} p10=${d.p10.toFixed(3)} median=${d.median.toFixed(3)} p90=${d.p90.toFixed(3)}`
      )
    if (rel) row('segments pertinents', rel)
    if (irr) row('segments non pertinents', irr)
    if (rel && irr) {
      if (rel.p10 > irr.p90) {
        this.logger.success(
          `    Séparation nette : un seuil entre ${irr.p90.toFixed(3)} et ${rel.p10.toFixed(3)} les départage.`
        )
      } else {
        this.logger.warning(
          `    Recouvrement : le p10 des pertinents (${rel.p10.toFixed(3)}) est sous le p90 des non pertinents (${irr.p90.toFixed(3)}) ; ` +
            `un seuil proche de ${rel.min.toFixed(3)} garde tous les segments pertinents vus ici.`
        )
      }
    }
  }

  private explainAblation(ablation: { dense: RetrievalAggregate; reranked: RetrievalAggregate; diversified: RetrievalAggregate }, k: number) {
    const verdict = (name: string, before: number | null, after: number | null) => {
      if (before === null || after === null) return
      const delta = after - before
      if (Math.abs(delta) < 1e-6) {
        this.logger.warning(`  ${name} n'a rien changé à k=${k} — c'est de la complexité sans bénéfice mesuré.`)
      } else if (delta < 0) {
        this.logger.warning(`  ${name} a dégradé ndcg@${k} de ${Math.abs(delta).toFixed(4)}.`)
      } else {
        this.logger.success(`  ${name} a amélioré ndcg@${k} de ${delta.toFixed(4)}.`)
      }
    }
    verdict('Le reclassement', ablation.dense.ndcg[k], ablation.reranked.ndcg[k])
    verdict('La diversité des sources', ablation.reranked.ndcg[k], ablation.diversified.ndcg[k])
  }
}

const fmt = (v: number | null) => (v === null ? '  n/a' : v.toFixed(3))
const pct = (v: number) => `${(v * 100).toFixed(0)}%`

/**
 * The human-readable half of a report. Leads with the misses, because when a
 * number moves the next question is always "which questions?" and a table of
 * aggregates cannot answer it.
 */
function renderRetrievalMarkdown(doc: any, result: any, misses: any[]): string {
  const lines: string[] = ['# Évaluation de la recherche', '']
  lines.push(`- corpus: \`${doc.meta.corpusFingerprint}\``)
  lines.push(`- commit: \`${doc.meta.gitSha ?? 'unknown'}\`${doc.meta.gitDirty ? ' (arbre modifié)' : ''}`)
  lines.push(`- when: ${doc.meta.createdAt}`)
  lines.push(
    `- params: topK=${result.params.topK} threshold=${result.params.scoreThreshold} minFinalScore=${result.params.minFinalScore}`
  )
  lines.push('')
  lines.push('## Metrics', '')
  lines.push('| metric | value |', '|---|---:|')
  for (const [name, value] of Object.entries(doc.metrics)) {
    lines.push(`| ${name} | ${value === null ? 'n/a' : (value as number).toFixed(4)} |`)
  }
  lines.push('')
  lines.push(`## Misses (${misses.length})`, '')
  if (misses.length === 0) {
    lines.push('None.')
  } else {
    for (const m of misses) {
      lines.push(`### \`${m.id}\``)
      lines.push(`- wanted: ${m.relevantDocIds.join(', ') || '_none_'}`)
      lines.push(`- retrieved: ${m.retrievedDocIds.join(', ') || '_nothing_'}`)
      lines.push('')
    }
  }
  lines.push('## By tag', '')
  lines.push('| tag | recall@5 | ndcg@5 |', '|---|---:|---:|')
  for (const [tag, metrics] of Object.entries(doc.byTag).sort()) {
    const m = metrics as Record<string, number | null>
    const cell = (v: number | null | undefined) => (v === null || v === undefined ? 'n/a' : v.toFixed(4))
    lines.push(`| ${tag} | ${cell(m['recall@5'])} | ${cell(m['ndcg@5'])} |`)
  }
  return lines.join('\n') + '\n'
}
