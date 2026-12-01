"""kiwix.py : fait suivre aux catalogues la dernière édition de chaque fichier Kiwix.

Kiwix publie ses fichiers sous un nom daté (wikipedia_fr_top_mini_2026-10.zim) et retire les anciennes éditions :
un lien resté sur une vieille date finit en erreur 404. Ce script relit les listes de download.kiwix.org et met à jour
l'adresse, la version et la taille dans overlay/collections/*.json, ainsi que le même nom de fichier dans replace.json
(Wikipédia de démarrage de la Bibliothèque).

  python kiwix.py            met à jour les fichiers ; code 1 si un fichier a disparu de chez Kiwix
  python kiwix.py --selftest
"""
import json, re, sys, urllib.request

CATALOGUES = ['overlay/collections/wikipedia.json', 'overlay/collections/kiwix-categories.json']
DATED = re.compile(r'^(https://download\.kiwix\.org/zim/[^/]+/)(.+)_(\d{4}-\d{2})\.zim$')
UA = {'User-Agent': 'catalogue-updater'}


def latest(listing, base):
    """Dernière édition AAAA-MM de `base` dans le HTML d'une liste de fichiers, ou None."""
    dates = re.findall(r'href="' + re.escape(base) + r'_(\d{4}-\d{2})\.zim"', listing)
    return max(dates) if dates else None


def selftest():
    html = '<a href="a_b_2026-07.zim">x</a> <a href="a_b_2026-10.zim">x</a> <a href="a_b_mini_2026-11.zim">x</a>'
    assert latest(html, 'a_b') == '2026-10', latest(html, 'a_b')
    assert latest(html, 'a_b_mini') == '2026-11'
    assert latest(html, 'absent') is None
    assert DATED.match('https://download.kiwix.org/zim/wikipedia/wikipedia_fr_top_mini_2026-10.zim').group(2) == 'wikipedia_fr_top_mini'
    print('selftest OK')


def resources(node):
    if isinstance(node, dict):
        if isinstance(node.get('url'), str) and DATED.match(node['url']):
            yield node
        for v in node.values():
            yield from resources(v)
    elif isinstance(node, list):
        for v in node:
            yield from resources(v)


def main():
    listings, renamed, gone = {}, {}, []
    for path in CATALOGUES:
        data = json.load(open(path, encoding='utf8'))
        for res in resources(data):
            folder, base, date = DATED.match(res['url']).groups()
            if folder not in listings:
                listings[folder] = urllib.request.urlopen(urllib.request.Request(folder, headers=UA), timeout=60).read().decode('utf8', 'replace')
            new = latest(listings[folder], base)
            if new is None:
                gone.append(res['url'])
            elif new > date:
                url = f'{folder}{base}_{new}.zim'
                head = urllib.request.urlopen(urllib.request.Request(url, headers=UA, method='HEAD'), timeout=60)
                renamed[f'{base}_{date}.zim'] = f'{base}_{new}.zim'
                res.update(url=url, version=new, size_mb=round(int(head.headers['Content-Length']) / 1048576))
        open(path, 'w', encoding='utf8', newline='\n').write(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    # Le Wikipédia de démarrage (replace.json) cite le même fichier que le catalogue : il suit le même renommage.
    rules = open('replace.json', encoding='utf8').read()
    for old, new in renamed.items():
        rules = rules.replace(old, new)
        print(f'- {old} -> {new}')
    open('replace.json', 'w', encoding='utf8', newline='\n').write(rules)
    print(f'{len(renamed)} fichier(s) Kiwix passé(s) à une édition plus récente.')
    if gone:
        sys.exit('Fichiers introuvables chez Kiwix (renommés ou retirés), à corriger à la main :\n  ' + '\n  '.join(gone))


if __name__ == '__main__':
    selftest() if '--selftest' in sys.argv else main()
