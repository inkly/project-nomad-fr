"""Génère overlay/collections/maps.json à partir des cartes publiées dans project-nomad-fr-cartes.

  python cartes.py <tailles.json> <AAAA-MM>

tailles.json (attaché à chaque release « cartes-AAAA-MM ») donne la taille en octets de chaque fichier.
Le script refuse d'écrire un catalogue incomplet : chaque carte attendue doit y figurer.
"""
import json, sys

sizes = json.load(open(sys.argv[1], encoding='utf8'))
date = sys.argv[2]
base = f'https://github.com/inkly/project-nomad-fr-cartes/releases/download/cartes-{date}'
CATALOGUE = 'overlay/collections/maps.json'
# La version du format reste celle du catalogue en place : un changement en amont est signalé par apply.mjs (FORMAT).
spec = json.load(open(CATALOGUE, encoding='utf8'))['spec_version']

REGIONS = [
    ('auvergne-rhone-alpes', 'Auvergne-Rhône-Alpes'), ('bourgogne-franche-comte', 'Bourgogne-Franche-Comté'),
    ('bretagne', 'Bretagne'), ('centre-val-de-loire', 'Centre-Val de Loire'), ('corse', 'Corse'),
    ('grand-est', 'Grand Est'), ('hauts-de-france', 'Hauts-de-France'), ('ile-de-france', 'Île-de-France'),
    ('normandie', 'Normandie'), ('nouvelle-aquitaine', 'Nouvelle-Aquitaine'), ('occitanie', 'Occitanie'),
    ('pays-de-la-loire', 'Pays de la Loire'), ('provence-alpes-cote-d-azur', "Provence-Alpes-Côte d'Azur"),
]
OUTRE_MER = [
    ('guadeloupe', 'Guadeloupe', 'de la Guadeloupe'), ('martinique', 'Martinique', 'de la Martinique'),
    ('guyane', 'Guyane', 'de la Guyane'), ('la-reunion', 'La Réunion', 'de La Réunion'), ('mayotte', 'Mayotte', 'de Mayotte'),
    ('saint-pierre-et-miquelon', 'Saint-Pierre-et-Miquelon', 'de Saint-Pierre-et-Miquelon'),
    ('saint-barthelemy', 'Saint-Barthélemy', 'de Saint-Barthélemy'), ('saint-martin', 'Saint-Martin', 'de Saint-Martin'),
    ('wallis-et-futuna', 'Wallis-et-Futuna', 'de Wallis-et-Futuna'),
    ('polynesie-francaise', 'Polynésie française', 'de la Polynésie française'),
    ('nouvelle-caledonie', 'Nouvelle-Calédonie', 'de la Nouvelle-Calédonie'),
]
GRANDS = [
    ('allemagne', 'Allemagne', "Toute l'Allemagne, en six parties.", [
        ('allemagne-nord', 'Allemagne — Nord', 'Schleswig-Holstein, Hambourg, Basse-Saxe, Brême, Mecklembourg-Poméranie-Occidentale'),
        ('allemagne-est', 'Allemagne — Est', 'Berlin, Brandebourg, Saxe, Saxe-Anhalt, Thuringe'),
        ('allemagne-rhenanie-du-nord-westphalie', 'Allemagne — Rhénanie-du-Nord-Westphalie', 'Rhénanie-du-Nord-Westphalie'),
        ('allemagne-centre', 'Allemagne — Centre', 'Hesse, Rhénanie-Palatinat, Sarre'),
        ('allemagne-bade-wurtemberg', 'Allemagne — Bade-Wurtemberg', 'Bade-Wurtemberg'),
        ('allemagne-baviere', 'Allemagne — Bavière', 'Bavière'),
    ]),
    ('italie', 'Italie', "Toute l'Italie, en quatre parties.", [
        ('italie-nord-ouest', 'Italie — Nord-Ouest', "Vallée d'Aoste, Piémont, Ligurie, Lombardie"),
        ('italie-nord-est', 'Italie — Nord-Est', 'Trentin-Haut-Adige, Vénétie, Frioul-Vénétie Julienne, Émilie-Romagne'),
        ('italie-centre', 'Italie — Centre', 'Toscane, Ombrie, Marches, Latium'),
        ('italie-sud-et-iles', 'Italie — Sud et îles', 'Abruzzes, Molise, Campanie, Pouilles, Basilicate, Calabre, Sicile, Sardaigne'),
    ]),
    ('royaume-uni', 'Royaume-Uni', 'Tout le Royaume-Uni, en cinq parties.', [
        ('angleterre-nord', 'Angleterre — Nord', "Nord-Est, Nord-Ouest, Yorkshire-et-Humber"),
        ('angleterre-centre-et-est', 'Angleterre — Centre et Est', "Midlands de l'Est et de l'Ouest, Est de l'Angleterre"),
        ('angleterre-sud', 'Angleterre — Sud', 'Grand Londres, Sud-Est, Sud-Ouest'),
        ('ecosse', 'Écosse', 'Écosse'),
        ('pays-de-galles-et-irlande-du-nord', 'Pays de Galles et Irlande du Nord', 'Pays de Galles, Irlande du Nord'),
    ]),
    ('espagne', 'Espagne', "Toute l'Espagne, en quatre parties.", [
        ('espagne-nord', 'Espagne — Nord', 'Galice, Asturies, Cantabrie, Pays basque, Navarre, La Rioja, Aragon, Castille-et-León'),
        ('espagne-est', 'Espagne — Est', 'Catalogne, Communauté valencienne, Baléares, Murcie'),
        ('espagne-centre-et-sud', 'Espagne — Centre et Sud', 'Madrid, Castille-La Manche, Estrémadure, Andalousie, Ceuta, Melilla'),
        ('canaries', 'Espagne — Canaries', 'Îles Canaries'),
    ]),
]
PAYS = [
    ('belgique', 'Belgique', 'de la Belgique'), ('luxembourg', 'Luxembourg', 'du Luxembourg'),
    ('suisse', 'Suisse', 'de la Suisse'), ('autriche', 'Autriche', "de l'Autriche"),
    ('pays-bas', 'Pays-Bas', 'des Pays-Bas'), ('portugal', 'Portugal', 'du Portugal'),
    ('irlande', 'Irlande', "de l'Irlande"), ('andorre', 'Andorre', "d'Andorre"), ('monaco', 'Monaco', 'de Monaco'),
]


attendus = [i for i, *_ in REGIONS + OUTRE_MER + PAYS] + [i for g in GRANDS for i, *_ in g[3]]
manquants = [i for i in attendus if not isinstance(sizes.get(i), int) or sizes[i] <= 0]
if manquants:
    sys.exit(f'Catalogue non mis à jour : cartes absentes de la release cartes-{date} : {", ".join(manquants)}')


def res(id_, title, desc):
    return {'id': id_, 'version': date, 'title': title, 'description': desc,
            'url': f'{base}/{id_}_{date}.pmtiles', 'size_mb': max(1, round(sizes[id_] / 1048576))}


def col(slug, name, desc, resources):
    return {'name': name, 'slug': slug, 'description': desc, 'icon': 'IconMap', 'language': 'fr', 'resources': resources}


regions = [res(i, n, f'Carte détaillée de la région {n}.') for i, n in REGIONS]
collections = [col('france-metropolitaine', 'France métropolitaine',
                   'Les 13 régions de France métropolitaine, Corse comprise, au niveau de détail des rues.', regions)]
collections += [col(f'fr-{r["id"]}', r['title'], f'Carte détaillée de la région {r["title"]} uniquement.', [r])
                for r in regions]
om = [res(i, n, f'Carte détaillée {de}.') for i, n, de in OUTRE_MER]
collections.append(col('france-outre-mer', 'France d’outre-mer',
                       'Guadeloupe, Martinique, Guyane, La Réunion, Mayotte et six collectivités, au niveau de détail des rues.', om))
collections += [col(f'om-{r["id"]}', r['title'], r['description'].replace('.', ' uniquement.'), [r]) for r in om]
collections += [col(i, n, f'Carte détaillée {de}.', [res(i, n, f'Carte détaillée {de}.')]) for i, n, de in PAYS]

for slug, nom, desc, parties in GRANDS:
    rs = [res(i, t, f'Carte détaillée : {d}.') for i, t, d in parties]
    collections.append(col(slug, nom, desc, rs))
    collections += [col(f'{slug}-{r["id"]}' if not r['id'].startswith(slug) else r['id'], r['title'], r['description'].replace('.', ' uniquement.'), [r]) for r in rs]
print('grands pays :', {slug: round(sum(sizes[i] for i, *_ in parties) / 1e9, 2) for slug, _, _, parties in GRANDS}, 'Go')

out = {'spec_version': spec, 'collections': collections}
open(CATALOGUE, 'w', encoding='utf8', newline='\n').write(
    json.dumps(out, ensure_ascii=False, indent=2) + '\n')
print(len(collections), 'collections,', sum(len(c['resources']) for c in collections), 'entrées,',
      round(sum(sizes[i] for i, _ in REGIONS) / 1e9, 2), 'Go régions,',
      round(sum(sizes[i] for i, *_ in PAYS) / 1e9, 2), 'Go pays,',
      round(sum(sizes[i] for i, *_ in OUTRE_MER) / 1e9, 2), 'Go outre-mer')
