import { BaseCommand, flags } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'

export default class BenchmarkRun extends BaseCommand {
  static commandName = 'benchmark:run'
  static description = 'Lance les benchmarks système et/ou IA pour mesurer les performances du serveur'

  @flags.boolean({ description: 'Lance seulement les benchmarks système (processeur, mémoire, disque)', alias: 's' })
  declare systemOnly: boolean

  @flags.boolean({ description: 'Lance seulement le benchmark IA', alias: 'a' })
  declare aiOnly: boolean

  @flags.boolean({ description: 'Envoie les résultats au dépôt une fois terminé', alias: 'S' })
  declare submit: boolean

  static options: CommandOptions = {
    startApp: true,
  }

  async run() {
    const { DockerService } = await import('#services/docker_service')
    const { BenchmarkService } = await import('#services/benchmark_service')
    const dockerService = new DockerService()
    const benchmarkService = new BenchmarkService(dockerService)

    // Determine benchmark type
    let benchmarkType: 'full' | 'system' | 'ai' = 'full'
    if (this.systemOnly) {
      benchmarkType = 'system'
    } else if (this.aiOnly) {
      benchmarkType = 'ai'
    }

    this.logger.info(`Lancement du test de performance ${benchmarkType}...`)
    this.logger.info('')

    try {
      // Run the benchmark
      let result
      switch (benchmarkType) {
        case 'system':
          this.logger.info('Benchmarks système en cours (processeur, mémoire, disque)...')
          result = await benchmarkService.runSystemBenchmarks()
          break
        case 'ai':
          this.logger.info('Test de performance IA en cours...')
          result = await benchmarkService.runAIBenchmark()
          break
        default:
          this.logger.info('Série complète de benchmarks en cours...')
          result = await benchmarkService.runFullBenchmark()
      }

      // Display results
      this.logger.info('')
      this.logger.success('Benchmark terminé !')
      this.logger.info('')

      this.logger.info('=== Matériel ===')
      this.logger.info(`CPU: ${result.cpu_model}`)
      this.logger.info(`Cœurs : ${result.cpu_cores} physiques, ${result.cpu_threads} threads`)
      this.logger.info(`RAM: ${Math.round(result.ram_bytes / (1024 * 1024 * 1024))} GB`)
      this.logger.info(`Type de disque : ${result.disk_type}`)
      if (result.gpu_model) {
        this.logger.info(`GPU: ${result.gpu_model}`)
      }

      this.logger.info('')
      this.logger.info('=== Scores ===')
      this.logger.info(`Score CPU : ${result.cpu_score.toFixed(2)}`)
      this.logger.info(`Score mémoire : ${result.memory_score.toFixed(2)}`)
      this.logger.info(`Score lecture disque : ${result.disk_read_score.toFixed(2)}`)
      this.logger.info(`Score écriture disque : ${result.disk_write_score.toFixed(2)}`)

      if (result.ai_tokens_per_second) {
        this.logger.info(`IA, jetons/s : ${result.ai_tokens_per_second.toFixed(2)}`)
        this.logger.info(`Délai de l'IA avant le premier jeton : ${result.ai_time_to_first_token?.toFixed(2)} ms`)
        this.logger.info(`Modèle IA : ${result.ai_model_used}`)
      }

      this.logger.info('')
      this.logger.info(`Score NOMAD : ${result.nomad_score.toFixed(2)} / 100`)
      this.logger.info('')
      this.logger.info(`Identifiant du test : ${result.benchmark_id}`)

      // Submit if requested
      if (this.submit) {
        this.logger.info('')
        this.logger.info('Envoi des résultats au dépôt...')
        try {
          const submitResult = await benchmarkService.submitToRepository(result.benchmark_id)
          this.logger.success(`Résultats envoyés ! Identifiant dans le dépôt : ${submitResult.repository_id}`)
          this.logger.info(`Votre centile : ${submitResult.percentile}%`)
        } catch (error) {
          this.logger.error(`Échec de l'envoi : ${error.message}`)
        }
      }

    } catch (error) {
      this.logger.error(`Échec du benchmark : ${error.message}`)
      this.exitCode = 1
    }
  }
}
