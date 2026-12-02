import { Archive, Entry } from '@openzim/libzim'
import * as cheerio from 'cheerio'
import { HTML_SELECTORS_TO_REMOVE, NON_CONTENT_HEADING_PATTERNS } from '../../constants/zim_extraction.js'
import { extractStructuredContent } from '../utils/zim_html.js'
import logger from '@adonisjs/core/services/logger'
import { ExtractZIMChunkingStrategy, ExtractZIMContentOptions, ZIMContentChunk, ZIMArchiveMetadata } from '../../types/zim.js'
import { randomUUID } from 'node:crypto'
import { access } from 'node:fs/promises'
import { isValidZimFile } from '../utils/fs.js'
import { hasResumeCursor, openZimBatchRange } from '../utils/zim_batch_resume.js'

// How often a legacy from-the-start scan yields so BullMQ can renew its lock.
// The seek path does not need this; the scan is only for jobs queued before a
// dirent cursor existed.
const LEGACY_SCAN_YIELD_EVERY = 2000

export class ZIMExtractionService {

    private extractArchiveMetadata(archive: Archive): ZIMArchiveMetadata {
        try {
            return {
                title: archive.getMetadata('Title') || archive.getMetadata('Name') || 'Unknown',
                creator: archive.getMetadata('Creator') || 'Unknown',
                publisher: archive.getMetadata('Publisher') || 'Unknown',
                date: archive.getMetadata('Date') || 'Unknown',
                language: archive.getMetadata('Language') || 'Unknown',
                description: archive.getMetadata('Description') || '',
            }
        } catch (error) {
            logger.warn('[ZIMExtractionService]: Impossible d\'extraire toutes les métadonnées, valeurs par défaut utilisées', error)
            return {
                title: 'Unknown',
                creator: 'Unknown',
                publisher: 'Unknown',
                date: 'Unknown',
                language: 'Unknown',
                description: '',
            }
        }
    }

    /**
     * Breaks out a ZIM file's entries into their structured content form
     * to facilitate better indexing and retrieval.
     * Returns enhanced chunks with full article context and metadata.
     * 
     * @param filePath - Path to the ZIM file
     * @param opts - Options including maxArticles, strategy, onProgress, startOffset, and batchSize
     */
    async extractZIMContent(
        filePath: string,
        opts: ExtractZIMContentOptions = {}
    ): Promise<{ chunks: ZIMContentChunk[]; totalArticles: number; articlesProcessed: number; resumeAtDirent?: number }> {
        try {
            logger.info(`[ZIMExtractionService]: Traitement du fichier ZIM : ${filePath}`)
            
            // defensive - check if file still exists before opening
            // could have been deleted by another process or batch
            try {
                await access(filePath)
            } catch (error) {
                logger.error(`[ZIMExtractionService]: Fichier ZIM inaccessible : ${filePath}`)
                throw new Error(`Fichier ZIM introuvable ou inaccessible : ${filePath}`)
            }

            // Validate ZIM magic number before opening with native library.
            // A corrupted file causes a native C++ abort that cannot be caught by JS.
            if (!(await isValidZimFile(filePath))) {
                throw new Error(`Fichier ZIM invalide ou corrompu : ${filePath}`)
            }

            const archive = new Archive(filePath)

            // Extract archive-level metadata once
            const archiveMetadata = this.extractArchiveMetadata(archive)
            logger.info(`[ZIMExtractionService]: Métadonnées de l'archive - Titre : ${archiveMetadata.title}, Langue : ${archiveMetadata.language}`)

            let articlesProcessed = 0
            let articlesSkipped = 0
            let legacyEntriesVisited = 0
            let direntsConsumed = 0
            const processedPaths = new Set<string>()
            const toReturn: ZIMContentChunk[] = []

            // resumeAtDirent seeks with iterByPath().offset(). startOffset recounts
            // from the first dirent and is only the fallback when no cursor was stored.
            const startOffset = opts.startOffset || 0
            const batchSize = opts.batchSize || (opts.maxArticles || Infinity)
            const resumeAtDirent = hasResumeCursor(opts.resumeAtDirent) ? opts.resumeAtDirent : undefined

            if (resumeAtDirent !== undefined) {
                logger.info(`[ZIMExtractionService]: Positionnement sur l'entrée de répertoire ${resumeAtDirent}`)
            } else if (startOffset > 0) {
                logger.warn(
                    `[ZIMExtractionService]: Le lot à la position ${startOffset} n'a pas de curseur d'entrée de répertoire ; lecture depuis le début de l'archive`
                )
            }

            const entries = openZimBatchRange(archive, resumeAtDirent)
            for (const entry of entries) {
                // Legacy recount. Yield periodically: this loop is synchronous
                // native calls, and a blocked event loop cannot renew the BullMQ lock.
                if (resumeAtDirent === undefined && articlesSkipped < startOffset) {
                    direntsConsumed++
                    legacyEntriesVisited++
                    if (legacyEntriesVisited % LEGACY_SCAN_YIELD_EVERY === 0) {
                        await new Promise((resolve) => setImmediate(resolve))
                    }
                    if (this.isArticleEntry(entry) && !processedPaths.has(entry.path)) {
                        articlesSkipped++
                    }
                    continue
                }

                if (articlesProcessed >= batchSize) {
                    break
                }

                direntsConsumed++

                if (!this.isArticleEntry(entry)) {
                    logger.debug(`[ZIMExtractionService]: Entrée ignorée (pas un article) : ${entry.path}`)
                    continue
                }

                if (processedPaths.has(entry.path)) {
                    logger.debug(`[ZIMExtractionService]: Entrée en double ignorée : ${entry.path}`)
                    continue
                }
                processedPaths.add(entry.path)

                const item = entry.item
                const blob = item.data
                const html = this.getCleanedHTMLString(blob.data)

                const strategy = opts.strategy || this.chooseChunkingStrategy(html);
                logger.debug(`[ZIMExtractionService]: Stratégie de découpage choisie pour ${entry.path} : ${strategy}`)

                // Generate a unique document ID. All chunks from same article will share it
                const documentId = randomUUID()
                const articleTitle = entry.title || entry.path

                let chunks: ZIMContentChunk[]

                if (strategy === 'structured') {
                    const structured = extractStructuredContent(html)
                    chunks = structured.sections.map(s => ({
                        text: s.text,
                        articleTitle,
                        articlePath: entry.path,
                        sectionTitle: s.heading,
                        fullTitle: `${articleTitle} - ${s.heading}`,
                        hierarchy: `${articleTitle} > ${s.heading}`,
                        sectionLevel: s.level,
                        documentId,
                        archiveMetadata,
                        strategy,
                    }))
                } else {
                    // Simple strategy - entire article as one chunk
                    const text = this.extractTextFromHTML(html) || ''
                    chunks = [{
                        text,
                        articleTitle,
                        articlePath: entry.path,
                        sectionTitle: articleTitle, // Same as article for simple strategy
                        fullTitle: articleTitle,
                        hierarchy: articleTitle,
                        documentId,
                        archiveMetadata,
                        strategy,
                    }]
                }

                logger.debug(`${chunks.length} segments extraits de l'article ${entry.path} avec la stratégie : ${strategy}`)

                const nonEmptyChunks = chunks.filter(c => c.text.trim().length > 0)
                logger.debug(`Après retrait des segments vides, il reste ${nonEmptyChunks.length} segments pour l'article : ${entry.path}`)
                toReturn.push(...nonEmptyChunks)
                articlesProcessed++

                if (opts.onProgress) {
                    opts.onProgress(articlesProcessed, archive.articleCount)
                }
            }

            logger.info(`[ZIMExtractionService]: Traitement du fichier ZIM terminé. Articles traités au total : ${articlesProcessed}`)
            logger.debug("Échantillon du contenu structuré final :", toReturn.slice(0, 3).map(c => ({
                articleTitle: c.articleTitle,
                sectionTitle: c.sectionTitle,
                hierarchy: c.hierarchy,
                textPreview: c.text.substring(0, 100)
            })))
            logger.debug("Nombre total de sections structurées extraites :", toReturn.length)
            const nextDirent = (resumeAtDirent ?? 0) + direntsConsumed
            return {
                chunks: toReturn,
                totalArticles: archive.articleCount,
                articlesProcessed,
                resumeAtDirent: nextDirent > 0 ? nextDirent : undefined,
            }
        } catch (error) {
            logger.error('Erreur pendant le traitement du fichier ZIM :', error)
            throw error
        }
    }

    private chooseChunkingStrategy(html: string, options = {
        forceStrategy: null as ExtractZIMChunkingStrategy | null,
    }): ExtractZIMChunkingStrategy {
        const {
            forceStrategy = null,
        } = options;

        if (forceStrategy) return forceStrategy;

        // Use a simple analysis to determin if the HTML has any meaningful structure
        // that we can leverage for better chunking. If not, we'll just chunk it as one big piece of text.
        return this.hasStructuredHeadings(html) ? 'structured' : 'simple';
    }

    private getCleanedHTMLString(buff: Buffer<ArrayBufferLike>): string {
        const rawString = buff.toString('utf-8');
        const $ = cheerio.load(rawString);

        HTML_SELECTORS_TO_REMOVE.forEach((selector) => {
            $(selector).remove()
        });

        return $.html();
    }

    private extractTextFromHTML(html: string): string | null {
        try {
            const $ = cheerio.load(html)

            // Search body first, then root if body is absent
            const text = $('body').length ? $('body').text() : $.root().text()

            return text.replace(/\s+/g, ' ').replace(/\n\s*\n/g, '\n').trim()
        } catch (error) {
            logger.error('Erreur pendant l\'extraction du texte du HTML :', error)
            return null
        }
    }

    private hasStructuredHeadings(html: string): boolean {
        const $ = cheerio.load(html);

        const headings = $('h2, h3').toArray();

        // Consider it structured if it has at least 2 headings to break content into meaningful sections
        if (headings.length < 2) return false;

        // Check that headings have substantial content between them
        let sectionsWithContent = 0;

        for (const heading of headings) {
            const $heading = $(heading);
            const headingText = $heading.text().trim();

            // Skip empty or very short headings, likely not meaningful
            if (headingText.length < 3) continue;

            // Skip common non-content headings
            if (NON_CONTENT_HEADING_PATTERNS.some(pattern => pattern.test(headingText))) {
                continue;
            }

            // Content until next heading
            let contentLength = 0;
            let $next = $heading.next();

            while ($next.length && !$next.is('h1, h2, h3, h4')) {
                contentLength += $next.text().trim().length;
                $next = $next.next();
            }

            // Consider it a real section if it has at least 100 chars of content
            if (contentLength >= 100) {
                sectionsWithContent++;
            }
        }

        // Require at least 2 sections with substantial content
        return sectionsWithContent >= 2;
    }

    private isArticleEntry(entry: Entry): boolean {
        try {
            if (entry.isRedirect) return false;

            const item = entry.item;
            const mimeType = item.mimetype;

            return mimeType === 'text/html' || mimeType === 'application/xhtml+xml';
        } catch {
            return false;
        }
    }
}