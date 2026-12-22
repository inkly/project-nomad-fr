#!/bin/bash

# Project NOMAD Update Script

###################################################################################################################################################################################################

# Script                | Project NOMAD Update Script
# Version               | 1.0.1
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
#                                                                                           Functions                                                                                             #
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

check_is_bash() {
  if [[ -z "$BASH_VERSION" ]]; then
    header_red
    echo -e "${RED}#${RESET} Ce script a besoin de bash. Relancez-le avec bash.\\n"
    echo -e "${RED}#${RESET} Par exemple : bash $(basename "$0")"
    exit 1
  fi
    echo -e "${GREEN}#${RESET} Le script s’exécute bien dans bash.\\n"
}

check_is_debian_based() {
  if [[ ! -f /etc/debian_version ]]; then
    header_red
    echo -e "${RED}#${RESET} Ce script est conçu uniquement pour les systèmes basés sur Debian.\\n"
    echo -e "${RED}#${RESET} Lancez-le sur un système basé sur Debian, puis réessayez."
    exit 1
  fi
    echo -e "${GREEN}#${RESET} Le système est bien basé sur Debian.\\n"
}

get_update_confirmation(){
  read -p "Ce script va mettre à jour Project NOMAD et ses dépendances sur votre machine. Aucune perte de données n’est attendue, mais sauvegardez toujours vos données avant de continuer. Voulez-vous vraiment continuer ? (y/n) : " choice
  case "$choice" in
    y|Y )
      echo -e "${GREEN}#${RESET} L’utilisateur a choisi de poursuivre la mise à jour."
      ;;
    n|N )
      echo -e "${RED}#${RESET} L’utilisateur a choisi de ne pas poursuivre la mise à jour."
      exit 0
      ;;
    * )
      echo "Réponse non valide"
      echo "L’utilisateur a choisi de ne pas poursuivre la mise à jour."
      exit 0
      ;;
  esac
}

ensure_docker_installed_and_running() {
  if ! command -v docker &> /dev/null; then
    echo -e "${RED}#${RESET} Docker n’est pas installé. C’est inattendu : Project NOMAD a besoin de Docker pour fonctionner. Vouliez-vous lancer le script d’installation plutôt que celui de mise à jour ?"
    exit 1
  fi

  if ! systemctl is-active --quiet docker; then
    echo -e "${RED}#${RESET} Docker ne tourne pas. Tentative de démarrage de Docker..."
    sudo systemctl start docker
    if ! systemctl is-active --quiet docker; then
      echo -e "${RED}#${RESET} Impossible de démarrer Docker. Démarrez Docker, puis réessayez."
      exit 1
    fi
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

ensure_docker_compose_file_exists() {
  if [ ! -f "/opt/project-nomad/compose.yml" ]; then
    echo -e "${RED}#${RESET} Fichier compose.yml introuvable. Vérifiez qu’il existe dans /opt/project-nomad/compose.yml."
    exit 1
  fi
}

force_recreate() {
  echo -e "${YELLOW}#${RESET} Récupération des dernières images Docker..."
  if ! docker compose -p project-nomad -f /opt/project-nomad/compose.yml pull; then
    echo -e "${RED}#${RESET} Impossible de récupérer les dernières images Docker. Vérifiez votre connexion réseau et l’état du registre Docker, puis réessayez."
    exit 1
  fi
  
  echo -e "${YELLOW}#${RESET} Recréation forcée des conteneurs..."
  if ! docker compose -p project-nomad -f /opt/project-nomad/compose.yml up -d --force-recreate; then
    echo -e "${RED}#${RESET} Impossible de recréer les conteneurs. Consultez les journaux de Docker pour en savoir plus."
    exit 1
  fi
}

get_local_ip() {
  local_ip_address=$(hostname -I | awk '{print $1}')
  if [[ -z "$local_ip_address" ]]; then
    echo -e "${RED}#${RESET} Impossible de déterminer l’adresse IP locale. Vérifiez votre configuration réseau."
    # Don't exit if we can't determine the local IP address, it's not critical for the installation
  fi
}

success_message() {
  echo -e "${GREEN}#${RESET} Mise à jour de Project NOMAD terminée !\\n"
  echo -e "${GREEN}#${RESET} Les fichiers d’installation se trouvent dans /opt/project-nomad\\n\n"
  echo -e "${GREEN}#${RESET} Le Centre de commande de Project NOMAD devrait démarrer tout seul à chaque redémarrage de l’appareil. Pour le démarrer à la main, lancez : ${WHITE_R}/opt/project-nomad/start_nomad.sh${RESET}\\n"
  echo -e "${GREEN}#${RESET} L’interface de gestion est maintenant accessible sur http://localhost:8080 ou http://${local_ip_address}:8080\\n"
  echo -e "${GREEN}#${RESET} Merci de soutenir Project NOMAD !\\n"
}

###################################################################################################################################################################################################
#                                                                                                                                                                                                 #
#                                                                                           Main Script                                                                                           #
#                                                                                                                                                                                                 #
###################################################################################################################################################################################################

# Pre-flight checks
check_is_debian_based
check_is_bash
check_has_sudo

# Main update
get_update_confirmation
ensure_docker_installed_and_running
check_docker_compose
ensure_docker_compose_file_exists
force_recreate
get_local_ip
success_message
