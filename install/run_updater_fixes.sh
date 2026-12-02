#!/bin/bash

# Project NOMAD - One-Time Updater Fix Script
#
# Script                | Project NOMAD One-Time Updater Fix Script
# Version               | 1.0.0
# Author                | Crosstalk Solutions, LLC
# Website               | https://crosstalksolutions.com
#
# PURPOSE:
#   This is a one-time migration script. It deploys two fixes to the sidecar
#   updater that cannot be applied through the normal in-app update mechanism:
#
#   Fix 1 — Sidecar volume write access
#     Removes the :ro (read-only) flag from the sidecar's /opt/project-nomad
#     volume mount in compose.yml. The sidecar must be able to write to
#     compose.yml so it can set the correct Docker image tag when installing
#     RC or stable versions.
#
#   Fix 2 — RC-aware sidecar watcher
#     Downloads the updated sidecar Dockerfile (adds jq) and update-watcher.sh
#     (reads target_tag from the update request and applies it to compose.yml
#     before pulling images), then rebuilds and restarts the sidecar container.
#
#   NOTE: The companion fix in the admin service (system_update_service.ts,
#   which writes the target_tag into the update request) ships in the GHCR
#   image and will take effect automatically on the next normal app update.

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
SIDECAR_DIR="${NOMAD_DIR}/sidecar-updater"
COMPOSE_PROJECT_NAME="project-nomad"

SIDECAR_DOCKERFILE_URL="https://raw.githubusercontent.com/inkly/project-nomad-fr/refs/heads/dist/install/sidecar-updater/Dockerfile"
SIDECAR_SCRIPT_URL="https://raw.githubusercontent.com/inkly/project-nomad-fr/refs/heads/dist/install/sidecar-updater/update-watcher.sh"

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

check_confirmation() {
  echo -e "${YELLOW}#${RESET} C’est un script de correction très ciblé, pour un problème très précis. Vous n’avez sans doute pas besoin de le lancer, sauf si l’équipe NOMAD vous l’a expressément demandé."
  echo -e "${YELLOW}#${RESET} Assurez-vous d’avoir une sauvegarde de vos données avant de continuer."
  read -rp "Voulez-vous continuer ? (y/N) " response
  if [[ ! "$response" =~ ^[Yy]$ ]]; then
    echo -e "${RED}#${RESET} Abandon. Rien n’a été modifié."
    exit 0
  fi
  echo -e "${GREEN}#${RESET} Confirmation reçue. Corrections en cours...\n"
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
    echo -e "${RED}#${RESET} Vérifiez que Project NOMAD est installé avant de lancer ce script."
    exit 1
  fi
  echo -e "${GREEN}#${RESET} compose.yml trouvé dans ${COMPOSE_FILE}.\n"
}

check_sidecar_dir() {
  if [[ ! -d "$SIDECAR_DIR" ]]; then
    echo -e "${RED}#${RESET} Dossier du conteneur annexe introuvable dans ${SIDECAR_DIR}."
    echo -e "${RED}#${RESET} Vérifiez que Project NOMAD est installé avant de lancer ce script."
    exit 1
  fi
  echo -e "${GREEN}#${RESET} Dossier du conteneur annexe trouvé dans ${SIDECAR_DIR}.\n"
}

###############################################################################
# Fix 1 — Remove :ro from sidecar volume mount
###############################################################################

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

fix_sidecar_volume_mount() {
  # Idempotent: skip if :ro is already absent from the sidecar mount line
  if ! grep -q '/opt/project-nomad:/opt/project-nomad:ro' "$COMPOSE_FILE"; then
    echo -e "${GREEN}#${RESET} Le montage du volume du conteneur annexe est déjà accessible en écriture — rien à changer.\n"
    return 0
  fi

  echo -e "${YELLOW}#${RESET} Retrait de la restriction :ro du montage du volume du conteneur annexe dans compose.yml..."
  sed -i 's|/opt/project-nomad:/opt/project-nomad:ro.*|/opt/project-nomad:/opt/project-nomad # Writable access required so the updater can set the correct image tag in compose.yml|' "$COMPOSE_FILE"

  if grep -q '/opt/project-nomad:/opt/project-nomad:ro' "$COMPOSE_FILE"; then
    echo -e "${RED}#${RESET} Impossible de retirer :ro de compose.yml. Modifiez-le à la main :"
    echo -e "${WHITE_R}    - /opt/project-nomad:/opt/project-nomad:ro${RESET}  →  ${WHITE_R}- /opt/project-nomad:/opt/project-nomad${RESET}"
    exit 1
  fi

  echo -e "${GREEN}#${RESET} Montage du volume du conteneur annexe mis à jour.\n"
}

###############################################################################
# Fix 2 — Download updated sidecar files and rebuild
###############################################################################

download_updated_sidecar_files() {
  echo -e "${YELLOW}#${RESET} Téléchargement du nouveau Dockerfile du conteneur annexe..."
  if ! curl -fsSL "$SIDECAR_DOCKERFILE_URL" -o "${SIDECAR_DIR}/Dockerfile"; then
    echo -e "${RED}#${RESET} Impossible de télécharger le Dockerfile du conteneur annexe. Vérifiez votre connexion réseau."
    exit 1
  fi
  echo -e "${GREEN}#${RESET} Dockerfile du conteneur annexe mis à jour.\n"

  echo -e "${YELLOW}#${RESET} Téléchargement du nouveau update-watcher.sh..."
  if ! curl -fsSL "$SIDECAR_SCRIPT_URL" -o "${SIDECAR_DIR}/update-watcher.sh"; then
    echo -e "${RED}#${RESET} Impossible de télécharger update-watcher.sh. Vérifiez votre connexion réseau."
    exit 1
  fi
  chmod +x "${SIDECAR_DIR}/update-watcher.sh"
  echo -e "${GREEN}#${RESET} update-watcher.sh updated.\n"
}

rebuild_sidecar() {
  echo -e "${YELLOW}#${RESET} Reconstruction du conteneur de mise à jour (cela peut prendre un moment)..."
  if ! docker compose -p "$COMPOSE_PROJECT_NAME" -f "$COMPOSE_FILE" build updater; then
    echo -e "${RED}#${RESET} Impossible de reconstruire le conteneur de mise à jour. Voir la sortie ci-dessus."
    exit 1
  fi
  echo -e "${GREEN}#${RESET} Conteneur de mise à jour reconstruit.\n"
}

restart_sidecar() {
  echo -e "${YELLOW}#${RESET} Arrêt et suppression des conteneurs de mise à jour existants..."

  # Stop and remove via compose first (handles the compose-tracked container)
  docker compose -p "$COMPOSE_PROJECT_NAME" -f "$COMPOSE_FILE" stop updater >> /dev/null 2>&1 || true
  docker compose -p "$COMPOSE_PROJECT_NAME" -f "$COMPOSE_FILE" rm -f updater >> /dev/null 2>&1 || true

  # Force-remove any stale container still holding the name (e.g. hash-prefixed remnants)
  docker rm -f nomad_updater >> /dev/null 2>&1 || true

  echo -e "${YELLOW}#${RESET} Démarrage du nouveau conteneur de mise à jour..."
  if ! docker compose -p "$COMPOSE_PROJECT_NAME" -f "$COMPOSE_FILE" up -d updater; then
    echo -e "${RED}#${RESET} Impossible de démarrer le conteneur de mise à jour."
    exit 1
  fi
  echo -e "${GREEN}#${RESET} Conteneur de mise à jour démarré.\n"
}

verify_sidecar_running() {
  sleep 3
  # Use exact name match to avoid false positives from hash-prefixed stale containers
  if docker ps --filter "name=^nomad_updater$" --filter "status=running" --format '{{.Names}}' | grep -qx "nomad_updater"; then
    echo -e "${GREEN}#${RESET} Le conteneur de mise à jour tourne.\n"
  else
    echo -e "${RED}#${RESET} Le conteneur de mise à jour ne semble pas tourner."
    echo -e "${RED}#${RESET} Consultez ses journaux avec : docker logs nomad_updater"
    exit 1
  fi
}

###############################################################################
# Main
###############################################################################

echo -e "${GREEN}#########################################################################${RESET}"
echo -e "${GREEN}#${RESET}         Project NOMAD — One-Time Updater Fix Script               ${GREEN}#${RESET}"
echo -e "${GREEN}#########################################################################${RESET}\n"

check_is_bash
check_has_sudo
check_confirmation
check_docker_running
check_compose_file
check_sidecar_dir

echo -e "${YELLOW}#${RESET} Correction 1 : accès en écriture au volume du conteneur annexe...\n"
backup_compose_file
fix_sidecar_volume_mount

echo -e "${YELLOW}#${RESET} Correction 2 : prise en charge des versions RC par le conteneur annexe...\n"
download_updated_sidecar_files
rebuild_sidecar
restart_sidecar
verify_sidecar_running

echo -e "${GREEN}#########################################################################${RESET}"
echo -e "${GREEN}#${RESET} Toutes les corrections sont appliquées !"
echo -e "${GREEN}#${RESET}"
echo -e "${GREEN}#${RESET} Le conteneur de mise à jour peut maintenant installer correctement les versions RC et stables."
echo -e "${GREEN}#${RESET} La dernière correction (prise en charge de target_tag par le service admin) s’appliquera"
echo -e "${GREEN}#${RESET} automatiquement à la prochaine mise à jour de NOMAD depuis l’interface."
echo -e "${GREEN}#########################################################################${RESET}\n"
