# Référence médicaments

La Référence médicaments est une base de données hors ligne et interrogeable de **notices de médicaments de la FDA**, l'agence américaine du médicament : les informations officielles qui accompagnent les médicaments vendus avec ou sans ordonnance aux États-Unis. Une fois installée, elle permet de chercher un médicament par son nom, de partir d'une situation pour trouver les médicaments qui la traitent, et de comparer deux notices côte à côte, le tout sans connexion Internet.

> **Édition française : à savoir.** Les données sont américaines et en anglais. Les noms de marque, les dosages et les médicaments disponibles sans ordonnance diffèrent de ceux vendus en France et en Europe. Cherchez de préférence par nom de substance active en anglais (par exemple *acetaminophen* pour le paracétamol, *ibuprofen* pour l'ibuprofène).

C'est un module facultatif. Un NOMAD neuf ne l'a pas tant que vous ne choisissez pas de l'installer, car le jeu de données est volumineux.

> **Ce sont des informations de santé, pas un avis médical.** La Référence médicaments affiche le texte de la notice FDA du fabricant et associe des situations à des options sans ordonnance. Elle ne remplace ni un médecin, ni un pharmacien, ni un infirmier. Suivez toujours les instructions du produit que vous avez réellement en main et, en cas de véritable urgence, faites appel à des professionnels si vous le pouvez (15 ou 112 en France).

La première fois que vous ouvrez la Référence médicaments dans un navigateur, cet avertissement s'affiche dans une fenêtre que vous devez valider avant le chargement de la page. Cette validation est mémorisée par navigateur : un autre navigateur ou un autre appareil l'affichera à nouveau.

---

## Installation

Il y a deux façons d'obtenir les données ; elles aboutissent au même résultat.

**Depuis la page Référence médicaments.** Ouvrez **Référence médicaments** depuis l'écran d'accueil. Si aucune donnée n'est installée, un panneau « Pas encore de données FDA sur les médicaments » propose un bouton **Télécharger les données FDA**, qui lance l'opération.

**Depuis l'Explorateur de contenu**, quand une collection l'inclut : dans le projet d'origine, la Référence médicaments fait partie du niveau Standard de la catégorie Médecine. Le catalogue francophone de cette édition ne l'inclut pas ; passez par la page Référence médicaments.

Dans les deux cas, l'opération se déroule en deux temps, en arrière-plan :

- **Téléchargement** — NOMAD récupère le jeu de données de notices openFDA, soit environ **1,7 Go** compressés, en plusieurs parties. Si la connexion tombe, il reprend là où il s'était arrêté.
- **Indexation** — NOMAD charge ces notices dans une base de recherche hors ligne rapide. C'est l'étape la plus longue, et les données occupent ensuite environ **8 à 10 Go** sur le disque.

Inutile de rester devant l'écran. Quittez la page : l'opération continue, et la recherche s'active d'elle-même à la fin de l'indexation. La page affiche la progression des deux étapes pendant leur déroulement.

---

## S'y retrouver

Tout se trouve derrière une seule tuile **Référence médicaments** sur l'écran d'accueil. Une fois les données installées, la page comporte trois onglets.

### Recherche par médicament

Saisissez un nom de médicament, de marque ou générique : NOMAD affiche les notices FDA correspondantes, avec les indications, la posologie, les mises en garde et la composition, directement tirées de la notice officielle du fabricant.

Les résultats sont **regroupés par substance active** plutôt que listés sous forme de centaines de produits quasi identiques. La recherche d'un antidouleur courant renvoie un groupe par substance, et non chaque marque de distributeur séparément : vous voyez ainsi entre quoi vous choisissez réellement.

### Par situation

Partez du problème plutôt que du produit. Choisissez une ou plusieurs situations, comme une brûlure, de la fièvre ou une diarrhée : NOMAD liste les médicaments dont la notice FDA les couvre.

Si vous sélectionnez plusieurs situations, NOMAD cherche d'abord les médicaments qui les couvrent **toutes**, puis, à défaut, affiche les résultats situation par situation. C'est utile quand vous faites face à plusieurs symptômes à la fois et préférez un seul produit s'il en existe un.

### Données FDA

Cet onglet indique d'où viennent les données et leur état actuel : téléchargées ou non, indexées ou non, et combien de notices sont chargées. C'est aussi là que vous relancez un téléchargement ou une indexation si quelque chose demande votre attention.

---

## Comparer deux médicaments

Depuis la fiche d'un médicament, utilisez **Comparer les mises en garde** pour placer deux notices côte à côte et lire ce que dit chacune.

Cette vue juxtapose les sections de mises en garde des deux fabricants. Elle ne calcule **pas** les interactions médicamenteuses et ne vous dira pas si une association est sans danger. Savoir si deux médicaments peuvent être pris ensemble est exactement le genre de question à poser à un pharmacien ou à un médecin.

---

## Garder les données à jour

Les notices FDA évoluent. Si vous avez activé les **mises à jour automatiques du contenu** (Réglages → Mises à jour), NOMAD vérifie régulièrement si openFDA a publié un jeu de données plus récent et actualise la Référence médicaments tout seul, comme pour vos autres contenus hors ligne.

Sans mises à jour automatiques, les données restent telles qu'à l'installation, ce qui convient très bien à un usage hors ligne. Vous pouvez toujours relancer le téléchargement depuis l'onglet **Données FDA** pour récupérer la dernière version.

---

## À propos du stockage

La Référence médicaments est volumineuse. Prévoyez environ **8 à 10 Go** de disque après indexation, en plus des 1,7 Go du téléchargement.
