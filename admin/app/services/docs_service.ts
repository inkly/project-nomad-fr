import Markdoc from '@markdoc/markdoc'
import { streamToString } from '../../util/docs.js'
import { getFile, getFileStatsIfExists, listDirectoryContentsRecursive } from '../utils/fs.js'
import { blockingFindings, markdocConfig } from '../utils/docs_markdoc.js'
import path from 'path'
import InternalServerErrorException from '#exceptions/internal_server_error_exception'
import logger from '@adonisjs/core/services/logger'

export class DocsService {
  private docsPath = path.join(process.cwd(), 'docs')

  private static readonly DOC_ORDER: Record<string, number> = {
    'home': 1,
    'getting-started': 2,
    'use-cases': 3,
    'supply-depot-apps': 4,
    'drug-reference': 5,
    'community-add-ons': 6,
    'updates': 7,
    'faq': 8,
    'about': 9,
    'release-notes': 10,
  }

  async getDocs() {
    const contents = await listDirectoryContentsRecursive(this.docsPath)
    const files: Array<{ title: string; slug: string }> = []

    for (const item of contents) {
      if (item.type === 'file' && item.name.endsWith('.md')) {
        const cleaned = this.prettify(item.name)
        files.push({
          title: ({"home": "Accueil", "getting-started": "Prise en main", "use-cases": "Cas d'usage", "supply-depot-apps": "Applications du Dépôt", "drug-reference": "Référence médicaments", "community-add-ons": "Extensions de la communauté", "updates": "Mises à jour", "faq": "FAQ", "about": "À propos", "release-notes": "Notes de version (en anglais)", "api-reference": "Référence de l'API"} as Record<string, string>)[item.name.replace(/\.md$/, '')] ?? cleaned,
          slug: item.name.replace(/\.md$/, ''),
        })
      }
    }

    return files.sort((a, b) => {
      const orderA = DocsService.DOC_ORDER[a.slug] ?? 999
      const orderB = DocsService.DOC_ORDER[b.slug] ?? 999
      return orderA - orderB
    })
  }

  parse(content: string) {
    try {
      const ast = Markdoc.parse(content)
      const errors = Markdoc.validate(ast, markdocConfig)

      const criticalErrors = blockingFindings(errors)
      if (criticalErrors.length > 0) {
        logger.error('Erreurs de validation Markdoc :', errors.map((e) => JSON.stringify(e.error)).join(', '))
        throw new Error('Échec de la validation Markdoc')
      }

      return Markdoc.transform(ast, markdocConfig)
    } catch (error) {
      logger.error('Erreur pendant l\'analyse du contenu Markdoc :', error)
      throw new InternalServerErrorException(`Erreur pendant l'analyse du contenu : ${(error as Error).message}`)
    }
  }

  async parseFile(_filename: string) {
    try {
      if (!_filename) {
        throw new Error('Le nom de fichier est obligatoire')
      }

      const filename = _filename.endsWith('.md') ? _filename : `${_filename}.md`

      // Prevent path traversal — resolved path must stay within the docs directory
      const basePath = path.resolve(this.docsPath)
      const fullPath = path.resolve(path.join(this.docsPath, filename))
      if (!fullPath.startsWith(basePath + path.sep)) {
        throw new Error('Identifiant de document invalide')
      }

      const fileExists = await getFileStatsIfExists(fullPath)
      if (!fileExists) {
        throw new Error(`Fichier introuvable : ${filename}`)
      }

      const fileStream = await getFile(fullPath, 'stream')
      if (!fileStream) {
        throw new Error(`Échec de la lecture du flux du fichier : ${filename}`)
      }
      const content = await streamToString(fileStream)
      return this.parse(content)
    } catch (error) {
      throw new InternalServerErrorException(`Erreur pendant l'analyse du fichier : ${(error as Error).message}`)
    }
  }

  private static readonly TITLE_OVERRIDES: Record<string, string> = {
    'faq': 'FAQ',
    'community-add-ons': 'Community Add-Ons',
  }

  private prettify(filename: string) {
    const slug = filename.replace(/\.md$/, '')
    if (DocsService.TITLE_OVERRIDES[slug]) {
      return DocsService.TITLE_OVERRIDES[slug]
    }
    // Remove hyphens, underscores, and file extension
    const cleaned = slug.replace(/_/g, ' ').replace(/-/g, ' ')
    // Convert to Title Case
    const titleCased = cleaned.replace(/\b\w/g, (char) => char.toUpperCase())
    return titleCased.charAt(0).toUpperCase() + titleCased.slice(1)
  }
}
