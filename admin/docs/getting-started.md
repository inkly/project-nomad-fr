# Prise en main de NOMAD

Ce guide vous aide à tirer le meilleur parti de votre serveur NOMAD.

---

## Configuration requise

Si NOMAD tourne déjà chez vous, vous pouvez passer cette section. Elle sert quand vous prévoyez un second serveur, changez de matériel ou aidez quelqu'un à s'installer.

### Système d'exploitation

NOMAD fonctionne sur les Linux basés sur Debian.

| Niveau de prise en charge | Système d'exploitation |
|---|---|
| **Recommandé** | Ubuntu 26.04 LTS |
| **Également pris en charge** | Ubuntu 24.04 LTS, Debian 12 |
| **Pris en charge par la communauté** | Windows via WSL2, autres dérivés de Debian |

Ubuntu 26.04 LTS est la version sur laquelle NOMAD est testé, et celle recommandée pour une nouvelle installation. Si vous êtes déjà sous 24.04 LTS ou Debian 12, inutile de réinstaller : les deux restent pris en charge.

Ubuntu Desktop est le choix le plus accessible si vous venez de Windows ou de macOS. Ubuntu Server convient tout aussi bien si vous êtes à l'aise avec le terminal ; NOMAD n'a de toute façon pas besoin d'environnement de bureau, puisque tout passe par un navigateur.

macOS et les distributions non basées sur Debian, comme Fedora ou Arch, ne sont pas officiellement prises en charge.

### Matériel

NOMAD lui-même est léger. Vos besoins dépendent du contenu et des outils que vous installez, et de votre envie de faire tourner l'IA en local.

**Minimum, sans IA locale :**

- Processeur double cœur à 2 GHz
- 4 Go de RAM
- 5 Go d'espace disque libre, plus la place pour le contenu que vous téléchargez

**Recommandé, avec IA locale :**

- AMD Ryzen 7, Intel Core i7 ou mieux
- 32 Go de RAM
- NVIDIA RTX 3060 ou équivalent AMD ; plus de VRAM permet de faire tourner de plus gros modèles
- 250 Go d'espace disque libre ou plus, de préférence sur SSD

Une connexion Internet stable n'est nécessaire que pendant l'installation. Ensuite, NOMAD est conçu pour fonctionner entièrement hors ligne.

### À propos des pilotes GPU

L'installateur met en place Docker et le NVIDIA Container Toolkit pour vous, mais il n'installe **pas** le pilote du GPU. Celui-ci doit être présent sur la machine au préalable.

Sous Ubuntu, le plus simple est de cocher l'option d'installation des pilotes tiers pour le matériel graphique et Wi-Fi pendant l'installation du système. Si vous l'avez sautée, ou si vous avez ajouté le GPU plus tard, installez d'abord le pilote, puis utilisez **Forcer la réinstallation** sur l'Assistant IA dans le [Dépôt de ravitaillement](/supply-depot) pour qu'il soit pris en compte.

Sans GPU, l'Assistant IA fonctionne quand même. Il tourne simplement sur le processeur, ce qui est nettement plus lent.

---

## Assistant Installation facile

Si vous utilisez NOMAD pour la première fois, l'assistant Installation facile vous aide à tout configurer.

**[Lancer l'Installation facile →](/easy-setup)**

![Assistant Installation facile — Étape 1 : choisir les fonctions](/docs/easy-setup-step1.webp)

L'assistant vous guide en quatre étapes simples :
1. **Fonctions** — Choisissez ce que vous activez : Bibliothèque d'information, Assistant IA, Plateforme éducative, Cartes, Outils de données et Notes
2. **Cartes** — Sélectionnez les régions géographiques des cartes hors ligne
3. **Contenu** — Choisissez des collections de contenu sélectionné, en niveau Essentiel, Standard ou Complet

![Niveaux de contenu — Essentiel, Standard et Complet](/docs/easy-setup-tiers.webp)
4. **Vérification** — Confirmez vos choix et lancez les téléchargements

Selon vos choix, les téléchargements peuvent prendre du temps. Vous pouvez suivre leur progression dans les Réglages, continuer à utiliser les fonctions déjà installées, ou laisser votre serveur tourner la nuit pour les gros téléchargements.

---

## Comprendre vos outils

### Bibliothèque d'information — connaissances hors ligne (Kiwix)

La Bibliothèque d'information stocke des versions compressées de sites web et de références, consultables sans Internet.

**Ce qu'elle contient :**
- Wikipédia en entier (des millions d'articles)
- Des références médicales et des guides de premiers secours
- Des guides pratiques et des informations de survie
- Des classiques du Projet Gutenberg

**Comment l'utiliser :**
1. Cliquez sur **Bibliothèque d'information** depuis l'accueil du Centre de commande ou le [Dépôt de ravitaillement](/supply-depot)
2. Choisissez une collection (Wikipédia, par exemple)
3. Cherchez ou naviguez comme sur le site d'origine

---

### Plateforme éducative — cours hors ligne (Kolibri)

La Plateforme éducative propose des cours complets qui fonctionnent hors ligne.

**Ce qu'elle contient :**
- Les cours vidéo de Khan Academy
- Maths, sciences, lecture, et plus encore
- Le suivi de progression des élèves
- Du contenu pour tous les âges

**Comment l'utiliser :**
1. Cliquez sur **Plateforme éducative** depuis l'accueil du Centre de commande ou le [Dépôt de ravitaillement](/supply-depot)
2. Connectez-vous ou créez un compte élève
3. Parcourez les cours et commencez à apprendre

**Astuce :** Kolibri gère plusieurs utilisateurs. Créez un compte par membre de la famille pour suivre la progression de chacun.

---

### Assistant IA — chat intégré

![Interface du chat IA](/docs/ai-chat.webp)

NOMAD intègre une interface de chat IA propulsée par Ollama. Elle tourne entièrement sur votre serveur : pas besoin d'Internet, aucune donnée envoyée ailleurs.

**Ce qu'il sait faire :**
- Répondre à des questions sur tous les sujets
- Expliquer simplement des notions complexes
- Aider à rédiger et à corriger
- S'appuyer sur vos documents téléversés, via la Base de connaissances
- Trouver des idées et aider à résoudre des problèmes

**Comment l'utiliser :**
1. Cliquez sur **Chat IA** depuis le Centre de commande, ou allez dans [Chat](/chat)
2. Saisissez votre question ou votre demande
3. L'IA répond sur le ton de la conversation

**Astuce :** Soyez précis dans vos questions. Plutôt que « parle-moi des plantes », essayez « quels légumes poussent bien à l'ombre ? »

**Remarque :** L'Assistant IA doit d'abord être installé. Activez-le pendant l'Installation facile ou installez-le depuis le [Dépôt de ravitaillement](/supply-depot).

**Accélération GPU :** Si votre serveur a un GPU NVIDIA, l'installateur de NOMAD configure sa prise en charge pour vous (il installe le [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) et configure Docker automatiquement). Il vous faut seulement le pilote NVIDIA sur la machine, que vous obtenez sous Ubuntu en activant l'installation des pilotes tiers pendant l'installation du système. Avec un GPU, les réponses de l'IA sont beaucoup plus rapides (10 à 20 fois). Si vous ajoutez un GPU plus tard, allez dans le [Dépôt de ravitaillement](/supply-depot) et utilisez **Forcer la réinstallation** sur l'Assistant IA pour l'activer.

---

### Base de connaissances — une IA qui connaît vos documents

![Interface de téléversement de la Base de connaissances](/docs/knowledge-base.webp)

La Base de connaissances vous permet de téléverser des documents pour que l'IA puisse s'y référer en répondant à vos questions. Elle utilise la recherche sémantique (RAG via Qdrant) pour retrouver les informations pertinentes dans vos fichiers.

**Types de fichiers pris en charge :**
- PDF, fichiers texte et autres formats de documents
- La documentation de NOMAD est chargée automatiquement à l'installation de l'Assistant IA

**Comment l'utiliser :**
1. Allez dans **[Base de connaissances →](/knowledge-base)**
2. Téléversez vos documents (PDF, fichiers texte, etc.)
3. Les documents sont traités et indexés automatiquement
4. Posez vos questions dans le chat IA : l'IA s'appuiera sur vos documents quand c'est pertinent
5. Retirez les documents dont vous n'avez plus besoin : ils sont supprimés de l'index et du stockage local

**Exemples d'usage :**
- Téléverser vos plans d'urgence pour les retrouver vite en cas de crise
- Charger des manuels techniques et des procédures pour des sites de travail sans connexion
- Ajouter des programmes scolaires pour l'instruction en famille
- Stocker des articles de recherche pour un travail universitaire

---

### Cartes — navigation hors ligne

![Visionneuse de cartes hors ligne](/docs/maps.webp)

Consultez des cartes sans Internet. Téléchargez les régions dont vous avez besoin avant de passer hors ligne.

**Comment les utiliser :**
1. Cliquez sur **Cartes** depuis le Centre de commande
2. Déplacez-vous en faisant glisser la carte et en zoomant
3. Cherchez un lieu avec la barre de recherche

**Pour ajouter des régions :**
1. Allez dans **Réglages → Gestionnaire de cartes**
2. Sélectionnez les régions dont vous avez besoin
3. Cliquez sur Télécharger

**Astuce :** Téléchargez les cartes des zones où vous allez souvent, plus les régions voisines, au cas où. Les collections proposées couvrent les régions de France métropolitaine, l'outre-mer et les pays voisins , grands pays compris (Allemagne, Italie, Royaume-Uni et Espagne sont proposés en plusieurs parties) ; pour tout autre pays, utilisez « Télécharger par pays ou région » dans le Gestionnaire de cartes.

**[Ouvrir les cartes →](/maps)**

---

## Gérer votre serveur

### Ajouter du contenu

Vos besoins évoluent : vous pouvez ajouter du contenu à tout moment.

- **Plus d'applications :** Réglages → Dépôt de ravitaillement
- **Plus de références :** Réglages → Explorateur de contenu ou Gestionnaire de contenu
- **Plus de régions de carte :** Réglages → Gestionnaire de cartes
- **Plus de contenu éducatif :** via le catalogue intégré à Kolibri

### Sélecteur Wikipédia

![Explorateur de contenu — parcourir et télécharger les paquets Wikipédia et les collections sélectionnées](/docs/content-explorer.webp)

NOMAD comprend un outil dédié à la gestion de Wikipédia, pour parcourir et télécharger ses différents paquets.

**Comment l'utiliser :**
1. Allez dans **[Explorateur de contenu →](/settings/zim/remote-explorer)**
2. Parcourez les paquets Wikipédia disponibles, par taille
3. Sélectionnez et téléchargez ceux que vous voulez

**Remarque :** Choisir un autre paquet Wikipédia remplace la version téléchargée précédemment. Une seule sélection Wikipédia est active à la fois. L'édition française propose les paquets de Wikipédia en français.

### Benchmark système

![Benchmark système avec score NOMAD et tag de constructeur](/docs/benchmark.webp)

Testez les performances de votre matériel et comparez votre configuration NOMAD à celles de la communauté.

**Comment l'utiliser :**
1. Allez dans **[Benchmark système →](/settings/benchmark)**
2. Choisissez un type de benchmark : complet, système seul ou IA seule
3. Consultez votre score NOMAD (un composite pondéré des performances CPU, mémoire, disque et IA)
4. Créez un tag de constructeur (votre identité façon NOMAD, comme « Tactical-Llama-1234 »)
5. Partagez vos résultats dans le [classement de la communauté](https://benchmark.projectnomad.us)

**Remarque :** Seuls les benchmarks complets, avec données IA, peuvent être partagés dans le classement de la communauté.

### Rester à jour

Tant que vous avez Internet, recherchez régulièrement les mises à jour :

1. Allez dans **Réglages → Mises à jour**
2. Si des mises à jour sont disponibles, cliquez pour les installer
3. Attendez la fin de la mise à jour (votre serveur redémarre)

Les mises à jour de contenu (Wikipédia, cartes, etc.) se gèrent séparément de celles du logiciel.

**Mises à jour automatiques :** NOMAD peut aussi se tenir à jour sans que vous ayez à vérifier. Le logiciel, les applications installées et le contenu peuvent chacun être réglés pour se mettre à jour automatiquement, sur activation volontaire, avec des contrôles de sécurité et une plage horaire que vous maîtrisez. Le **[guide des mises à jour](/docs/updates)** explique tout.

**Accès anticipé :** Le projet d'origine propose un canal d'accès anticipé pour recevoir les versions candidates. L'édition française ne publie que les versions stables.

### Surveiller l'état du système

Jetez un œil à votre serveur à tout moment :

1. Allez dans **Réglages → Système**
2. Consultez l'utilisation du processeur, de la mémoire et du stockage
3. Vérifiez la durée de fonctionnement et l'état du système

---

## Conseils pour de meilleurs résultats

### Avant de passer hors ligne

- **Mettez tout à jour** — lancez les mises à jour du logiciel et du contenu
- **Téléchargez ce qu'il vous faut** — cartes, références, contenu éducatif
- **Testez** — vérifiez que tout fonctionne tant que vous avez Internet pour dépanner

### Gérer le stockage

L'espace de votre serveur est limité. Donnez la priorité :
- au contenu que vous utiliserez vraiment
- aux références critiques (médecine, survie)
- aux cartes de votre région
- au contenu éducatif adapté à vos besoins

Consultez l'espace utilisé dans **Réglages → Système**.

### Obtenir de l'aide

- **Documentation intégrée :** vous êtes en train de la lire
- **Assistant IA :** posez une question dans le [chat IA](/chat)
- **Notes de version :** les nouveautés de chaque version (en anglais)

---

## Et maintenant ?

Vous êtes prêt à utiliser NOMAD. Voici quelques idées pour commencer :

1. **Cherchez quelque chose** — lancez une recherche dans la Bibliothèque d'information
2. **Apprenez quelque chose** — commencez un cours Khan Academy dans la Plateforme éducative
3. **Posez une question** — discutez avec l'IA dans le [chat IA](/chat)
4. **Explorez les cartes** — retrouvez votre quartier dans la visionneuse de cartes
5. **Téléversez un document** — ajoutez un PDF à la [Base de connaissances](/knowledge-base) et interrogez l'IA à son sujet

Profitez bien de votre serveur de connaissances hors ligne !
