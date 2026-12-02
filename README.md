# Project NOMAD — version française

Couche de traduction française de [Project NOMAD](https://github.com/Crosstalk-Solutions/project-nomad)
(Crosstalk Solutions, licence Apache 2.0). Projet non officiel, sans lien avec Crosstalk Solutions.

Ce dépôt ne contient **pas** le code de NOMAD : seulement ce qui le rend français. À chaque
nouvelle version d'origine, une tâche automatique récupère le code, applique cette couche,
puis publie l'image et la branche `dist`. Il n'y a donc jamais de fusion à faire à la main.

## Ce qui est traduit

- l'interface et les messages du serveur (`strings/`) ;
- la documentation intégrée, hors notes de version (`overlay/admin/docs/`) ;
- les fiches de situations et de remèdes de la référence médicaments (`strings/admin/app/data/`, recopiées dans `collections/*.json`
  d'où la construction de l'image les régénère) ;
- les contenus proposés par défaut : Wikipédia en français et catalogue Kiwix francophone (`overlay/collections/`) ;
- les cartes proposées : régions de France métropolitaine, outre-mer et pays voisins, hébergées dans
  [project-nomad-fr-cartes](https://github.com/inkly/project-nomad-fr-cartes) ; le catalogue (`overlay/collections/maps.json`) est régénéré
  chaque nuit par `cartes.py` quand une nouvelle release de cartes est complète (tâche « Mettre à jour le catalogue des cartes ») ;
- la référence médicaments : notices officielles françaises (ANSM) à la place des notices américaines, reconditionnées dans
  [project-nomad-fr-medicaments](https://github.com/inkly/project-nomad-fr-medicaments) (`replace.json`, termes de recherche
  par situation dans `strings/admin/app/data/conditions.ts.json`) ;
- les messages des scripts d'installation, de mise à jour, de démarrage, d'arrêt et de désinstallation (`scripts.json`) ;
- les notes de version, entrée par entrée (`notes.json`) : celles d'une nouvelle version restent en anglais tant qu'elles n'y sont pas ajoutées ;
- le Wikipédia de démarrage de la Bibliothèque : « Le meilleur de Wikipédia » en français (146 Mo) à la place du Wikipedia 100 anglais
  (`replace.json`) ;
- les liens Kiwix : chaque semaine, `kiwix.py` fait suivre aux catalogues et au Wikipédia de démarrage la dernière édition
  de chaque fichier, Kiwix retirant les anciennes (tâche « Mettre à jour les liens Kiwix ») ;
- les descriptions des modèles d'IA du catalogue (`ajouts/admin/constants/ollama_descriptions_fr.ts`, un fichier que la couche
  ajoute au lieu de le traduire ; un modèle qui n'y figure pas garde sa description anglaise) ;
- les réglages par défaut : bibliothèque Kiwix filtrée sur le français, dates au format français,
  assistant IA qui répond en français, mises à jour tirées de ce dépôt (`replace.json`).

Les journaux techniques, les messages d'erreur internes et les outils de développement en ligne de commande sont traduits aussi
(`strings/`, `scripts.json`). Quand le code compare un message d'erreur, le message et la comparaison sont traduits ensemble
(clés `@compare`, et `replace.json` pour les expressions régulières) : si l'un des deux change en amont, la tâche le signale.

## Installer

Une fois la première publication faite (onglet Actions → « Publier la version française ») :

```bash
curl -fsSL https://raw.githubusercontent.com/inkly/project-nomad-fr/refs/heads/dist/install/install_nomad.sh -o install_nomad.sh && sudo bash install_nomad.sh
```

Les images `ghcr.io/inkly/project-nomad-fr` et `ghcr.io/inkly/project-nomad-fr-sidecar-updater`
doivent être publiques (GitHub → Packages → Package settings → Change visibility).

## Suivre le projet d'origine

Numéros de version : la première publication d'une version d'origine garde son numéro (`v1.35.2`) ; chaque publication
suivante de la couche sort une révision française (`v1.35.2.1`, `v1.35.2.2`…), que la mise à jour intégrée de NOMAD propose
aux installations existantes. La mise à jour du catalogue des cartes ne crée pas de révision (NOMAD le relit en ligne).

La tâche tourne chaque nuit et publie toute nouvelle version stable. Son résumé liste :

- `PÉRIMÉ` : un texte anglais a changé en amont, sa traduction n'est plus appliquée ;
- `MODIFIÉ` : un fichier remplacé en entier (`overlay/`) a changé en amont, à retraduire ;
- `INTROUVABLE` : un remplacement de `replace.json` ne trouve plus sa cible ;
- le nombre de textes pas encore traduits (ils restent en anglais, rien ne casse).

## Travailler sur la traduction

```bash
git clone https://github.com/Crosstalk-Solutions/project-nomad.git upstream
npm ci
node apply.mjs --todo      # écarts + textes anglais restants
node apply.mjs             # traduit ./upstream en place (git -C upstream checkout -- . pour revenir)
node apply.mjs --lock      # après avoir retraduit un fichier de overlay/
```

`strings/<chemin>.json` associe, pour un fichier source, chaque texte anglais à sa traduction.
Un gabarit `` `Port ${p} in use` `` a pour clé `Port {0} in use`. Une clé `@contexte texte`
(ex. `@jsxexpr stop`) ne vise qu'un contexte, quand le même mot sert aussi de valeur technique.

Quand le projet d'origine sortira son propre système de traduction, `strings/` se convertira
dans son format.
