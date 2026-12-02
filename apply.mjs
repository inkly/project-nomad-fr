// Applique la couche française sur les sources d'origine, sans jamais les modifier dans git.
//   node apply.mjs --src <amont>            traduit la copie de travail en place (CI / build d'image)
//   node apply.mjs --src <amont> --check    n'écrit rien ; sort en erreur si une traduction ne correspond plus à l'amont
//   node apply.mjs --src <amont> --todo     comme --check, et liste les textes anglais pas encore traduits
//   node apply.mjs --src <amont> --lock     enregistre l'empreinte amont des fichiers de overlay/ (après les avoir retraduits)
//   node apply.mjs --src <amont> --extract <dossier…>   tous les textes candidats non traduits, en JSON
//
// Trois mécanismes :
//   strings/<chemin>.json  { "texte anglais": "texte français" } pour un fichier .ts/.tsx.
//                          Gabarit `a ${x} b` : clé "a {0} b", la traduction peut réordonner {0}, {1}…
//                          Clé "@contexte texte" (ex. "@jsxexpr stop") : ne vise que ce contexte,
//                          quand le même mot sert aussi de valeur technique dans le fichier.
//   overlay/<chemin>       version française complète d'un fichier (doc, script, catalogue).
//   scripts.json           { files, messages } messages affichés par les scripts shell (echo, printf, read).
//   replace.json           [{ files, from, to }] remplacements littéraux (dépôt, images, langue par défaut).
import { createRequire } from 'node:module'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const layer = path.dirname(fileURLToPath(import.meta.url))
const ts = createRequire(import.meta.url)('typescript')
const args = process.argv.slice(2)
// --src <dossier> : copie de travail du projet d'origine (par défaut ./upstream)
const srcAt = args.indexOf('--src')
const root = path.resolve(srcAt >= 0 ? args.splice(srcAt, 2)[1] : path.join(layer, 'upstream'))
if (!args.includes('--selftest') && !fs.existsSync(path.join(root, 'admin/package.json'))) {
  console.error(`Sources d'origine introuvables dans ${root} (utiliser --src <dossier>)`)
  process.exit(1)
}
const todo = args.includes('--todo')
const check = todo || args.includes('--check') || args.includes('--risky')
const stringsDir = path.join(layer, 'strings')
const overlayDir = path.join(layer, 'overlay')
const lockFile = path.join(layer, 'overlay.lock.json')
const marker = path.join(root, '.fr-applied')
const TODO_DIRS = ['admin/inertia', 'admin/app/controllers']

const norm = (s) => s.replace(/\s+/g, ' ').trim()
const posix = (p) => p.replace(/\\/g, '/')
const looksLikeText = (s) => /^[A-Z].*[a-z]/.test(s) && /[a-z] [A-Za-z]/.test(s)
const sha = (buf) => createHash('sha256').update(buf).digest('hex')
// Le texte traduit garde les espaces de bord de l'original ("foo " reste suivi d'une espace).
const edges = (raw) => raw.match(/^(\s*)[\s\S]*?(\s*)$/).slice(1)

// Où le texte apparaît : sert aux clés "@contexte" et à écarter ce qui est de la logique.
function hint(node) {
  if (ts.isJsxText(node)) return 'jsx'
  for (let p = node.parent, n = node; p; n = p, p = p.parent) {
    if (ts.isJsxAttribute(p)) return 'attr:' + p.name.getText()
    if (ts.isPropertyAssignment(p)) return 'prop:' + p.name.getText()
    if (ts.isCallExpression(p) && p.expression !== n) return 'call:' + p.expression.getText().slice(0, 40)
    if (ts.isNewExpression(p)) return 'new:' + p.expression.getText()
    if (ts.isJsxExpression(p)) return 'jsxexpr'
    if (ts.isBinaryExpression(p) && /^[!=]==?$/.test(p.operatorToken.getText())) return 'compare'
    if (ts.isCaseClause(p)) return 'case'
    if (ts.isVariableDeclaration(p)) return 'var:' + p.name.getText().slice(0, 30)
    if (ts.isReturnStatement(p)) return 'return'
    if (ts.isBlock(p)) break
  }
  return 'other'
}

function translateSource(file, src, dict) {
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const used = new Set()
  const candidates = []
  const risky = new Set()
  const lookup = (node, key) => {
    const h = hint(node)
    const ctx = `@${h} ${key}`
    if (Object.hasOwn(dict, ctx)) return used.add(ctx), dict[ctx]
    // Une comparaison ou un `case` est de la logique : seule une clé "@contexte" peut y toucher.
    const logic = h === 'compare' || h === 'case'
    if (Object.hasOwn(dict, key)) {
      // Un mot seul traduit hors affichage direct, ou aussi comparé ailleurs, peut être une valeur technique.
      if (logic || (!/\s/.test(key) && !/^(jsx$|attr:|prop:)/.test(h))) risky.add(`${key} [${h}]`)
      if (!logic) return used.add(key), dict[key]
    }
    if (/[A-Za-z]{2,}/.test(key)) candidates.push([key, h])
  }
  const literal = (q, text) => {
    const esc = text.replace(/\\/g, '\\\\').replaceAll(q, '\\' + q).replace(/\n/g, '\\n')
    return q + (q === '`' ? esc.replace(/\$\{/g, '\\${') : esc) + q
  }
  // Renvoie le texte source de `node`, traduit.
  const render = (node) => {
    const start = node.getStart()
    const plain = () => {
      let out = ''
      let pos = start
      ts.forEachChild(node, (child) => {
        // Le texte JSX commence à son « full start » : ses espaces de tête en font partie.
        const from = ts.isJsxText(child) ? child.getFullStart() : child.getStart()
        out += src.slice(pos, from) + render(child)
        pos = child.getEnd()
      })
      return out + src.slice(pos, node.getEnd())
    }
    // Jamais du texte affiché : chemins d'import, types littéraux.
    if (ts.isImportDeclaration(node) || ts.isLiteralTypeNode(node)) return src.slice(start, node.getEnd())
    if (ts.isJsxText(node)) {
      const raw = node.getFullText()
      const fr = lookup(node, norm(raw))
      if (fr === undefined) return raw
      if (/[{}<>]/.test(fr)) throw new Error(`${file}: « ${fr} » contient { } < > interdits dans du texte JSX`)
      const [lead, trail] = edges(raw)
      return lead + fr + trail
    }
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      const isKey = ts.isPropertyAssignment(node.parent) && node.parent.name === node
      const fr = isKey ? undefined : lookup(node, norm(node.text))
      if (fr === undefined) return src.slice(start, node.getEnd())
      const [lead, trail] = edges(node.text)
      let q = src[start]
      if (!ts.isJsxAttribute(node.parent)) return literal(q, lead + fr + trail)
      // Les attributs JSX n'ont pas d'échappement : on change de guillemet si besoin.
      if (fr.includes(q)) q = q === '"' ? "'" : '"'
      if (fr.includes(q)) throw new Error(`${file}: « ${fr} » mélange ' et " dans un attribut JSX`)
      return q + lead + fr + trail + q
    }
    if (ts.isTemplateExpression(node) && !ts.isTaggedTemplateExpression(node.parent)) {
      const raw = node.head.text + node.templateSpans.map((s, i) => `{${i}}` + s.literal.text).join('')
      const fr = lookup(node, norm(raw))
      if (fr !== undefined) {
        const exprs = node.templateSpans.map((s) => render(s.expression))
        const [lead, trail] = edges(raw)
        const body = (lead + fr + trail)
          .replace(/\\/g, '\\\\')
          .replace(/`/g, '\\`')
          .replace(/\$\{/g, '\\${')
          .replace(/\n/g, '\\n')
          .replace(/\{(\d+)\}/g, (_, i) => {
            if (!(i in exprs)) throw new Error(`${file}: {${i}} n'existe pas dans « ${raw} »`)
            return '${' + exprs[i] + '}'
          })
        return '`' + body + '`'
      }
    }
    return plain()
  }
  const out = src.slice(0, sf.getStart()) + render(sf)
  const stale = Object.keys(dict).filter((k) => !used.has(k))
  return { out, stale, candidates, risky: [...risky] }
}

function walk(dir, keep) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name)
    return e.isDirectory() ? walk(p, keep) : keep(p) ? [p] : []
  })
}
const isSource = (p) => /\.tsx?$/.test(p) && !p.endsWith('.d.ts')
const readDict = (rel) => {
  const f = path.join(stringsDir, rel + '.json')
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {}
}

// Scripts shell : remplace les messages sur les seules lignes qui affichent ou journalisent (echo, printf, read, log, write_status), hors commentaires.
// Une traduction ne peut ajouter ni guillemet, ni $, ni \, ni ` : elle se retrouverait interprétée par le shell.
function translateShell(src, messages, used) {
  const keys = Object.keys(messages).sort((a, b) => b.length - a.length)
  const count = (s, c) => s.split(c).length - 1
  for (const k of keys) {
    for (const c of ['"', '$', '\\', '`']) if (count(k, c) !== count(messages[k], c)) throw new Error(`scripts.json: « ${messages[k]} » change le nombre de ${c}`)
    if (count(messages[k], "'") > count(k, "'")) throw new Error(`scripts.json: « ${messages[k]} » ajoute une apostrophe droite (utiliser ’)`)
  }
  return src.split('\n').map((line) => {
    if (/^\s*#/.test(line) || !/\b(echo|printf|read|log|write_status)\b/.test(line)) return line
    for (const k of keys) if (line.includes(k)) (line = line.replaceAll(k, messages[k])), used.add(k)
    return line
  }).join('\n')
}

// Notes de version : traduites entrée par entrée, pour qu'une nouvelle version d'origine apparaisse aussitôt
// (ses entrées restent en anglais tant qu'elles ne sont pas dans notes.json) au lieu d'être masquée.
const MONTHS = { January: 'janvier', February: 'février', March: 'mars', April: 'avril', May: 'mai', June: 'juin', July: 'juillet', August: 'août', September: 'septembre', October: 'octobre', November: 'novembre', December: 'décembre' }
const THANKS = [[' and ', ' et '], ['for the contribution', 'pour la contribution'], ['for the fix', 'pour le correctif'], ['for the bug report', 'pour le signalement'], ['for the recommendation', 'pour la recommandation'], ['for the suggestion', 'pour la suggestion'], ['for the find', 'pour la trouvaille']]
const BULLET = /^(\s*[-*] )(?:\*\*([^*]+)\*\*(:?) ?)?(.*?)((?: \(#[\d, #]+\))?)(\.?)((?: Thanks [^!]*!)?)\s*$/
function translateNotes(src, { lines, headings, areas, texts }, used, missing) {
  return src.split('\n').map((raw) => {
    const line = raw.replace(/\r$/, '')
    const cr = raw.length > line.length ? '\r' : ''
    if (Object.hasOwn(lines, line.trim())) return lines[line.trim()] + cr
    if (/^## Version /.test(line)) return line.replace(/([A-Z][a-z]+) (\d{1,2}), (\d{4})/g, (m, mo, d, y) => (MONTHS[mo] ? `${d === '1' ? '1er' : d} ${MONTHS[mo]} ${y}` : m)) + cr
    const h = line.match(/^(### (?:[^A-Za-z]+ )?)([A-Za-z ]+?)\s*$/)
    if (h) return (Object.hasOwn(headings, h[2]) ? h[1] + headings[h[2]] : line) + cr
    const b = line.match(BULLET)
    if (!b || !b[4]) return raw
    const [, lead, area, colon, text, refs, dot, thanks] = b
    if (!Object.hasOwn(texts, text)) {
      if (/[A-Za-z]{3,} [a-z]{2,}/.test(text)) missing.push(text)
      return raw
    }
    used.add(text)
    let out = lead
    if (area) {
      const name = area.replace(/:$/, '')
      out += `**${areas[name] ?? name}**${colon || area.endsWith(':') ? ' :' : ''} `
    }
    out += texts[text] + refs + dot
    if (thanks) out += THANKS.reduce((t, [en, fr]) => t.replaceAll(en, fr), thanks.replace(' Thanks ', ' Merci à ').replace(/!$/, ' !'))
    return out + cr
  }).join('\n')
}

// node apply.mjs --selftest : vérifie le réécrivain sur des cas types.
if (args.includes('--selftest')) {
  const t = (src, dict, want) => {
    const { out, stale } = translateSource('t.tsx', src, dict)
    if (out !== want || stale.length) throw new Error(`selftest:\n  ${src}\n  obtenu  ${out}\n  attendu ${want}\n  périmé  ${stale}`)
  }
  t('const a = <p>\n  Save it\n</p>', { 'Save it': 'Enregistrer' }, 'const a = <p>\n  Enregistrer\n</p>')
  t(`const a = <X title="Close">ok</X>`, { Close: `L'arrêt` }, `const a = <X title="L'arrêt">ok</X>`)
  t(`const a = <X title='Go'/>`, { Go: `C'est parti` }, `const a = <X title="C'est parti"/>`)
  t("f(`Found ${n} new ${n === 1 ? 'book' : 'books'}.`)", { 'Found {0} new {1}.': '{1} en plus : {0}.', book: 'livre', books: 'livres' }, "f(`${n === 1 ? 'livre' : 'livres'} en plus : ${n}.`)")
  t("if (s === 'Manual') show('Manual')", { Manual: 'Manuel' }, "if (s === 'Manual') show('Manuel')")
  t("if (s === 'Manual') show('Manual')", { '@compare Manual': 'Manuel', Manual: 'Manuel' }, "if (s === 'Manuel') show('Manuel')")
  t("const a = b ? <i>{c ? 'stop' : 'go'}</i> : act('stop')", { '@jsxexpr stop': 'arrêter' }, "const a = b ? <i>{c ? 'arrêter' : 'go'}</i> : act('stop')")
  t(`say('and ' + x, 'Its on')`, { and: 'et', 'Its on': "C'est bon" }, `say('et ' + x, 'C\\'est bon')`)
  t("import a from 'Save'\nconst o = { 'Save': 1 }\ntype T = 'Save'\nlog('Save')", { Save: 'x' }, "import a from 'Save'\nconst o = { 'Save': 1 }\ntype T = 'Save'\nlog('x')")
  const shIn = ['# echo "Its done"', "x='Its done'", 'echo -e "${G}# Its done for $x.\\\\n"']
  const sh = translateShell(shIn.join('\n'), { 'Its done': 'C’est fini' }, new Set())
  if (sh !== [shIn[0], shIn[1], shIn[2].replace('Its done', 'C’est fini')].join('\n')) throw new Error('selftest shell: ' + sh)
  for (const bad of ["C'est", 'a "b"', 'prix $x']) {
    let ok = false
    try { translateShell('echo "x"', { x: bad }, new Set()) } catch { ok = true }
    if (!ok) throw new Error('selftest shell: traduction dangereuse acceptée : ' + bad)
  }
  const notesCfg = { lines: { '# Release Notes': '# Notes de version' }, headings: { 'Bug Fixes': 'Corrections' }, areas: { Maps: 'Cartes' }, texts: { 'fix the pin': 'corrige le repère', 'Added x': 'Ajout de x' } }
  const notesIn = ['# Release Notes', '## Version 1.2.0 - March 1, 2026', '### 🐛 Bug Fixes', '- **Maps**: fix the pin (#12, #13). Thanks @a and @b for the contribution!', '- **Maps:** Added x. Thanks @c-d[bot]!', '- **Maps**: brand new entry (#14). Thanks @a for the fix!', '---']
  const notesWant = ['# Notes de version', '## Version 1.2.0 - 1er mars 2026', '### 🐛 Corrections', '- **Cartes** : corrige le repère (#12, #13). Merci à @a et @b pour la contribution !', '- **Cartes** : Ajout de x. Merci à @c-d[bot] !', notesIn[5], '---']
  const notesMissing = []
  const notesOut = translateNotes(notesIn.join('\n'), notesCfg, new Set(), notesMissing)
  if (notesOut !== notesWant.join('\n') || notesMissing.join() !== 'brand new entry') throw new Error('selftest notes:\n' + notesOut + '\n' + notesMissing)
  console.log('selftest OK')
  process.exit(0)
}

if (args.includes('--extract')) {
  const out = {}
  for (const dir of args.slice(args.indexOf('--extract') + 1)) {
    for (const f of walk(path.join(root, dir), isSource)) {
      const rel = posix(path.relative(root, f))
      const { candidates } = translateSource(rel, fs.readFileSync(f, 'utf8'), readDict(rel))
      if (candidates.length) out[rel] = candidates
    }
  }
  console.log(JSON.stringify(out))
  process.exit(0)
}

const overlays = walk(overlayDir, () => true).map((f) => posix(path.relative(overlayDir, f)))
const lock = fs.existsSync(lockFile) ? JSON.parse(fs.readFileSync(lockFile, 'utf8')) : {}
// Fins de ligne normalisées : une copie Windows (CRLF) et la CI (LF) donnent la même empreinte.
const upstreamSha = (rel) =>
  fs.existsSync(path.join(root, rel)) ? sha(fs.readFileSync(path.join(root, rel), 'utf8').replace(/\r\n/g, '\n')) : null

if (args.includes('--lock')) {
  if (fs.existsSync(marker)) throw new Error('Arbre déjà traduit : les empreintes seraient celles du français.')
  const next = Object.fromEntries(overlays.sort().map((rel) => [rel, upstreamSha(rel)]))
  fs.writeFileSync(lockFile, JSON.stringify(next, null, 2) + '\n')
  console.log(`${overlays.length} empreinte(s) enregistrée(s)`)
  process.exit(0)
}

if (!check && fs.existsSync(marker)) {
  console.error('Déjà appliqué sur cet arbre. Repartir de sources propres : git checkout -- . && rm .fr-applied')
  process.exit(1)
}

let problems = 0
// Bloquant même hors --check : publier dans cet état casserait l'installation ou les mises à jour.
let blocking = 0
const problem = (msg, hard = false) => (console.error(msg), problems++, hard && blocking++)

// 1. Textes de l'interface et du serveur
let translated = 0
for (const dictFile of walk(stringsDir, (p) => p.endsWith('.json'))) {
  const rel = posix(path.relative(stringsDir, dictFile)).replace(/\.json$/, '')
  const target = path.join(root, rel)
  if (!fs.existsSync(target)) {
    problem(`DISPARU   ${rel} (fichier supprimé ou déplacé en amont)`)
    continue
  }
  const dict = JSON.parse(fs.readFileSync(dictFile, 'utf8'))
  const { out, stale, risky } = translateSource(rel, fs.readFileSync(target, 'utf8'), dict)
  if (args.includes('--risky')) for (const r of risky) console.log(`À VÉRIFIER ${rel}: ${r}`)
  for (const k of stale) problem(`PÉRIMÉ    ${rel}: « ${k.slice(0, 90)} » introuvable (texte modifié en amont)`)
  translated += Object.keys(dict).length - stale.length
  if (!check) fs.writeFileSync(target, out)
  // La construction de l'image régénère admin/app/data/<nom>.ts depuis collections/<nom>.json (npm run gen:curated-data) :
  // sans ce JSON traduit lui aussi, la traduction ci-dessus est écrasée.
  const curated = path.join(root, 'collections', path.basename(rel, '.ts') + '.json')
  if (rel.startsWith('admin/app/data/') && fs.existsSync(curated)) {
    try {
      const data = JSON.parse(out.slice(out.indexOf('{', out.indexOf(' = '))))
      if (!check) fs.writeFileSync(curated, JSON.stringify(data, null, 2) + '\n')
    } catch (e) {
      problem(`FORMAT    ${rel}: le module n'est plus du JSON pur, collections/${path.basename(curated)} resterait en anglais (${e.message.slice(0, 80)})`, true)
    }
  }
}

// 1 bis. Messages des scripts shell
const scriptsFile = path.join(layer, 'scripts.json')
if (fs.existsSync(scriptsFile)) {
  const { files, messages } = JSON.parse(fs.readFileSync(scriptsFile, 'utf8'))
  const used = new Set()
  for (const rel of files) {
    const target = path.join(root, rel)
    if (!fs.existsSync(target)) {
      problem(`DISPARU   ${rel} (fichier supprimé ou déplacé en amont)`)
      continue
    }
    const out = translateShell(fs.readFileSync(target, 'utf8'), messages, used)
    // Un script d'installation cassé est pire qu'un script en anglais : la syntaxe est revérifiée.
    const syntax = spawnSync('bash', ['-n'], { input: out.replace(/\r\n/g, '\n') })
    if (syntax.error) console.error(`bash introuvable : syntaxe de ${rel} non vérifiée`)
    else if (syntax.status !== 0) problem(`SYNTAXE   ${rel}: ${syntax.stderr.toString().trim().slice(0, 200)}`, true)
    if (!check) fs.writeFileSync(target, out)
  }
  for (const k of Object.keys(messages)) if (!used.has(k)) problem(`PÉRIMÉ    scripts.json: « ${k.slice(0, 90)} » introuvable (texte modifié en amont)`)
  translated += used.size
}

// 1 ter. Notes de version
const notesFile = path.join(layer, 'notes.json')
if (fs.existsSync(notesFile)) {
  const notes = JSON.parse(fs.readFileSync(notesFile, 'utf8'))
  const target = path.join(root, notes.file)
  if (!fs.existsSync(target)) problem(`DISPARU   ${notes.file} (fichier supprimé ou déplacé en amont)`)
  else {
    const used = new Set()
    const missing = []
    const out = translateNotes(fs.readFileSync(target, 'utf8'), notes, used, missing)
    for (const k of Object.keys(notes.texts)) if (!used.has(k)) problem(`PÉRIMÉ    notes.json: « ${k.slice(0, 90)} » introuvable (texte modifié en amont)`)
    if (missing.length) console.log(`Notes de version : ${missing.length} entrée(s) pas encore traduite(s), laissée(s) en anglais`)
    if (todo) for (const k of missing) console.log(`À TRADUIRE ${notes.file}: « ${k.slice(0, 110)} »`)
    translated += used.size
    if (!check) fs.writeFileSync(target, out)
  }
}

if (todo) {
  for (const dir of TODO_DIRS) {
    for (const f of walk(path.join(root, dir), isSource)) {
      const rel = posix(path.relative(root, f))
      const { candidates } = translateSource(rel, fs.readFileSync(f, 'utf8'), readDict(rel))
      const texts = new Set(candidates.filter(([k, h]) => h === 'jsx' || looksLikeText(k)).map(([k]) => k))
      for (const k of texts) console.log(`À TRADUIRE ${rel}: « ${k.slice(0, 110)} »`)
    }
  }
}

// 2. Fichiers remplacés en entier
// Un catalogue dont le format a changé en amont ne doit pas être écrasé par une traduction à l'ancien format.
const specVersion = (f) => (f.endsWith('.json') ? JSON.parse(fs.readFileSync(f, 'utf8')).spec_version : undefined)
for (const rel of overlays) {
  const current = upstreamSha(rel)
  if (current === null) problem(`DISPARU   ${rel} (fichier supprimé ou déplacé en amont)`, true)
  else if (specVersion(path.join(root, rel)) !== specVersion(path.join(overlayDir, rel)))
    problem(`FORMAT    ${rel}: spec_version amont ${specVersion(path.join(root, rel))} ≠ traduction ${specVersion(path.join(overlayDir, rel))}`, true)
  else if (lock[rel] !== current) problem(`MODIFIÉ   ${rel}: l'original a changé depuis sa traduction (retraduire, puis --lock)`)
  if (!check && current !== null) fs.copyFileSync(path.join(overlayDir, rel), path.join(root, rel))
}

// 2 bis. Fichiers ajoutés : ceux de ajouts/ n'existent pas dans le projet d'origine (ex. un dictionnaire français).
const addDir = path.join(layer, 'ajouts')
const additions = fs.existsSync(addDir) ? walk(addDir, () => true).map((f) => posix(path.relative(addDir, f))) : []
for (const rel of additions) {
  // Si le projet d'origine crée un jour un fichier du même nom, il n'est pas écrasé en silence.
  if (fs.existsSync(path.join(root, rel))) problem(`CONFLIT   ${rel}: ce fichier ajouté par la couche existe maintenant en amont`, true)
  else if (!check) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true })
    fs.copyFileSync(path.join(addDir, rel), path.join(root, rel))
  }
}

// 3. Remplacements littéraux
const replaceFile = path.join(layer, 'replace.json')
for (const { files, from, to } of fs.existsSync(replaceFile) ? JSON.parse(fs.readFileSync(replaceFile, 'utf8')) : []) {
  for (const rel of files) {
    const target = path.join(root, rel)
    // Un fichier sous overlay est déjà en français : son remplacement se vérifie sur l'overlay.
    const source = check && overlays.includes(rel) ? path.join(overlayDir, rel) : target
    const text = fs.existsSync(source) ? fs.readFileSync(source, 'utf8') : ''
    if (!text.includes(from)) problem(`INTROUVABLE ${rel}: « ${from} » (remplacement à revoir)`, true)
    else if (!check) fs.writeFileSync(target, text.replaceAll(from, to))
  }
}

if (!check) fs.writeFileSync(marker, new Date().toISOString() + '\n')
console.log(`${translated} textes ${check ? 'vérifiés' : 'traduits'}, ${overlays.length} fichier(s) remplacé(s), ${problems} problème(s)`)
process.exit((check && problems) || blocking ? 1 : 0)
