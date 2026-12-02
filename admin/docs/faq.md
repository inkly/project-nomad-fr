# Foire aux questions

## Questions générales

### Qu'est-ce que NOMAD ?
NOMAD est un serveur personnel qui vous donne accès à des connaissances, à des cours et à une assistance IA sans connexion Internet. Il tourne sur votre propre matériel : vos données restent privées et disponibles à tout moment.

### Faut-il Internet pour utiliser NOMAD ?
Non, c'est tout l'intérêt. Une fois votre contenu téléchargé, tout fonctionne hors ligne. Internet n'est nécessaire que pour :
- Télécharger du nouveau contenu
- Mettre à jour le logiciel
- Synchroniser les dernières versions de Wikipédia, des cartes, etc.

### Quel système d'exploitation faut-il pour NOMAD ?
Un Linux basé sur Debian. **Ubuntu 26.04 LTS est la version recommandée et testée** pour une nouvelle installation.

Ubuntu 24.04 LTS et Debian 12 sont aussi pris en charge : inutile de réinstaller si vous utilisez déjà l'un des deux. Sous Windows, vous pouvez suivre le [guide WSL2](https://www.projectnomad.us/install/wsl2) (en anglais), maintenu par la communauté.

macOS et les distributions non basées sur Debian, comme Fedora ou Arch, ne sont pas officiellement pris en charge. NOMAD n'a pas besoin d'environnement de bureau : Ubuntu Server convient très bien si vous êtes à l'aise avec le terminal.

Pour un pas-à-pas complet, installation d'Ubuntu comprise, voyez le [guide d'installation](https://www.projectnomad.us/install) du projet d'origine (en anglais).

### Quel matériel faut-il ?
NOMAD est pensé pour du matériel performant, surtout si vous voulez utiliser l'IA. Recommandé :
- Un processeur multicœur récent (l'AMD Ryzen 7 avec graphiques Radeon est le bon compromis d'après la communauté)
- 16 Go de RAM ou plus (32 Go ou plus pour les meilleures performances en IA)
- Un stockage SSD (la taille dépend du contenu : 500 Go minimum, 1 To ou plus recommandé)
- Un GPU NVIDIA ou AMD, recommandé pour des réponses de l'IA plus rapides

**Pour des configurations détaillées à trois niveaux de prix (de 150 à plus de 1 000 dollars), voyez le [guide du matériel](https://www.projectnomad.us/hardware) (en anglais).**

### Combien de RAM faut-il ?

**Sans l'Assistant IA, l'ensemble tient sous 1 Go.** Mesuré sur une installation
en service : le Centre de commande 241 Mo, MySQL 444 Mo, Redis 9 Mo, Kiwix 101 Mo et
l'index de la base de connaissances 155 Mo. C'est pourquoi 4 Go est un vrai minimum,
et non une marge de précaution.

**La variable, c'est l'IA, et plus précisément le modèle, pas NOMAD.** Ollama consomme
environ 1,2 Go au repos, et un modèle occupe à peu près sa taille de téléchargement
en mémoire pendant qu'il répond : un modèle 8B d'environ 4,6 Go en demande donc autant en plus. **8 Go suffisent pour un petit modèle, 16 Go sont confortables, et 32 Go sont recommandés pour faire tourner de plus gros modèles.**

L'origine de cette mémoire dépend de votre matériel. Avec un GPU dédié, le modèle
se charge en VRAM et ne touche pas à la RAM du système : c'est la VRAM qui limite
les modèles utilisables. Avec un GPU intégré, ou sans GPU, la mémoire est prise sur la RAM
du système, ce qui explique qu'une machine sans GPU en demande davantage.

### Combien de stockage faut-il ?

**Pour installer NOMAD lui-même : environ 5 Go, prévoyez donc 10 Go libres.** Cela couvre
le Centre de commande et sa base de données, avant tout contenu. Ajouter l'Assistant IA
porte le total à environ 25 Go, car Ollama et un modèle généraliste sont tous deux
volumineux.

Ensuite, tout dépend de ce que vous téléchargez :
- Wikipédia en français complet, avec images : environ 52 Go (12 Go sans images)
- Cours Khan Academy : environ 50 Go
- Références médicales : de 300 Mo à quelques Go
- Cartes : quelques Go par région ou par pays
- Modèles d'IA : de 10 à 40 Go selon le modèle

Commencez par l'essentiel et ajoutez le reste au fil des besoins.

---

## Questions sur le contenu

### Comment ajouter du contenu Wikipédia ?
1. Allez dans les **Réglages** (menu hamburger → Réglages)
2. Cliquez sur **Explorateur de contenu**
3. Parcourez les paquets Wikipédia disponibles
4. Cliquez sur Télécharger pour ceux que vous voulez

L'**Explorateur de contenu** permet aussi de parcourir tout le contenu ZIM disponible au-delà de Wikipédia. Le filtre de langue est réglé sur le français par défaut ; choisissez « Toutes les langues » pour voir le reste.

### Comment ajouter des cours ?
1. Ouvrez **Kolibri**
2. Connectez-vous en tant qu'administrateur
3. Allez dans **Appareil → Chaînes**
4. Parcourez et importez les chaînes disponibles

### Le contenu est-il à jour ?
Le contenu date de son dernier téléchargement. Les instantanés de Wikipédia sont généralement renouvelés chaque mois. Les dates figurent dans les noms de fichiers ou les descriptions.

### Puis-je ajouter mes propres fichiers ?
Oui, grâce à la Base de connaissances. Téléversez des PDF, des fichiers texte et d'autres documents dans la [Base de connaissances](/knowledge-base) : l'IA pourra s'y référer pour répondre à vos questions, en retrouvant les informations pertinentes par recherche sémantique.

Pour le contenu Kiwix, NOMAD utilise des fichiers ZIM standard. Pour le contenu éducatif, Kolibri a son propre format de chaînes.

### Que sont les niveaux des collections sélectionnées ?
Dans l'assistant Installation facile comme dans l'Explorateur de contenu, les collections sont organisées en trois niveaux :
- **Essentiel** — le cœur de la catégorie (le plus petit téléchargement)
- **Standard** — Essentiel, plus du contenu utile supplémentaire
- **Complet** — tout ce qui est proposé pour la catégorie (le plus gros téléchargement)

Vous pouvez ainsi arbitrer entre l'étendue du contenu et l'espace occupé.

---

## Questions sur l'IA

### Comment utiliser le chat IA ?
1. Allez dans le [chat IA](/chat) depuis le Centre de commande
2. Saisissez votre question ou votre demande
3. L'IA répond sur le ton de la conversation

L'IA doit d'abord être installée : activez-la pendant l'Installation facile ou installez-la depuis le [Dépôt de ravitaillement](/supply-depot).

### Comment téléverser des documents dans la Base de connaissances ?
1. Allez dans **[Base de connaissances →](/knowledge-base)**
2. Téléversez vos documents (PDF, fichiers texte, etc.)
3. Les documents sont traités et indexés automatiquement
4. Posez vos questions dans le chat IA : l'IA s'appuiera sur vos documents quand c'est pertinent

Vous pouvez aussi retirer de la Base de connaissances les documents devenus inutiles.

La documentation de NOMAD est ajoutée automatiquement à la Base de connaissances à l'installation de l'Assistant IA.

### Qu'est-ce que le benchmark système ?
Le benchmark système teste les performances de votre matériel et produit un score NOMAD : un composite pondéré des performances CPU, mémoire, disque et IA. Vous pouvez créer un tag de constructeur (une identité façon NOMAD, comme « Tactical-Llama-1234 ») et partager vos résultats dans le [classement de la communauté](https://benchmark.projectnomad.us).

Allez dans **[Benchmark système →](/settings/benchmark)** pour en lancer un.

### Qu'est-ce que l'accès anticipé ?
Dans le projet d'origine, l'accès anticipé permet de recevoir les versions candidates, avec les dernières fonctions et améliorations avant leur arrivée en version stable. Il s'active ou se désactive dans **Réglages → Mises à jour**. L'édition française ne publie que les versions stables : ce réglage n'y apporte donc pas de version supplémentaire.

---

## Dépannage

### Une fonction ne se charge pas ou affiche une page blanche

**Essayez ceci :**
1. Attendez 30 secondes : certaines fonctions mettent du temps à démarrer
2. Actualisez la page (Ctrl+R ou Cmd+R)
3. Revenez au Centre de commande et réessayez
4. Vérifiez dans Réglages → Système que le service est démarré
5. Essayez de redémarrer le service (Arrêter, puis Démarrer dans le Dépôt de ravitaillement)

### Les cartes affichent une zone grise ou vide

Les cartes ont besoin de données téléchargées. Si une zone reste vide :
1. Allez dans **Réglages → Gestionnaire de cartes**
2. Téléchargez les régions correspondant à votre zone
3. Attendez la fin des téléchargements
4. Revenez aux cartes et actualisez

### ERROR: Failed to load the XML library file '/data/kiwix-library.xml'

Cela signifie généralement que le service Bibliothèque d'information a démarré avant que l'index de sa bibliothèque Kiwix ne soit complètement initialisé.

Essayez cette procédure :
1. Allez dans le **[Dépôt de ravitaillement](/supply-depot)**
2. Arrêtez la **Bibliothèque d'information (Kiwix)**
3. Attendez 10 à 15 secondes, puis redémarrez-la
4. Si l'erreur persiste, lancez **Forcer la réinstallation** pour la Bibliothèque d'information depuis la même page

Une fois le redémarrage ou la réinstallation terminé, actualisez la page de la Bibliothèque d'information.

### Les réponses de l'IA sont lentes

L'IA locale demande beaucoup de puissance de calcul. Pour l'accélérer :
- **Ajoutez un GPU** — un GPU NVIDIA avec le NVIDIA Container Toolkit peut accélérer l'IA de 10 à 20 fois, voire plus
- Fermez les autres applications sur le serveur
- Assurez un refroidissement suffisant (la surchauffe bride les performances)
- Utilisez un modèle d'IA plus petit et plus rapide, si disponible

### Comment activer l'accélération GPU pour l'IA ?

NOMAD détecte automatiquement les GPU NVIDIA quand le NVIDIA Container Toolkit est installé sur la machine. Pour mettre en place l'accélération GPU :

1. **Installez un GPU NVIDIA** dans votre serveur (s'il n'y en a pas déjà un)
2. **Installez le NVIDIA Container Toolkit** sur la machine, en suivant le [guide d'installation officiel](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) (en anglais)
3. **Réinstallez l'Assistant IA** — allez dans le [Dépôt de ravitaillement](/supply-depot), trouvez l'Assistant IA et cliquez sur **Forcer la réinstallation**

NOMAD détecte le GPU pendant l'installation et configure l'IA pour l'utiliser automatiquement. Le suivi d'installation affiche alors « Runtime de conteneurs NVIDIA détecté ».

**Astuce :** Lancez un [benchmark système](/settings/benchmark) avant et après pour voir la différence. Les systèmes accélérés par GPU dépassent généralement 100 tokens par seconde, contre 10 à 15 sur le CPU seul.

### J'ai ajouté ou changé mon GPU, mais l'IA reste lente

Quand vous ajoutez ou remplacez un GPU, NOMAD doit reconfigurer le conteneur de l'IA pour l'utiliser :

1. Vérifiez que le **NVIDIA Container Toolkit** est installé sur la machine
2. Allez dans le **[Dépôt de ravitaillement](/supply-depot)**
3. Trouvez l'**Assistant IA** et cliquez sur **Forcer la réinstallation**

La réinstallation forcée recrée le conteneur de l'IA avec la prise en charge du GPU. Sans cette étape, l'IA continue de tourner sur le CPU seul.

### Un avertissement indique que le GPU est inaccessible

NOMAD vérifie que votre GPU est réellement accessible depuis le conteneur de l'IA. Si un GPU est détecté sur la machine mais ne fonctionne pas dans le conteneur, un bandeau d'avertissement apparaît sur les pages Informations système et Réglages de l'IA. Cliquez sur le bouton de réinstallation pour recréer le conteneur avec un accès correct au GPU. Vos modèles d'IA téléchargés sont conservés.

### Le chat IA n'est pas disponible

La page du chat IA nécessite que l'Assistant IA soit installé :
1. Allez dans le **[Dépôt de ravitaillement](/supply-depot)**
2. Installez l'**Assistant IA**
3. Attendez la fin de l'installation
4. Le chat IA est alors accessible depuis l'écran d'accueil ou [Chat](/chat)

### Un téléversement reste bloqué dans la Base de connaissances

Si le téléversement d'un document semble bloqué :
1. Vérifiez que l'Assistant IA est démarré dans **Réglages → Dépôt de ravitaillement**
2. Les gros documents mettent du temps à être traités : patientez quelques minutes
3. Essayez avec un document plus petit pour vérifier que le système fonctionne
4. Cherchez d'éventuels messages d'erreur dans **Réglages → Système**

### Le benchmark ne s'envoie pas au classement

Pour partager vos résultats dans le classement de la communauté :
- Il faut lancer un **benchmark complet** (pas « Système seul » ni « IA seule »)
- Le benchmark doit comporter des résultats IA (l'Assistant IA doit être installé et fonctionner)
- Votre score doit dépasser tout envoi précédent fait avec le même matériel

Si l'envoi échoue, le message d'erreur en donne la raison.

### « Service indisponible » ou erreurs de connexion

Le service est peut-être encore en train de démarrer. Attendez 1 à 2 minutes et réessayez.

Si le problème persiste :
1. Allez dans **Réglages → Dépôt de ravitaillement**
2. Trouvez le service en cause
3. Cliquez sur **Redémarrer**
4. Attendez 30 secondes, puis réessayez

### Des téléchargements sont bloqués ou échouent

1. Vérifiez votre connexion Internet
2. Allez dans les **Réglages** et vérifiez l'espace de stockage disponible
3. Si le stockage est plein, supprimez du contenu inutilisé
4. Annulez le téléchargement bloqué et relancez-le

### Le serveur ne démarre pas

Si le Centre de commande est totalement inaccessible :
1. Vérifiez que la machine est sous tension
2. Vérifiez la connexion réseau
3. Essayez d'y accéder directement par l'adresse IP du serveur
4. Consultez les journaux du serveur si vous avez accès à la console

### J'ai oublié mon mot de passe Kolibri

Les mots de passe Kolibri sont gérés à part :
1. Si vous êtes administrateur, vous pouvez réinitialiser les mots de passe des utilisateurs dans la gestion des utilisateurs de Kolibri
2. Si vous avez oublié le mot de passe administrateur, il faudra peut-être le réinitialiser en ligne de commande (adressez-vous à votre administrateur)

---

## Mises à jour et maintenance

### Comment mettre à jour NOMAD ?
1. Allez dans **Réglages → Mises à jour**
2. Si une mise à jour est disponible, cliquez pour l'installer
3. Le système télécharge la mise à jour et redémarre automatiquement
4. Cela prend généralement 2 à 5 minutes

### Faut-il mettre à jour régulièrement ?
Oui, tant que vous avez accès à Internet. Les mises à jour apportent :
- Des corrections de bugs
- De nouvelles fonctions
- Des améliorations de sécurité
- De meilleures performances

L'édition française suit les versions stables du projet d'origine : une nouvelle version y arrive une fois traduite et publiée, en général le lendemain.

### NOMAD peut-il se mettre à jour tout seul ?
Oui. NOMAD peut tenir à jour son logiciel, ses applications installées et son contenu. Les mises à jour automatiques sont **facultatives et désactivées par défaut** : vous activez ce que vous voulez dans **Réglages → Mises à jour** (et, pour les applications, avec un interrupteur par application dans le Dépôt de ravitaillement). Elles ne s'exécutent que dans la plage horaire que vous choisissez, après des contrôles de sécurité, et n'appliquent jamais automatiquement un saut de version majeure. Le **[guide des mises à jour](/docs/updates)** détaille tout.

### Comment mettre à jour le contenu (Wikipédia, etc.) ?
Les mises à jour de contenu sont distinctes de celles du logiciel :
1. Allez dans **Réglages → Gestionnaire de contenu** ou **Explorateur de contenu**
2. Regardez s'il existe des versions plus récentes de votre contenu installé
3. Téléchargez les nouvelles versions au besoin

Vous pouvez aussi activer les **mises à jour automatiques du contenu** pour que les bibliothèques Wikipédia/ZIM et les régions de carte installées s'actualisent seules pendant la nuit : voyez le [guide des mises à jour](/docs/updates).

Astuce : de nouveaux instantanés de Wikipédia sortent à peu près chaque mois.

### Que se passe-t-il si une mise à jour échoue ?
Le système est conçu pour s'en remettre proprement. Si une mise à jour échoue :
1. La version précédente doit continuer de fonctionner
2. Relancez la mise à jour plus tard
3. Cherchez d'éventuels messages d'erreur dans Réglages → Système

### Maintenance en ligne de commande

Pour un dépannage avancé, ou quand l'interface web est inaccessible, NOMAD fournit des scripts dans `/opt/project-nomad` :

**Démarrer tous les services :**
```bash
sudo bash /opt/project-nomad/start_nomad.sh
```

**Arrêter tous les services :**
```bash
sudo bash /opt/project-nomad/stop_nomad.sh
```

**Mettre à jour le Centre de commande :**
```bash
sudo bash /opt/project-nomad/update_nomad.sh
```
*Remarque : cela ne met à jour que le Centre de commande, pas les applications. Mettez celles-ci à jour depuis l'interface web.*

**Désinstaller NOMAD :**
```bash
curl -fsSL https://raw.githubusercontent.com/inkly/project-nomad-fr/refs/heads/dist/install/uninstall_nomad.sh -o uninstall_nomad.sh
sudo bash uninstall_nomad.sh
```
*Attention : cette opération est irréversible. Toutes les données seront supprimées.*

Les messages de ces scripts s'affichent en anglais.

---

## Vie privée et sécurité

### Mes données sont-elles privées ?
Oui. NOMAD tourne entièrement sur votre matériel. Vos recherches, vos conversations avec l'IA et vos données d'usage ne quittent jamais votre serveur.

### D'autres personnes peuvent-elles accéder à mon serveur ?
Par défaut, NOMAD est accessible sur votre réseau local. Toute personne connectée au même réseau peut y accéder. Sur un réseau public, prévoyez des mesures de sécurité supplémentaires.

### L'IA envoie-t-elle des données quelque part ?
Non. L'IA tourne entièrement en local. Vos conversations ne sont envoyées à aucun service externe. Le chat IA est intégré au Centre de commande : il n'y a pas de service séparé à configurer.

---

## Obtenir plus d'aide

### L'IA peut vous aider
Posez votre question dans le [chat IA](/chat). L'IA locale répond sur de nombreux sujets, dépannage technique compris. Comme la documentation de NOMAD est chargée dans la Base de connaissances, elle peut aussi répondre aux questions propres à NOMAD.

### Consultez la documentation
Vous y êtes. Utilisez le menu pour trouver un sujet précis.

### Rejoignez la communauté
Faites-vous aider par d'autres utilisateurs de NOMAD sur **[Discord](https://discord.com/invite/crosstalksolutions)** (en anglais). Pour un problème propre à l'édition française, ouvrez un ticket sur [github.com/inkly/project-nomad-fr](https://github.com/inkly/project-nomad-fr/issues).

### Notes de version
Les changements de chaque version : **[notes de version](/docs/release-notes)** (en anglais)
