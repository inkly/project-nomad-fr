# Référence de l'API

NOMAD expose une API REST pour toutes ses opérations. Tous les points d'accès se trouvent sous `/api/` et renvoient du JSON.

---

## Référence interactive

La référence complète et toujours à jour des points d'accès est générée directement à partir des
routes et des validateurs de l'application, et servie sous forme d'interface interactive [Scalar](https://scalar.com) (en anglais) :

- **[/reference](/reference)** — parcourir chaque point d'accès, les schémas de requête et de réponse, et tester des appels en direct
- **[/api/openapi.json](/api/openapi.json)** — le document OpenAPI 3.1 brut (à importer dans Postman, Insomnia, un générateur de code, etc.)

Comme elle est dérivée des validateurs VineJS avec lesquels l'API valide réellement les requêtes, elle ne s'écarte jamais
de l'implémentation. Préférez-la à toute liste de points d'accès écrite à la main.

---

## Conventions

**URL de base :** `http://<votre-serveur>/api`

**Réponses :**
- Les réponses de succès contiennent `{ "success": true }` et un statut HTTP 2xx
- Les réponses d'erreur renvoient le statut HTTP approprié (400, 404, 409, 500) avec un message d'erreur
- Les opérations longues (téléchargements, benchmarks, vectorisations) renvoient 201 ou 202 avec un identifiant de tâche ou de benchmark à interroger

**Schéma asynchrone :** soumettre une tâche → recevoir un identifiant → interroger un point d'accès d'état jusqu'à la fin.
