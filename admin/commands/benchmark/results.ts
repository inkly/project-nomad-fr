import { BaseCommand, flags } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'

export default class BenchmarkResults extends BaseCommand {
  static commandName = 'benchmark:results'
  static description = 'Affiche les résultats de benchmark'

  @flags.boolean({ description: 'Affiche seulement le dernier résultat', alias: 'l' })
  declare latest: boolean

  @flags.string({ description: 'Format de sortie (table, json)', default: 'table' })
  declare format: string

  @flags.string({ description: 'Affiche un benchmark précis par son identifiant', alias: 'i' })
  declare id: string

  static options: CommandOptions = {
    startApp: true,
  }

  async run() {
    const { DockerService } = await import('#services/docker_service')
    const { BenchmarkService } = await import('#services/benchmark_service')
    const dockerService = new DockerService()
    const benchmarkService = new BenchmarkService(dockerService)

    try {
      let results

      if (this.id) {
        const result = await benchmarkService.getResultById(this.id)
        results = result ? [result] : []
      } else if (this.latest) {
        const result = await benchmarkService.getLatestResult()
        results = result ? [result] : []
      } else {
        results = await benchmarkService.getAllResults()
      }

      if (results.length === 0) {
        this.logger.info('Aucun résultat de benchmark trouvé.')
        this.logger.info('Lancez "node ace benchmark:run" pour créer un benchmark.')
        return
      }

      if (this.format === 'json') {
        console.log(JSON.stringify(results, null, 2))
        return
      }

      // Table format
      for (const result of results) {
        this.logger.info('')
        this.logger.info(`=== Test de performance ${result.benchmark_id} ===`)
        this.logger.info(`Type: ${result.benchmark_type}`)
        this.logger.info(`Date: ${result.created_at}`)
        this.logger.info('')

        this.logger.info('Matériel :')
        this.logger.info(`  CPU: ${result.cpu_model}`)
        this.logger.info(`  Cœurs : ${result.cpu_cores} physiques, ${result.cpu_threads} threads`)
        this.logger.info(`  RAM: ${Math.round(result.ram_bytes / (1024 * 1024 * 1024))} GB`)
        this.logger.info(`  Disque : ${result.disk_type}`)
        if (result.gpu_model) {
          this.logger.info(`  GPU: ${result.gpu_model}`)
        }
        this.logger.info('')

        this.logger.info('Scores :')
        this.logger.info(`  CPU: ${result.cpu_score.toFixed(2)}`)
        this.logger.info(`  Mémoire : ${result.memory_score.toFixed(2)}`)
        this.logger.info(`  Lecture disque : ${result.disk_read_score.toFixed(2)}`)
        this.logger.info(`  Écriture disque : ${result.disk_write_score.toFixed(2)}`)

        if (result.ai_tokens_per_second) {
          this.logger.info(`  IA, jetons/s : ${result.ai_tokens_per_second.toFixed(2)}`)
          this.logger.info(`  IA, délai du premier jeton : ${result.ai_time_to_first_token?.toFixed(2)} ms`)
        }
        this.logger.info('')

        this.logger.info(`Score NOMAD : ${result.nomad_score.toFixed(2)} / 100`)

        if (result.submitted_to_repository) {
          this.logger.info(`Envoyé : oui (${result.repository_id})`)
        } else {
          this.logger.info('Envoyé : non')
        }
        this.logger.info('')
      }

      this.logger.info(`Nombre de résultats : ${results.length}`)

    } catch (error) {
      this.logger.error(`Échec de la récupération des résultats : ${error.message}`)
      this.exitCode = 1
    }
  }
}
