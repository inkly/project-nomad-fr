#!/bin/bash

# Project NOMAD Uninstall Script

###################################################################################################################################################################################################

# Script                | Project NOMAD Uninstall Script
# Version               | 1.0.0
# Author                | Crosstalk Solutions, LLC
# Website               | https://crosstalksolutions.com

###################################################################################################################################################################################################
#                                                                                                                                                                                                 #
#                                                                                           Color Codes                                                                                           #
#                                                                                                                                                                                                 #
###################################################################################################################################################################################################

RESET='\033[0m'
YELLOW='\033[1;33m'
WHITE_R='\033[39m' # Same as GRAY_R for terminals with white background.
GRAY_R='\033[39m'
RED='\033[1;31m' # Light Red.
GREEN='\033[1;32m' # Light Green.

###################################################################################################################################################################################################
#                                                                                                                                                                                                 #
#                                                                                  Constants & Variables                                                                                          #
#                                                                                                                                                                                                 #
###################################################################################################################################################################################################

NOMAD_DIR="/opt/project-nomad"
MANAGEMENT_COMPOSE_FILE="${NOMAD_DIR}/compose.yml"

###################################################################################################################################################################################################
#                                                                                                                                                                                                 #
#                                                                                     Functions                                                                                                   #
#                                                                                                                                                                                                 #
###################################################################################################################################################################################################

header_red() {
  if [[ "${script_option_debug}" != 'true' ]]; then clear; clear; fi
  echo -e "${RED}#########################################################################${RESET}\\n"
}

check_has_sudo() {
  if sudo -n true 2>/dev/null; then
    echo -e "${GREEN}#${RESET} L’utilisateur dispose des droits sudo.\\n"
  else
    echo "L’utilisateur ne dispose pas des droits sudo"
    header_red
    echo -e "${RED}#${RESET} Ce script a besoin des droits sudo. Relancez-le avec sudo.\\n"
    echo -e "${RED}#${RESET} Par exemple : sudo bash $(basename "$0")"
    exit 1
  fi
}

check_current_directory(){
  if [ "$(pwd)" == "${NOMAD_DIR}" ]; then
    echo "Lancez ce script depuis un autre dossier que ${NOMAD_DIR}."
    exit 1
  fi
}

ensure_management_compose_file_exists(){
  if [ ! -f "${MANAGEMENT_COMPOSE_FILE}" ]; then
    echo "Fichier Docker Compose de gestion introuvable dans ${MANAGEMENT_COMPOSE_FILE}. Votre installation de Project NOMAD a peut-être un problème."
    exit 1
  fi
}

get_uninstall_confirmation(){
  read -p "Ce script va supprimer TOUS les fichiers et conteneurs de Project NOMAD. C’EST IRRÉVERSIBLE. Voulez-vous vraiment continuer ? (y/n) : " choice
  case "$choice" in
    y|Y )
      echo -e "L’utilisateur a choisi de poursuivre la désinstallation."
      ;;
    n|N )
      echo -e "L’utilisateur a choisi de ne pas poursuivre la désinstallation."
      exit 0
      ;;
    * )
      echo "Réponse non valide"
      echo "L’utilisateur a choisi de ne pas poursuivre la désinstallation."
      exit 0
      ;;
  esac
}

ensure_docker_installed() {
    if ! command -v docker &> /dev/null; then
        echo "Docker est introuvable. Votre installation de Docker a peut-être un problème."
        exit 1
    fi
}

check_docker_compose() {
  # Check if 'docker compose' (v2 plugin) is available
  if ! docker compose version &>/dev/null; then
    echo -e "${RED}#${RESET} Docker Compose v2 n’est pas installé ou n’est pas disponible comme extension de Docker."
    echo -e "${YELLOW}#${RESET} Ce script a besoin de 'docker compose' (v2), et non de 'docker-compose' (v1)."
    echo -e "${YELLOW}#${RESET} Consultez la documentation de Docker sur https://docs.docker.com/compose/install/ pour installer Docker Compose v2."
    exit 1
  fi
}

storage_cleanup() {
  read -p "Voulez-vous supprimer le dossier de stockage de Project NOMAD (${NOMAD_DIR}) ? C’est préférable pour repartir d’une installation entièrement neuve. Toutes les données de NOMAD seront SUPPRIMÉES DÉFINITIVEMENT, sans retour possible ! (y/N) : " delete_dir_choice
  case "$delete_dir_choice" in
      y|Y )
          echo "Suppression des fichiers de Project NOMAD..."
          if rm -rf "${NOMAD_DIR}"; then
              echo "Fichiers de Project NOMAD supprimés."
          else
              echo "Attention : ${NOMAD_DIR} n’a pas pu être entièrement supprimé. Vous devrez peut-être le supprimer à la main."
          fi
          ;;
      * )
          echo "Suppression de ${NOMAD_DIR} ignorée."
          ;;
  esac
}

uninstall_nomad() {
    echo "Arrêt et suppression des conteneurs de gestion de Project NOMAD..."
    docker compose -p project-nomad -f "${MANAGEMENT_COMPOSE_FILE}" down
    echo "Attente de l’arrêt des conteneurs de gestion..."
    sleep 5


    # Stop and remove all containers where name starts with "nomad_"
    echo "Arrêt et suppression de tous les conteneurs d’applications de Project NOMAD..."
    docker ps -a --filter "name=^nomad_" --format "{{.Names}}" | xargs -r docker rm -f
    echo "Attente de l’arrêt des conteneurs d’applications..."
    sleep 5

    echo "Les conteneurs devraient maintenant être arrêtés."

    # Remove the shared Docker network (may still exist if app containers were using it during compose down)
    echo "Suppression du réseau project-nomad_default s’il existe..."
    docker network rm project-nomad_default 2>/dev/null && echo "Réseau supprimé." || echo "Réseau déjà supprimé ou introuvable."

    # Remove the shared update volume
    echo "Suppression du volume project-nomad_nomad-update-shared s’il existe..."
    docker volume rm project-nomad_nomad-update-shared 2>/dev/null && echo "Volume supprimé." || echo "Volume déjà supprimé ou introuvable."

    # Prompt user for storage cleanup and handle it if so
    storage_cleanup

    echo "Project NOMAD a été désinstallé. À bientôt, nous l’espérons !"
}

###################################################################################################################################################################################################
#                                                                                                                                                                                                 #
#                                                                                       Main                                                                                                      #
#                                                                                                                                                                                                 #
###################################################################################################################################################################################################
check_has_sudo
check_current_directory
ensure_management_compose_file_exists
ensure_docker_installed
check_docker_compose
get_uninstall_confirmation
uninstall_nomad