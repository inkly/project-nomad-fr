# Notes de version

## Version en préparation

### Nouveautés

### Corrections

### Améliorations
- **Dependencies**: update various dependencies to their latest versions to improve security and stability (#1727). Thanks @jakeaturner for the contribution!

## Version 1.35.2 - 24 novembre 2026

### Nouveautés

### Corrections
- **Applications** : conserve un emplacement d'interface de type chemin quand on modifie une application, pour que la tuile Assistant IA ouvre la discussion et non l'API Ollama, et répare les lignes déjà enregistrées avec le mauvais emplacement (#1584, #1604). Merci à @FuryNocturn et @jakeaturner pour la contribution !
- **Collections** : redirige Médecine militaire vers son ZIM renommé (#1556). Merci à @suvenaga pour la contribution !
- **Collections** : les installations, mises à jour et nettoyages continuent de fonctionner quand openZIM renomme un ZIM du catalogue (#1561, #1588). Merci à @chriscrosstalk pour la contribution !
- **Docker** : limite les journaux des conteneurs à 3 x 10 Mo pour qu'ils ne remplissent pas le disque système (#1419). Merci à @chriscrosstalk pour la contribution !
- **Documentation** : empêche un avertissement Markdoc de faire tomber une page de documentation, ce qui renvoyait une erreur 500 sur la FAQ (#1431). Merci à @mmoyles87 pour la contribution !
- **Téléchargements** : évite les pertes de contenu dues à la détection de Wikipédia, aux fichiers partiels, aux annulations et aux disques pleins, et marque comme définitifs les échecs qui ne sont pas retentés (#1488). Merci à @FuryNocturn et @jakeaturner pour la contribution !
- **Téléchargements** : choisit l'unité de vitesse après l'arrondi : une vitesse proche de la limite affiche 1,0 Ko/s au lieu de 1024 o/s (#1565). Merci à @Yi-111-a pour la contribution !
- **Carte graphique** : signale une carte graphique Intel comme non prise en charge plutôt que comme saine, empêche les puces graphiques intégrées Intel de passer pour des cartes dédiées, et n'émet pas de verdict quand un Ollama externe assure l'inférence (#1404, #1612). Merci à @Yi-111-a et @jakeaturner pour la contribution !
- **Installation** : vérifie la propagation des montages et les ports publiés avant que l'installeur n'écrive quoi que ce soit sur la machine (#1333). Merci à @rcronk pour la contribution !
- **Cartes** : sert les ressources et styles de carte avec CORS pour que d'autres applications puissent les lire, sans exposer l'API d'écriture (#1257). Merci à @cclavin pour la contribution !
- **Cartes** : laisse 10 minutes à l'estimation de taille d'une région, signale clairement un dépassement de délai et arrête les estimations abandonnées par l'utilisateur (#1423). Merci à @chriscrosstalk pour la contribution !
- **RAG** : se positionne directement sur les lots d'un ZIM au lieu de le relire depuis le début, et ne met plus un fichier en échec sur son dernier lot vide (#1386). Merci à @aaronvt et @jakeaturner pour la contribution !
- **Sécurité** : fige les versions de sécurité de Node du 21 octobre et du 11 novembre 2026 ainsi que les versions corrigées d'undici, et lance l'intégration continue sur la version de Node livrée (#1459, #1600). Merci à @cpugenius et @jakeaturner pour la contribution !
- **Traduction** : ne redémarre plus en boucle sur les processeurs sans AVX, et indique pourquoi la traduction est indisponible (#1527). Merci à @MiguelGalrao pour la contribution !
- **Interface** : le lien Journaux des services de la barre latérale respecte une adresse personnalisée (#1374). Merci à @Yi-111-a et @chriscrosstalk pour la contribution !

### Améliorations
- **Documentation** : simplifie la section de la FAQ sur la mémoire nécessaire (#1430). Merci à @mdtasnimulhoque pour la contribution !

## Version 1.35.1 - 5 octobre 2026

### Nouveautés

### Corrections
- **IA** : teste un modèle que la liste annonce sans vision avant de désactiver les images jointes : `gemma3` accepte de nouveau les images (#1409). Merci à @chriscrosstalk pour la contribution !
- **Traduction** : transmet les redirections d'origine au lieu de les suivre : les livres s'ouvrent avec leur mise en forme et leurs liens d'articles fonctionnent (#1379). Merci à @chriscrosstalk pour la contribution !
- **Traduction** : télécharge toutes les langues publiées au lieu de planter sur les modèles en préversion, et liste toutes les langues prises en charge dans la documentation (#1405). Merci à @chriscrosstalk pour la contribution !

### Améliorations

## Version 1.35.0 - 29 septembre 2026

### Nouveautés
- **IA** : prise en charge des images jointes dans la discussion, analysées en local (#1288). Merci à @gabegraves et @chriscrosstalk pour la contribution !
- **IA** : affiche le document source et sa date en citation sous les réponses RAG (#1287). Merci à @chriscrosstalk pour la contribution !
- **IA** : budgète le prompt et règle réellement la fenêtre de contexte sur un chemin de discussion Ollama natif (#1253). Merci à @jakeaturner pour la contribution !
- **IA** : donne à la discussion un échantillonneur avec quatre profils de style de réponse au lieu des réglages par défaut du moteur (#1282). Merci à @jakeaturner pour la contribution !
- **IA** : contraint les appels de tâches structurées (titres, suggestions, réécriture de requête) au lieu de simplement le demander (#1259). Merci à @jakeaturner pour la contribution !
- **IA** : permet à la recherche documentaire de s'abstenir grâce à un seuil de pertinence après reclassement (#1281). Merci à @jakeaturner pour la contribution !
- **IA** : ajoute un contrôle de pertinence facultatif contre les résultats hors sujet (#1365). Merci à @jakeaturner pour la contribution !
- **IA** : permet de désigner un modèle léger pour les tâches annexes (#1244). Merci à @jakeaturner pour la contribution !
- **IA** : rend la recherche RAG facultative pour chaque discussion (#1247). Merci à @jakeaturner pour la contribution !
- **Tableau de bord** : tuiles de liens ajoutées par l'utilisateur pour des services que NOMAD ne gère pas (#1293). Merci à @chriscrosstalk pour la contribution !
- **Base de connaissances** : interrupteur d'activation par fichier, regroupement par collection et activation groupée (#1286). Merci à @just-jbc et @chriscrosstalk pour la contribution !
- **Bibliothèque Kiwix** : parcourt le catalogue Kiwix distant dans toutes les langues, plus seulement en anglais (#1299). Merci à @chriscrosstalk pour la contribution !
- **Cartes** : gestion complète des repères (visibilité, recherche et tri, icône et couleur par repère, navigation par coordonnées, confirmation de suppression) (#1291). Merci à @kennethbrewer3 et @chriscrosstalk pour la contribution !
- **Traduction** : traduction automatique hors ligne pour la Bibliothèque d'information, livrée comme application du Dépôt de ravitaillement (#1292). Merci à @chriscrosstalk pour la contribution !

### Corrections
- **IA** : empêche la sortie `<think>` de fuiter dans les titres, les suggestions et la réécriture RAG (#1254). Merci à @jakeaturner pour la contribution !
- **IA** : signale comme un échec, et non comme un succès, le téléchargement raté d'un modèle Ollama (#1274). Merci à @chriscrosstalk pour la contribution !
- **IA** : ne sonde plus le point d'accès natif de vectorisation sur un moteur autre qu'Ollama (#1284). Merci à @chriscrosstalk pour la contribution !
- **IA** : ne classe plus le moteur comme « non Ollama » quand il est simplement injoignable (#1357). Merci à @chriscrosstalk pour la contribution !
- **IA** : passe la version figée d'Ollama à 0.33.3 pour corriger le blocage à la déconnexion (#1356). Merci à @chriscrosstalk pour la contribution !
- **IA** : retire l'avertissement, obsolète depuis longtemps, sur le modèle de réécriture par défaut (#1249). Merci à @jakeaturner pour la contribution !
- **Benchmark** : affiche le score v2 dans l'historique des benchmarks (#1210). Merci à @chriscrosstalk pour la contribution !
- **Benchmark** : WSL2 n'envoie plus « Microsoft Basic Render Driver » comme modèle de carte graphique (#1277). Merci à @chriscrosstalk pour la contribution !
- **Discussion** : interrompt les flux de réponse abandonnés (#1220). Merci à @NgoQuocViet2001 pour la contribution !
- **Discussion** : ne plafonne plus les réponses à 1024 jetons et signale les troncatures (#1360). Merci à @jakeaturner pour la contribution !
- **Discussion** : affiche le message de l'utilisateur avant de créer la session (#1301). Merci à @chriscrosstalk pour la contribution !
- **Contenu** : retélécharge les mises à jour de contenu après une tentative échouée (#1213). Merci à @Osamaali313 pour la contribution !
- **Base de données** : autorise `dataset` dans `installed_resources.resource_type` (#1243). Merci à @rcorvus pour la contribution !
- **Téléchargements** : protège contre les tâches de modèle orphelines (#1245). Merci à @NgoQuocViet2001 pour la contribution !
- **Carte graphique** : détecte dans les journaux le repli d'Ollama sur le processeur pour déclencher la réparation automatique (#1109). Merci à @fpolica91 pour la contribution !
- **Carte graphique** : détecte le repli d'Ollama sur le processeur avec AMD et propose le bon correctif (#1370). Merci à @jakeaturner pour la contribution !
- **Carte graphique** : un `/dev/kfd` manquant ne bloque plus entièrement l'installation de l'Assistant IA (#1276). Merci à @chriscrosstalk pour la contribution !
- **Carte graphique** : conserve un réglage AMD HSA existant lors d'une réinstallation ou d'une mise à jour (#1390). Merci à @jakeaturner pour la contribution !
- **Installation** : ajoute un délai maximal aux tests de disponibilité de Redis (#1347). Merci à @dajiaohuang pour la contribution !
- **Installation** : reconnaît la chaîne lspci HawkPoint1 pour la détection des cartes AMD gfx1103 (#1385). Merci à @Yi-111-a pour la contribution !
- **Base de connaissances** : ne laisse plus de vecteurs Qdrant orphelins quand un ZIM est supprimé ou remplacé (#1227). Merci à @just-jbc pour la contribution !
- **Base de connaissances** : le nettoyage des orphelins ne purge plus un dossier racine vide mais présent (#1393). Merci à @jakeaturner pour la contribution !
- **Base de connaissances** : enregistre l'interrupteur d'activation d'une source même sans ligne d'état d'indexation (#1395). Merci à @jakeaturner pour la contribution !
- **Cartes** : la préparation du fond de carte mondial ne lance plus deux fois l'extraction pmtiles (#1394). Merci à @jakeaturner pour la contribution !
- **File de tâches** : purge les tâches terminées avant de les relancer, pour que des téléchargements ne soient pas abandonnés en silence (#1225). Merci à @chriscrosstalk pour la contribution !
- **File de tâches** : la reprise des tâches bloquées ne dédouble plus la chaîne de vectorisation (#1270). Merci à @chriscrosstalk pour la contribution !
- **RAG** : n'abandonne plus un ZIM après un seul lot peu fourni (#1242). Merci à @rcorvus pour la contribution !
- **Sécurité** : rejette les adresses personnalisées trop longues (#1354). Merci à @dajiaohuang pour la contribution !
- **Seeder** : conserve le port hôte d'une application installée lors de la synchronisation du catalogue (#1300). Merci à @johno10661 et @chriscrosstalk pour la contribution !
- **Système** : résout aussi un nom de carte graphique générique sur la page Système (#1285). Merci à @chriscrosstalk pour la contribution !
- **Interface** : rétablit le contraste du texte en mode nuit (#1358). Merci à @Tiancheng-Xu pour la contribution !
- **ZIM** : prend en compte les ZIM en variantes et non anglophones dans la vérification des mises à jour (#1298). Merci à @chriscrosstalk pour la contribution !

### Améliorations
- **Marque** : remplace l'ancien badge N.O.M.A.D. par le nouveau logo (#1375). Merci à @chriscrosstalk pour la contribution !
- **CI** : ajoute un déclenchement hebdomadaire à la validation des adresses des collections (#1217). Merci à @cclavin pour la contribution !
- **Tableau de bord** : resserre la description de la tuile Référence médicaments (#1297). Merci à @chriscrosstalk pour la contribution !
- **Documentation** : ajoute SECURITY.md et renforce .gitignore pour les fichiers d'identifiants (#1223). Merci à @chriscrosstalk pour la contribution !
- **Documentation** : indique l'espace disque dont NOMAD a besoin avant tout contenu (#1278). Merci à @chriscrosstalk pour la contribution !
- **Évaluation** : banc d'évaluation standardisé de la qualité RAG, avec un corpus figé et un jeu de questions de référence (#1233). Merci à @jakeaturner pour la contribution !
- **Installation** : ajoute la bannière ASCII de Project NOMAD à l'installeur (#1310). Merci à @chriscrosstalk pour la contribution !

## Version 1.34.0 - 4 août 2026

### Nouveautés
- **IA** : nomad.md pour des instructions personnalisées (#1127). Merci à @jakeaturner pour la contribution !
- **IA** : interrupteur de réflexion par modèle, avec un réglage global par défaut (désactivé) (#1079). Merci à @chriscrosstalk pour la contribution !
- **Documentation de l'API** : documentation OpenAPI générée automatiquement, avec l'interface Scalar (#1128). Merci à @jakeaturner pour la contribution !
- **Benchmark** : sysbench officiel multi-architecture, empreinte résolue, métadonnées de plateforme (#1158). Merci à @chriscrosstalk pour la contribution !
- **Benchmark** : fixe la référence IA du score v2 à 13,2 (valeur mesurée, auparavant provisoire) (#1097). Merci à @chriscrosstalk pour la contribution !
- **Benchmark** : bannière du tableau de bord invitant à relancer le benchmark pour le score v2 (#1096). Merci à @chriscrosstalk pour la contribution !
- **Benchmark** : client applicatif du score v2 — valeurs brutes, score non plafonné, format v2 et interface. Merci à @chriscrosstalk pour la contribution !
- **Benchmark** : durcissement du banc de test — échec explicite, version de sysbench figée, provenance enregistrée (#1089). Merci à @chriscrosstalk pour la contribution !
- **Benchmark** : révélation du score en fin de test et affichage de l'utilisation de la carte graphique NVIDIA (#1087). Merci à @chriscrosstalk pour la contribution !
- **Benchmark** : mesures sysbench de référence prises pendant le test et bandeau de résultats (#1085). Merci à @chriscrosstalk pour la contribution !
- **Benchmark** : télémétrie en direct pendant les benchmarks (#1082) (#1084). Merci à @chriscrosstalk pour la contribution !
- **Collections** : prise en charge des téléchargements à accès réservé pour les contenus sélectionnés auto-hébergés (#1172). Merci à @chriscrosstalk pour la contribution !
- **Packs créateurs** : packs vidéo par créateur à accès réservé, hors ligne via Kiwix (#1106). Merci à @chriscrosstalk pour la contribution !
- **Tableau de bord** : ajoute une bannière « Quoi de neuf » refermable pour la v1.34 (#1112). Merci à @chriscrosstalk pour la contribution !
- **Tableau de bord** : complète les nouveautés mises en avant de la v1.34 (#1197). Merci à @chriscrosstalk pour la contribution !
- **Informations de débogage** : ajoute des diagnostics sur le stockage, Docker, l'état de la carte graphique et les mises à jour automatiques (#1102). Merci à @chriscrosstalk pour la contribution !
- **Référence médicaments** : Ajoute une référence médicaments FDA hors ligne (notices, vue des interactions, situations, remèdes) (#1040). Merci à @caweis pour la contribution !
- **Bibliothèque Kiwix** : Lignes dépliables dans l'explorateur de la bibliothèque Kiwix (#1060). Merci à @jarvisxyz pour la contribution !
- **Cartes** : ajoute un champ de notes à la fenêtre de pose d'un repère (#926). Merci à @chriscrosstalk pour la contribution !
- **RAG** : ajoute un classement par sujet et par collection à la base de connaissances (#1063). Merci à @just-jbc pour la contribution !

### Corrections
- **IA** : diffuse la réflexion depuis le champ reasoning de /v1 et interrompt à la déconnexion du client (#1078). Merci à @chriscrosstalk pour la contribution !
- **IA** : ne force plus HSA_OVERRIDE=11.0.0 sur les puces graphiques intégrées AMD prises en charge nativement (#1076). Merci à @chriscrosstalk pour la contribution !
- **IA** : définit OLLAMA_IGPU_ENABLE lors de la configuration AMD pour que les puces graphiques intégrées soient utilisées (#1074). Merci à @chriscrosstalk pour la contribution !
- **IA** : force gfx1103 (780M) sur HSA_OVERRIDE 11.0.0 pour qu'il reste sur la carte graphique (#1134). Merci à @jakeaturner pour la contribution !
- **Benchmark** : corrige diverses erreurs TypeScript. Merci à @jakeaturner pour la contribution !
- **Benchmark** : un test partiel n'est pas le score NOMAD (nouveau libellé et renormalisation) (#1088). Merci à @chriscrosstalk pour la contribution !
- **Benchmark** : retire un réglage de progression obsolète (#1136). Merci à @NgoQuocViet2001 pour la contribution !
- **Benchmark** : donne une raison claire quand l'envoi au classement échoue (#1138). Merci à @chriscrosstalk pour la contribution !
- **Benchmark** : préchauffe le modèle d'IA avant les mesures chronométrées, pour des scores reproductibles (#1140). Merci à @chriscrosstalk pour la contribution !
- **Benchmark** : bloque l'envoi au classement quand l'IA tourne sur une machine distante (#1157). Merci à @chriscrosstalk pour la contribution !
- **Benchmark** : ne bloque pas l'envoi quand la machine d'IA est cette machine (#1166). Merci à @chriscrosstalk pour la contribution !
- **Discussion** : rend la mise en page des conversations adaptative (#1090). Merci à @Bortlesboat pour la contribution !
- **Discussion** : ouvre la discussion complète sur place plutôt que dans une nouvelle fenêtre (#1181). Merci à @chriscrosstalk pour la contribution !
- **Contenu** : résout l'adresse actuelle du ZIM avant le téléchargement (#1091). Merci à @NgoQuocViet2001 pour la contribution !
- **Contenu** : actualise les ZIM installés à la fin d'un téléchargement pour éliminer les entrées fantômes (#1099). Merci à @chriscrosstalk pour la contribution !
- **Packs créateurs** : ajoute l'image de bannière manquante de Modern Rogue (#1147). Merci à @chriscrosstalk pour la contribution !
- **Téléchargements** : envoie un User-Agent descriptif pour que les miroirs Wikimedia ne répondent plus 403 (#1114). Merci à @chriscrosstalk pour la contribution !
- **Téléchargements** : ajoute un bouton Réessayer et un lien de téléchargement de la ressource pour les téléchargements échoués (#1059). Merci à @jarvisxyz pour la contribution !
- **Téléchargements** : le point d'accès des tâches ne renvoie plus d'erreur 500 sur une tâche BullMQ orpheline (#1191). Merci à @chriscrosstalk pour la contribution !
- **Téléchargements** : ne retente plus pendant quatre heures un droit d'accès refusé (#1205). Merci à @chriscrosstalk pour la contribution !
- **Téléchargements** : permet la reprise des téléchargements de contenu interrompus (#1202). Merci à @chriscrosstalk pour la contribution !
- **Installation facile** : assistant simplifié et recommandations de modèles plus fiables (#1110). Merci à @chriscrosstalk pour la contribution !
- **Installation** : définit header_red et les couleurs manquants dans les scripts de désinstallation et de mise à jour (#1098). Merci à @chriscrosstalk pour la contribution !
- **Base de connaissances** : la liste déroulante des collections n'est plus rognée, la fenêtre est élargie (#1198). Merci à @chriscrosstalk pour la contribution !
- **Base de connaissances** : conserve la collection quand un fichier est indexé après son affectation (#1200). Merci à @chriscrosstalk pour la contribution !
- **KVStore** : corrige la clé apps.homebox manquante. Merci à @jakeaturner pour la contribution !
- **Cartes** : avertit quand le fond de carte mondial manque, au lieu d'afficher une carte grise sans explication (#1104). Merci à @not-knope pour la contribution !
- **RAG** : ajoute une vraie extraction du texte des .docx avec mammoth (#1100). Merci à @just-jbc pour la contribution !
- **RAG** : ne recrée plus les index de charge utile à chaque document vectorisé (#1135). Merci à @bragaus pour la contribution !
- **Contenu** : respecte la politique d'indexation quand un ZIM est téléversé localement (#1184). Merci à @chriscrosstalk pour la contribution !
- **Dépôt de ravitaillement** : génère le « pepper » de la clé d'API de Homebox pour qu'il ne redémarre plus en boucle (#1077). Merci à @chriscrosstalk pour la contribution !
- **Interface** : ajoute un lien vers la référence de l'API dans la barre latérale des Réglages. Merci à @jakeaturner pour la contribution !
- **Mise à jour** : supprime les images remplacées après une mise à jour pour récupérer de l'espace disque (#1101). Merci à @chriscrosstalk pour la contribution !

### Améliorations
- **Marque** : ajoute ™ au nom Project NOMAD aux endroits les plus visibles. Merci à @chriscrosstalk pour la contribution !
- **Marque** : uniformise le nom de marque en Project NOMAD et abandonne le rétroacronyme. Merci à @chriscrosstalk pour la contribution !
- **Build** : exécute l'étape de génération de code de la référence médicaments (#1132). Merci à @jakeaturner pour la contribution !
- **Dépôt de ravitaillement** : retire la carte orpheline Meshtastic Daemon (#1049). Merci à @chriscrosstalk pour la contribution !
- **Catalogue** : ajoute le pack créateur The Modern Rogue (développement) (#1146). Merci à @chriscrosstalk pour la contribution !
- **CI** : corrige la validation des adresses des collections. Merci à @jakeaturner pour la contribution !
- **Collections** : met à jour des adresses périmées (#1148). Merci à @jakeaturner pour la contribution !
- **Collections** : corrige quatre adresses de téléchargement Wikipédia mortes (#1189). Merci à @chriscrosstalk pour la contribution !
- **Gestionnaire de contenu** : filtre les sections sans contenu et restitue les tableaux lors de l'extraction des ZIM (#1044). Merci à @chriscrosstalk pour la contribution !
- **Dépendances** : met à jour tar, vite et dockerode dans admin. Merci à @jakeaturner pour la contribution !
- **Dépendances** : met à jour axios et systeminformation dans admin. Merci à @jakeaturner pour la contribution !
- **Documentation** : rend les conseils de déplacement du stockage exacts et cohérents (#1103). Merci à @chriscrosstalk pour la contribution !
- **Documentation** : ajoute une section sur la cohérence de l'interface (#1080). Merci à @chriscrosstalk pour la contribution !
- **Documentation** : recommande Ubuntu 26.04 LTS comme système de base par défaut (#1141). Merci à @chriscrosstalk pour la contribution !
- **Documentation** : fait pointer MeshCore Web vers le site officiel meshcore.io (#1142). Merci à @chriscrosstalk pour la contribution !
- **Référence médicaments** : fait du JSON des collections la source unique des données sélectionnées (#1130). Merci à @caweis pour la contribution !
- **Référence médicaments** : refonte en onglets avec recherche regroupée, sélection de plusieurs situations et avertissement à valider (#1137). Merci à @chriscrosstalk pour la contribution !

## Version 1.33.0 - 23 juin 2026

### Nouveautés
- **Dépôt de ravitaillement — applications personnalisées** : Le Dépôt de ravitaillement est le nouvel espace de NOMAD pour les applications installables, et il vous permet désormais de lancer vos *propres* conteneurs Docker, en plus du catalogue sélectionné. Indiquez une image, des correspondances de ports, des montages de volumes, des variables d'environnement et des limites de mémoire et de processeur : NOMAD le démarre comme un conteneur voisin qu'il gère. Une vérification préalable en direct signale les conflits de ports et les limites de ressources pendant la saisie et bloque les configurations dangereuses, avec une option « installer quand même » pour les simples avertissements (par exemple un registre non fiable ou une étiquette `:latest`). Les applications personnalisées installées peuvent être modifiées, mises à jour (nouveau téléchargement puis recréation, avec retour arrière sûr si le nouveau conteneur échoue) et supprimées (avec l'image si vous le souhaitez), et chaque application installée — du catalogue ou personnalisée — dispose de fenêtres **Journaux** et **Statistiques** par conteneur. Les montages de chemins de l'hôte sont protégés contre les évasions, et les journaux et statistiques sont limités aux conteneurs gérés par NOMAD. Merci à @jakeaturner pour la contribution !
- **Dépôt de ravitaillement — prise en main et correctifs des applications du catalogue** : Chaque application du catalogue est désormais livrée avec un guide de prise en main propre à NOMAD (premier lancement, identifiants par défaut, emplacement des données, ce qui fonctionne ou non hors ligne), accessible depuis **Gérer › Documentation** sur sa carte. S'y ajoute une série de correctifs d'installation pour que les neuf applications documentées — Stirling PDF, File Browser, Calibre-Web, IT Tools, Excalidraw, Homebox, Vaultwarden, Jellyfin, Meshtastic Web — fonctionnent d'emblée : identifiants prédéfinis au lieu de mots de passe aléatoires enfouis dans les journaux, bibliothèque Calibre fournie, HTTPS par défaut quand l'application exige un contexte sécurisé (Vaultwarden), ports internes corrigés (Meshtastic Web), dossiers multimédias créés d'avance (Jellyfin) et passage à une image maintenue (Homebox). Vous pouvez aussi **modifier les applications du catalogue**, et plus seulement les personnalisées : les modifications sont fusionnées dans la configuration existante de l'application (en conservant les réglages avancés comme les demandes de carte graphique) et marquent l'application pour que le catalogue ne l'écrase plus, tandis que les applications non modifiées continuent de recevoir les mises à jour du catalogue. Merci à @chriscrosstalk pour la contribution !
- **Mises à jour automatiques du cœur** : L'image principale de NOMAD peut désormais se mettre à jour toute seule, sous le contrôle de plusieurs garde-fous. C'est facultatif et désactivé par défaut, cela ne s'exécute que dans une plage horaire définie par l'utilisateur, et seules les versions stables strictement plus récentes de la même version majeure sont appliquées (les changements de version majeure restent manuels), après un délai de carence réglable — et après vérification du conteneur de mise à jour, de l'absence de mise à jour, de téléchargement ou d'installation en cours, et d'un espace disque suffisant. La fonction se désactive d'elle-même après plusieurs vrais échecs, tandis que les recherches de version échouées faute de connexion sont simplement ignorées. Réglages → Mises à jour présente l'interrupteur, la plage horaire, le délai de carence et l'état en direct. C'est le premier volet de la trilogie des mises à jour automatiques. Merci à @jakeaturner pour la contribution !
- **Mises à jour automatiques des applications** : Les applications installées (les conteneurs voisins du « Dépôt de ravitaillement ») peuvent désormais se tenir à jour toutes seules, avec des mises à jour mineures et correctives facultatives, sur le modèle de la mise à jour automatique du cœur. Elles demandent un double accord — un interrupteur général dans Réglages → Mises à jour **et** un interrupteur par application dans le Dépôt de ravitaillement — et respectent la plage horaire commune, le délai de carence, les vérifications préalables (disque, opérations en cours) et un espacement des tentatives par application après un échec. Les versions majeures ne sont jamais appliquées automatiquement. Merci à @jakeaturner pour la contribution !
- **Mises à jour automatiques du contenu** : Dernier volet de la trilogie des mises à jour automatiques : les fichiers ZIM de Kiwix et les cartes PMTiles installés peuvent désormais se mettre à jour tout seuls, si vous l'activez. Les mises à jour de contenu ont leur propre plage nocturne et leur propre limite de débit (distinctes de celles des applications et du cœur, car ces téléchargements pèsent plusieurs gigaoctets), interrogent directement les catalogues Kiwix et PMTiles (sans plus dépendre de l'API externe de Project NOMAD) et gardent la Base de connaissances de l'IA synchronisée quand un ZIM est remplacé. Merci à @jakeaturner pour la contribution !
- **Dépôt de ravitaillement — adresses d'ouverture personnalisées** : Vous pouvez désormais remplacer le lien « Ouvrir » d'une application par une adresse de proxy inverse ou de DNS local (par exemple `https://jellyfin.myhomelab.net`). Ce remplacement est stocké à part : le lien par défaut reste toujours récupérable, il survit aux réinitialisations du catalogue et aux mises à niveau, et il est validé côté client comme côté serveur. Merci à @jakeaturner pour la contribution !
- **Dépôt de ravitaillement — versions et mises à jour plus visibles** : Les cartes d'applications affichent désormais la version installée à côté du nom (par exemple `Kiwix · 3.7.0`), et la pastille « Mise à jour disponible » ressort avec un fond orange désert plein, pour que les mises à jour disponibles attirent vraiment l'œil. Merci à @chriscrosstalk pour la contribution !
- **Cartes — vue mémorisée** : La page Cartes retient désormais votre position et votre zoom d'un rechargement à l'autre, au lieu de revenir à la vue par défaut sur les États-Unis. La vue enregistrée est contrôlée : une valeur corrompue ramène sans risque à la vue par défaut. Merci à @chriscrosstalk pour la contribution !
- **Gestionnaire de contenu — réanalyse de la bibliothèque** : Un nouveau bouton « Réanalyser la bibliothèque » reconstruit l'index Kiwix à partir des fichiers ZIM présents sur le disque : les fichiers **copiés à la main** hors du circuit de téléchargement de NOMAD (clé USB, SSH, partage réseau) peuvent être servis sans passer par un terminal. Il indique combien de nouveaux livres ont été trouvés et, en mode bibliothèque, recharge à chaud sans redémarrer le conteneur. Merci à @chriscrosstalk pour la contribution !
- **Configuration — choix de la base Redis** : Ajout d'une variable d'environnement `REDIS_DB` pour choisir la base logique Redis (0 à 15) de la file de tâches et du transport des mises à jour en direct. Cela évite les collisions de clés quand une même instance Redis sert plusieurs piles (courant dans un labo domestique). La valeur par défaut reste la base 0, sans changement de comportement. Merci à @johno10661 pour la contribution !
- **Réglages avancés — adresse du test Internet** : Ajout d'une page Réglages avancés, avec une option pour remplacer l'adresse « balise » du test de connexion Internet (d'autres réglages avancés suivront). Jusque-là, il fallait modifier une variable d'environnement et redémarrer le conteneur. L'ancienne variable d'environnement reste prise en compte si vous l'avez définie. Merci à @jakeaturner pour la contribution !
- **RAG** : Les tâches de vectorisation peuvent désormais être annulées, ce qui permet de débloquer celles qui restent coincées sans avoir explicitement échoué. Merci à @jakeaturner pour la contribution !

### Corrections
- **Stockage** : Quand le volume de stockage d'admin est déplacé sur un autre disque, les applications filles (Kiwix, Ollama, Qdrant, Flatnotes, Kolibri) suivent désormais automatiquement vers le nouvel emplacement, au lieu de monter l'ancien chemin vide. La racine de stockage de l'hôte est maintenant déduite du montage réel d'admin, avec un remplacement explicite par `NOMAD_STORAGE_PATH` et des commentaires plus clairs dans le fichier compose. Merci à @chriscrosstalk pour le correctif !
- **Système** : Une mise à jour de service échouée revient désormais au conteneur précédent si le nouveau ne démarre pas : le service reste disponible dans l'ancienne version au lieu d'être laissé à l'arrêt. Tout conteneur résiduel est aussi nettoyé, pour qu'une nouvelle tentative ne reste pas bloquée indéfiniment. Merci à @chriscrosstalk pour le correctif !
- **Système** : Les échecs d'installation de service dus à un conflit de port sur l'hôte (souvent un Ollama natif déjà installé sur le port 11434) affichent désormais un message clair, avec les commandes exactes pour le résoudre, au lieu d'une erreur Docker brute. Merci à @chriscrosstalk pour le correctif !
- **Système** : Le bouton Mettre à jour de chaque service est désormais désactivé et affiche « Mise à jour... » pendant l'opération, ce qui empêche les doubles clics qui provoquaient des erreurs Docker. Cet état est persistant : il survit à un rechargement de page pendant un téléchargement de plusieurs gigaoctets. Merci à @chriscrosstalk pour le correctif !
- **Mises à jour du système** : La recherche de mises à jour ne plante plus pour les images de plus de 1 000 étiquettes (par exemple Ollama). Les adresses de pagination du registre sont maintenant résolues correctement : « Rechercher des mises à jour » renvoie les versions au lieu d'échouer en silence — ce qui corrige un Ollama qui semblait figé sur une ancienne version. Merci à @chriscrosstalk pour le correctif !
- **Système** : Le test de connexion Internet n'affiche plus « Pas de connexion Internet » sur les réseaux qui bloquent ou détournent le 1.1.1.1 de Cloudflare. Il interroge maintenant en parallèle d'autres hôtes que l'application contacte déjà (GitHub et l'API de Project NOMAD) et considère toute réponse HTTP comme « en ligne ». Merci à @akashsalan pour le correctif !
- **Assistant IA** : Les segments de vectorisation trop gros sont désormais tronqués puis retentés au lieu d'être abandonnés en silence, ce qui met fin à la tempête de tentatives qui pouvait saturer la carte graphique et inonder les journaux (le problème « api/embed pendant des semaines »). Le chemin de repli compatible OpenAI transmet lui aussi les réglages de contexte et de troncature. Merci à @chriscrosstalk pour le correctif !
- **Assistant IA** : Les suggestions de discussion utilisent désormais le modèle que vous avez choisi (à défaut, le *plus petit* modèle installé) au lieu du plus gros. Un modèle haut de gamme dépassant la mémoire vidéo disponible ne bloque donc plus la page de discussion avec une erreur 500. Merci à @johno10661 pour le correctif !
- **Assistant IA** : L'assistant ne s'excuse plus par « Désolé, je n'ai pas trouvé de contexte précis sur X... » alors que des documents pertinents ont bien été trouvés. Le prompt RAG traite maintenant le contexte récupéré comme la source de référence et se rabat en silence sur les connaissances générales ; les scores de pertinence visibles par le modèle, qui poussaient les petits modèles à douter d'un contexte correct, sont remplacés par des libellés neutres reprenant le titre de la source ; et un léger bonus quand un titre correspond améliore le classement des segments déjà récupérés. Merci à @jakeaturner pour le correctif !
- **Base de connaissances** : Le nombre de segments vectorisés lors de l'indexation par lots d'un ZIM est désormais enregistré correctement d'un lot à l'autre, au lieu de n'indiquer que celui du dernier lot. Merci à @Metbcy pour le correctif !
- **Base de connaissances** : L'avertissement « l'indexation s'est peut-être arrêtée » ne se déclenche plus à tort sur les ZIM riches en liens externes ou en PDF, qui contiennent légitimement peu de texte à vectoriser. Merci à @chriscrosstalk pour le correctif !
- **Base de connaissances** : La progression de l'indexation d'un ZIM ne se fige plus à 99 % sur les archives de plusieurs pages (par exemple iFixit). Elle avance désormais de façon continue et n'atteint 100 % qu'au tout dernier lot. Merci à @chriscrosstalk pour le correctif !
- **Contenu** : Installer une version plus récente d'une carte ou d'un ZIM du catalogue supprime désormais du disque le fichier remplacé, ce qui évite l'accumulation silencieuse de contenus orphelins (parfois des centaines de gigaoctets). La suppression est strictement encadrée : seuls les fichiers suivis, réellement remplacés par une version strictement plus récente et situés dans l'espace de contenu sont supprimés ; les fichiers copiés à la main ne sont jamais touchés. Merci à @chriscrosstalk pour le correctif !
- **Contenu** : Les ZIM thématiques de Wikipédia du catalogue (par exemple `wikipedia_en_medicine_maxi`, dans Médecine → Complet) ne sont plus effacés au redémarrage. Le rapprochement n'écarte plus que le seul fichier réellement géré par le sélecteur Wikipédia, reconnu par son nom exact. Merci à @chriscrosstalk pour le correctif !
- **Cartes** : Avoir sur le disque à la fois une ancienne et une nouvelle copie de la même région ne vide plus toute la carte. Les sources de carte sont maintenant dédoublonnées en gardant le fichier le plus récent par région, et les installations déjà cassées se réparent d'elles-mêmes au prochain chargement de la page. Merci à @chriscrosstalk pour le correctif !
- **Bibliothèque d'information (Kiwix)** : Kiwix répare désormais de lui-même, au démarrage, un fichier de bibliothèque manquant ou corrompu en le reconstruisant à partir des fichiers ZIM du disque, au lieu de démarrer avec une bibliothèque vide et sans moyen de récupération. Merci à @chriscrosstalk pour le correctif !
- **Docker** : Les téléchargements d'images échoués (connexion coupée ou limitée, manifeste invalide, disque plein en cours de route) sont désormais bien traités comme des échecs partout, au lieu de créer un conteneur à partir d'une image absente ou partielle et de produire plus loin une erreur déroutante. Merci à @chriscrosstalk pour le correctif !
- **Sécurité** : Renforcement de la protection contre les adresses privées (SSRF) : la liste noire par expressions régulières est remplacée par une vraie classification des plages d'adresses IP (`ipaddr.js`), après normalisation de l'hôte. Cela bloque les encodages d'adresse IP alternatifs et les contournements par point final (par exemple `localhost.`), sans plus bloquer à tort des adresses publiques légitimes. Les plages RFC1918 et les noms d'hôtes locaux restent autorisés pour les appareils du réseau local. Merci à @chriscrosstalk pour le correctif !
- **Installation** : Script d'installation renforcé : l'étape de la clé GPG de NVIDIA toolkit s'exécute désormais sans interaction, pour ne plus être ignorée en silence lors d'une installation sans terminal, et les téléchargements des scripts utilitaires sont retentés pour limiter les installations partielles dues à une erreur passagère. Merci à @Gujiassh pour le correctif !

### Améliorations
- **Licence et documentation** : Correction des métadonnées de licence du paquet en `Apache-2.0` (le projet est sous Apache-2.0 depuis un moment), ajout d'une vraie description du projet, correction d'un lien de dépannage mort et de plusieurs coquilles du README. Merci à @aqilaziz pour la contribution !
- **Documentation** : Correction de quelques coquilles et de la ponctuation du README. Merci à @teccdev pour la contribution !
- **Dépendances** : Mise à jour de React et de React DOM. Merci à @jakeaturner pour la contribution !
- **Dépendances** : Mise à jour d'autoprefixer. Merci à @jakeaturner pour la contribution !
- **Dépendances** : Passage de BullMQ à 5.77.6 et adaptation des appels de tâches concernés au nouveau format d'arguments. Merci à @jakeaturner pour la contribution !
- **Dépôt de ravitaillement** : Versions de toutes les images du catalogue figées, pour des déploiements de base identiques. Merci à @jakeaturner pour la contribution !
- **Dépôt de ravitaillement** : Versions par défaut portées à 10.24.0 pour CyberChef et à 0.24.0 pour Ollama. Merci à @jakeaturner pour la contribution !

## Version 1.32.1 - 27 mai 2026

### Nouveautés

### Corrections
- fix(logging) : écrit aussi les journaux de production sur la sortie standard, pour les voir depuis Docker (#870). Merci à @chriscrosstalk pour la contribution !
- fix(KB) : curseur sur les boutons de politique d'indexation Toujours/Manuel (#927). Merci à @chriscrosstalk pour la contribution !

### Améliorations
- perf(KB) : remplace le parcours complet de Qdrant par une facette pour énumérer les sources (#928). Merci à @chriscrosstalk pour la contribution !
- chore(deps) : mise à jour de diverses dépendances. Merci à @jakeaturner pour la contribution !

## Version 1.32.0 - 20 mai 2026

### Nouveautés
- **IA** : meilleure accélération par carte graphique AMD pour Ollama, via ROCm et le réglage HSA (#804)
- **chat** : confirmation au changement de modèle et un seul modèle de discussion à la fois (#ffa70a5)
- **content-manager** : ajoute une colonne de taille de fichier triable (#698), ferme #685
- **content-updates** : affiche la taille et fait apparaître les téléchargements dans Téléchargements en cours (#299b767)
- **Contenu** : sources de bibliothèque ZIM personnalisées, avec des miroirs préconfigurés (#593) (#62e75fd), ferme #576
- **easy-setup** : l'IA devient une étape distincte et conditionnelle (ticket #905) (#0617d54), ferme #907
- **Carte graphique** : répare automatiquement, au démarrage d'admin, la perte d'accès de nomad_ollama à la carte graphique (#755) (#2997637), ferme #208 #804
- **Base de connaissances** : interrupteur de politique d'indexation Toujours/Manuel (RFC #883 §1/§4) (#894) (#8eb8809), ferme #880 #886 #886 #886 #888 #888 #888 #888 #888
- **Base de connaissances** : avertissements conditionnels A et B dans Fichiers stockés (RFC #883 §6) (#563f86a), ferme #891 #891 #890 #881
- **Base de connaissances** : question sur la politique d'indexation posée à la première discussion (RFC #883, phase 3, tâche 12) (#fd153b4), ferme #894 #894 #894
- **Base de connaissances** : regroupe la documentation d'admin sur une seule ligne dans Fichiers stockés (RFC #883 §9) (#c64ec97)
- **Base de connaissances** : fenêtre de garde-fou aux seuils de 50 Go / 10 % d'espace libre (RFC #883 §7) (#cf3a924), ferme #897 #897 #894 #899
- **Base de connaissances** : action d'indexation et indicateur d'état par fichier dans Fichiers stockés (RFC #883 §5) (#d850cb9), ferme #907 #907 #907 #908
- **Base de connaissances** : automate d'état d'indexation par fichier (phase 1 de la RFC #883) (#888) (#743549c), ferme #880 #886 #886 #886
- **Base de connaissances** : registre de ratios pour les estimations de disque et de durée (phase 1B de la RFC #883) (#159d57b)
- **Base de connaissances** : pastille d'état et horodatage de dernière activité dans la file de traitement (RFC #883 §5/§10) (#43ca584)
- **Base de connaissances** : affiche l'estimation de l'espace disque de vectorisation dans la fenêtre de changement de niveau (RFC #883 §1) (#e68c753), ferme #891 #891
- **Base de connaissances** : étape de politique d'IA dans l'assistant (RFC #883, phase 3, tâche 13) (#7a681d0), ferme #899 #894 #894 #899
- **Cartes** : téléchargement de cartes par région via l'extraction go-pmtiles (#780) (#94059b0)
- **maps** : affiche les coordonnées de la carte au déplacement de la souris (#786) (#08838b1)

### Corrections
- **IA** : ajoute un message DEBUG sur les troncatures (#e3b758f)
- **IA** : améliore la validation de l'adresse d'un Ollama distant pour éviter une faille SSRF (#989a401)
- **IA** : plafonne d'avance l'entrée de vectorisation et consigne la raison du repli (#881) (#2dec5bf), ferme #369 #670
- **IA** : conserve l'étiquette semver en base lors des mises à jour d'Ollama AMD (#019a5a4)
- **IA** : réécrit la requête RAG dès la première relance (erreur d'une unité dans le seuil) (#43645e4)
- **IA** : réglage HSA AMD adapté au fabricant et détection des cartes dédiées dans le benchmark (#a2e2f7f), ferme #804 #804 #810
- **API** : accepte notes, marker_type et position sur les points d'accès des repères (#770) (#132ec9c), ferme #768
- **API** : pas de compression pour les Server-Sent Events (#798) (#4b21ea6)
- **content** : affiche le niveau choisi sur les cartes pendant les téléchargements (#059cf2a), ferme #36b6d8e
- **DockerService** : améliore la logique des volumes et la documentation de forceReinstall (#501860a)
- **Téléchargements** : traite un Content-Type manquant comme octet-stream (#848) (#3abf338)
- **install** : avertit clairement sur les architectures autres que x86_64 avant de télécharger les images (#797) (#cb129d2), ferme #419
- **Base de connaissances** : ajoute les options de revectorisation et de réinitialisation-reconstruction pour réparer des vecteurs cassés (#886) (#4c21196)
- **Base de connaissances** : aligne le type de la colonne chunks_per_mb sur le contrat TypeScript (#4d6b140)
- **Base de connaissances** : écran blanc à l'ouverture du panneau et infobulles sur les boutons d'action groupée (#633a3c3), ferme #892 #895 #post-#892
- **Base de connaissances** : contournement du garde-fou pendant le chargement de l'estimation et élément Transition voisin (revue de la PR #901) (#7e768f3)
- **Base de connaissances** : retire le bouton Actualiser superflu de la file de traitement (#4e8cadd), ferme #893
- **Base de connaissances** : respecte la politique d'indexation Manuel au lancement après téléchargement (#a5fe52f), ferme #909
- **Base de connaissances** : erreur silencieuse sur « plus tard » et rechargements superflus de l'état de la question (revue de la PR #899) (#9a684a5)
- **Base de connaissances** : signale les échecs de calcul des avertissements de fichiers au lieu de les présenter comme sains (revue de la PR #895) (#a0047c1)
- **Base de connaissances** : ordre des hooks de TierSelectionModal et enregistrement d'IconLibrary (#6e5284e), ferme #915
- **Base de connaissances** : fusionne la liste des Fichiers stockés avec les chemins de l'automate d'état (#898) (#8ed0bdf), ferme #886 #888 #888
- **Cartes** : affiche les notes dans la bulle du repère quand il y en a (#f41027c), ferme #770
- **Cartes** : envoie le nom du fichier au lieu du chemin complet au point d'accès de suppression (#6a68bac)
- **models** : corrige les clés belongsTo inversées sur ChatMessage.session (#921) (#82f67de)
- **queue** : QueueService unique pour arrêter la fuite de connexions ioredis (#ba53702), ferme #872
- **RAG** : ajoute un bouton de démarrage dans la fenêtre de la base de connaissances et garantit la politique de redémarrage (#700) (#2d8a02f)
- **RAG** : cale la progression initiale des lots suivants sur l'ensemble du fichier (#889) (#f304d80)
- **RAG** : espace les lots suivants quand la vectorisation tourne sur le processeur seul (#a22c640)
- **RAG** : transmet num_ctx et truncate à l'appel de vectorisation d'Ollama (#763) (#7bebedc), ferme #756 #369 #670
- **RAG** : exprime la progression de l'indexation d'un ZIM par rapport à l'ensemble du fichier (#d28eb9b)
- **RAG** : répare l'indexation des ZIM en plusieurs lots (dédoublonnage des jobId) (#74cef75)
- **security** : normalise les noms d'hôtes pour bloquer le contournement IMDS par IPv6 mappant une IPv4 (#736c9bd)
- **security** : applique les motifs SSRF IPv6 aux noms d'hôtes sans crochets (#b3dac9b)
- **Système** : corrige la mémoire vidéo AMD dans la carte Carte graphique et renforce la lecture des journaux (#d2f2172), ferme #835 #850 #208
- **Système** : corrige la mémoire vidéo NVIDIA dans la carte Carte graphique (#835) (#6c799dd), ferme #804
- **Système** : corrige de lui-même l'indicateur updateAvailable périmé après une mise à jour par le conteneur annexe (#825) (#318276c)
- **Système** : valide StartedAt, avec repli sur tail:500 (revue de PR) (#662a6c4)
- **Interface** : finitions du sélecteur de pays et actualisation automatique des fichiers stockés (#817) (#8c06b5b), ferme #780
- **Interface** : quatre correctifs pour la page Mise à jour du système (#827) (#3a2e92a)
- **Interface** : améliore la logique d'affichage de la bannière de carte mondiale (#702) (#5517e82)
- **Interface** : relie à l'API la confirmation de suppression d'un fichier de carte (#732) (#e561ce8)
- **ZIM** : préserve les corpus Wikipédia coexistants lors du nettoyage (#884) (#5e2c599)

### Améliorations

## Version 1.31.1 - 21 avril 2026

### Nouveautés
- feat(content) : sources de bibliothèque ZIM personnalisées, avec des miroirs préconfigurés (#593). Merci à @chriscrosstalk !
- feat(content-manager) : ajoute une colonne de taille de fichier triable (#698). Merci à @chriscrosstalk !
- feat(ai-chat) : permet d'annuler un téléchargement de modèle en cours (#701). Merci à @chriscrosstalk !
- feat(content-updates) : affiche la taille et fait apparaître les téléchargements dans Téléchargements en cours (#773). Merci à @chriscrosstalk !
- feat(maps) : téléchargement de cartes par région via l'extraction go-pmtiles (#780). Merci à @bgauger !
- feat(maps) : affiche les coordonnées de la carte au déplacement de la souris (#786). Merci à @kennethbrewer3 !
- feat(AI) : réactive l'accélération par carte graphique AMD pour Ollama, via ROCm et le réglage HSA (#804). Merci à @chriscrosstalk !
- feat(GPU) : répare automatiquement, au démarrage d'admin, la perte d'accès de nomad_ollama à la carte graphique (#878). Merci à @chriscrosstalk !
- feat(KB) : automate d'état d'indexation par fichier (phase 1 de la RFC #883) (#888). Merci à @chriscrosstalk !
- feat(KB) : registre de ratios pour les estimations de disque et de durée (phase 1B de la RFC #883) (#891). Merci à @chriscrosstalk !
- feat(KB) : regroupe la documentation d'admin sur une seule ligne dans Fichiers stockés (§9) (#892). Merci à @chriscrosstalk !
- feat(KB) : pastille d'état et dernière activité dans la file de traitement (§5/§10) (#893). Merci à @chriscrosstalk !
- feat(KB) : interrupteur de politique d'indexation Toujours/Manuel (§1/§4) (#894). Merci à @chriscrosstalk !
- feat(KB) : avertissements conditionnels A et B dans Fichiers stockés (§6) (#895). Merci à @chriscrosstalk !
- feat(KB) : affiche l'estimation de l'espace disque de vectorisation dans la fenêtre de changement de niveau (§1) (#897). Merci à @chriscrosstalk !
- feat(KB) : question sur la politique d'indexation posée à la première discussion (phase 3, tâche 12) (#899). Merci à @chriscrosstalk !
- feat(KB) : étape de politique d'IA dans l'assistant (phase 3, tâche 13) (#900). Merci à @chriscrosstalk !
- feat(KB) : fenêtre de garde-fou aux seuils de 50 Go / 10 % d'espace libre (§7) (#901). Merci à @chriscrosstalk !
- feat(easy-setup) : l'IA devient une étape distincte et conditionnelle (#908). Merci à @chriscrosstalk !
- feat(KB) : action d'indexation et indicateur d'état par fichier dans Fichiers stockés (§5) (#909). Merci à @chriscrosstalk !
- feat(chat) : confirmation au changement de modèle et un seul modèle de discussion à la fois (#916). Merci à @chriscrosstalk !

### Corrections
- fix(downloads) : télécharge d'abord dans un .tmp pour que Kiwix ne charge pas de fichiers partiels (#448). Merci à @artbird309 !
- fix(security) : clôt les points 3 et 4 restants de l'audit de sécurité (CWE-918, CWE-209) (#552). Merci à @LuisMIguelFurlanettoSousa !
- fix(ai-chat) : ajoute un contrôle de valeur nulle sur le nom du modèle (#645). Merci à @hestela !
- fix(ai-chat) : qwen2.5 rechargé à chaque message de discussion (#649). Merci à @hestela !
- fix(disk-collector) : corrige les informations de stockage pour les montages NFS (#686). Merci à @bgauger !
- fix(rag) : ajoute un bouton de démarrage dans la fenêtre de la base de connaissances et garantit la politique de redémarrage (#700). Merci à @hestela !
- fix(admin) : ne masque la bannière de carte mondiale qu'après le téléchargement (#702). Merci à @Gujiassh !
- fix(maps) : relie la confirmation de suppression à l'API (#732). Merci à @cuyua9 !
- fix : évite le plantage sur un ZIM corrompu et dédoublonne les journaux de téléchargement d'Ollama (#741). Merci à @jakeaturner !
- fix(ai) : arrête le nomad_ollama local quand un Ollama distant est configuré (#744). Merci à @chriscrosstalk !
- fix(rag) : répare la chaîne de vectorisation des ZIM (filtre de synchronisation, verrou de lot, parcours du DOM) (#745). Merci à @chriscrosstalk !
- fix(zim) : cumule les pages Kiwix pour éviter un Explorateur de contenu vide (#746). Merci à @chriscrosstalk !
- fix(qdrant) : désactive par défaut la télémétrie anonyme (#747). Merci à @chriscrosstalk !
- fix(disk-display) : n'affiche le libellé Stockage NAS que pour un système de fichiers réseau (#749). Merci à @bgauger !
- fix(docker) : écrit /app/version.json à partir de l'argument de build VERSION (#754). Merci à @chriscrosstalk !
- fix(rag) : transmet num_ctx et truncate à l'appel de vectorisation d'Ollama (#763). Merci à @chriscrosstalk !
- fix(api) : accepte notes, marker_type et position sur les points d'accès des repères (#770). Merci à @jrsphoto !
- fix(install) : avertit clairement sur les architectures autres que x86_64 avant de télécharger les images (#797). Merci à @chriscrosstalk !
- fix(stream) : pas de compression pour les Server-Sent Events (#798). Merci à @chriscrosstalk !
- fix(maps) : finitions du sélecteur de pays et actualisation automatique des fichiers stockés (#817). Merci à @chriscrosstalk !
- fix(System) : corrige de lui-même l'indicateur updateAvailable périmé après une mise à jour par le conteneur annexe (#825). Merci à @jakeaturner !
- fix(settings/update) : quatre correctifs d'interface pour la page Mise à jour du système (#827). Merci à @chriscrosstalk !
- fix(Maps) : envoie le nom du fichier au lieu du chemin complet au point d'accès de suppression (#829). Merci à @bgauger !
- fix(Maps) : affiche les notes dans la bulle du repère quand il y en a (#830). Merci à @chriscrosstalk !
- fix(AI) : réglage HSA AMD adapté au fabricant et détection des cartes dédiées dans le benchmark (#832). Merci à @chriscrosstalk !
- fix(System) : corrige la mémoire vidéo NVIDIA dans la carte Carte graphique (#850). Merci à @bgauger !
- fix(Downloads) : traite un Content-Type manquant comme octet-stream (#859). Merci à @bgauger !
- fix(AI) : conserve l'étiquette semver en base lors des mises à jour d'Ollama AMD (#868). Merci à @chriscrosstalk !
- fix(AI) : réécrit la requête RAG dès la première relance de discussion (#869). Merci à @chriscrosstalk !
- fix(RAG) : répare l'indexation des ZIM en plusieurs lots (dédoublonnage des jobId) (#872). Merci à @chriscrosstalk !
- fix(RAG) : espace les lots suivants quand la vectorisation tourne sur le processeur seul (#873). Merci à @chriscrosstalk !
- fix(queue) : QueueService unique pour arrêter la fuite de connexions ioredis (#877). Merci à @chriscrosstalk !
- fix(System) : corrige la mémoire vidéo AMD dans la carte Carte graphique et renforce la lecture des journaux (#879). Merci à @chriscrosstalk !
- fix(RAG) : exprime la progression de l'indexation d'un ZIM par rapport à l'ensemble du fichier (#880). Merci à @chriscrosstalk !
- fix(KB) : ajoute les options de revectorisation et de réinitialisation-reconstruction pour réparer des vecteurs cassés (#886). Merci à @jakeaturner !
- fix(ZIM) : préserve les corpus Wikipédia coexistants lors du nettoyage (#887). Merci à @chriscrosstalk !
- fix(RAG) : cale la progression initiale des lots suivants sur l'ensemble du fichier (#889). Merci à @chriscrosstalk !
- fix(AI) : plafonne d'avance l'entrée de vectorisation et consigne la raison du repli (#890). Merci à @chriscrosstalk !
- fix(KB) : retire le bouton Actualiser superflu de la file de traitement (#896). Merci à @chriscrosstalk !
- fix(KB) : fusionne la liste des Fichiers stockés avec les chemins de l'automate d'état (#898). Merci à @chriscrosstalk !
- fix(KB) : écran blanc à l'ouverture du panneau et infobulles sur les boutons d'action groupée (#907). Merci à @chriscrosstalk !
- fix(KB) : ordre des hooks de TierSelectionModal et enregistrement d'IconLibrary (#917). Merci à @chriscrosstalk !
- fix(content) : affiche le niveau choisi sur les cartes pendant les téléchargements (#918). Merci à @chriscrosstalk !
- fix(KB) : respecte la politique d'indexation Manuel au lancement après téléchargement (#919). Merci à @chriscrosstalk !
- fix(AI) : améliore la validation de l'adresse d'un Ollama distant pour éviter une faille SSRF (#920). Merci à @jakeaturner !
- fix(models) : corrige les clés belongsTo inversées sur ChatMessage.session (#921). Merci à @jakeaturner !

### Améliorations
- docs : ajoute la page Extensions de la communauté, avec des manuels de terrain et des packs W3Schools (#753). Merci à @chriscrosstalk !
- docs : ajoute la référence de l'API des repères de carte (#783). Merci à @kennethbrewer3 !
- docs : exige un ticket lié pour les PR non triviales (#799). Merci à @chriscrosstalk !
- docs(map) : notes mises à jour sur l'API des repères de carte (#803). Merci à @kennethbrewer3 !
- docs : lien vers le nouveau guide d'installation WSL2 depuis le README et la FAQ (#811). Merci à @chriscrosstalk !
- build(deps) : met à jour picomatch dans /admin (#544). Merci à @dependabot[bot] !
- build(deps) : passe lodash de 4.17.23 à 4.18.1 dans /admin (#643). Merci à @dependabot[bot] !
- build(deps-dev) : passe vite de 6.4.1 à 6.4.2 dans /admin (#677). Merci à @dependabot[bot] !
- build(deps) : passe axios de 1.13.5 à 1.15.0 dans /admin (#708). Merci à @dependabot[bot] !
- build(deps) : passe @adonisjs/http-server de 7.8.0 à 7.8.1 dans /admin (#724). Merci à @dependabot[bot] !
- build(deps) : passe follow-redirects de 1.15.11 à 1.16.0 dans /admin (#729). Merci à @dependabot[bot] !
- build(deps) : passe protocol-buffers-schema de 3.6.0 à 3.6.1 dans /admin (#736). Merci à @dependabot[bot] !
- build(deps) : passe protobufjs de 7.5.4 à 7.5.5 dans /admin (#737). Merci à @dependabot[bot] !

## Version 1.31.1 - 21 avril 2026

### Nouveautés
- **Assistant IA** : Ajout d'une meilleure prise en charge de l'accélération par carte graphique AMD pour Ollama, via ROCm et le réglage HSA. Merci à @chriscrosstalk pour la contribution !
- **Explorateur de contenu** : Ajout de la prise en charge de sources de bibliothèque ZIM personnalisées et de miroirs préconfigurés, en plus de la bibliothèque Kiwix par défaut. Merci à @chriscrosstalk pour la contribution !
- **Gestionnaire de contenu** : La taille des mises à jour de contenu et leurs téléchargements s'affichent désormais correctement dans Téléchargements en cours, avec des barres de progression et des noms lisibles. Merci à @chriscrosstalk pour la contribution !
- **Cartes** : Des régions de carte peuvent désormais être extraites et téléchargées depuis PMTiles, ce qui évite de télécharger toute la carte mondiale quand on ne veut que certaines régions. Merci à @bgauger pour la contribution !

### Corrections
- **API** : La compression est désormais désactivée pour les réponses Server-Sent Events (SSE), afin d'éviter des problèmes avec les points d'accès en flux continu. Merci à @chriscrosstalk pour le correctif !
- **Cartes** : Correction de problèmes de logique dans l'affichage de la bannière de carte mondiale. Merci à @Gujiassh pour le correctif !
- **Cartes** : Le fichier de carte sélectionné est désormais bien supprimé après confirmation dans l'interface. Merci à @cuyua9 pour le correctif !
- **Système** : Correction d'un problème où une mise à jour en attente pouvait rester indiquée dans l'interface après une mise à jour réussie du système. Merci à @jakeaturner pour le correctif !

### Améliorations
- **Build** : L'image du Centre de commande utilise désormais l'argument de build VERSION pour écrire `app/version.json` avec la version courante, ce qui améliore le suivi des versions et le débogage, y compris en version RC. Merci à @chriscrosstalk pour la contribution !
- **Gestionnaire de contenu** : Ajout d'une colonne de taille de fichier triable dans le tableau des fichiers ZIM du Gestionnaire de contenu, pour gérer plus facilement l'espace de stockage. Merci à @chriscrosstalk pour la contribution !
- **Dépendances** : Toutes les dépendances de package.json sont figées sur des versions précises, pour plus de stabilité et moins de risques de régressions ou de compromission de la chaîne d'approvisionnement venant des paquets d'origine. Merci à @jakeaturner pour la contribution !
- **Dépendances** : Mise à jour de diverses dépendances pour corriger des failles de sécurité et améliorer la stabilité
- **Documentation** : Mise à jour de CONTRIBUTING.md : un ticket doit être ouvert avant de soumettre une PR pour un changement non trivial, afin que les propositions soient discutées et relues. Merci à @chriscrosstalk pour la contribution !
- **Documentation** : Ajout des points d'accès des repères de carte à la documentation de référence de l'API. Merci à @kennethbrewer3 pour la contribution !
- **Documentation** : Ajout d'un lien vers le nouveau guide d'installation WSL2 dans le README et la FAQ. Merci à @chriscrosstalk pour la contribution !
- **Installation** : Le script d'installation avertit désormais clairement si l'on tente d'installer sur une plateforme autre que x86_64/amd64, pour éviter les installations non prises en charge et leurs problèmes. Merci à @chriscrosstalk pour la contribution !
- **Cartes** : Les points d'accès de l'API des cartes acceptent et valident désormais correctement les notes, le type de repère et la position, et les enregistrent en base pour les retrouver dans l'interface. Merci à @jrsphoto pour la contribution !
- **Cartes** : Les coordonnées du pointeur de la souris peuvent désormais s'afficher dans la visionneuse de cartes, pour naviguer et explorer plus facilement. Merci à @kennethbrewer3 pour la contribution !
- **RAG** : NOMAD transmet désormais correctement `num_ctx` et la troncature au point d'accès de vectorisation d'Ollama, pour exploiter au mieux la fenêtre de contexte du modèle. Merci à @chriscrosstalk pour la contribution !
- **RAG** : Ajout d'un bouton de démarrage manuel pour Qdrant et d'un mécanisme de réparation automatique de sa politique de redémarrage, pour que la base vectorielle tourne correctement pendant la vectorisation et la recherche. Merci à @hestela pour la contribution !

## Version 1.31.1 - 21 avril 2026

### Nouveautés

### Corrections
- **Assistant IA** : Les téléchargements de modèles en cours peuvent désormais être annulés correctement, et leur progression s'affiche comme celle des téléchargements de fichiers. Merci à @chriscrosstalk pour la contribution !
- **Assistant IA** : Correction d'un plantage possible de la page de réglages de l'Assistant IA quand un modèle n'avait pas de propriété details. Merci à @hestela pour le correctif !
- **Assistant IA** : Correction d'un problème où des fichiers non vectorisables étaient mis en file de vectorisation et inondaient les journaux d'erreurs. Merci à @sbruschke pour le signalement et @chriscrosstalk pour le correctif !
- **Assistant IA** : Correction d'un problème où la vectorisation par lots des ZIM utilisait un mauvais nombre de lots et ignorait les lots restants. Merci à @sbruschke pour le signalement et @chriscrosstalk pour le correctif !
- **Assistant IA** : Correction d'un problème où l'extraction du contenu des ZIM ne prenait que les éléments de premier niveau du corps de l'article et manquait donc beaucoup de contenu. Merci à @sbruschke pour le signalement et @chriscrosstalk pour le correctif !
- **Collecteur disque** : Meilleures statistiques des montages NFS et meilleur affichage dans l'interface. Merci à @bgauger et @bravosierra99 pour la contribution !
- **Téléchargements** : Les téléchargements passent désormais par des fichiers .tmp renommés de façon atomique à la fin, pour éviter les fichiers incomplets ou corrompus. Merci à @artbird309 pour la contribution !
- **Téléchargements** : Suppression d'un écouteur d'erreurs en double et meilleure stabilité dans le traitement des requêtes Range pour les téléchargements de fichiers. Merci à @jakeaturner pour la contribution !
- **Téléchargements** : Meilleure gestion des téléchargements de ZIM corrompus et suppression des journaux de téléchargement d'Ollama en double. Merci à @aegisman pour la contribution !
- **Sécurité** : Correction d'une faille SSRF potentielle dans le téléchargement des fichiers de carte, par une validation plus stricte des adresses et le blocage des plages d'adresses IP privées. Merci à @LuisMIguelFurlanettoSousa pour le correctif !
- **Sécurité** : Nettoyage des messages d'erreur du serveur pour éviter toute divulgation d'informations. Merci à @LuisMIguelFurlanettoSousa pour le correctif !
- **Interface** : Correction d'une pagination cassée dans l'Explorateur de contenu, qui pouvait afficher indéfiniment « Aucun enregistrement trouvé » chez certains utilisateurs. Merci à @johno10661 pour le signalement et @chriscrosstalk pour le correctif !
- **Interface** : Correction d'un problème où tous les périphériques de stockage pouvaient s'afficher comme « Stockage NAS », quel que soit leur type. Merci à @bgauger pour le correctif !

### Améliorations
- **Assistant IA** : Utilise désormais le modèle déjà chargé pour la réécriture des requêtes et la génération des titres de discussion, pour de meilleures performances et plus de cohérence. Merci à @hestela pour la contribution !
- **Assistant IA** : Quand l'adresse d'un Ollama distant est configurée, le Centre de commande tente désormais d'arrêter le conteneur Ollama local de NOMAD, pour libérer des ressources et éviter toute confusion. Merci à @chriscrosstalk pour la contribution !
- **Dépendances** : Mise à jour de diverses dépendances pour corriger des failles de sécurité et améliorer la stabilité
- **Documentation** : Ajout d'une page « Extensions de la communauté » dans la documentation, pour mettre en avant quelques-unes des formidables contributions de la communauté depuis le lancement. Merci à @chriscrosstalk pour la contribution !
- **Vie privée** : Ajout de la variable d'environnement qui désactive la télémétrie du conteneur Qdrant. Elle ne prend effet que sur les nouvelles installations, ou si le conteneur Qdrant est réinstallé de force sur une installation existante. Merci à @berkdamerc pour la trouvaille et @chriscrosstalk pour la contribution !

## Version 1.31.0 - 3 avril 2026

### Nouveautés
- **Assistant IA** : Ajout de la prise en charge d'hôtes distants compatibles OpenAI (Ollama, LM Studio, etc.), pour faire tourner les modèles sur une autre machine que celle du Centre de commande. Merci à @hestela pour la contribution !
- **Assistant IA** : Désactivation d'Ollama Cloud (incompatible avec l'architecture de NOMAD) et prise en charge de flash_attn pour améliorer les performances des modèles compatibles. Merci à @hestela pour la contribution !
- **Bibliothèque d'information (Kiwix)** : Le conteneur Kiwix s'appuie désormais sur un fichier de bibliothèque XML, et non plus sur un motif de noms de fichiers, pour connaître les fichiers ZIM disponibles. La gestion des ZIM est ainsi bien plus robuste, et le conteneur ne refuse plus de démarrer à cause de fichiers ZIM incomplets ou corrompus dans le dossier de stockage. Merci à @jakeaturner pour la contribution !
- **RAG** : Ajout de la vectorisation des fichiers EPUB dans la Base de connaissances. Merci à @arn6694 pour la contribution !
- **RAG** : Ajout du téléversement de plusieurs fichiers à la fois (5 au maximum, 100 Mo chacun) dans la Base de connaissances. Merci à @jakeaturner pour la contribution !
- **Cartes** : Ajout de repères personnalisables sur la carte, enregistrés en base de données. Merci à @chriscrosstalk pour la contribution !
- **Cartes** : Le fichier de carte mondiale peut désormais être téléchargé directement depuis PMTiles, pour ceux qui veulent la carte complète ou des régions hors des États-Unis pas encore présentes dans les collections sélectionnées. Merci à @bgauger pour la contribution !
- **Cartes** : Ajout d'une échelle dans la visionneuse de cartes, en unités impériales ou métriques. Merci à @chriscrosstalk pour la contribution !
- **Téléchargements** : Ajout ou amélioration de la progression détaillée, des noms lisibles, de l'annulation et de l'état en direct pour les téléchargements en cours dans l'interface. Merci à @chriscrosstalk pour la contribution !
- **Interface** : Conversion de toutes les images PNG en WEBP, pour des fichiers plus légers et de meilleures performances. Merci à @hestela pour la contribution !
- **Interface** : Ajout d'une section Modèles installés dans les réglages de l'Assistant IA. Merci à @chriscrosstalk pour la contribution !

### Corrections
- **Cartes** : Les points d'accès de l'API des cartes tiennent désormais compte de « X-Forwarded-Proto », pour les cas où le Centre de commande est derrière un proxy inverse qui termine le TLS. Merci à @davidgross pour le correctif !
- **Cartes** : Correction d'un problème où les points d'accès de l'API des cartes pouvaient échouer avec une erreur interne quand on accédait au Centre de commande par un nom d'hôte plutôt que par une adresse IP ou localhost. Merci à @jakeaturner pour le correctif !
- **File de tâches** : Augmentation du lockDuration de BullMQ, pour que les tâches ne soient pas tuées trop tôt sur les machines lentes. Merci à @bgauger pour la contribution !
- **File de tâches** : Meilleure gestion des très gros téléchargements et des annulations par l'utilisateur. Merci à @bgauger pour la contribution !
- **Installation** : Le script d'installation vérifie désormais la présence de gpg (nécessaire à l'installation de NVIDIA toolkit) et tente de l'installer s'il manque. Merci à @chriscrosstalk pour le correctif !
- **Sécurité** : Ajout d'une validation des clés sur le point d'accès de lecture des réglages. Merci à @LuisMIguelFurlanettoSousa pour le correctif !
- **Sécurité** : Meilleure validation des adresses de téléchargement des ZIM, pour éviter les failles SSRF. Merci à @sebastiondev pour le correctif !
- **Interface** : Correction de la hauteur du fil d'activité dans l'Installation facile et défilement automatique vers le dernier message pendant l'installation. Merci à @chriscrosstalk pour la contribution !

### Améliorations

- **Dépendances** : Mise à jour de diverses dépendances pour corriger des failles de sécurité et améliorer la stabilité
- **Docker** : NOMAD ajoute désormais les étiquettes 'com.docker.compose.project': 'project-nomad-managed' et 'io.project-nomad.managed': 'true' à tous les conteneurs installés depuis le Centre de commande, pour une meilleure compatibilité avec les autres outils de gestion de Docker et pour repérer et gérer plus facilement les conteneurs de NOMAD. Merci à @techyogi pour la contribution !
- **Documentation** : Ajout d'une référence d'API simple pour les utilisateurs avancés et les développeurs. Merci à @hestela pour la contribution !
- **Documentation** : La commande d'installation rapide du README est remise en forme sur plusieurs lignes, pour être plus lisible. Merci à @samsara-02 pour la contribution !
- **Documentation** : Mise à jour des guides CONTRIBUTING et FAQ avec les dernières informations, et clarification de quelques questions courantes. Merci à @jakeaturner pour la contribution !
- **Exploitation** : Mise à jour des GitHub Actions vers leurs dernières versions. Merci à @salmanmkc pour la contribution !
- **Performances** : Forte réduction de la taille du paquet de l'interface du Centre de commande, grâce à l'optimisation des dépendances et à l'élimination du code inutilisé : chargements plus rapides et interface plus réactive. Merci à @jakeaturner pour la contribution !
- **Performances** : Compression gzip activée par défaut sur toutes les routes HTTP du serveur du Centre de commande, pour de meilleures performances, surtout sur les connexions lentes. La variable d'environnement DISABLE_COMPRESSION permet de la désactiver au besoin. Merci à @jakeaturner pour la contribution !
- **Performances** : Ajout d'un léger cache sur certaines interactions avec le socket Docker et sur la résolution du nom personnalisé de l'Assistant IA, pour de meilleures performances et moins d'appels redondants à l'API Docker. Merci à @jakeaturner pour la contribution !
- **Performances** : Passage à la navigation par le routeur d'Inertia là où c'est pertinent, pour profiter de son cache et de ses optimisations et obtenir une navigation plus fluide. Merci à @jakeaturner pour la contribution !

## Version 1.30.3 - 25 mars 2026

### Nouveautés

### Corrections
- **Benchmark** : Correction d'un problème où les scores Processeur et Écriture disque pouvaient s'afficher à 0 quand les valeurs mesurées étaient inférieures à la moitié de la référence. Merci à @bortlesboat pour le correctif !
- **Gestionnaire de contenu** : Correction d'une méthode manquante du client d'API qui faisait échouer la suppression des fichiers ZIM. Merci à @LuisMIguelFurlanettoSousa pour le correctif !
- **Installation** : Correction d'un problème où le script d'installation pouvait signaler à tort l'absence du runtime NVIDIA de Docker. Merci à @brenex pour le correctif !
- **Soutenir le projet** : Correction d'un lien cassé vers Rogue Support. Merci à @chriscrosstalk pour le correctif !

### Améliorations
- **Assistant IA** : Meilleurs signalement et gestion des erreurs lors des téléchargements de modèles. Merci à @chriscrosstalk pour la contribution !
- **Assistant IA** : Version d'Ollama installée par défaut portée à v0.18.1, pour profiter des dernières améliorations de performances et corrections.
- **Applications** : Meilleurs signalement et gestion des erreurs lors des échecs d'installation de services. Merci à @trek-e pour la contribution !
- **Collections** : Mise à jour de divers liens des collections sélectionnées vers leurs dernières versions. Merci à @builder555 pour la contribution !
- **Cyberchef** : Version de CyberChef installée par défaut portée à v10.22.1, pour profiter des dernières fonctions et corrections.
- **Documentation** : Ajout d'un lien vers le guide d'installation pas à pas et le tutoriel vidéo. Merci à @chriscrosstalk pour la contribution !
- **Installation** : Augmentation du nombre de tentatives pour le service MySQL dans Docker Compose, pour une installation plus stable sur les machines lentes. Merci à @dx4956 pour la contribution !
- **Installation** : Correction d'un problème où des données périmées pouvaient provoquer une discordance d'identifiants MySQL à la réinstallation. Merci à @chriscrosstalk pour le correctif !

## Version 1.30.0 - 20 mars 2026

### Nouveautés
- **Mode nuit** : Ajout de la fonction la plus demandée — un mode nuit pour l'interface du Centre de commande ! Activez-le depuis le pied de page et profitez de ce nouvel habillage pendant vos missions nocturnes. Merci à @chriscrosstalk pour la contribution !
- **Informations de débogage** : Ajout d'une fenêtre « Informations de débogage », accessible depuis le pied de page, qui fournit des informations détaillées sur le système et l'application pour le dépannage et l'assistance. Merci à @chriscrosstalk pour la contribution !
- **Soutenir le projet** : Ajout d'une page « Soutenir le projet » dans les réglages, avec des liens vers les ressources de la communauté, les possibilités de don et les façons de contribuer.
- **Installation** : L'image principale de NOMAD est désormais entièrement autonome et directement utilisable avec Docker Compose, ce qui permet des installations plus souples et personnalisables, sans dépendre de scripts externes. Elle reste totalement compatible avec les installations existantes, et le script d'installation a été mis à jour pour refléter ce déploiement simplifié.

### Corrections
- **Réglages** : L'affichage de l'espace de stockage privilégie désormais les vrais périphériques blocs par rapport à tmpfs. Merci à @Bortlesboat pour le correctif !
- **Réglages** : Correction d'un problème où la reconnaissance des périphériques et le dédoublonnage des points de montage pouvaient fausser l'espace de stockage affiché et faire disparaître des périphériques.
- **Cartes** : La page Cartes respecte désormais le protocole de la requête (http ou https), pour que les tuiles se chargent correctement. Merci à @davidgross pour le signalement !
- **Base de connaissances** : Correction d'un problème où les tâches de vectorisation de fichiers pouvaient provoquer une tempête de tentatives quand le service Ollama était indisponible. Merci à @skyam25 pour le signalement !
- **Collections sélectionnées** : Correction de liens cassés dans les définitions des collections sélectionnées (cartes et fichiers ZIM), qui empêchaient le téléchargement de certaines ressources.
- **Installation facile** : Correction d'un problème où le badge « Commencez ici » restait affiché même après une première visite de l'assistant d'Installation facile. Merci à @chriscrosstalk pour le correctif !
- **Interface** : Correction d'un problème où l'indicateur de chargement pouvait avoir une apparence étrange dans certains cas.
- **Mises à jour du système** : Correction d'un problème où la bannière de mise à jour restait affichée après une mise à jour réussie du système. Merci à @chriscrosstalk pour le correctif !
- **Performances** : Diverses petites corrections de fuites de mémoire et améliorations de performances dans l'interface, pour une utilisation plus fluide.

### Améliorations
- **Ollama** : Meilleure détection de la carte graphique, pour que sa configuration la plus récente soit toujours transmise au conteneur Ollama lors d'une mise à jour
- **Ollama** : Le type de carte graphique détecté est désormais enregistré en base, pour une configuration et un dépannage plus fiables d'une mise à jour ou d'un redémarrage à l'autre. Merci à @chriscrosstalk pour la contribution !
- **Téléchargements** : Les notifications de téléchargements échoués peuvent désormais être fermées, pour alléger l'interface. Merci à @chriscrosstalk pour la contribution !
- **Journaux** : Le niveau de journalisation par défaut passe à « info », pour réduire le bruit et se concentrer sur les messages importants. Merci à @traxeon pour la suggestion !
- **Journaux** : Le journal interne de NOMAD crée désormais son dossier au démarrage s'il n'existe pas, pour éviter des erreurs sur une installation neuve.
- **Dozzle** : L'accès au shell et les actions sur les conteneurs dans Dozzle sont désormais désactivés par défaut. Merci à @traxeon pour la recommandation !
- **MySQL et Redis** : Les ports ne sont plus exposés sur l'hôte par défaut, pour plus de sécurité. Ils peuvent toujours être exposés à la main au besoin. Merci à @traxeon pour la recommandation !
- **Dépendances** : Diverses mises à jour de dépendances pour corriger des failles de sécurité et améliorer la stabilité
- **Scripts utilitaires** : Ajout, dans tous les scripts utilitaires, d'une vérification de la version attendue de Docker Compose (v2), pour des messages d'erreur plus clairs si l'environnement n'est pas correctement préparé.
- **Scripts utilitaires** : Ajout d'un avertissement supplémentaire dans le script d'installation sur le risque d'écraser des configurations personnalisées et sur l'importance de sauvegarder ses données avant de le relancer.
- **Documentation** : Mise à jour des instructions d'installation pour présenter le déploiement manuel par Docker Compose, sans le script d'installation.


## Version 1.29.0 - 11 mars 2026

### Nouveautés
- **Assistant IA** : Meilleures indications pour résoudre les problèmes d'accès des conteneurs à la carte graphique
- **Assistant IA** : Le dernier modèle utilisé est désormais sélectionné automatiquement au début d'une nouvelle discussion
- **Réglages** : NOMAD vérifie désormais chaque nuit si des mises à jour d'applications sont disponibles, et vous pouvez les choisir et les appliquer depuis la page Applications des Réglages

### Corrections
- **Réglages** : Correction d'un problème où la page de réglages de l'Assistant IA apparaissait dans la navigation même quand l'Assistant IA n'était pas installé, ce qui provoquait des erreurs 404
- **Sécurité** : Protections contre la traversée de répertoires et les attaques SSRF
- **Assistant IA** : Correction d'un problème qui faisait échouer par intermittence l'enregistrement des titres de sessions de discussion

### Améliorations
- **Assistant IA** : Nombreuses améliorations de performances, et RAG plus pertinent dans son usage du contexte

## Version 1.28.0 - 5 mars 2026

### Nouveautés
- **RAG** : Ajout de l'affichage des tâches de vectorisation en cours dans la file de traitement, et suivi plus fin de leur progression
- **RAG** : Ajout de la suppression de documents de la base de connaissances (dans Qdrant et dans le stockage local)

### Corrections
- **Installation** : Correction d'adresses cassées dans le script d'installation, qui demande désormais l'acceptation de la licence Apache 2.0
- **Documentation** : Mise à jour des mentions légales pour la licence Apache 2.0 et ajout de l'attribution de Qdrant
- **Dépendances** : Diverses mises à jour mineures de dépendances pour corriger des failles de sécurité

### Améliorations
- **Licence** : Ajout du fichier de licence Apache 2.0 au dépôt, par souci de clarté et de conformité juridique

## Version 1.27.0 - 4 mars 2026

### Nouveautés
- **Réglages** : Ajout de la pagination dans la liste des modèles Ollama
- **Canal d'accès anticipé** : Permet de choisir de recevoir en avant-première des versions intégrant les dernières fonctions et améliorations, avant leur sortie en version stable

### Corrections

### Améliorations
- **Assistant IA** : Discussion plus rapide grâce à l'optimisation de la réécriture des requêtes et de la diffusion des réponses
- **CI/CD** : Mise à jour des chaînes de publication pour prendre en charge les versions candidates (RC)
- **KV Store** : Meilleur typage dans l'implémentation du stockage clé-valeur

## Version 1.26.0 - 19 février 2026

### Nouveautés
- **Assistant IA** : Ajout de l'affichage du flux de réflexion pour les modèles qui en sont capables
- **Assistant IA** : Ajout de la diffusion progressive des réponses, pour un meilleur confort d'utilisation

### Corrections

### Améliorations


## Version 1.25.2 - 18 février 2026

### Nouveautés

### Corrections
- **Assistant IA** : Correction d'une erreur des suggestions de discussion quand aucun modèle Ollama n'est installé
- **Assistant IA** : Meilleure détection des cartes graphiques dédiées
- **Interface** : Les anciens liens vers /docs et /knowledge-base redirigent désormais vers les bonnes pages au lieu d'afficher une erreur 404

### Améliorations
- **Assistant IA** : Les suggestions de discussion sont désormais désactivées par défaut, pour ne pas surcharger les petites configurations

## Version 1.25.1 - 12 février 2026

### Nouveautés

### Corrections
- **Réglages** : Corrige un risque de cache périmé lors de la recherche de mises à jour du système
- **Réglages** : Meilleur accompagnement de l'utilisateur pendant les mises à jour du système

### Améliorations


## Version 1.25.0 - 12 février 2026

### Nouveautés
- **Collections** : Refonte complète de la gestion des collections : manifestes dynamiques, suivi en base des ressources installées et meilleure interface pour gérer les fichiers ZIM et les cartes
- **Collections** : Ajout de la vérification, à partir des manifestes, de l'existence de versions plus récentes des ressources installées
### Corrections
- **Benchmark** : Meilleure gestion des erreurs et transmission des codes d'état, pour un retour plus clair en cas d'échec d'envoi
- **Benchmark** : Corrige une situation de concurrence dans la gestion du conteneur sysbench, qui pouvait faire échouer les benchmarks

### Améliorations

---

## Version 1.24.0 - 10 février 2026

### 🚀 Nouveautés

- **Assistant IA** : Réécriture des requêtes pour une meilleure récupération du contexte
- **Assistant IA** : Analyse et resynchronisation manuelles de la Base de connaissances
- **Assistant IA** : Interface de la Base de connaissances intégrée à la page de l'Assistant IA
- **Assistant IA** : Vectorisation du contenu des ZIM dans la Base de connaissances
- **Téléchargements** : Affichage de la progression du téléchargement des modèles
- **Système** : Tâche planifiée de recherche automatique des mises à jour
- **Documentation** : Rendu soigné de la documentation, avec des composants au thème désert

### 🐛 Corrections

- **Assistant IA** : Suggestions de discussion plus rapides
- **Assistant IA** : Rendu du code en ligne
- **Carte graphique** : Détection des cartes graphiques NVIDIA par l'API Docker plutôt que par lspci
- **Installation** : Meilleure configuration de la carte graphique dans Docker
- **Système** : Calcul corrigé du pourcentage de mémoire utilisée
- **Système** : Affiche le système, le nom d'hôte et la carte graphique de la machine plutôt que ceux du conteneur
- **Collections** : Noms des fichiers ZIM devdocs corrigés dans Informatique et technologie
- **Téléchargements** : Téléchargements en cours triés par progression décroissante
- **Documentation** : Correction de plusieurs liens internes et références de routes cassés

### ✨ Améliorations

- **Documentation** : Refonte de la documentation intégrée, avec un ordre dans la barre latérale
- **Documentation** : README mis à jour avec une présentation des fonctions
- **Carte graphique** : Utilitaire réutilisable pour exécuter nvidia-smi

---

## Version 1.23.0 - 5 février 2026

### 🚀 Nouveautés

- **Cartes** : Les cartes occupent désormais toute la page par défaut
- **Navigation** : Ajout d'un lien « Retour à l'accueil » sur les pages à en-tête standard
- **IA** : Recherche approximative dans la liste des modèles d'IA
- **Interface** : Meilleur signalement global des erreurs, avec notifications à l'utilisateur

### 🐛 Corrections

- **Kiwix** : Évite de redémarrer le conteneur Kiwix pendant des téléchargements
- **Docker** : Garantit la suppression complète des conteneurs après l'échec d'une installation de service
- **IA** : Filtre les modèles cloud de la réponse de l'API et de la liste de modèles de secours
- **Collections sélectionnées** : Évite les ressources en double lors de la récupération des dernières collections
- **Niveaux de contenu** : Refonte du système de niveaux : l'état d'installation est déterminé dynamiquement côté serveur

### ✨ Améliorations

- **Documentation** : Ajout d'un rendu soigné des tableaux Markdown dans les pages de documentation

---

## Version 1.22.0 - 4 février 2026

### 🚀 Nouveautés

- **Gestionnaire de contenu** : Affiche des noms lisibles (titre et résumé) au lieu des noms de fichiers bruts pour les ZIM
- **Base de connaissances de l'IA** : Ajoute automatiquement la documentation de NOMAD à la Base de connaissances de l'IA à l'installation

### 🐛 Corrections

- **Cartes** : Garantit que les adresses des ressources de carte fonctionnent lors d'un accès par nom d'hôte
- **Wikipédia** : Supprime l'indicateur de chargement en surimpression pendant un téléchargement
- **Installation facile** : Revient en haut de page en passant d'une étape de l'assistant à l'autre
- **Discussion IA** : Masque le bouton et la page de discussion tant que l'Assistant IA n'est pas réellement installé
- **Réglages** : La colonne « Port », source de confusion, devient « Emplacement » dans les réglages des applications

### ✨ Améliorations

- **Ollama** : Nettoyage de la logique de téléchargement des modèles et meilleur suivi de la progression

---

## Version 1.21.0 - 2 février 2026

### 🚀 Nouveautés

- **Assistant IA** : Interface de discussion avec l'IA intégrée — plus besoin de l'application Open WebUI à part
- **Base de connaissances** : Téléversement de documents avec OCR, recherche sémantique (RAG) et réponses de l'IA en contexte, via Qdrant
- **Sélecteur Wikipédia** : Gestion dédiée du contenu Wikipédia, avec un choix de paquets intelligent
- **Cartes graphiques** : Accès direct aux cartes graphiques NVIDIA et AMD pour Ollama (inférence plus rapide)

### 🐛 Corrections

- **Benchmark** : Détecte Intel Arc Graphics sur les processeurs Core Ultra
- **Installation facile** : Retire le benchmark système intégré de l'assistant (il est désormais dans les Réglages)
- **Icônes** : Passage aux icônes Tabler par cohérence, et retrait des bibliothèques d'icônes inutilisées
- **Docker** : Évite de retélécharger les images déjà présentes pendant l'installation

### ✨ Améliorations

- **Ollama** : Liste de secours de modèles recommandés si api.projectnomad.us est indisponible
- **Ollama/Qdrant** : Images Docker figées sur des versions précises, pour la stabilité
- **README** : Ajout des liens vers le site et la communauté
- Retrait d'Open WebUI comme application installable à part (remplacé par la discussion IA intégrée)

---

## Version 1.20.0 - 28 janvier 2026

### 🚀 Nouveautés

- **Collections** : Catégories sélectionnées enrichies de nouveaux contenus, et fenêtre de choix du niveau plus pratique
- **Mentions légales** : Mentions légales étoffées et déplacées en bas de la barre latérale des Réglages

### 🐛 Corrections

- **Installation** : Gère l'absence de curl sur une installation neuve d'Ubuntu
- **Migrations** : Corrige l'ordre des horodatages de la migration builder_tag

---

## Version 1.19.0 - 28 janvier 2026

### 🚀 Nouveautés

- **Benchmark** : Système de tags de constructeur — prenez votre place au classement avec des tags à la sauce NOMAD (par exemple « Tactical-Llama-1234 »)
- **Benchmark** : Le benchmark complet avec IA est désormais requis pour le partage avec la communauté ; envois signés par HMAC
- **Notes de version** : Abonnement aux notes de version par e-mail
- **Cartes** : Télécharge automatiquement les ressources du fond de carte si elles manquent

### 🐛 Corrections

- **Informations système** : Se rabat sur fsSize quand la liste des disques est vide (corrige « Aucun périphérique de stockage détecté »)

---

## Version 1.18.0 - 24 janvier 2026

### 🚀 Nouveautés

- **Collections** : Collections sélectionnées plus pratiques, avec un choix de niveau mémorisé et une validation par envoi

### 🐛 Corrections

- **Benchmark** : Corrige la connexion du benchmark IA (le conteneur Docker ne pouvait pas joindre Ollama sur l'hôte)
- **Open WebUI** : Corrige l'indicateur d'état d'installation

### ✨ Améliorations

- **Docker** : Utilitaire de résolution des adresses de conteneurs et améliorations réseau

---

## Version 1.17.0 - 23 janvier 2026

### 🚀 Nouveautés

- **Benchmark système** : Évaluation du matériel avec le score NOMAD, des jauges circulaires et l'envoi au classement de la communauté
- **Tableau de bord** : Noms d'applications lisibles, avec la mention « Propulsé par » du logiciel libre utilisé
- **Réglages** : Vocabulaire mis à jour et collections de contenu par niveaux ajoutées aux pages de Réglages
- **Files de tâches** : Permet de traiter toutes les files avec une seule commande

### 🐛 Corrections

- **Installation facile** : Choisit un disque principal valide pour la barre de projection du stockage
- **Documentation** : Retire des liens de services cassés qui pointaient vers des routes invalides
- **Notifications** : Habillage amélioré
- **Interface** : Retire l'écran d'accueil
- **Cartes** : Correction de la résolution des chemins statiques

---

## Version 1.16.0 - 20 janvier 2026

### 🚀 Nouveautés

- **Applications** : Option de réinstallation forcée pour les applications installées
- **Open WebUI** : Gestion des modèles Ollama directement depuis le Centre de commande
- **Installation facile** : Affiche la taille du modèle d'IA choisi dans la barre de projection du stockage

### ✨ Améliorations

- **Catégories sélectionnées** : Meilleure récupération depuis GitHub
- **Build** : Ajout d'un fichier dockerignore

---

## Version 1.15.0 - 19 janvier 2026

### 🚀 Nouveautés

- **Assistant d'Installation facile** : Étape 1 repensée, avec des cartes de capacités compréhensibles à la place des noms d'applications
- **Collections par niveaux** : Collections de contenu par catégorie, avec les niveaux Essentiel, Standard et Complet
- **Barre de projection du stockage** : Indicateur visuel de l'espace disque montrant les ajouts prévus pendant l'Installation facile
- **Prise en charge de Windows** : Prise en charge de Docker Desktop pour le développement local, avec détection de la plateforme et variable d'environnement NOMAD_STORAGE_PATH
- **Documentation** : Documentation intégrée complète (Accueil, Premiers pas, FAQ, Cas d'usage)

### ✨ Améliorations

- **Installation facile** : L'étape 3 « Fichiers ZIM » devient « Contenu »
- **Notifications** : Correction de la fermeture automatique, qui ne fonctionnait pas à cause d'une fermeture périmée
- Ajout des catégories de contenu Survie et préparation, et Éducation et références

---

## Version 1.14.0 - 16 janvier 2026

### 🚀 Nouveautés

- **Collections** : Récupération automatique des dernières collections sélectionnées depuis GitHub

### 🐛 Corrections

- **Docker** : Meilleure gestion de l'état des conteneurs

---

## Version 1.13.0 - 15 janvier 2026

### 🚀 Nouveautés

- **Assistant d'Installation facile** : Première version de l'accompagnement guidé pour la première configuration
- **Cartes** : Avertissements améliorés quand des ressources manquent
- **Applications** : Cartes d'applications améliorées, avec des icônes personnalisées

### 🐛 Corrections

- **Collections sélectionnées** : Retouches de l'interface
- **Installation** : La pull_policy du conteneur admin passe à always

---

## Version 1.12.0 - 1.12.3 - 24 décembre 2025 - 13 janvier 2026

### 🚀 Nouveautés

- **Système** : Vérifie l'état de la connexion Internet côté serveur, avec une adresse de test personnalisable

### 🐛 Corrections

- **Admin** : Meilleure gestion de l'état d'installation des services
- **Admin** : Meilleure gestion des demandes d'installation en double
- **Admin** : Correction de l'adresse de téléchargement des ressources du fond de carte
- **Admin** : Correction de l'attribution du port d'Open WebUI
- **Admin** : Meilleurs indicateurs d'utilisation de la mémoire
- **Admin** : Ajout des favicons
- **Admin** : Correction du contrôle de santé du conteneur
- **Admin** : Correction d'une méthode manquante du client d'API pour le téléchargement des ZIM
- **Installation** : Correction du montage du fichier d'informations disque, et meilleure stabilité
- **Installation** : Le script de mise à jour récupère toujours les dernières images
- **Installation** : Le script de mise à jour utilise la commande docker compose moderne
- **Installation** : Le script de mise à jour est toujours exécutable
- **Scripts** : Supprime le fichier d'informations disque à la désinstallation

---

## Version 1.11.0 - 1.11.1 - 24 décembre 2025

### 🚀 Nouveautés

- **Cartes** : Collections sélectionnées de régions de carte
- **Collections** : Définitions des collections de régions de carte

### 🐛 Corrections

- **Cartes** : Correction du téléchargement des fichiers pmtiles personnalisés
- **Documentation** : Corrections du moteur de rendu de la documentation

---

## Version 1.10.1 - 5 décembre 2025

### ✨ Améliorations
- **Kiwix** : Améliorations du chemin de stockage des ZIM

---

## Version 1.10.0 - 5 décembre 2025

### 🚀 Nouveautés

- Surveillance des informations disque

### ✨ Améliorations

- **Installation** : Ajoute les variables d'environnement Redis au fichier compose
- **Kiwix** : Téléchargement et configuration initiaux

---

## Version 1.9.0 - 5 décembre 2025

### 🚀 Nouveautés

- Gestion des tâches de fond avec BullMQ

### ✨ Améliorations

- **Installation** : Échappement des caractères dans les variables d'environnement
- **Installation** : Variable d'environnement de l'hôte

---

## Version 1.8.0 - 5 décembre 2025

### 🚀 Nouveautés

- Refonte du style des alertes et des boutons
- Refonte de la page d'informations système
- **Collections** : Collections ZIM sélectionnées, avec identifiant, icône et langue
- Téléchargement de cartes et de fichiers ZIM personnalisés (en cours)
- Nouveau système de cartes (en cours)

### ✨ Améliorations

- **DockerService** : Nettoyage des anciens éléments OSM
- **Installation** : Noms des fichiers compose uniformisés

---

## Version 1.7.0 - 5 décembre 2025

### 🚀 Nouveautés

- Refonte du style des alertes et des boutons
- Refonte de la page d'informations système
- **Collections** : Collections ZIM sélectionnées
- Téléchargement de cartes et de fichiers ZIM personnalisés (en cours)
- Nouveau système de cartes (en cours)

### ✨ Améliorations

- **DockerService** : Nettoyage des anciens éléments OSM
- **Installation** : Noms des fichiers compose uniformisés

---

## Version 1.6.0 - 18 novembre 2025

### 🚀 Nouveautés

- Ajout de Kolibri à la bibliothèque d'applications standard

### ✨ Améliorations

- Noms des conteneurs uniformisés dans management-compose

---

## Version 1.5.0 - 18 novembre 2025

### 🚀 Nouveautés

- Version affichée en pied de page et correction de la gestion des versions en intégration continue

---

## Version 1.4.0 - 18 novembre 2025

### 🚀 Nouveautés

- **Services** : Noms et descriptions lisibles

### ✨ Améliorations

- **Scripts** : Meilleure création du dossier des journaux
- **Scripts** : Corrige une coquille dans le chemin du fichier management-compose

---

## Version 1.3.0 - 9 octobre 2025

### 🚀 Nouveautés

- Le script de désinstallation supprime désormais aussi les conteneurs d'applications NOMAD hors gestion

### ✨ Améliorations

- **OpenStreetMap** : Applique plus solidement les corrections de droits sur les dossiers

---

## Version 1.2.0 - 7 octobre 2025

### 🚀 Nouveautés

- Ajout de CyberChef à la bibliothèque d'applications standard
- Ajout de Dozzle aux conteneurs de base, pour de meilleurs journaux et mesures
- Ajout de FlatNotes à la bibliothèque d'applications standard
- Script utilitaire de désinstallation disponible

### ✨ Améliorations

- **OpenStreetMap** :
    - Correction de chemins de dossiers et de problèmes d'accès
    - Meilleure gestion des erreurs
    - Correction des droits sur les fichiers du moteur de rendu
    - Correction d'un problème de chemin absolu sur l'hôte
- **Gestionnaire de ZIM** :
    - Le premier téléchargement de ZIM est désormais hébergé dans le dépôt GitHub de Project NOMAD, pour une meilleure disponibilité

---

## Version 1.1.0 - 20 août 2025

### 🚀 Nouveautés

**Installation d'OpenStreetMap**
- Ajout d'OpenStreetMap aux applications installables
- Télécharge et importe automatiquement la région US Pacific pendant l'installation.
- Mise en cache des tuiles rendues, pour de meilleures performances.

### ✨ Améliorations

- **Applications** : Ajout des commandes démarrer, arrêter et redémarrer pour chaque conteneur d'application dans les réglages
- **Gestionnaire de ZIM** : Gestion des erreurs, téléchargements avec reprise et interface améliorée
- **Système** : Les informations système (processeur, mémoire, disques) sont désormais visibles dans les réglages
- **Mentions légales** : Ajout des mentions légales dans les réglages
- **Interface** : Ajout d'améliorations générales de l'interface, comme les alertes et les fenêtres d'erreur
- Noms des conteneurs uniformisés, pour limiter les conflits avec des conteneurs déjà présents sur la machine

### ⚠️ Changements incompatibles

- **Noms des conteneurs** : Du fait de cette uniformisation, il est recommandé de réinstaller Project NOMAD et ses applications à neuf, pour éviter les conflits et les doublons de conteneurs

### 📚 Documentation

- Ajout de la page des notes de version

---

## Version 1.0.1 - 11 juillet 2025

### 🐛 Corrections

- **Documentation** : Correction du rendu de la documentation
- **Installation** : Correction des adresses du script d'installation
- **OpenWebUI** : Correction de la connexion à Ollama

---

## Version 1.0.0 - 11 juillet 2025

### 🚀 Nouveautés

- Première version alpha pour l'installation d'applications et la documentation
- Installation d'OpenWebUI, d'Ollama et de Kiwix
- Téléchargement et gestion des ZIM

---

## Assistance

- **Discord:** [Join the Community](https://www.projectnomad.us/discord) — Get help, share your builds, and connect with other NOMAD users
- **Signaler un problème** : [tickets GitHub](https://github.com/Crosstalk-Solutions/project-nomad/issues) du projet d'origine
- **Site web** : [www.projectnomad.us](https://www.projectnomad.us)

---

*Notes de version du projet d'origine, traduites pour l'édition française. Le journal complet des changements est sur la page des [versions GitHub](https://github.com/Crosstalk-Solutions/project-nomad/releases) du projet d'origine.*
