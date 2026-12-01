# Référence médicaments

La Référence médicaments est une base de données hors ligne et interrogeable des **notices officielles des médicaments vendus en France** : le texte de la notice patient de chaque médicament, tel que publié en données ouvertes par l'ANSM (Agence nationale de sécurité du médicament). Une fois installée, elle permet de chercher un médicament par son nom, de partir d'une situation pour trouver les médicaments qui la traitent, et de comparer deux notices côte à côte, le tout sans connexion Internet.

> **Édition française : à savoir.** Cette édition remplace les notices américaines de la FDA par les notices françaises, en français : environ 12 000 médicaments commercialisés en France, avec leurs noms de marque, leurs dosages et leur statut (avec ou sans ordonnance). Les médicaments autorisés par la procédure européenne centralisée (environ 2 400, souvent récents ou hospitaliers) et l'homéopathie n'ont pas de notice dans cette source et n'y figurent pas. Si vous aviez installé les données américaines, désinstallez-les depuis l'onglet **Notices** avant de télécharger les françaises, sinon les deux jeux se mélangent.

C'est un module facultatif. Un NOMAD neuf ne l'a pas tant que vous ne choisissez pas de l'installer, et il se télécharge à part.

> **Ce sont des informations de santé, pas un avis médical.** La Référence médicaments affiche le texte de la notice officielle et associe des situations à des options sans ordonnance. Elle ne remplace ni un médecin, ni un pharmacien, ni un infirmier. Suivez toujours les instructions du produit que vous avez réellement en main et, en cas de véritable urgence, faites appel à des professionnels si vous le pouvez (15 ou 112 en France).

La première fois que vous ouvrez la Référence médicaments dans un navigateur, cet avertissement s'affiche dans une fenêtre que vous devez valider avant le chargement de la page. Cette validation est mémorisée par navigateur : un autre navigateur ou un autre appareil l'affichera à nouveau.

---

## Installation

Il y a deux façons d'obtenir les données ; elles aboutissent au même résultat.

**Depuis la page Référence médicaments.** Ouvrez **Référence médicaments** depuis l'écran d'accueil. Si aucune donnée n'est installée, un panneau « Pas encore de notices de médicaments » propose un bouton **Télécharger les notices**, qui lance l'opération.

**Depuis l'Explorateur de contenu**, quand une collection l'inclut : dans cette édition, la Référence médicaments fait partie du niveau Essentiel de la catégorie Médecine (et donc aussi des niveaux Standard et Complet).

Dans les deux cas, l'opération se déroule en deux temps, en arrière-plan :

- **Téléchargement** — NOMAD récupère le jeu de données des notices, soit environ **50 Mo** compressés. Si la connexion tombe, il reprend là où il s'était arrêté.
- **Indexation** — NOMAD charge ces notices dans une base de recherche hors ligne rapide. Les données occupent ensuite **moins de 1 Go** sur le disque.

Inutile de rester devant l'écran. Quittez la page : l'opération continue, et la recherche s'active d'elle-même à la fin de l'indexation. La page affiche la progression des deux étapes pendant leur déroulement.

---

## S'y retrouver

Tout se trouve derrière une seule tuile **Référence médicaments** sur l'écran d'accueil. Une fois les données installées, la page comporte trois onglets.

### Recherche par médicament

Saisissez un nom de médicament, de marque ou générique : NOMAD affiche les notices correspondantes : dans quels cas le médicament est utilisé, comment le prendre, les contre-indications, les mises en garde, les interactions, les effets indésirables et la conservation, directement tirés de la notice officielle. La recherche ignore les accents.

Les résultats sont **regroupés par substance active** plutôt que listés sous forme de centaines de produits quasi identiques. La recherche d'un antidouleur courant renvoie un groupe par substance, et non chaque marque de distributeur séparément : vous voyez ainsi entre quoi vous choisissez réellement.

### Par situation

Partez du problème plutôt que du produit. Choisissez une ou plusieurs situations, comme une brûlure, de la fièvre ou une diarrhée : NOMAD liste les médicaments sans ordonnance dont la notice les mentionne.

Si vous sélectionnez plusieurs situations, NOMAD cherche d'abord les médicaments qui les couvrent **toutes**, puis, à défaut, affiche les résultats situation par situation. C'est utile quand vous faites face à plusieurs symptômes à la fois et préférez un seul produit s'il en existe un.

### Notices

Cet onglet indique d'où viennent les données et leur état actuel : téléchargées ou non, indexées ou non, et combien de notices sont chargées. C'est aussi là que vous relancez un téléchargement ou une indexation si quelque chose demande votre attention.

---

## Comparer deux médicaments

Depuis la fiche d'un médicament, utilisez **Comparer les mises en garde** pour placer deux notices côte à côte et lire ce que dit chacune.

Cette vue juxtapose les sections de mises en garde des deux fabricants. Elle ne calcule **pas** les interactions médicamenteuses et ne vous dira pas si une association est sans danger. Savoir si deux médicaments peuvent être pris ensemble est exactement le genre de question à poser à un pharmacien ou à un médecin.

---

## Garder les données à jour

Les notices évoluent. Si vous avez activé les **mises à jour automatiques du contenu** (Réglages → Mises à jour), NOMAD vérifie régulièrement si un jeu de données plus récent a été publié et actualise la Référence médicaments tout seul, comme pour vos autres contenus hors ligne.

Sans mises à jour automatiques, les données restent telles qu'à l'installation, ce qui convient très bien à un usage hors ligne. Vous pouvez toujours relancer le téléchargement depuis l'onglet **Notices** pour récupérer la dernière version.

---

## À propos du stockage

La Référence médicaments est légère : prévoyez **moins de 1 Go** de disque après indexation, en plus des 50 Mo du téléchargement.

Source : notices patient de l'ANSM, données ouvertes publiées sur data.gouv.fr, reprises sans en changer le sens ; chaque fiche indique la date de mise à jour de sa notice. NOMAD n'est ni affilié à l'ANSM ni approuvé par elle.
