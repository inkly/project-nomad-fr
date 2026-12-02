#!/bin/bash

# Project NOMAD — Disk Collector Migration Script
#
# Script                | Project NOMAD Disk Collector Migration Script
# Version               | 1.0.0
# Author                | Crosstalk Solutions, LLC
# Website               | https://crosstalksolutions.com
#
# PURPOSE:
#   One-time migration from the host-based disk info collector to the
#   disk-collector Docker sidecar. The old approach used a nohup background
#   process that wrote to /tmp/nomad-disk-info.json, which was bind-mounted
#   into the admin container. This broke on host reboots because /tmp is
#   cleared and Docker would create a directory at the mount point instead of a file.
#
#   The new approach uses a disk-collector sidecar container that reads host
#   disk info via the /:/host:ro,rslave bind-mount pattern (same pattern as Prometheus
#   node-exporter, and no SYS_ADMIN or privileged capabilities required) and writes directly to
#   /opt/project-nomad/storage/nomad-disk-info.json, which the admin container
#   already reads via its existing storage bind-mount. Thus, no admin image update
#   or new volume mounts required.

###############################################################################
# Color Codes
###############################################################################

RESET='\033[0m'
YELLOW='\033[1;33m'
RED='\033[1;31m'
GREEN='\033[1;32m'
WHITE_R='\033[39m'

###############################################################################
# Constants
###############################################################################

NOMAD_DIR="/opt/project-nomad"
COMPOSE_FILE="${NOMAD_DIR}/compose.yml"
COMPOSE_PROJECT_NAME="project-nomad"

###############################################################################
# Pre-flight Checks
###############################################################################

check_is_bash() {
  if [[ -z "$BASH_VERSION" ]]; then
    echo -e "${RED}#${RESET} Ce script doit être lancé avec bash."
    echo -e "${RED}#${RESET} Exemple : bash $(basename "$0")"
    exit 1
  fi
  echo -e "${GREEN}#${RESET} Exécution dans bash.\n"
}

check_has_sudo() {
  if sudo -n true 2>/dev/null; then
    echo -e "${GREEN}#${RESET} Droits sudo confirmés.\n"
  else
    echo -e "${RED}#${RESET} Ce script a besoin des droits sudo."
    echo -e "${RED}#${RESET} Exemple : sudo bash $(basename "$0")"
    exit 1
  fi
}

check_confirmation() {
  echo -e "${YELLOW}#${RESET} Ce script fait passer votre installation de Project NOMAD de la"
  echo -e "${YELLOW}#${RESET} collecte d’informations disque sur l’hôte au nouveau conteneur annexe disk-collector."
  echo -e "${YELLOW}#${RESET} Il modifiera compose.yml et redémarrera tous les conteneurs"
  echo -e "${YELLOW}#${RESET} pour retirer l’ancien montage de /tmp et démarrer le conteneur disk-collector."
  echo -e "${YELLOW}#${RESET} Assurez-vous d’avoir une sauvegarde de vos données avant de continuer.\n"

  echo -e "${RED}#${RESET} STOP : si vous avez personnalisé votre compose.yml ou le stockage de NOMAD (peu courant), faites ces changements à la main plutôt qu’avec ce script !\n"
  read -rp "Voulez-vous continuer ? (y/N) " response
  if [[ ! "$response" =~ ^[Yy]$ ]]; then
    echo -e "${RED}#${RESET} Abandon. Rien n’a été modifié."
    exit 0
  fi
  echo -e "${GREEN}#${RESET} Confirmation reçue. Migration en cours...\n"
}

check_docker_running() {
  if ! command -v docker &>/dev/null; then
    echo -e "${RED}#${RESET} Docker n’est pas installé. Impossible de continuer."
    exit 1
  fi
  if ! systemctl is-active --quiet docker; then
    echo -e "${RED}#${RESET} Docker ne tourne pas. Démarrez Docker, puis réessayez."
    exit 1
  fi
  echo -e "${GREEN}#${RESET} Docker tourne.\n"
}

check_compose_file() {
  if [[ ! -f "$COMPOSE_FILE" ]]; then
    echo -e "${RED}#${RESET} compose.yml introuvable dans ${COMPOSE_FILE}."
    echo -e "${RED}#${RESET} Project NOMAD ne semble pas installé, ou compose.yml est absent."
    exit 1
  fi
  echo -e "${GREEN}#${RESET} compose.yml trouvé dans ${COMPOSE_FILE}.\n"
}

# Step 1: Stop old host process
stop_old_host_process() {
  local pid_file="${NOMAD_DIR}/nomad-collect-disk-info.pid"

  if [[ -f "$pid_file" ]]; then
    echo -e "${YELLOW}#${RESET} Arrêt de l’ancien processus collect-disk-info en arrière-plan..."
    local pid
    pid=$(cat "$pid_file")
    if kill "$pid" 2>/dev/null; then
      echo -e "${GREEN}#${RESET} Processus ${pid} arrêté.\n"
    else
      echo -e "${YELLOW}#${RESET} Le processus ${pid} ne tournait pas (déjà arrêté).\n"
    fi
    rm -f "$pid_file"
  else
    echo -e "${GREEN}#${RESET} Aucun ancien fichier PID de collect-disk-info — rien à arrêter.\n"
  fi
}

# Step 2: Backup compose.yml
backup_compose_file() {
  local backup="${COMPOSE_FILE}.bak.$(date +%Y%m%d%H%M%S)"
  echo -e "${YELLOW}#${RESET} Sauvegarde de compose.yml dans ${backup}..."
  if cp "$COMPOSE_FILE" "$backup"; then
    echo -e "${GREEN}#${RESET} Sauvegarde créée dans ${backup}.\n"
  else
    echo -e "${RED}#${RESET} Impossible de créer la sauvegarde. Abandon."
    exit 1
  fi
}

# Step 3: Remove old bind-mount from admin volumes
remove_old_bind_mount() {
  if ! grep -q 'nomad-disk-info\.json' "$COMPOSE_FILE"; then
    echo -e "${GREEN}#${RESET} Ancien montage de /tmp/nomad-disk-info.json introuvable — déjà retiré.\n"
    return 0
  fi

  echo -e "${YELLOW}#${RESET} Retrait de l’ancien montage de /tmp/nomad-disk-info.json des volumes du conteneur admin..."
  sed -i '/\/tmp\/nomad-disk-info\.json:\/app\/storage\/nomad-disk-info\.json/d' "$COMPOSE_FILE"

  if grep -q 'nomad-disk-info\.json' "$COMPOSE_FILE"; then
    echo -e "${RED}#${RESET} Impossible de retirer l’ancien montage de compose.yml. Retirez-le à la main :"
    echo -e "${WHITE_R}      - /tmp/nomad-disk-info.json:/app/storage/nomad-disk-info.json${RESET}"
    exit 1
  fi

  echo -e "${GREEN}#${RESET} Ancien montage retiré.\n"
}

# Step 4: Add disk-collector service block
add_disk_collector_service() {
  if grep -q 'disk-collector:' "$COMPOSE_FILE"; then
    echo -e "${GREEN}#${RESET} Le service disk-collector est déjà présent dans compose.yml — étape ignorée.\n"
    return 0
  fi

  echo -e "${YELLOW}#${RESET} Ajout du service disk-collector à compose.yml..."

  # Insert the disk-collector service block before the top-level `volumes:` key
  awk '/^volumes:/{
    print "  disk-collector:"
    print "    image: ghcr.io/crosstalk-solutions/project-nomad-disk-collector:latest"
    print "    pull_policy: always"
    print "    container_name: nomad_disk_collector"
    print "    restart: unless-stopped"
    print "    volumes:"
    print "      - /:/host:ro,rslave  # Read-only view of host FS with rslave propagation so /sys and /proc submounts are visible"
    print "      - /opt/project-nomad/storage:/storage  # Shared storage dir — disk info written here is read by the admin container"
    print ""
  }
  {print}' "$COMPOSE_FILE" > "${COMPOSE_FILE}.tmp" && mv "${COMPOSE_FILE}.tmp" "$COMPOSE_FILE"

  if ! grep -q 'disk-collector:' "$COMPOSE_FILE"; then
    echo -e "${RED}#${RESET} Impossible d’ajouter le service disk-collector. Ajoutez-le à la main avant la clé volumes: de premier niveau."
    exit 1
  fi

  echo -e "${GREEN}#${RESET} Service disk-collector ajouté.\n"
}

# Step 5 — Pull new image and restart the full stack
# This will re-create the admin container and drop the old /tmp bind, and
# also starts the new disk-collector sidecar we just added to compose.yml
restart_stack() {
  echo -e "${YELLOW}#${RESET} Récupération des dernières images (dont disk-collector)..."
  if ! docker compose -p "$COMPOSE_PROJECT_NAME" -f "$COMPOSE_FILE" pull; then
    echo -e "${RED}#${RESET} Impossible de récupérer les images. Vérifiez votre connexion réseau."
    exit 1
  fi
  echo -e "${GREEN}#${RESET} Images récupérées.\n"

  echo -e "${YELLOW}#${RESET} Redémarrage des conteneurs..."
  if ! docker compose -p "$COMPOSE_PROJECT_NAME" -f "$COMPOSE_FILE" up -d; then
    echo -e "${RED}#${RESET} Impossible de démarrer les conteneurs."
    exit 1
  fi
  echo -e "${GREEN}#${RESET} Conteneurs redémarrés.\n"
}

# Step 6: Verify
verify_disk_collector_running() {
  sleep 3
  if docker ps --filter "name=^nomad_disk_collector$" --filter "status=running" --format '{{.Names}}' | grep -qx "nomad_disk_collector"; then
    echo -e "${GREEN}#${RESET} Le conteneur disk-collector tourne.\n"
  else
    echo -e "${RED}#${RESET} Le conteneur disk-collector ne semble pas tourner."
    echo -e "${RED}#${RESET} Consultez ses journaux avec : docker logs nomad_disk_collector"
    exit 1
  fi
}

# Main
echo -e "${GREEN}#########################################################################${RESET}"
echo -e "${GREEN}#${RESET}      Project NOMAD — Disk Collector Migration Script             ${GREEN}#${RESET}"
echo -e "${GREEN}#########################################################################${RESET}\n"

check_is_bash
check_has_sudo
check_confirmation
check_docker_running
check_compose_file

echo -e "${YELLOW}#${RESET} Étape 1 : arrêt de l’ancien processus de l’hôte...\n"
stop_old_host_process

echo -e "${YELLOW}#${RESET} Étape 2 : sauvegarde de compose.yml...\n"
backup_compose_file

echo -e "${YELLOW}#${RESET} Étape 3 : retrait de l’ancien montage...\n"
remove_old_bind_mount

echo -e "${YELLOW}#${RESET} Étape 4 : ajout du service disk-collector...\n"
add_disk_collector_service

echo -e "${YELLOW}#${RESET} Étape 5 : récupération des images et redémarrage des conteneurs...\n"
restart_stack

echo -e "${YELLOW}#${RESET} Étape 6 : vérification que disk-collector tourne...\n"
verify_disk_collector_running

echo -e "${GREEN}#########################################################################${RESET}"
echo -e "${GREEN}#${RESET} Migration terminée !"
echo -e "${GREEN}#${RESET}"
echo -e "${GREEN}#${RESET} Le conteneur disk-collector tourne maintenant et actualisera les informations disque"
echo -e "${GREEN}#${RESET} toutes les 2 minutes. Le point d’accès /api/system/info renverra les données disque"
echo -e "${GREEN}#${RESET} après la première écriture du collecteur (environ 5 secondes après le démarrage)."
echo -e "${GREEN}#${RESET}"
echo -e "${GREEN}#########################################################################${RESET}\n"
