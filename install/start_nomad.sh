#!/bin/bash

echo "Recherche des conteneurs de Project NOMAD..."

# -a to include all containers (running and stopped)
containers=$(docker ps -a --filter "name=^nomad_" --format "{{.Names}}")

if [ -z "$containers" ]; then
    echo "Aucun conteneur de Project NOMAD trouvé. Est-il installé ?"
    exit 0
fi

echo "Conteneurs trouvés :"
echo "$containers"
echo ""

for container in $containers; do
    echo "Démarrage du conteneur : $container"
    if docker start "$container"; then
        echo "✓ $container démarré"
    else
        echo "✗ Impossible de démarrer $container"
    fi
    echo ""
done

echo "Démarrage de tous les conteneurs de Project NOMAD lancé."
