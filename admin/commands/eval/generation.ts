import { BaseCommand, flags } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'
import type {
  GenerationAggregate,
  GenerationMode,
} from '../../app/services/eval_generation_service.js'
import type { ResponseStyle } from '../../types/ollama.js'

const MODES: GenerationMode[] = ['oracle', 'e2e', 'noretrieval']
const STYLES: ResponseStyle[] = ['auto', 'focused', 'creative', 'off']

/**
 * Score generated answers against the golden set.
 *
 * The `--mode` flag is the whole point of this command:
 *
 *   oracle       perfect context injected by construction -> isolates the MODEL
 *   e2e          real retrieval                           -> the real product
 *   noretrieval  no context at all                        -> parametric baseline
 *
 * Run all three on the same model and the ambiguous complaint "the AI gave a
 * bad answer" decomposes into a number that can be acted on.
 *
 *   node ace eval:generation --model=llama3.2:latest --mode=oracle
 *   node ace eval:generation --model=llama3:8b --all-modes
 *   node ace eval:generation --model=mock          # no Ollama needed
 */
export default class EvalGeneration extends BaseCommand {
  static commandName = 'eval:generation'
  static description = 'Note les réponses générées, avec ablation oracle/e2e/noretrieval'

  @flags.string({ description: 'Modèle Ollama à évaluer, ou "mock" pour le plafond extractif' })
  declare model: string

  @flags.string({ description: `Une valeur parmi : ${MODES.join(', ')} (par défaut : e2e)` })
  declare mode: string

  @flags.boolean({ description: 'Lance les trois modes et affiche la décomposition' })
  declare allModes: boolean

  @flags.string({ description: 'Répétitions par question, pour la stabilité (par défaut : 3)' })
  declare repeats: string

  @flags.string({
    description:
      'Séries de questions de référence à lancer, séparées par des virgules, par nom de fichier sans .jsonl (par défaut : core). ' +
      'Les séries supplémentaires sont facultatives, pour ne pas déplacer les chiffres sur lesquels une référence a été établie.',
  })
  declare suite: string

  @flags.string({
    description:
      `Échantillonne comme une vraie discussion, selon l'un des styles : ${STYLES.join(', ')}. ` +
      'À omettre pour le réglage déterministe par défaut, à température 0. Le décodage glouton rend ' +
      'min_p, top_p et top_k inopérants : un style de réponse n\'est donc visible qu\'avec ' +
      'cette option, et "off" (ni échantillonneur ni température) sert de témoin pour ' +
      'comparer un style.',
  })
  declare style: string

  @flags.string({ description: 'Ne lance que les questions de référence portant cette étiquette' })
  declare tag: string

  @flags.string({ description: 'Limite aux N premières questions de référence (pour un essai rapide)' })
  declare limit: string

  @flags.boolean({ description: 'Affiche chaque question en échec avec la réponse donnée par le modèle' })
  declare verbose: boolean

  @flags.boolean({ description: 'Laisse actifs les journaux de débogage de l\'application (très verbeux)' })
  declare debug: boolean

  static options: CommandOptions = {
    startApp: true,
  }

  async run() {
    const { EvalCorpusService } = await import('#services/eval_corpus_service')
    const { EvalGenerationService, MOCK_MODEL } = await import('#services/eval_generation_service')
    const { quietLogging } = await import('../../app/utils/eval/quiet.js')

    const corpusService = await this.app.container.make(EvalCorpusService)
    const generationService = await this.app.container.make(EvalGenerationService)
    const restoreLogging = quietLogging(this.debug)

    try {
      if (!this.model) {
        this.logger.error('--model est obligatoire (utilisez --model=mock pour lancer sans Ollama)')
        this.exitCode = 1
        return
      }

      const modes: GenerationMode[] = this.allModes
        ? MODES
        : [(this.mode as GenerationMode) || 'e2e']
      for (const mode of modes) {
        if (!MODES.includes(mode)) {
          this.logger.error(`Mode inconnu "${mode}". Valeurs attendues : ${MODES.join(', ')}`)
          this.exitCode = 1
          return
        }
      }

      if (this.style && !STYLES.includes(this.style as ResponseStyle)) {
        this.logger.error(`Style inconnu "${this.style}". Valeurs attendues : ${STYLES.join(', ')}`)
        this.exitCode = 1
        return
      }
      const samplerStyle = this.style ? (this.style as ResponseStyle) : undefined

      let goldens = await corpusService.loadGoldens(this.suite ? this.suite.split(',').map((s) => s.trim()) : undefined)
      if (this.tag) goldens = goldens.filter((g) => g.tags.includes(this.tag))
      if (this.limit) goldens = goldens.slice(0, Number.parseInt(this.limit, 10))
      if (goldens.length === 0) {
        this.logger.error('Aucune question de référence ne correspond aux filtres donnés')
        this.exitCode = 1
        return
      }

      // e2e and oracle both need the corpus present; noretrieval does not, but
      // requiring it uniformly keeps the three modes comparable.
      const chunks = await corpusService.count()
      if (chunks === 0 && modes.some((m) => m !== 'noretrieval')) {
        this.logger.error('Le corpus d\'évaluation n\'est pas indexé. Lancez : node ace eval:corpus --ingest')
        this.exitCode = 1
        return
      }

      const fingerprint = await corpusService.fingerprint()
      const repeats = this.repeats ? Number.parseInt(this.repeats, 10) : 3
      this.logger.info(
        `Corpus ${fingerprint} · ${goldens.length} cas de référence · modèle=${this.model} · répétitions=${repeats}` +
          (samplerStyle ? ` · style=${samplerStyle}` : ' · style=déterministe (temp 0)')
      )
      if (samplerStyle) {
        this.logger.info(
          'L\'échantillonnage est actif : la graine est fixe, mais l\'exécution n\'est qu\'approximativement reproductible. Surveillez le nombre d\'instables.'
        )
      }
      if (this.model === MOCK_MODEL) {
        this.logger.info(
          'Modèle factice : les réponses reprennent mot pour mot le contexte injecté — c\'est le plafond extractif de la recherche actuelle, pas un vrai modèle.'
        )
      }
      this.logger.info('')

      const summaries: Array<{ mode: GenerationMode; agg: GenerationAggregate }> = []

      for (const mode of modes) {
        const result = await generationService.run(goldens, {
          mode,
          model: this.model,
          repeats,
          samplerStyle,
          onProgress: (id, index, total) => {
            if (this.verbose) this.logger.info(`  [${index}/${total}] ${mode}: ${id}`)
          },
        })
        summaries.push({ mode, agg: result.overall })

        this.printAggregate(mode, result.overall, result.elapsedMs)

        if (result.overall.errors > 0) {
          this.logger.error(
            `${result.overall.errors} question(s) en erreur lors de l'échange avec le modèle — les scores ci-dessus sont incomplets.`
          )
          const firstError = result.cases.find((c) => c.error)
          if (firstError) this.logger.error(`  première erreur (${firstError.id}) : ${firstError.error}`)
          this.exitCode = 1
        }

        if (this.verbose) this.printFailures(result.cases)
      }

      if (summaries.length > 1) this.printDecomposition(summaries)
    } catch (error) {
      this.logger.error(error instanceof Error ? error.message : String(error))
      this.exitCode = 1
    } finally {
      restoreLogging()
    }
  }

  private printAggregate(mode: GenerationMode, agg: GenerationAggregate, elapsedMs: number) {
    this.logger.info(`=== ${mode.toUpperCase()} (${(elapsedMs / 1000).toFixed(1)}s) ===`)
    this.logger.info(`  exactitude ${fmt(agg.correctness)}`)
    this.logger.info(`  refus corrects ${fmt(agg.refusalCorrectness)}`)
    this.logger.info(`  taux de fuite ${fmt(agg.leakageRate)} (plus bas, c'est mieux)`)
    this.logger.info(`  fuite de balise think ${fmt(agg.thinkTagLeakRate)} (devrait être 0)`)
    this.logger.info(`  mise en forme markdown ${fmt(agg.markdownRate)}`)
    this.logger.info(
      `  ancrage numérique ${agg.groundedness ? `${agg.groundedness.mean.toFixed(3)} (n=${agg.groundedness.n})` : '  n/a'}`
    )
    this.logger.info(
      `  longueur moyenne des réponses ${agg.meanAnswerLength === null ? 'n/a' : Math.round(agg.meanAnswerLength)} caractères`
    )
    // Context budgeting. These explain *why* a correctness number moved: an
    // answer the model never had the material for is a different failure from
    // an answer it got wrong, and only these two lines tell them apart.
    if (agg.meanPromptTokens !== null) {
      this.logger.info(`  jetons de prompt en moyenne ${Math.round(agg.meanPromptTokens)}`)
    }
    if (agg.historyElidedRate !== null) {
      this.logger.info(
        `  historique élagué ${fmt(agg.historyElidedRate)} (part des cas ayant nécessité une coupe)`
      )
    }
    if (agg.chunksDroppedRate !== null) {
      this.logger.info(
        `  contexte écarté ${fmt(agg.chunksDroppedRate)} (part des cas où un segment ne tenait pas)`
      )
    }
    if (agg.promptTokenError) {
      // Every budget decision rests on the estimate; if this drifts, the trims
      // above are being made against a number that is no longer true.
      this.logger.info(
        `  erreur d'estimation des jetons ${(agg.promptTokenError.mean * 100).toFixed(1)}% (par rapport au décompte réel du moteur)`
      )
    }
    if (agg.unstable > 0) {
      this.logger.warning(
        `  ${agg.unstable} question(s) ont changé de résultat d'une répétition à l'autre — exclues du contrôle, ne les lisez pas comme une régression.`
      )
    }
    this.logger.info('')
  }

  /**
   * The reason this command exists: turn three scores into an attribution.
   */
  private printDecomposition(summaries: Array<{ mode: GenerationMode; agg: GenerationAggregate }>) {
    const get = (mode: GenerationMode) => summaries.find((s) => s.mode === mode)?.agg.correctness ?? null
    const oracle = get('oracle')
    const e2e = get('e2e')
    const none = get('noretrieval')

    this.logger.info('=== Décomposition ===')
    if (oracle !== null && e2e !== null) {
      const cost = oracle - e2e
      this.logger.info(`  coût de la recherche ${cost.toFixed(3)} (oracle ${oracle.toFixed(3)} - e2e ${e2e.toFixed(3)})`)
      this.logger.info(`  plafond du modèle ${oracle.toFixed(3)} (ce que ce modèle obtient avec un contexte parfait)`)
    }
    if (e2e !== null && none !== null) {
      this.logger.info(`  apport du RAG ${(e2e - none).toFixed(3)} (e2e ${e2e.toFixed(3)} - noretrieval ${none.toFixed(3)})`)
    }

    if (oracle !== null && e2e !== null) {
      // The actual triage rule, stated so nobody has to re-derive it.
      const cost = oracle - e2e
      if (oracle < 0.6) {
        this.logger.warning(
          '  L\'oracle est bas : ce modèle peine même avec un contexte parfait. Travailler la recherche n\'y changera rien — essayez un modèle plus gros.'
        )
      } else if (cost > 0.15) {
        this.logger.warning(
          '  Coût de recherche élevé : le modèle sait exploiter un bon contexte, mais on ne le lui fournit pas. Travaillez la recherche.'
        )
      } else {
        this.logger.success('  Le modèle et la recherche tiennent tous deux sur ce corpus.')
      }
    }
    if (none !== null && e2e !== null && e2e <= none) {
      this.logger.warning(
        '  Le RAG n\'apporte rien de plus que le modèle seul sur ce jeu — vérifiez que la recherche arrive bien jusqu\'au prompt.'
      )
    }
  }

  private printFailures(cases: Array<any>) {
    const failures = cases.filter((c) => c.correctness.passRate < 1 || c.refusalCorrectness.passRate < 1)
    if (failures.length === 0) return
    this.logger.info('--- échecs ---')
    for (const f of failures) {
      this.logger.info(`  ${f.id} correct=${f.correctness.passes}/${f.correctness.repeats} refus=${f.refusalCorrectness.passes}/${f.refusalCorrectness.repeats}`)
      const score = f.scores[0]
      if (score?.missedRequired?.length) {
        this.logger.info(`    manqué : ${score.missedRequired.join(' | ')}`)
      }
      if (score?.hitForbidden?.length) {
        this.logger.info(`    a dit un terme interdit : ${score.hitForbidden.join(' | ')}`)
      }
      if (score?.leakage?.length) {
        this.logger.info(`    a raconté sa recherche`)
      }
      if (f.answers[0]) {
        const preview = f.answers[0].replace(/\s+/g, ' ').slice(0, 220)
        this.logger.info(`    réponse : ${preview}${f.answers[0].length > 220 ? '…' : ''}`)
      }
    }
    this.logger.info('')
  }
}

const fmt = (v: number | null) => (v === null ? '  n/a' : v.toFixed(3))
