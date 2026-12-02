# Applications du Dépôt de ravitaillement

Le Dépôt de ravitaillement est l'endroit où vous installez des applications supplémentaires sur votre NOMAD, en plus des outils intégrés. Chaque application tourne dans son propre conteneur sur votre NOMAD, entièrement hors ligne, et affiche un bouton **Ouvrir** une fois son installation terminée.

Cette page couvre ce qu'il faut savoir pour démarrer avec chaque application *sur NOMAD précisément* : s'il faut se connecter, quels sont les identifiants par défaut, où vont vos fichiers, et ce qu'il faut avoir sous la main. Elle n'explique pas comment utiliser les applications elles-mêmes. Chacune est un projet open source à part entière, avec sa propre documentation, vers laquelle nous renvoyons à chaque fois. Ces applications ont leur propre interface, qui n'est pas toujours disponible en français.

Un mot sur les connexions : certaines de ces applications ont leurs propres comptes, distincts de NOMAD. Quand une application demande de se connecter, nous indiquons les identifiants de départ et s'il faut les changer.

---

## Gérer vos applications

Chaque application installée dispose d'un menu **Gérer** sur sa carte. Vous pouvez y :

- **Documentation** — aller directement aux notes de démarrage NOMAD de cette application (les sections par application ci-dessous).
- **Modifier** — changer les réglages d'une application : redirections de ports, montages de volumes, variables d'environnement et limites de mémoire et de CPU. Cela vaut aussi pour les applications du catalogue, pas seulement pour les applications personnalisées. Vos modifications sont fusionnées avec la configuration existante : les réglages avancés (comme l'accès au GPU de l'Assistant IA) sont conservés, et une application modifiée n'est plus écrasée par les mises à jour du catalogue.
- **Journaux** et **Statistiques** — afficher en direct les journaux d'une application ou sa consommation de mémoire et de CPU, pratique quand quelque chose ne tourne pas rond.
- **Mettre à jour** et **Supprimer** — récupérer la dernière version d'une application, ou la retirer (en supprimant aussi son image si vous le souhaitez). Si le nouveau conteneur d'une mise à jour ne démarre pas, NOMAD revient automatiquement à la version qui fonctionnait.

**Voir quelle version tourne :** Chaque carte affiche la version installée à côté du nom de l'application (par exemple `Kiwix · 3.7.0`). Quand une version plus récente existe, une pastille orange **Mise à jour disponible** apparaît sur la carte, pour la repérer d'un coup d'œil.

**Liens « Ouvrir » personnalisés :** Par défaut, le bouton **Ouvrir** pointe vers l'application à l'adresse de votre NOMAD. Si vous utilisez un proxy inverse ou un DNS local et préférez ouvrir une application à une adresse plus parlante (par exemple `https://jellyfin.myhomelab.net`), utilisez **Gérer › Définir une URL personnalisée**. NOMAD garde le lien d'origine en mémoire : vous pouvez toujours revenir en arrière, et votre réglage survit aux mises à jour.

**Mises à jour automatiques des applications :** Les applications installées peuvent se mettre à jour toutes seules. Cela s'active à deux niveaux — un interrupteur général dans **Réglages → Mises à jour** et un interrupteur par application dans le Dépôt de ravitaillement — et seules les mises à jour mineures et correctives s'appliquent automatiquement (les versions majeures restent toujours manuelles). Le [guide des mises à jour](/docs/updates) explique tout.

---

## Apporter votre propre application

Au-delà du catalogue, le Dépôt de ravitaillement peut faire tourner **votre propre conteneur Docker** comme une application gérée, à côté de tout le reste. Cliquez sur **Ajouter une application personnalisée** et indiquez à NOMAD :

- l'**image** à récupérer (par exemple `ghcr.io/owner/app:1.2.3`),
- les **redirections de ports**, **montages de volumes**, **variables d'environnement** et **limites de mémoire et de CPU** dont elle a besoin.

Pendant la saisie, NOMAD effectue une vérification préalable en direct et vous avertit en cas de conflit de ports ou de réglage risqué. Certains avertissements (un registre non reconnu, ou un tag `:latest` dont la version ne peut pas être suivie) sont indicatifs, et vous pouvez choisir d'**installer quand même** ; les configurations réellement dangereuses sont bloquées.

Une fois installée, une application personnalisée se comporte comme les autres : elle a le même menu **Gérer** (Modifier, Journaux, Statistiques, Mettre à jour, Supprimer), affiche sa version sur sa carte et peut être inscrite aux mises à jour automatiques. NOMAD durcit les montages de chemins de l'hôte et limite les journaux et statistiques à ses propres conteneurs : une application personnalisée ne peut pas atteindre plus que ce que vous lui donnez.

> Une application personnalisée, c'est exactement cela : la vôtre. NOMAD la fait tourner et s'efface ; il ne fournit ni documentation d'installation ni support pour les logiciels hors du catalogue. Reportez-vous à la documentation du projet concerné.

---

## Stirling PDF {% #stirling-pdf %}

Une boîte à outils complète pour travailler sur les PDF, sur votre propre matériel. Fusionner et scinder des fichiers, convertir depuis et vers le PDF, compresser, pivoter, ajouter ou retirer un mot de passe, passer des documents scannés à l'OCR pour les rendre interrogeables, signer, tamponner et caviarder. Il y a plus de 50 outils, et comme tout tourne en local, aucun de vos documents ne quitte votre NOMAD.

**Site officiel :** [stirlingpdf.com](https://stirlingpdf.com) · **Code source :** [github.com/Stirling-Tools/Stirling-PDF](https://github.com/Stirling-Tools/Stirling-PDF)

**À la première ouverture :** L'application s'ouvre directement sur les outils, sans connexion. NOMAD configure Stirling pour sauter son écran de connexion : sur un NOMAD, c'est un outil personnel sur votre propre réseau, et un mot de passe ne ferait que gêner. Vous verrez « Guest » en bas à gauche, c'est normal.

**Attention, le démarrage est lent :** Stirling PDF est une grosse application Java. Après l'installation, laissez-lui 30 à 60 secondes pour finir de démarrer avant qu'elle ne se charge proprement. Elle demande aussi pas mal de mémoire (environ un gigaoctet) : elle est plus à l'aise sur un NOMAD qui a de la marge.

**Vous voulez un mot de passe ?** Si vous préférez que Stirling exige une connexion (par exemple si plusieurs personnes partagent votre NOMAD), vous pouvez la réactiver depuis NOMAD :

1. Dans le Dépôt de ravitaillement, trouvez Stirling PDF et cliquez sur **Gérer > Modifier**.
2. Dans **Variables d'environnement**, remplacez `SECURITY_ENABLELOGIN=false` par `SECURITY_ENABLELOGIN=true`.
3. Enregistrez. NOMAD reconstruit l'application, et l'écran de connexion revient.

À la première connexion ensuite, utilisez l'identifiant `admin` et le mot de passe `stirling`. Stirling vous fera aussitôt définir votre propre mot de passe. C'est le seul moyen de réactiver la connexion : le menu de réglages de Stirling n'est accessible qu'une fois connecté, donc quand la connexion est désactivée, on la réactive depuis l'écran Modifier de NOMAD, pas depuis Stirling.

**Vos données :** Vos réglages se trouvent dans le dossier `storage/stirling-pdf` de votre NOMAD. Les PDF sur lesquels vous travaillez sont téléversés le temps de l'opération puis téléchargés sur votre appareil. Stirling n'est pas une bibliothèque de long terme : il ne conserve pas vos documents.

**D'où viennent vos PDF (et pourquoi vous ne voyez pas les fichiers de votre NOMAD) :** Stirling travaille sur les fichiers de l'appareil que vous utilisez : ordinateur, téléphone ou tablette. Vous choisissez un PDF sur cet appareil, vous le traitez, puis vous téléchargez le résultat sur ce même appareil. Stirling n'a pas accès aux fichiers stockés ailleurs sur votre NOMAD : il n'affiche ni votre dossier de livres, ni les documents de votre Base de connaissances, ni ce qui se trouve dans File Browser. Si le PDF voulu est déjà sur votre NOMAD, téléchargez-le d'abord depuis son emplacement (avec File Browser, par exemple), puis ouvrez cette copie dans Stirling. C'est une étape de plus, mais c'est aussi pour cela que vos fichiers restent là où vous les avez mis.

**Fonctionne hors ligne :** Tous les outils PDF tournent en local sur votre NOMAD ; la boîte à outils fonctionne donc entièrement hors ligne. Quelques fonctions annexes font appel à Internet et restent sans effet hors connexion : l'import « Google Drive » et les liens du pied de page (Survey, Discord, GitHub). Aucune ne compte pour travailler sur des PDF. La seule fonction centrale à avoir une part en ligne est l'OCR, qui extrait le texte des pages scannées : l'anglais est préinstallé, et l'ajout d'autres langues (dont le français) est la seule étape qui nécessite une connexion.

## File Browser {% #file-browser %}

Un gestionnaire de fichiers web pour votre NOMAD. Parcourez les dossiers, téléversez et téléchargez des fichiers, créez des dossiers, renommez, déplacez et supprimez, le tout depuis votre navigateur, sans rien installer sur votre ordinateur. C'est un moyen pratique de faire entrer et sortir des fichiers de l'appareil ou de faire du rangement sans passer par la ligne de commande.

**Site officiel :** [filebrowser.org](https://filebrowser.org) · **Code source :** [github.com/filebrowser/filebrowser](https://github.com/filebrowser/filebrowser)

**À la première ouverture :** Un écran de connexion s'affiche. Connectez-vous avec l'identifiant `admin` et le mot de passe `nomad`. **Changez ce mot de passe tout de suite.** C'est le même par défaut sur tous les NOMAD : tant que vous ne l'avez pas changé, toute personne de votre réseau qui le connaît peut entrer. Cliquez sur la roue dentée des réglages, ouvrez les réglages de votre profil et définissez un nouveau mot de passe.

Contrairement à la plupart des applications présentées ici, File Browser garde volontairement sa connexion. Il peut renommer et supprimer de vrais fichiers sur votre NOMAD : un mot de passe est donc justifié, même sur votre propre réseau.

**Ce que vous voyez :** File Browser affiche au même endroit les dossiers de contenu de votre NOMAD :

- **books** - les livres numériques, dont tout ce que vous voulez faire lire à Calibre-Web
- **maps** - les données de cartes téléchargées
- **media** - vidéos, musique et photos, dont tout ce que vous voulez faire diffuser par Jellyfin
- **zim** - le contenu hors ligne téléchargé, comme Wikipédia et les autres bibliothèques de référence
- **kb_uploads** - les documents ajoutés à la Base de connaissances

Vous pouvez téléverser, télécharger, renommer, déplacer et supprimer dans ces dossiers, et ce que vous déposez à la racine est conservé aussi. Les dossiers internes sur lesquels reposent les applications (les modèles d'IA, l'index de recherche, le coffre de mots de passe, etc.) sont volontairement tenus hors de File Browser : vous ne pouvez ni les parcourir ni les supprimer par accident.

> **Un mot sur la suppression :** ce que vous supprimez ici disparaît vraiment, il n'y a pas de corbeille. Le contenu est en grande partie remplaçable (une carte ou une bibliothèque Wikipédia se retélécharge), mais si vous supprimez un livre ou une vidéo que vous aviez ajouté vous-même, cette copie est perdue. Supprimez avec la même prudence que sur votre propre ordinateur.

**Fonctionne hors ligne :** Entièrement. File Browser tourne intégralement sur votre NOMAD et ne fait appel à Internet pour rien : il fonctionne exactement de la même façon, connecté ou non.

## Calibre-Web {% #calibre-web %}

Une liseuse web et un gestionnaire de bibliothèque pour vos livres numériques. Lisez vos livres dans le navigateur, classez-les par auteur, série et étiquette, et envoyez-les vers une Kindle ou une autre liseuse. L'application s'appuie sur le dossier books de votre NOMAD : toute votre bibliothèque vit sur l'appareil et le suit partout.

**Site officiel :** [github.com/janeczku/calibre-web](https://github.com/janeczku/calibre-web)

**À la première ouverture :** Calibre-Web a besoin d'une bibliothèque vers laquelle pointer, et NOMAD en crée une vide pendant l'installation : vous ne resterez pas bloqué sur une erreur de configuration. Voici la manipulation, à faire une seule fois :

1. Ouvrez Calibre-Web. Il arrive sur un écran **Database Configuration**.
2. Dans le champ **Location of Calibre Database**, saisissez `/books` et cliquez sur **Save**. Le message « Database Settings updated » s'affiche et votre bibliothèque (vide) s'ouvre.
3. La configuration est terminée. Votre bibliothèque est prête à être remplie.

Si une connexion vous est demandée, les identifiants par défaut sont `admin` / `admin123`. **Changez ce mot de passe** une fois connecté (cliquez sur `admin` en haut à droite, puis Edit). C'est le même par défaut sur tous les NOMAD.

**Ajouter des livres :** Le téléversement par la page web est désactivé par défaut. Pour l'activer, allez dans **Admin** (en haut à droite) et modifiez la configuration de base pour autoriser les téléversements ; un bouton Upload apparaît alors. Vous pouvez aussi déposer des fichiers de livres directement dans le dossier books avec File Browser, puis lancer l'analyse (« scan ») de Calibre-Web pour qu'il les prenne en compte.

**Vos données :** Votre bibliothèque se trouve dans le dossier `books` de votre NOMAD (le même `books` que dans File Browser). Chaque livre ajouté y est stocké : sauvegarder ce seul dossier sauvegarde toute votre collection.

**Fonctionne hors ligne :** La lecture et la gestion de votre bibliothèque fonctionnent entièrement hors ligne. La seule fonction qui fait appel à Internet est la récupération des métadonnées (« fetch metadata »), qui télécharge couvertures et résumés depuis des sources en ligne. Elle reste sans effet hors connexion, sans conséquence sur la lecture ni sur le classement des livres que vous avez déjà.

## IT Tools {% #it-tools %}

Une collection de plus de 100 petits utilitaires que vous iriez sinon chercher en ligne : générateurs d'empreintes, encodeurs base64 et URL, formateurs JSON et SQL, générateurs d'UUID, créateur de QR codes, convertisseurs de couleurs, et bien d'autres. Tout tourne en local sur votre NOMAD : vous pouvez vous en servir sans connexion Internet.

**Site officiel :** [it-tools.tech](https://it-tools.tech) · **Code source :** [github.com/CorentinTh/it-tools](https://github.com/CorentinTh/it-tools)

**À la première ouverture :** L'application s'ouvre directement sur les outils. Pas de connexion, pas de compte, pas de configuration. Choisissez un outil dans le menu latéral et utilisez-le.

**Vos données :** Il n'y a rien à gérer. IT Tools ne stocke rien sur votre NOMAD d'une session à l'autre : pas de fichiers, pas de bibliothèque à configurer, pas d'identifiants à retenir. C'est l'application la plus simple du Dépôt de ravitaillement.

**Fonctionne hors ligne :** Chaque outil tourne dans votre navigateur, à partir de la copie présente sur votre NOMAD. Rien ne fait appel à Internet : tout continue de fonctionner hors ligne.

## Excalidraw {% #excalidraw %}

Un tableau blanc virtuel pour des schémas et croquis rapides, au rendu « dessiné à la main ». Tracez des boîtes, des flèches et des formes libres, ajoutez du texte et des images, et posez un organigramme, un schéma réseau ou une idée brute en quelques secondes. L'ensemble a un aspect sympathique de croquis sur un coin de nappe, et tourne dans votre navigateur.

**Site officiel :** [excalidraw.com](https://excalidraw.com) · **Code source :** [github.com/excalidraw/excalidraw](https://github.com/excalidraw/excalidraw)

**À la première ouverture :** L'application s'ouvre sur une toile vierge. Pas de connexion, pas de compte, pas de configuration. Choisissez une forme dans la barre d'outils et dessinez. Un court message de bienvenue rappelle que votre travail est enregistré dans votre navigateur, ce qui amène au seul point à bien comprendre sur Excalidraw dans NOMAD.

**Où vivent vos dessins (à lire) :** Cette version d'Excalidraw n'a aucun stockage sur votre NOMAD. Votre dessin est enregistré dans le navigateur que vous utilisez, sur cet appareil uniquement. Il en découle plusieurs choses :

- Votre dessin n'est **pas partagé entre appareils**. Ce que vous dessinez sur votre ordinateur n'apparaîtra pas en ouvrant Excalidraw sur votre téléphone, car chaque navigateur garde sa propre copie.
- Si vous **effacez les données de votre navigateur**, ou utilisez une fenêtre de navigation privée, le dessin est perdu. Il n'y a pas de copie de secours sur le NOMAD.
- Donc, **enregistrez votre travail dans un fichier.** Utilisez le menu (en haut à gauche) pour enregistrer un fichier `.excalidraw`, et rangez-le en lieu sûr, par exemple dans votre dossier media ou de documents via File Browser. Pour le reprendre plus tard, utilisez la commande d'ouverture et chargez ce fichier. C'est le seul moyen de conserver un dessin durablement ou de le transférer sur un autre appareil.

**Vos données :** Comme tout reste dans votre navigateur, il n'y a ni dossier NOMAD ni identifiants à gérer pour Excalidraw. Les fichiers que vous enregistrez sont là où vous choisissez de les mettre.

**Fonctionne hors ligne :** Le tableau blanc lui-même fonctionne hors ligne : vous pouvez dessiner, modifier et enregistrer des fichiers sans Internet. Trois choses à savoir :

- **La police « manuscrite » caractéristique vient d'Internet.** Quand votre NOMAD est hors ligne, Excalidraw ne peut pas la récupérer et se rabat sur une police ordinaire : vos schémas ont l'air un peu moins croqués. Vos dessins eux-mêmes ne sont pas touchés, seule la police à l'écran change.
- **Excalidraw envoie des statistiques d'usage anonymes quand votre NOMAD est en ligne.** Ses auteurs ont intégré un suivi basique des pages vues (via un service nommé Simple Analytics), qui enregistre que l'application a été ouverte. Il ne voit pas vos dessins et ne peut rien joindre quand votre NOMAD est hors ligne, mais mieux vaut que vous le sachiez, NOMAD étant par ailleurs conçu pour ne rien communiquer.
- **Quelques boutons sont des fonctions en ligne qui ne marchent pas sur NOMAD.** « Live collaboration », « Sign up » et « Excalidraw+ » renvoient au service payant en ligne des auteurs et nécessitent Internet. Ils ne font pas partie de votre tableau blanc hors ligne : ignorez-les. Il en va de même pour la **bibliothèque** de formes, qui puise dans une galerie en ligne.

## Homebox {% #homebox %}

Un système d'inventaire domestique pour garder la trace de tout ce que vous possédez. Classez vos biens par emplacement et par étiquette, joignez des photos, notez numéros de série, prix d'achat, dates de garantie et factures, et retrouvez n'importe quoi par une recherche. Un outil réellement utile pour les dossiers d'assurance, le suivi des garanties, et pour savoir ce que vous avez et où.

**Site officiel :** [homebox.software](https://homebox.software) · **Code source :** [github.com/sysadminsmedia/homebox](https://github.com/sysadminsmedia/homebox)

**À la première ouverture :** Homebox arrive sur un écran de connexion, mais vous n'avez pas encore de compte : il faut en créer un. Cliquez sur **Register**, puis renseignez :

- **votre e-mail** (il sert d'identifiant de connexion),
- **votre nom**,
- **un mot de passe** (Homebox affiche un indicateur de robustesse et refuse l'inscription tant que le mot de passe n'est pas assez solide : prenez-en un vrai).

Cliquez sur **Register**, puis connectez-vous avec cet e-mail et ce mot de passe. Le premier compte créé est le **propriétaire** de ce Homebox. Il n'y a pas d'identifiants par défaut à changer : le compte est le vôtre dès le départ.

**Vous partagez votre NOMAD ?** Par défaut, Homebox laisse toute personne qui peut y accéder créer son propre compte. C'est très bien si vous êtes seul, ou si vous faites confiance à tout le monde sur votre réseau. Si vous préférez verrouiller les inscriptions une fois votre compte créé :

1. Créez d'abord votre compte propriétaire (ci-dessus).
2. Dans le Dépôt de ravitaillement, trouvez Homebox et cliquez sur **Gérer > Modifier**.
3. Dans **Variables d'environnement**, ajoutez `HBOX_OPTIONS_ALLOW_REGISTRATION=false`.
4. Enregistrez. NOMAD reconstruit l'application, et le bouton Register ne crée plus de nouveaux comptes. Vous pouvez toujours vous connecter normalement.

**Vos données :** Tout ce que Homebox stocke se trouve dans un seul dossier de votre NOMAD, `storage/homebox`, sous la forme d'un unique fichier de base de données (plus les photos et factures jointes). Sauvegarder ce dossier sauvegarde tout votre inventaire.

**Fonctionne hors ligne :** Entièrement. Homebox tourne intégralement sur votre NOMAD, garde toutes vos données en local et ne fait aucun suivi d'usage : il fonctionne exactement de la même façon, que votre NOMAD soit connecté ou non. Les liens de son en-tête (GitHub, Discord, site du projet) nécessitent Internet, mais ce ne sont que des raccourcis vers les pages du projet, sans rapport avec votre inventaire.

## Vaultwarden {% #vaultwarden %}

Un gestionnaire de mots de passe privé qui tourne sur votre propre NOMAD. Il est compatible avec Bitwarden : vous pouvez stocker identifiants, notes sécurisées et cartes bancaires dans un coffre chiffré, et y accéder avec les extensions de navigateur et applications mobiles officielles de Bitwarden, en les faisant pointer vers votre NOMAD plutôt que vers le cloud de quelqu'un d'autre.

**Site officiel :** [bitwarden.com](https://bitwarden.com) (pour les applications et extensions) · **Code source :** [github.com/dani-garcia/vaultwarden](https://github.com/dani-garcia/vaultwarden)

**À la première ouverture, un avertissement de sécurité s'affiche. C'est normal, voici pourquoi :** Un gestionnaire de mots de passe ne fonctionne que sur une connexion sécurisée (HTTPS) ; NOMAD configure donc automatiquement Vaultwarden en HTTPS. Comme votre NOMAD est un appareil privé et non un site web public, il utilise un certificat de sécurité auto-signé, et les navigateurs affichent un avertissement la première fois qu'ils en voient un. C'est impressionnant, mais normal pour un appareil de votre propre réseau. Pour le passer une fois pour toutes :

1. Cliquez sur **Ouvrir** sur la carte Vaultwarden. Votre navigateur affiche un message du type *« Votre connexion n'est pas privée »* ou *« Non sécurisé »*.
2. Cliquez sur **Paramètres avancés**, puis sur **Continuer vers (l'adresse de votre NOMAD)**. (Selon le navigateur, le bouton s'appelle « Continuer » ou « Accepter le risque ».)
3. Vous arrivez sur le coffre Vaultwarden. Votre navigateur retient ce choix : l'avertissement ne reviendra plus sur cet appareil.

**Créer votre coffre :** Sur la page de connexion, cliquez sur **Create account**, puis définissez votre **e-mail** et un **mot de passe principal**.

> **Votre mot de passe principal est irrécupérable.** Vaultwarden n'a ni e-mail de « mot de passe oublié » ni réinitialisation, par conception : il ne voit jamais votre mot de passe. Si vous l'oubliez, le coffre et tout son contenu sont verrouillés pour de bon. Choisissez un mot de passe robuste que vous ne perdrez pas, et pensez à le noter dans un endroit physiquement sûr.

**Vous partagez votre NOMAD ?** Par défaut, toute personne qui peut accéder à Vaultwarden peut créer son propre compte (chaque compte est séparé et chiffré). Si vous préférez que personne d'autre ne puisse s'inscrire une fois le vôtre créé :

1. Créez d'abord votre propre compte.
2. Dans le Dépôt de ravitaillement, trouvez Vaultwarden et cliquez sur **Gérer > Modifier**.
3. Dans **Variables d'environnement**, ajoutez `SIGNUPS_ALLOWED=false`.
4. Enregistrez. NOMAD reconstruit l'application et les nouvelles inscriptions sont désactivées ; les comptes existants continuent de fonctionner.

**L'utiliser depuis votre téléphone et votre navigateur :** Installez l'application ou l'extension de navigateur officielle Bitwarden et, sur son écran de connexion, choisissez l'option **auto-hébergé** (ou « URL du serveur ») et saisissez `https://(l'adresse de votre NOMAD):8480`. Certaines applications mobiles sont plus strictes avec les certificats auto-signés et peuvent refuser de se connecter ; le coffre web ouvert depuis NOMAD fonctionne toujours.

**Vos données :** Votre coffre chiffré se trouve dans le dossier `storage/vaultwarden` de votre NOMAD. Sauvegarder ce dossier sauvegarde tout. (Le panneau d'administration intégré est désactivé tant que vous ne définissez pas de jeton d'administration, ce dont la plupart des gens n'ont pas besoin.)

**Fonctionne hors ligne :** Entièrement, et en privé. Vaultwarden tourne intégralement sur votre NOMAD, stocke votre coffre en local et ne contacte personne. Les applications et extensions Bitwarden gardent aussi une copie locale de votre coffre : elles peuvent lire vos mots de passe même quand votre NOMAD ou votre téléphone est hors ligne.

## Jellyfin {% #jellyfin %}

Votre propre serveur multimédia. Indiquez à Jellyfin un dossier de films, séries, musique et photos sur votre NOMAD : il organise le tout avec jaquettes et informations, et le diffuse vers un navigateur, un téléphone, une tablette, une télévision connectée ou les applications Jellyfin. C'est une alternative privée et hors ligne aux grands services de streaming, pour les médias que vous possédez déjà.

**Site officiel :** [jellyfin.org](https://jellyfin.org) · **Code source :** [github.com/jellyfin/jellyfin](https://github.com/jellyfin/jellyfin)

**À la première ouverture, un assistant de configuration vous guide.** Il tient en quelques écrans :

1. **Langue** - choisissez la langue d'affichage (le français est disponible) et passez à la suite.
2. **Création du compte administrateur** - saisissez un nom d'utilisateur et un mot de passe. C'est le compte principal, qui contrôle le serveur : donnez-lui un vrai mot de passe et retenez-le. (Vous pourrez ajouter d'autres utilisateurs, y compris des comptes restreints pour les enfants, depuis le tableau de bord.)
3. **Ajout de vos médias** - ajoutez une médiathèque et choisissez un type de contenu. Pour simplifier, NOMAD a déjà créé un dossier pour chaque type dans votre dossier media : il suffit de faire pointer chaque médiathèque vers celui qui convient :
   - médiathèque **Films** → dossier `Movies`
   - médiathèque **Séries** → dossier `TV Shows`
   - médiathèque **Musique** → dossier `Music`
   - médiathèque **Photos** → dossier `Photos`

   **Faites pointer chaque médiathèque vers son propre dossier, pas vers le dossier `media` entier.** C'est important : si une médiathèque pointe vers `media` lui-même (qui contient tous les autres) et une autre vers, disons, `Music` à l'intérieur, Jellyfin voit les mêmes fichiers revendiqués deux fois, y voit un « chemin en double », et votre musique n'apparaît pas, sans message d'erreur. Un dossier par médiathèque : tout reste rangé et tout fonctionne. Vous pouvez aussi sauter cette étape et ajouter les médiathèques plus tard depuis le tableau de bord.
4. **Métadonnées, accès distant, fin** - acceptez les valeurs par défaut des écrans restants et terminez. Connectez-vous ensuite avec le compte que vous venez de créer.

**Ajouter vos médias :** Placez vos fichiers dans le sous-dossier correspondant du dossier **media** de votre NOMAD (le même `media` que dans File Browser) : les films dans **Movies**, les séries dans **TV Shows**, la musique dans **Music** (un dossier par album fonctionne très bien), les images dans **Photos**. Le plus simple est de téléverser les fichiers avec File Browser (ou de les déposer comme vous voulez), puis de lancer l'analyse de la médiathèque dans Jellyfin pour qu'il les prenne en compte. Jellyfin lit les sous-dossiers : un dossier d'album entier déposé dans **Music** apparaît comme un seul album. Il fonctionne aussi mieux quand les fichiers sont nommés clairement (par exemple `Nom du film (2020).mp4`), ce qui l'aide à trouver les bonnes jaquettes et informations.

**Vos données :** Vos médias se trouvent dans `storage/media`. Les réglages de Jellyfin, ses comptes utilisateurs et les jaquettes qu'il télécharge se trouvent dans `storage/jellyfin`. Vos fichiers multimédias ne sont jamais modifiés : Jellyfin se contente de les lire.

**Fonctionne hors ligne :** La diffusion de vos propres médias fonctionne entièrement hors ligne, c'est tout l'intérêt. La seule partie qui utilise Internet est la **récupération des métadonnées** : quand Jellyfin ajoute un film ou une série, il tente de télécharger jaquette, résumé et distribution depuis des bases en ligne. Hors ligne, il ne le peut pas : les éléments apparaissent avec un nom brut et sans jaquette, mais se lisent parfaitement. Une fois de retour en ligne, une analyse de la médiathèque complète les jaquettes manquantes.

> **À propos des performances de lecture :** Jellyfin lit la plupart des fichiers sans effort, mais si le format d'une vidéo n'est pas pris en charge par votre appareil, il doit la convertir à la volée (« transcodage »), ce qui sollicite beaucoup le processeur. NOMAD ne configure pas par défaut l'accélération par carte graphique pour cela : les vidéos très volumineuses ou en haute résolution peuvent saccader sur un NOMAD modeste. Lire des fichiers dans un format largement pris en charge (comme MP4/H.264) évite le transcodage et donne la lecture la plus fluide.

## Meshtastic Web {% #meshtastic-web %}

Un panneau de contrôle web pour les appareils [Meshtastic](https://meshtastic.org). Meshtastic, c'est de la messagerie radio longue portée hors réseau : de petites radios LoRa bon marché qui forment leur propre réseau maillé et envoient messages texte et positions GPS sur des kilomètres, sans réseau mobile, sans Internet et sans abonnement. Cette application sert à configurer ces radios et à lire et envoyer des messages sur un grand écran.

**Site officiel :** [meshtastic.org](https://meshtastic.org) · **Code source :** [github.com/meshtastic/web](https://github.com/meshtastic/web)

**Il vous faut une radio Meshtastic.** Cette application n'est que le panneau de contrôle. Seule, elle s'ouvre sur un écran « No devices connected », car le vrai travail se fait sur un appareil Meshtastic physique (et sur le réseau des autres radios avec lesquelles il communique). Sans radio, elle ne sert pas à grand-chose.

**À la première ouverture :** L'application s'ouvre directement, sans connexion. Cliquez sur **New Connection** : trois façons de vous connecter à votre radio sont proposées :

- **HTTP** - se connecter à une radio déjà reliée à votre Wi-Fi, en saisissant son adresse IP. **C'est la méthode à utiliser sur NOMAD** (voir ci-dessous).
- **Bluetooth** - s'appairer en Bluetooth avec une radio proche.
- **Serial** - se connecter à une radio branchée sur un port USB.

**La particularité sur NOMAD (Bluetooth et Serial exigent HTTPS) :** Les navigateurs n'autorisent un site à utiliser le Bluetooth ou l'USB que si la page est chargée sur une connexion sécurisée (HTTPS). NOMAD sert Meshtastic Web en simple HTTP : sur NOMAD, les options **Bluetooth et Serial ne se connectent donc pas**, votre navigateur les bloque. Celle qui fonctionne est **HTTP** : mettez votre radio Meshtastic sur le même réseau Wi-Fi (les radios Meshtastic savent rejoindre un Wi-Fi), puis connectez-vous ici avec son adresse IP. Si vous devez absolument vous appairer en USB ou en Bluetooth, faites-le depuis l'application mobile officielle Meshtastic ou le site web Meshtastic.

**Vos données :** Il n'y a rien à configurer ni à stocker sur votre NOMAD pour cette application. Les réglages de votre radio sont sur la radio elle-même, et les préférences de l'application dans votre navigateur. Aucun dossier NOMAD à gérer.

**Fonctionne hors ligne :** Entièrement, et c'est toute la raison d'être de Meshtastic. L'application est servie depuis votre NOMAD, et la communication avec vos radios passe par votre réseau local ou par la radio, jamais par Internet. Les seuls éléments en ligne sont les liens du pied de page (Vercel, mentions légales), sans importance pour utiliser votre réseau maillé.

## Plateforme éducative (Kolibri) {% #kolibri %}

Une plateforme d'apprentissage hors ligne complète, créée par Learning Equality. Kolibri rassemble leçons vidéo, exercices et lectures en chaînes structurées, les organise en classes et en leçons, suit la progression des élèves, et fonctionne entièrement sur votre NOMAD, sans Internet. Elle est conçue pour les écoles et les élèves des endroits peu ou pas connectés.

**Site officiel :** [learningequality.org/kolibri](https://learningequality.org/kolibri) · **Code source :** [github.com/learningequality/kolibri](https://github.com/learningequality/kolibri)

**À la première ouverture, un court assistant de configuration vous guide.** Choisissez votre type d'établissement et créez le **compte administrateur** (c'est le super-utilisateur qui gère tout l'appareil : donnez-lui un vrai mot de passe et retenez-le). Une fois connecté, vous importez du contenu pédagogique sous forme de **chaînes**. L'interface de Kolibri est disponible en français, et de nombreuses chaînes francophones existent.

**Importer du contenu :** Le contenu de Kolibri est livré sous forme de chaînes à importer. Ouvrez **Appareil → Chaînes → Importer**, puis récupérez des chaînes depuis Kolibri Studio (en ligne), ou importez-les depuis un disque local ou un autre appareil Kolibri si vous avez déjà les fichiers. Le choix est vaste : n'importez que les chaînes dont vous avez besoin, elles peuvent être volumineuses.

**Migrer le contenu depuis la Plateforme éducative (Gen 1) :** Les anciennes versions de NOMAD livraient un Kolibri bien plus ancien (l'image `treehouses/kolibri:0.12.8`). La Plateforme éducative « Gen 2 » est un Kolibri plus récent, officiel, qui s'installe **à neuf** : vos anciennes chaînes et les données de vos élèves ne sont **pas** reprises automatiquement, car les deux versions stockent leurs données de façon trop différente pour une migration sûre. Si vous utilisiez l'ancienne et voulez importer vos chaînes existantes dans la nouvelle, voici la marche à suivre :

1. Installez « Education Platform (Gen 2) » depuis le catalogue (elle tourne à côté de l'ancienne, sur un autre port : rien n'est perturbé pendant la mise en place).
2. Lancez la nouvelle, suivez l'assistant de configuration, puis, dans le menu latéral, allez dans **Appareil > Chaînes > Importer**. Choisissez l'option « Réseau local ou Internet », puis « Ajouter un nouvel appareil ». Dans la fenêtre qui s'ouvre, saisissez l'adresse IP de votre NOMAD avec le port de l'ancienne Plateforme éducative (8300 par défaut, soit par exemple `http://192.168.1.36:8300`), donnez-lui un nom (celui que vous voulez), cliquez sur « Ajouter », puis sur « Continuer ».
3. Vous pouvez alors sélectionner des chaînes une à une dans l'ancienne Plateforme éducative, ou choisir de sélectionner les chaînes entières pour tout importer d'un coup. Cliquez sur « Importer » quand vous êtes prêt : le transfert démarre.
4. Une fois satisfait de la nouvelle installation et le contenu copié, désinstallez l'ancienne Plateforme éducative depuis sa carte (elle porte un badge **ancienne**). Il est aussi recommandé de supprimer l'ancienne image et son volume de données lors de la désinstallation, pour éviter toute confusion et libérer de l'espace ; si vous préférez les garder quelque temps par précaution, c'est très bien aussi.

**Vos données :** Vos chaînes importées, vos classes et la progression de vos élèves se trouvent dans le dossier `storage/kolibri-gen2` de votre NOMAD. Sauvegarder ce dossier sauvegarde tout votre Kolibri.

**Fonctionne hors ligne :** Entièrement une fois le contenu importé, c'est la raison d'être de Kolibri. La seule étape qui utilise Internet est l'import de chaînes depuis Kolibri Studio ; tout le reste — parcourir les leçons, faire les exercices, suivre la progression — tourne intégralement sur votre NOMAD.
## MeshCore Web {% #meshcore-web %}

Un client web pour les radios [MeshCore](https://meshcore.io). MeshCore est une autre approche de la messagerie maillée LoRa longue portée hors réseau, cousine de Meshtastic : de petites radios qui forment leur propre réseau et transmettent texte et positions sur des kilomètres, sans réseau mobile, sans Internet et sans abonnement. Cette application sert à configurer une radio MeshCore et à lire et envoyer des messages sur un grand écran. Si vous n'avez pas déjà du matériel MeshCore, le client Meshtastic ci-dessus est le point de départ le plus courant. Celui-ci est là pour ceux qui utilisent MeshCore.

**Site officiel :** [meshcore.io](https://meshcore.io) · **Code source :** [github.com/aXistem-dev/meshcore-web](https://github.com/aXistem-dev/meshcore-web) (une version empaquetée du client MeshCore de Liam Cottle)

**Il vous faut une radio MeshCore.** Comme le client Meshtastic, ce n'est que le panneau de contrôle. Sans radio connectée, il n'a rien avec quoi communiquer.

**À la première ouverture, un avertissement de sécurité s'affiche. C'est normal, voici pourquoi :** MeshCore se connecte à votre radio en USB ou en Bluetooth, et les navigateurs n'autorisent une page web à utiliser l'USB ou le Bluetooth que si elle est chargée sur une connexion sécurisée (HTTPS). NOMAD sert donc cette application en HTTPS, et comme votre NOMAD est un appareil privé sans adresse web publique, il utilise un certificat auto-signé, que les navigateurs signalent la première fois. Pour le passer une fois pour toutes :

1. Cliquez sur **Ouvrir** sur la carte MeshCore Web. Votre navigateur affiche un message du type *« Votre connexion n'est pas privée »* ou *« Non sécurisé »*.
2. Cliquez sur **Paramètres avancés**, puis sur **Continuer vers (l'adresse de votre NOMAD)**. (Selon le navigateur, le bouton s'appelle « Continuer » ou « Accepter le risque ».)
3. Vous arrivez dans MeshCore Web. Votre navigateur retient ce choix : l'avertissement ne reviendra plus sur cet appareil.

**Connecter votre radio :** Utilisez **Chrome ou Edge**, qui gèrent le mieux l'USB et le Bluetooth depuis le navigateur. Branchez la radio sur l'ordinateur depuis lequel vous naviguez (USB), ou gardez-la à proximité (Bluetooth), puis connectez-vous depuis l'application. La radio se connecte à **l'ordinateur que vous utilisez**, pas au NOMAD lui-même : connectez-vous donc depuis un appareil sur lequel la radio est branchée ou à portée de Bluetooth. Certains téléphones sont plus stricts avec les certificats auto-signés et peuvent refuser la connexion ; Chrome ou Edge sur ordinateur reste le plus fiable.

**Vos données :** Il n'y a rien à configurer ni à stocker sur votre NOMAD pour cette application. Les réglages de votre radio sont sur la radio elle-même, et les préférences de l'application dans votre navigateur. Aucun dossier NOMAD à gérer.

**Fonctionne hors ligne :** Entièrement, et c'est toute la raison d'être de MeshCore. L'application est servie depuis votre NOMAD et parle directement à votre radio en USB ou en Bluetooth, jamais via Internet.

## Bibliothèque traduite {% #offline-translation %}

Permet de lire la Bibliothèque d'information dans une autre langue. Ouvrez un article : une barre **Translate this page** apparaît en haut, avec un bouton par langue installée, plus **Original** pour revenir en arrière. Votre choix est conservé quand vous passez d'un article à l'autre.

**Utile dans l'édition française :** c'est le moyen de lire en français les nombreuses références qui n'existent qu'en anglais dans le catalogue Kiwix (médecine de terrain, survie, documentation technique). Le français fait partie des langues configurées par défaut.

**Pourquoi cet outil plutôt que l'Assistant IA :** l'Assistant IA sait traduire, mais cet outil est environ 1 600 fois plus rapide sur la même machine, et il n'a pas besoin de carte graphique : il fonctionne donc sur tous les NOMAD. Il est aussi plus prudent avec les noms propres : si on lui demande de traduire une page, l'Assistant IA traduira volontiers « Project NOMAD », pas cet outil.

**Choisir les langues :** Le français, l'espagnol et l'allemand sont configurés par défaut. Pour ajouter ou retirer des langues :

1. Dans le **Dépôt de ravitaillement**, ouvrez le menu **Gérer** de la Bibliothèque traduite et choisissez **Modifier**.
2. Dans **Variables d'environnement**, trouvez `TRANSLATE_LANGS=fr,es,de`.
3. Modifiez la liste des codes de langue, séparés par des virgules. Par exemple, `TRANSLATE_LANGS=fr,es,de,sv` ajoute le suédois.
4. Cliquez sur **Enregistrer**. L'application redémarre, télécharge les nouvelles langues et ajoute un bouton pour chacune à la barre **Translate this page**.

Ajouter une langue nécessite une connexion Internet, et chacune occupe entre 45 Mo et 140 Mo environ sur le disque. Les langues déjà présentes continuent de fonctionner hors ligne. Retirer un code de la liste ne supprime pas une langue déjà téléchargée : elle reste dans `storage/translate/models` et conserve son bouton.

Ces 50 langues sont disponibles. Le chinois ne l'est pas encore.

| Langue | Code |
|---|---|
| Afrikaans | `af` |
| Arabe | `ar` |
| Basque | `eu` |
| Bengali | `bn` |
| Bosnien | `bs` |
| Bulgare | `bg` |
| Catalan | `ca` |
| Croate | `hr` |
| Tchèque | `cs` |
| Danois | `da` |
| Néerlandais | `nl` |
| Estonien | `et` |
| Finnois | `fi` |
| Français | `fr` |
| Galicien | `gl` |
| Allemand | `de` |
| Grec | `el` |
| Gujarati | `gu` |
| Hébreu | `he` |
| Hindi | `hi` |
| Hongrois | `hu` |
| Islandais | `is` |
| Indonésien | `id` |
| Italien | `it` |
| Japonais | `ja` |
| Kannada | `kn` |
| Coréen | `ko` |
| Letton | `lv` |
| Lituanien | `lt` |
| Malais | `ms` |
| Malayalam | `ml` |
| Marathi | `mr` |
| Norvégien | `nb` |
| Persan | `fa` |
| Polonais | `pl` |
| Portugais | `pt` |
| Roumain | `ro` |
| Russe | `ru` |
| Serbe | `sr` |
| Slovaque | `sk` |
| Slovène | `sl` |
| Espagnol | `es` |
| Suédois | `sv` |
| Tamoul | `ta` |
| Télougou | `te` |
| Thaï | `th` |
| Turc | `tr` |
| Ukrainien | `uk` |
| Ourdou | `ur` |
| Vietnamien | `vi` |

**Le premier démarrage nécessite Internet.** Les modèles de langue se téléchargent au premier lancement de l'application, comme pour l'installation de n'importe quelle autre. Ensuite, tout est hors ligne. Si vous l'installez sans connexion, l'application démarre quand même et la bibliothèque fonctionne, simplement sans traduction tant qu'elle n'a pas pu récupérer les modèles.

**Ce qui n'est pas traduit :** les tableaux et les infoboxes, le titre de la page dans l'onglet du navigateur, et les résultats de recherche de Kiwix. La recherche porte toujours sur la langue d'origine : cherchez dans la langue du contenu (en anglais pour un contenu anglais), puis traduisez l'article sur lequel vous arrivez.

**À propos des deux boutons de langue :** la barre d'outils de la bibliothèque comporte un globe qui change la langue des *menus* autour de la page. La barre ajoutée par cette application change celle de l'*article*. Ce sont deux choses différentes, placées près l'une de l'autre ; c'est dommage, mais ce n'est pas déplaçable.

**Fiabilité :** c'est de la traduction automatique, et elle est littérale. Elle est très bonne pour saisir le sens d'un article. Soyez prudent si vous vous y fiez pour une formulation médicale ou de sécurité précise, où le terme correct dans une autre langue n'est souvent pas le terme littéral.

**Vos données :** les modèles de langue se trouvent dans `storage/translate/models`. Rien de ce que vous lisez n'est stocké ni envoyé où que ce soit.

**Fonctionne hors ligne :** oui, une fois les modèles téléchargés.
