import logger from '@adonisjs/core/services/logger'
import type { ApplicationService } from '@adonisjs/core/types'

/**
 * Checks whether the installed kiwix container is still using the legacy glob-pattern
 * command (`*.zim --address=all`) and, if so, migrates it to library mode
 * (`--library /data/kiwix-library.xml --monitorLibrary --address=all`) automatically.
 *
 * This provider runs once on every admin startup. After migration the check is a no-op
 * (inspects the container and finds the new command).
 */
export default class KiwixMigrationProvider {
  constructor(protected app: ApplicationService) {}

  async boot() {
    // Only run in the web (HTTP server) environment — skip for ace commands and tests
    if (this.app.getEnvironment() !== 'web') return

    // Defer past synchronous boot so DB connections and all providers are fully ready
    setImmediate(async () => {
      try {
        const Service = (await import('#models/service')).default
        const { SERVICE_NAMES } = await import('../constants/service_names.js')
        const { DockerService } = await import('#services/docker_service')
        const { KiwixLibraryService } = await import('#services/kiwix_library_service')

        const kiwixService = await Service.query()
          .where('service_name', SERVICE_NAMES.KIWIX)
          .first()

        if (!kiwixService?.installed) {
          logger.info('[KiwixMigrationProvider] Kiwix n\'est pas installé — vérification de migration ignorée.')
          return
        }

        const dockerService = new DockerService()
        const isLegacy = await dockerService.isKiwixOnLegacyConfig()

        if (!isLegacy) {
          // Already in library mode. Make sure the library XML actually exists and
          // is parseable — if it was lost or corrupted outside the download flow,
          // rebuild it from disk so Kiwix isn't left serving an empty library.
          const rebuilt = await new KiwixLibraryService().ensureLibraryXmlHealthy()
          logger.info(
            rebuilt
              ? '[KiwixMigrationProvider] Fichier XML de bibliothèque Kiwix manquant ou invalide reconstruit au démarrage.'
              : '[KiwixMigrationProvider] Kiwix est déjà en mode bibliothèque — aucune migration nécessaire.'
          )
          return
        }

        logger.info('[KiwixMigrationProvider] Kiwix utilise l\'ancienne configuration — migration automatique vers le mode bibliothèque.')
        await dockerService.migrateKiwixToLibraryMode()
        logger.info('[KiwixMigrationProvider] Migration au démarrage terminée.')
      } catch (err: any) {
        logger.error(`[KiwixMigrationProvider] Échec de la migration au démarrage : ${err.message}`)
        // Non-fatal: the next affectContainer('restart') call will retry via the
        // intercept in DockerService.affectContainer().
      }
    })
  }
}
