#!/bin/bash

echo "Recherche des conteneurs Docker de Project NOMAD en cours d’exécution.."

containers=$(docker ps --filter "name=^nomad_" --format "{{.Names}}")

if [ -z "$containers" ]; then
    echo "Aucun conteneur de Project NOMAD en cours d’exécution"
    exit 0
fi

echo "Conteneurs en cours d’exécution trouvés :"
echo "$containers"
echo ""

for container in $containers; do
    echo "Arrêt en douceur du conteneur : $container"
    if docker stop "$container"; then
        echo "✓ $container arrêté"
    else
        echo "✗ Impossible d’arrêter $container"
    fi
    echo ""
done

echo "Arrêt en douceur de tous les conteneurs de Project NOMAD lancé."
