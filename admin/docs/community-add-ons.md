# Extensions de la communauté

Project NOMAD est livré avec un ensemble d'outils et de contenus intégrés, mais la communauté a commencé à créer des extensions qui enrichissent la plateforme avec des packs de contenu hors ligne spécialisés. Ce sont des projets tiers, que l'équipe NOMAD ne maintient pas. Installez-les sous votre responsabilité, et adressez les bugs ou demandes de fonctionnalités au dépôt de l'extension concernée. Les extensions listées ici sont en anglais.

Vous avez créé une extension pour NOMAD ? Ouvrez un ticket sur le [dépôt GitHub de Project NOMAD](https://github.com/Crosstalk-Solutions/project-nomad/issues/new) ou écrivez via le [formulaire de contact de projectnomad.us](https://www.projectnomad.us/contact) (en anglais) : l'équipe étudiera son ajout à cette page.

---

## Packs de contenu ZIM

Les packs de contenu ZIM ajoutent des références hors ligne à votre bibliothèque Kiwix existante. Ils sont généralement fournis avec un script `install.sh` qui télécharge les documents sources, construit un fichier ZIM avec `zimwriterfs` et l'enregistre auprès de votre conteneur Kiwix en service.

### Manuels de terrain de l'armée américaine

**Dépôt :** [github.com/jrsphoto/ZIM-military-field-manuals](https://github.com/jrsphoto/ZIM-military-field-manuals)

Environ 180 manuels de terrain de l'armée américaine, dans le domaine public : médecine de terrain, survie, premiers secours au combat, lecture de carte, etc. Réunis dans un ZIM interrogeable qui s'ajoute à votre bibliothèque Kiwix.

Le ZIM final pèse environ 2 Go. La construction télécharge environ 2 Go de PDF sources depuis archive.org.

### Archive de programmation W3Schools

**Dépôt :** [github.com/kennethbrewer3/ZIM-w3schools-offline](https://github.com/kennethbrewer3/ZIM-w3schools-offline)

Une copie hors ligne complète des tutoriels de programmation W3Schools : HTML, CSS, JavaScript, Python, SQL, etc. Utile pour apprendre à coder, vérifier une syntaxe ou enseigner la programmation sans Internet.

Le ZIM final pèse environ 700 Mo. La construction télécharge environ 6 Go de fichiers sources depuis un miroir GitHub.

---

## Installer une extension de la communauté

Chaque extension a ses propres instructions, mais la plupart des packs ZIM suivent le même schéma :

1. Clonez le dépôt de l'extension sur votre machine NOMAD, en SSH.
2. Consultez le README pour connaître les dépendances de construction. La plupart demandent `git`, `python3`, `unzip` et `zim-tools`.
3. Lancez le script `install.sh` fourni avec l'option `--deploy`, en lui indiquant le chemin de votre bibliothèque Kiwix (`/opt/project-nomad/storage/zim`) et le nom de votre conteneur Kiwix (`nomad_kiwix_server`).
4. Le script construit le ZIM, le copie dans votre bibliothèque Kiwix, l'enregistre auprès de Kiwix et redémarre le conteneur Kiwix.

Une fois le script terminé, le nouveau contenu apparaît dans votre Bibliothèque d'information au prochain chargement.

La première construction peut prendre de quelques minutes à une heure ou plus, selon la taille de l'extension et le processeur de votre machine.

---

## À propos du support

Ces extensions sont créées et maintenues par la communauté. Si un script d'installation ou le contenu d'un ZIM pose problème, ouvrez un ticket sur le dépôt de l'extension plutôt que sur celui de Project NOMAD. L'équipe aide volontiers si le problème vient de NOMAD lui-même, par exemple si Kiwix ne prend pas en compte un nouveau ZIM après une installation, mais elle ne peut ni maintenir ni prendre en charge des contenus tiers.
