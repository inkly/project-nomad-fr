import { BaseCommand, flags } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'

export default class BenchmarkSubmit extends BaseCommand {
  static commandName = 'benchmark:submit'
  static description = 'Envoie les résultats de benchmark au dépôt de la communauté'

  @flags.string({ description: 'Identifiant du benchmark à envoyer (le dernier par défaut)', alias: 'i' })
  declare benchmarkId: string

  @flags.boolean({ description: 'Ne demande pas de confirmation', alias: 'y' })
  declare yes: boolean

  static options: CommandOptions = {
    startApp: true,
  }

  async run() {
    const { DockerService } = await import('#services/docker_service')
    const { BenchmarkService } = await import('#services/benchmark_service')
    const dockerService = new DockerService()
    const benchmarkService = new BenchmarkService(dockerService)

    try {
      // Get the result to submit
      const result = this.benchmarkId
        ? await benchmarkService.getResultById(this.benchmarkId)
        : await benchmarkService.getLatestResult()

      if (!result) {
        this.logger.error('Aucun résultat de benchmark trouvé.')
        this.logger.info('Lancez d\'abord "node ace benchmark:run" pour créer un benchmark.')
        this.exitCode = 1
        return
      }

      if (result.submitted_to_repository) {
        this.logger.warning(`Le benchmark ${result.benchmark_id} a déjà été envoyé.`)
        this.logger.info(`Identifiant dans le dépôt : ${result.repository_id}`)
        return
      }

      // Show what will be submitted
      this.logger.info('')
      this.logger.info('=== Données qui seront envoyées ===')
      this.logger.info('')
      this.logger.info('Matériel :')
      this.logger.info(`  Modèle de CPU : ${result.cpu_model}`)
      this.logger.info(`  Cœurs CPU : ${result.cpu_cores}`)
      this.logger.info(`  Threads CPU : ${result.cpu_threads}`)
      this.logger.info(`  RAM: ${Math.round(result.ram_bytes / (1024 * 1024 * 1024))} GB`)
      this.logger.info(`  Type de disque : ${result.disk_type}`)
      if (result.gpu_model) {
        this.logger.info(`  GPU: ${result.gpu_model}`)
      }
      this.logger.info('')
      this.logger.info('Scores :')
      this.logger.info(`  Score CPU : ${result.cpu_score.toFixed(2)}`)
      this.logger.info(`  Score mémoire : ${result.memory_score.toFixed(2)}`)
      this.logger.info(`  Lecture disque : ${result.disk_read_score.toFixed(2)}`)
      this.logger.info(`  Écriture disque : ${result.disk_write_score.toFixed(2)}`)
      if (result.ai_tokens_per_second) {
        this.logger.info(`  IA, jetons/s : ${result.ai_tokens_per_second.toFixed(2)}`)
        this.logger.info(`  IA, délai du premier jeton : ${result.ai_time_to_first_token?.toFixed(2)} ms`)
      }
      this.logger.info(`  Score NOMAD : ${result.nomad_score.toFixed(2)}`)
      this.logger.info('')
      this.logger.info('Confidentialité :')
      this.logger.info('  - Seules les informations ci-dessus seront envoyées')
      this.logger.info('  - Aucune adresse IP, aucun nom d\'hôte, aucune donnée personnelle n\'est collecté')
      this.logger.info('  - Les envois sont totalement anonymes')
      this.logger.info('')

      // Confirm submission
      if (!this.yes) {
        const confirm = await this.prompt.confirm(
          'Voulez-vous envoyer ce benchmark au dépôt de la communauté ?'
        )
        if (!confirm) {
          this.logger.info('Envoi annulé.')
          return
        }
      }

      // Submit
      this.logger.info('Envoi du benchmark...')
      const submitResult = await benchmarkService.submitToRepository(result.benchmark_id)

      this.logger.success('Benchmark envoyé !')
      this.logger.info('')
      this.logger.info(`Identifiant dans le dépôt : ${submitResult.repository_id}`)
      this.logger.info(`Votre centile : ${submitResult.percentile}%`)
      this.logger.info('')
      this.logger.info('Merci de contribuer à la communauté NOMAD !')

    } catch (error) {
      this.logger.error(`Échec de l'envoi : ${error.message}`)
      this.exitCode = 1
    }
  }
}
