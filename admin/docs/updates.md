# Garder NOMAD à jour

NOMAD donne le meilleur de lui-même quand il est tenu à jour tant que vous avez Internet : il est ainsi prêt, avec les derniers logiciels et contenus, la prochaine fois que vous passez hors ligne. Cette page explique ce qui peut être mis à jour, comment le faire à la demande et comment laisser NOMAD s'en charger automatiquement.

---

## Les trois types de mises à jour

Trois choses distinctes peuvent être mises à jour, et vous les contrôlez chacune indépendamment :

1. **Le logiciel (le système)** — NOMAD lui-même : le Centre de commande, les nouvelles fonctions, les corrections de bugs et les améliorations de sécurité.
2. **Les applications** — les applications installables depuis le [Dépôt de ravitaillement](/supply-depot) (Kiwix, l'Assistant IA et toutes celles que vous avez ajoutées).
3. **Le contenu** — vos ressources hors ligne : Wikipédia et les autres bibliothèques Kiwix, ainsi que les régions de carte téléchargées.

Vous pouvez mettre à jour chacun de ces éléments à la demande, ou régler chacun pour qu'il se mette à jour automatiquement.

---

## Mettre à jour à la demande

Pour rechercher et installer vous-même les mises à jour :

1. Allez dans **[Réglages → Mises à jour](/settings/update)**.
2. Si une mise à jour du logiciel est disponible, cliquez pour l'installer. NOMAD la télécharge puis redémarre (en général 2 à 5 minutes).
3. Les applications se mettent à jour depuis leur carte dans le [Dépôt de ravitaillement](/supply-depot), via **Gérer › Mettre à jour**.
4. Le contenu se gère depuis **Réglages → Gestionnaire de contenu** et **Explorateur de contenu**, où vous pouvez télécharger des versions plus récentes des bibliothèques et cartes installées.

Si une mise à jour du logiciel ou d'une application échoue, NOMAD est conçu pour s'en remettre proprement : la version précédente, qui fonctionnait, continue de tourner et votre serveur reste disponible.

---

## Mises à jour automatiques

NOMAD peut se tenir à jour sans que vous ayez à y penser. **Les mises à jour automatiques sont facultatives et désactivées par défaut** : rien ne se met à jour tout seul tant que vous ne l'avez pas activé. Tout se règle dans **Réglages → Mises à jour**.

Quelques principes valent pour les trois types :

- **Vous choisissez une plage horaire.** Les mises à jour automatiques ne s'exécutent que pendant les heures que vous définissez : elles ne vous interrompent jamais en pleine utilisation.
- **Les versions majeures ne sont jamais automatiques.** Seules les mises à jour mineures et correctives s'appliquent toutes seules ; un saut de version important attend toujours que vous le lanciez à la main, volontairement.
- **Les contrôles de sécurité passent d'abord.** Avant d'appliquer quoi que ce soit, NOMAD vérifie qu'il y a assez d'espace disque et qu'aucune autre mise à jour, aucun téléchargement ni aucune installation n'est déjà en cours.
- **Être hors ligne est sans conséquence.** Si NOMAD ne peut pas joindre Internet pour vérifier, il saute simplement ce tour et réessaie plus tard.

### Mises à jour automatiques du logiciel (système)

Activez-les dans **Réglages → Mises à jour**. NOMAD met alors à jour son système vers les versions plus récentes de la même version majeure, pendant la plage choisie, après un **délai d'attente** réglable (pour qu'une version toute neuve ait le temps de faire ses preuves avant d'arriver sur votre serveur). La même page affiche l'interrupteur, la plage horaire, le délai d'attente et l'état en direct. Si les mises à jour échouent de façon répétée pour une vraie raison, NOMAD désactive la fonction et vous prévient, plutôt que de réessayer indéfiniment.

### Mises à jour automatiques des applications

Elles s'activent à **deux niveaux** : un interrupteur général dans **Réglages → Mises à jour**, *et* un interrupteur par application sur la carte de chacune dans le [Dépôt de ravitaillement](/supply-depot). Les deux doivent être activés pour qu'une application se mette à jour seule. Les mises à jour d'applications partagent la plage horaire et le délai d'attente du système, n'appliquent que les versions mineures et correctives, et se suspendent d'elles-mêmes pour toute application qui échoue de façon répétée.

### Mises à jour automatiques du contenu

Les bibliothèques Wikipédia/ZIM et les régions de carte installées peuvent aussi s'actualiser seules. Comme les téléchargements de contenu sont volumineux (souvent plusieurs gigaoctets), ces mises à jour ont leur **propre plage nocturne dédiée**, avec un **plafond de données**, distincte du calendrier du logiciel et des applications. NOMAD interroge directement les catalogues Kiwix et de cartes, et lorsqu'une bibliothèque Wikipédia est remplacée par une version plus récente, il maintient automatiquement la Base de connaissances de l'IA en phase.

---

## Accès anticipé

Envie des nouveautés avant leur arrivée en version stable ? Activez l'**accès anticipé** depuis la page [Mises à jour](/settings/update) pour recevoir les versions candidates. Elles peuvent comporter quelques aspérités ; vous pouvez revenir à la version stable à tout moment.

Note sur l'édition française : elle publie uniquement les versions stables du projet d'origine. L'accès anticipé n'y reçoit donc pas de versions candidates.

---

## Avant de passer hors ligne

Quel que soit votre choix, l'habitude qui compte le plus est simple : **mettez à jour tant que vous avez encore Internet.** À la main ou en automatique, assurez-vous que votre logiciel et votre contenu sont à jour avant de partir là où il n'y a pas de connexion. Une fois hors ligne, vous aurez sous la main les dernières versions synchronisées de tout.

**[Rechercher des mises à jour →](/settings/update)** · **[Voir les nouveautés de chaque version (en anglais) →](/docs/release-notes)**
