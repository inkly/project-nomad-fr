#!/bin/bash

# Project NOMAD Installation Script

###################################################################################################################################################################################################

# Script                | Project NOMAD Installation Script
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

WHIPTAIL_TITLE="Project NOMAD Installation"
NOMAD_DIR="/opt/project-nomad"
MANAGEMENT_COMPOSE_FILE_URL="https://raw.githubusercontent.com/inkly/project-nomad-fr/refs/heads/dist/install/management_compose.yaml"
START_SCRIPT_URL="https://raw.githubusercontent.com/inkly/project-nomad-fr/refs/heads/dist/install/start_nomad.sh"
STOP_SCRIPT_URL="https://raw.githubusercontent.com/inkly/project-nomad-fr/refs/heads/dist/install/stop_nomad.sh"
UPDATE_SCRIPT_URL="https://raw.githubusercontent.com/inkly/project-nomad-fr/refs/heads/dist/install/update_nomad.sh"
script_option_debug='true'
accepted_terms='false'
local_ip_address=''
preflight_compose_file=''

###################################################################################################################################################################################################
#                                                                                                                                                                                                 #
#                                                                                           Functions                                                                                             #
#                                                                                                                                                                                                 #
###################################################################################################################################################################################################

header() {
  if [[ "${script_option_debug}" != 'true' ]]; then clear; clear; fi
  echo -e "${GREEN}#########################################################################${RESET}\\n"
}

header_red() {
  if [[ "${script_option_debug}" != 'true' ]]; then clear; clear; fi
  echo -e "${RED}#########################################################################${RESET}\\n"
}

banner() {
  echo ""
  echo -e "${GREEN}"
  cat <<'NOMAD_ART'
                             P R O J E C T
                    _   _  ___  __  __    _    ____
                   | \ | |/ _ \|  \/  |  / \  |  _ \
                   |  \| | | | | |\/| | / _ \ | | | |
                   | |\  | |_| | |  | |/ ___ \| |_| |
                   |_| \_|\___/|_|  |_/_/   \_\____/
NOMAD_ART
  echo -e "${RESET}"
  echo -e "${WHITE_R}                 Serveur de savoir et d’éducation hors ligne${RESET}\n"
  echo -e "${GREEN}#########################################################################${RESET}\n"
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

check_is_x86_64() {
  local arch
  arch="$(uname -m)"
  if [[ "${arch}" != "x86_64" && "${arch}" != "amd64" ]]; then
    echo -e "${YELLOW}#${RESET} ATTENTION : architecture détectée '${arch}'. NOMAD ne prend officiellement en charge que x86_64.\\n"
    echo -e "${YELLOW}#${RESET} La prise en charge d’ARM64/aarch64 est suivie dans la PR #419 et n’est pas encore prête.\\n"
    echo -e "${YELLOW}#${RESET} Continuer sur une architecture non prise en charge échouera probablement et peut laisser\\n"
    echo -e "${YELLOW}#${RESET} des images Docker et des fichiers partiels qu’il faudra nettoyer à la main.\\n"
    echo -e "${YELLOW}#${RESET} Poursuite dans 10 secondes... appuyez sur Ctrl+C maintenant pour annuler.\\n"
    sleep 10
    return
  fi
  echo -e "${GREEN}#${RESET} Architecture vérifiée (${arch}).\\n"
}

ensure_dependencies_installed() {
  local missing_deps=()

  # Check for curl
  if ! command -v curl &> /dev/null; then
    missing_deps+=("curl")
  fi

  # Check for gpg (required for NVIDIA container toolkit keyring)
  if ! command -v gpg &> /dev/null; then
    missing_deps+=("gpg")
  fi

  # Check for whiptail (used for dialogs, though not currently active)
  # if ! command -v whiptail &> /dev/null; then
  #   missing_deps+=("whiptail")
  # fi

  if [[ ${#missing_deps[@]} -gt 0 ]]; then
    echo -e "${YELLOW}#${RESET} Installation des dépendances requises : ${missing_deps[*]}...\\n"
    sudo apt-get update
    sudo apt-get install -y "${missing_deps[@]}"

    # Verify installation
    for dep in "${missing_deps[@]}"; do
      if ! command -v "$dep" &> /dev/null; then
        echo -e "${RED}#${RESET} Échec de l’installation de $dep. Installez-le à la main, puis réessayez."
        exit 1
      fi
    done
    echo -e "${GREEN}#${RESET} Dépendances installées.\\n"
  else
    echo -e "${GREEN}#${RESET} Toutes les dépendances requises sont déjà installées.\\n"
  fi
}

check_is_debug_mode(){
  # Check if the script is being run in debug mode
  if [[ "${script_option_debug}" == 'true' ]]; then
    echo -e "${YELLOW}#${RESET} Mode débogage activé : le script n’effacera pas l’écran...\\n"
  else
    clear; clear
  fi
}

generateRandomPass() {
  local length="${1:-32}"  # Default to 32
  local password
  
  # Generate random password using /dev/urandom
  password=$(tr -dc 'A-Za-z0-9' < /dev/urandom | head -c "$length")
  
  echo "$password"
}

ensure_docker_installed() {
  if ! command -v docker &> /dev/null; then
    echo -e "${YELLOW}#${RESET} Docker est introuvable. Installation de Docker...\\n"
    
    # Update package database
    sudo apt-get update
    
    # Install prerequisites
    sudo apt-get install -y ca-certificates curl
    
    # Create directory for keyrings
    # sudo install -m 0755 -d /etc/apt/keyrings
    
    # # Download Docker's official GPG key
    # sudo curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc
    # sudo chmod a+r /etc/apt/keyrings/docker.asc

    # # Add the repository to Apt sources
    # echo \
    #   "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/debian \
    #   $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
    #   sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

    # # Update the package database with the Docker packages from the newly added repo
    # sudo apt-get update

    # # Install Docker packages
    # sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

    # Download the Docker convenience script
    curl -fsSL https://get.docker.com -o get-docker.sh

    # Run the Docker installation script
    sudo sh get-docker.sh

    # Check if Docker was installed successfully
    if ! command -v docker &> /dev/null; then
      echo -e "${RED}#${RESET} L’installation de Docker a échoué. Consultez les journaux, puis réessayez."
      exit 1
    fi
    
    echo -e "${GREEN}#${RESET} Installation de Docker terminée.\\n"
  else
    echo -e "${GREEN}#${RESET} Docker est déjà installé.\\n"
    
    # Check if Docker service is running
    if ! systemctl is-active --quiet docker; then
      echo -e "${YELLOW}#${RESET} Docker est installé mais ne tourne pas. Tentative de démarrage de Docker...\\n"
      sudo systemctl start docker
      if ! systemctl is-active --quiet docker; then
        echo -e "${RED}#${RESET} Impossible de démarrer Docker. Vérifiez l’état du service Docker, puis réessayez."
        exit 1
      else
        echo -e "${GREEN}#${RESET} Service Docker démarré.\\n"
      fi
    else
      echo -e "${GREEN}#${RESET} Le service Docker tourne déjà.\\n"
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

setup_nvidia_container_toolkit() {
  # This function attempts to set up NVIDIA GPU support but is non-blocking
  # Any failures will result in warnings but will NOT stop the installation process
  
  echo -e "${YELLOW}#${RESET} Recherche d’une carte graphique NVIDIA...\\n"
  
  # Safely detect NVIDIA GPU
  local has_nvidia_gpu=false
  if command -v lspci &> /dev/null; then
    if lspci 2>/dev/null | grep -i nvidia &> /dev/null; then
      has_nvidia_gpu=true
      echo -e "${GREEN}#${RESET} Carte graphique NVIDIA détectée.\\n"
    fi
  fi
  
  # Also check for nvidia-smi
  if ! $has_nvidia_gpu && command -v nvidia-smi &> /dev/null; then
    if nvidia-smi &> /dev/null; then
      has_nvidia_gpu=true
      echo -e "${GREEN}#${RESET} Carte graphique NVIDIA détectée via nvidia-smi.\\n"
    fi
  fi
  
  if ! $has_nvidia_gpu; then
    echo -e "${YELLOW}#${RESET} Aucune carte graphique NVIDIA détectée. L’installation de NVIDIA container toolkit est ignorée.\\n"
    return 0
  fi
  
  # Check if nvidia-container-toolkit is already installed
  if command -v nvidia-ctk &> /dev/null; then
    echo -e "${GREEN}#${RESET} NVIDIA container toolkit est déjà installé.\\n"
    return 0
  fi
  
  echo -e "${YELLOW}#${RESET} Installation de NVIDIA container toolkit...\\n"
  
  # Install dependencies per https://docs.ollama.com/docker - wrapped in error handling
  if ! curl -fsSL https://nvidia.github.io/libnvidia-container/gpgkey 2>/dev/null | sudo gpg --batch --yes --dearmor -o /usr/share/keyrings/nvidia-container-toolkit-keyring.gpg 2>/dev/null; then
    echo -e "${YELLOW}#${RESET} Attention : impossible d’ajouter la clé GPG de NVIDIA container toolkit. On continue quand même...\\n"
    return 0
  fi
  
  if ! curl -fsSL https://nvidia.github.io/libnvidia-container/stable/deb/nvidia-container-toolkit.list 2>/dev/null \
      | sed 's#deb https://#deb [signed-by=/usr/share/keyrings/nvidia-container-toolkit-keyring.gpg] https://#g' \
      | sudo tee /etc/apt/sources.list.d/nvidia-container-toolkit.list > /dev/null 2>&1; then
    echo -e "${YELLOW}#${RESET} Attention : impossible d’ajouter le dépôt de NVIDIA container toolkit. On continue quand même...\\n"
    return 0
  fi
  
  if ! sudo apt-get update 2>/dev/null; then
    echo -e "${YELLOW}#${RESET} Attention : impossible de mettre à jour la liste des paquets. On continue quand même...\\n"
    return 0
  fi
  
  if ! sudo apt-get install -y nvidia-container-toolkit 2>/dev/null; then
    echo -e "${YELLOW}#${RESET} Attention : impossible d’installer NVIDIA container toolkit. On continue quand même...\\n"
    return 0
  fi
  
  echo -e "${GREEN}#${RESET} NVIDIA container toolkit installé.\\n"
  
  # Configure Docker to use NVIDIA runtime
  echo -e "${YELLOW}#${RESET} Configuration de Docker pour utiliser le runtime NVIDIA...\\n"
  
  if ! sudo nvidia-ctk runtime configure --runtime=docker 2>/dev/null; then
    echo -e "${YELLOW}#${RESET} nvidia-ctk configure a échoué, tentative de configuration manuelle...\\n"
    
    # Fallback: Manually configure daemon.json
    local daemon_json="/etc/docker/daemon.json"
    local config_success=false
    
    if [[ -f "$daemon_json" ]]; then
      # Backup existing config (best effort)
      sudo cp "$daemon_json" "${daemon_json}.backup" 2>/dev/null || true
      
      # Check if nvidia runtime already exists
      if ! grep -q '"nvidia"' "$daemon_json" 2>/dev/null; then
        # Add nvidia runtime to existing config using jq if available
        if command -v jq &> /dev/null; then
          if sudo jq '. + {"runtimes": {"nvidia": {"path": "nvidia-container-runtime", "runtimeArgs": []}}}' "$daemon_json" > /tmp/daemon.json.tmp 2>/dev/null; then
            if sudo mv /tmp/daemon.json.tmp "$daemon_json" 2>/dev/null; then
              config_success=true
            fi
          fi
          # Clean up temp file if move failed
          sudo rm -f /tmp/daemon.json.tmp 2>/dev/null || true
        else
          echo -e "${YELLOW}#${RESET} jq indisponible, la configuration manuelle de daemon.json est ignorée...\\n"
        fi
      else
        config_success=true  # Already configured
      fi
    else
      # Create new daemon.json with nvidia runtime (best effort)
      if echo '{"runtimes":{"nvidia":{"path":"nvidia-container-runtime","runtimeArgs":[]}}}' | sudo tee "$daemon_json" > /dev/null 2>&1; then
        config_success=true
      fi
    fi
    
    if ! $config_success; then
      echo -e "${YELLOW}#${RESET} La configuration manuelle de daemon.json a échoué. La prise en charge de la carte graphique peut demander un réglage manuel.\\n"
    fi
  fi
  
  # Restart Docker service
  echo -e "${YELLOW}#${RESET} Redémarrage du service Docker...\\n"
  if ! sudo systemctl restart docker 2>/dev/null; then
    echo -e "${YELLOW}#${RESET} Attention : impossible de redémarrer le service Docker. Vous devrez peut-être le redémarrer à la main.\\n"
    return 0
  fi
  
  # Verify NVIDIA runtime is available
  echo -e "${YELLOW}#${RESET} Vérification de la configuration du runtime NVIDIA...\\n"
  sleep 2  # Give Docker a moment to fully restart
  
  if docker info 2>/dev/null | grep -q "nvidia"; then
    echo -e "${GREEN}#${RESET} Runtime NVIDIA configuré et vérifié.\\n"
  else
    echo -e "${YELLOW}#${RESET} Attention : runtime NVIDIA absent des informations de Docker. L’accélération par la carte graphique peut ne pas fonctionner.\\n"
    echo -e "${YELLOW}#${RESET} Vous devrez peut-être configurer /etc/docker/daemon.json à la main et redémarrer Docker.\\n"
  fi
  
  echo -e "${GREEN}#${RESET} Configuration de NVIDIA container toolkit terminée.\\n"
}

get_install_confirmation(){
  echo -e "${YELLOW}#${RESET} Ce script va installer Project NOMAD et ses dépendances sur votre machine."
  echo -e "${YELLOW}#${RESET} Si Project NOMAD est déjà installé avec une configuration ou des données personnalisées, sachez que ce script d’installation peut écraser des fichiers et des réglages existants. Il est vivement recommandé de sauvegarder vos données et réglages importants avant de continuer."
  read -p "Voulez-vous vraiment continuer ? (y/N) : " choice
  case "$choice" in
    y|Y )
      echo -e "${GREEN}#${RESET} L’utilisateur a choisi de poursuivre l’installation."
      ;;
    * )
      echo "L’utilisateur a choisi de ne pas poursuivre l’installation."
      exit 0
      ;;
  esac
}

accept_terms() {
  printf "\n\n"
  echo "Contrat de licence et conditions d’utilisation"
  echo "__________________________"
  printf "\n\n"
  echo "Project NOMAD est distribué sous licence Apache 2.0. Le texte complet de la licence se trouve sur https://www.apache.org/licenses/LICENSE-2.0 ou dans le fichier LICENSE de ce dépôt."
  printf "\n"
  echo "En acceptant ce contrat, vous reconnaissez avoir lu et compris les conditions de la licence Apache 2.0 et acceptez de vous y conformer en utilisant Project NOMAD"
  echo -e "\n\n"
  read -p "J’ai lu et j’accepte le contrat de licence et les conditions d’utilisation (y/N) ? " choice
  case "$choice" in
    y|Y )
      accepted_terms='true'
      ;;
    * )
      echo "Contrat de licence et conditions d’utilisation non acceptés. L’installation ne peut pas continuer."
      exit 1
      ;;
  esac
}

create_nomad_directory(){
  # Ensure the main installation directory exists
  if [[ ! -d "$NOMAD_DIR" ]]; then
    echo -e "${YELLOW}#${RESET} Création du dossier de Project NOMAD dans $NOMAD_DIR...\\n"
    sudo mkdir -p "$NOMAD_DIR"
    sudo chown "$(whoami):$(whoami)" "$NOMAD_DIR"

    echo -e "${GREEN}#${RESET} Dossier créé.\\n"
  else
    echo -e "${GREEN}#${RESET} Le dossier $NOMAD_DIR existe déjà.\\n"
  fi

  # Also ensure the directory has a /storage/logs/ subdirectory
  sudo mkdir -p "${NOMAD_DIR}/storage/logs"

  # Create a admin.log file in the logs directory
  sudo touch "${NOMAD_DIR}/storage/logs/admin.log"
}

download_management_compose_file() {
  local compose_file_path="${NOMAD_DIR}/compose.yml"
  local source_file="${1:-}"

  echo -e "${YELLOW}#${RESET} Téléchargement du fichier docker-compose de gestion...\\n"
  if [[ -n "$source_file" ]]; then
    # Redirection rather than cp so the file keeps the umask-derived mode that
    # the curl path below produces; cp would copy the temp file's 0600 instead.
    if ! cat "$source_file" > "$compose_file_path"; then
      echo -e "${RED}#${RESET} Impossible de copier le fichier docker compose déjà vérifié."
      exit 1
    fi
  elif ! curl -fsSL "$MANAGEMENT_COMPOSE_FILE_URL" -o "$compose_file_path"; then
    echo -e "${RED}#${RESET} Impossible de télécharger le fichier docker compose. Vérifiez l’adresse, puis réessayez."
    exit 1
  fi
  echo -e "${GREEN}#${RESET} Fichier docker compose téléchargé dans $compose_file_path.\\n"

  local app_key=$(generateRandomPass)
  local db_root_password=$(generateRandomPass)
  local db_user_password=$(generateRandomPass)

  # If MySQL data directory exists from a previous install attempt, remove it.
  # MySQL only initializes credentials on first startup when the data dir is empty.
  # If stale data exists, MySQL ignores the new passwords above and uses the old ones,
  # causing "Access denied" errors when the admin container tries to connect.
  if [[ -d "${NOMAD_DIR}/mysql" ]]; then
    echo -e "${YELLOW}#${RESET} Suppression du dossier de données MySQL existant pour que les identifiants correspondent...\\n"
    sudo rm -rf "${NOMAD_DIR}/mysql"
  fi

  # Inject dynamic env values into the compose file
  echo -e "${YELLOW}#${RESET} Configuration des variables d’environnement du fichier docker-compose...\\n"
  sed -i "s|URL=replaceme|URL=http://${local_ip_address}:8080|g" "$compose_file_path"
  sed -i "s|APP_KEY=replaceme|APP_KEY=${app_key}|g" "$compose_file_path"
  
  sed -i "s|DB_PASSWORD=replaceme|DB_PASSWORD=${db_user_password}|g" "$compose_file_path"
  sed -i "s|MYSQL_ROOT_PASSWORD=replaceme|MYSQL_ROOT_PASSWORD=${db_root_password}|g" "$compose_file_path"
  sed -i "s|MYSQL_PASSWORD=replaceme|MYSQL_PASSWORD=${db_user_password}|g" "$compose_file_path"
  
  echo -e "${GREEN}#${RESET} Fichier docker compose configuré.\\n"
}

download_helper_scripts() {
  local start_script_path="${NOMAD_DIR}/start_nomad.sh"
  local stop_script_path="${NOMAD_DIR}/stop_nomad.sh"
  local update_script_path="${NOMAD_DIR}/update_nomad.sh"

  echo -e "${YELLOW}#${RESET} Téléchargement des scripts utilitaires...\\n"
  if ! curl -fsSL --retry 5 --retry-delay 3 "$START_SCRIPT_URL" -o "$start_script_path"; then
    echo -e "${RED}#${RESET} Impossible de télécharger le script de démarrage. Vérifiez l’adresse, puis réessayez."
    exit 1
  fi
  chmod +x "$start_script_path"

  if ! curl -fsSL --retry 5 --retry-delay 3 "$STOP_SCRIPT_URL" -o "$stop_script_path"; then
    echo -e "${RED}#${RESET} Impossible de télécharger le script d’arrêt. Vérifiez l’adresse, puis réessayez."
    exit 1
  fi
  chmod +x "$stop_script_path"

  if ! curl -fsSL --retry 5 --retry-delay 3 "$UPDATE_SCRIPT_URL" -o "$update_script_path"; then
    echo -e "${RED}#${RESET} Impossible de télécharger le script de mise à jour. Vérifiez l’adresse, puis réessayez."
    exit 1
  fi
  chmod +x "$update_script_path"

  echo -e "${GREEN}#${RESET} Scripts utilitaires téléchargés dans $start_script_path, $stop_script_path et $update_script_path.\\n"
}

start_management_containers() {
  echo -e "${YELLOW}#${RESET} Démarrage des conteneurs de gestion avec docker compose...\\n"
  if ! sudo docker compose -p project-nomad -f "${NOMAD_DIR}/compose.yml" up -d; then
    echo -e "${RED}#${RESET} Impossible de démarrer les conteneurs de gestion. Consultez les journaux, puis réessayez."
    exit 1
  fi
  echo -e "${GREEN}#${RESET} Conteneurs de gestion démarrés.\\n"
}

get_local_ip() {
  local_ip_address=$(hostname -I | awk '{print $1}')
  if [[ -z "$local_ip_address" ]]; then
    echo -e "${RED}#${RESET} Impossible de déterminer l’adresse IP locale. Vérifiez votre configuration réseau."
    exit 1
  fi
}

# Prints "<port> <protocol>" for every host port published by the compose file.
# Ranges such as "6333-6334:6333-6334" are expanded so each host port is checked.
get_published_management_ports() {
  local compose_file="$1"

  awk '
    /^[[:space:]]+ports:[[:space:]]*$/ { in_ports = 1; next }
    in_ports && /^[[:space:]]+-[[:space:]]*/ {
      value = $0
      sub(/^[[:space:]]+-[[:space:]]*"?/, "", value)
      sub(/"?[[:space:]]*(#.*)?$/, "", value)

      protocol = "tcp"
      if (value ~ /\//) {
        protocol = value
        sub(/^.*\//, "", protocol)
        sub(/\/.*$/, "", value)
      }

      count = split(value, parts, ":")
      if (count < 2) next
      host_ports = parts[count - 1]

      if (host_ports ~ /^[0-9]+-[0-9]+$/) {
        split(host_ports, bounds, "-")
        for (port = bounds[1]; port <= bounds[2]; port++) print port, protocol
      } else if (host_ports ~ /^[0-9]+$/) {
        print host_ports, protocol
      }
      next
    }
    in_ports && /^[[:space:]]+[[:alnum:]_-]+:/ { in_ports = 0 }
  ' "$compose_file" | sort -u -k1,1n -k2,2
}

get_propagation_mount_paths() {
  local compose_file="$1"

  awk '
    /:[^#]*:(ro,)?r?(shared|slave)(,|[[:space:]#]|$)/ {
      value = $0
      sub(/^[[:space:]]+-[[:space:]]*"?/, "", value)
      sub(/"?[[:space:]]*(#.*)?$/, "", value)
      sub(/:[^:]*:(ro,)?r?(shared|slave).*/, "", value)
      # Only host paths have mount propagation; a named volume is not inspectable.
      if (value ~ /^[\/.~]/) print value
    }
  ' "$compose_file" | sort -u
}

mount_propagation_for_path() {
  findmnt -no PROPAGATION --target "$1" 2>/dev/null
}

is_port_in_use() {
  local port="$1"
  local protocol="${2:-tcp}"
  local family='-t'

  [[ "$protocol" == "udp" ]] && family='-u'
  ss -H -ln "$family" "sport = :${port}" 2>/dev/null | grep -q .
}

run_host_preflight() {
  local compose_file="$1"
  local mount_path propagation port protocol
  local failed=false
  local port_conflict=false

  while IFS= read -r mount_path; do
    [[ -z "$mount_path" ]] && continue
    if ! propagation=$(mount_propagation_for_path "$mount_path"); then
      echo -e "${RED}#${RESET} Impossible d’examiner la propagation du montage ${mount_path}. Vérifiez que findmnt est installé et que le chemin existe."
      failed=true
    elif [[ "$propagation" != shared* && "$propagation" != slave* ]]; then
      echo -e "${RED}#${RESET} Le montage ${mount_path} utilise la propagation '${propagation}' ; elle doit être shared ou slave pour les conteneurs de gestion."
      echo -e "${RED}#${RESET} Configurez le montage de l’hôte en shared, puis relancez l’installation."
      failed=true
    fi
  done < <(get_propagation_mount_paths "$compose_file")

  if ! command -v ss &> /dev/null; then
    echo -e "${RED}#${RESET} Impossible d’examiner les ports de gestion : la commande 'ss' est indisponible. Installez iproute2, puis relancez l’installation."
    failed=true
  else
    while read -r port protocol; do
      [[ -z "$port" ]] && continue
      if is_port_in_use "$port" "$protocol"; then
        echo -e "${RED}#${RESET} Le port ${port}/${protocol} est déjà utilisé. Arrêtez le service qui l’écoute ou libérez le port, puis relancez l’installation."
        port_conflict=true
        failed=true
      fi
    done < <(get_published_management_ports "$compose_file")

    if [[ "$port_conflict" == true ]]; then
      echo -e "${RED}#${RESET} Si Project NOMAD est déjà installé sur cette machine, il est normal que ces ports soient utilisés. Relancer l’installation n’est pas une façon de mettre à jour : cela réinitialise la base de données."
    fi
  fi

  if [[ "$failed" == true ]]; then
    echo -e "${RED}#${RESET} Les vérifications préalables de la machine ont échoué avant toute création de ressource d’installation."
    exit 1
  fi

  echo -e "${GREEN}#${RESET} Propagation des montages et ports de gestion vérifiés.\\n"
}

cleanup_preflight_compose_file() {
  if [[ -n "$preflight_compose_file" ]]; then
    rm -f "$preflight_compose_file"
  fi
}

verify_gpu_setup() {
  # This function only displays GPU setup status and is completely non-blocking
  # It never exits or returns error codes - purely informational
  
  echo -e "\\n${YELLOW}#${RESET} Vérification de la configuration de la carte graphique\\n"
  echo -e "${YELLOW}===========================================${RESET}\\n"
  
  # Check if NVIDIA GPU is present
  if command -v nvidia-smi &> /dev/null; then
    echo -e "${GREEN}✓${RESET} Carte graphique NVIDIA détectée :"
    nvidia-smi --query-gpu=name,memory.total --format=csv,noheader 2>/dev/null | while read -r line; do
      echo -e "  ${WHITE_R}$line${RESET}"
    done
    echo ""
  else
    echo -e "${YELLOW}○${RESET} Aucune carte graphique NVIDIA détectée (nvidia-smi indisponible)\\n"
  fi
  
  # Check if NVIDIA Container Toolkit is installed
  if command -v nvidia-ctk &> /dev/null; then
    echo -e "${GREEN}✓${RESET} NVIDIA Container Toolkit installé : $(nvidia-ctk --version 2>/dev/null | head -n1)\\n"
  else
    echo -e "${YELLOW}○${RESET} NVIDIA Container Toolkit non installé\\n"
  fi
  
  # Check if Docker has NVIDIA runtime
  if docker info 2>/dev/null | grep -q "nvidia"; then
    echo -e "${GREEN}✓${RESET} Runtime NVIDIA de Docker configuré\\n"
  else
    echo -e "${YELLOW}○${RESET} Runtime NVIDIA de Docker non détecté\\n"
  fi
  
  # Check for AMD GPU — restrict to display controller classes to avoid false positives
  # from AMD CPU host bridges, PCI bridges, and chipset devices.
  local has_amd_gpu='false'
  local amd_gfx_version=''
  if command -v lspci &> /dev/null; then
    if lspci 2>/dev/null | grep -iE "VGA|3D controller|Display" | grep -iE "amd|radeon" &> /dev/null; then
      has_amd_gpu='true'
      echo -e "${GREEN}✓${RESET} Carte graphique AMD détectée — l’accélération ROCm sera configurée automatiquement à l’installation de l’Assistant IA.\\n"

      # Map AMD codename → gfx version so the admin can pick the right HSA_OVERRIDE_GFX_VERSION.
      # gfx1030/1100/1101/1102 are on AMD's official ROCm allowlist and need NO override —
      # forcing one (e.g. 11.0.0) breaks GPU discovery on these. Other variants do need it.
      local amd_devices
      amd_devices=$(lspci -vmm 2>/dev/null | awk -F'\t' '/^Class:.*(VGA|3D|Display)/{c=1} c && /^Device:/{print $2; c=0}')
      if echo "${amd_devices}" | grep -iq 'Navi 21'; then
        amd_gfx_version='gfx1030'
      elif echo "${amd_devices}" | grep -iq 'Navi 22'; then
        amd_gfx_version='gfx1031'
      elif echo "${amd_devices}" | grep -iq 'Navi 23'; then
        amd_gfx_version='gfx1032'
      elif echo "${amd_devices}" | grep -iq 'Navi 24'; then
        amd_gfx_version='gfx1034'
      elif echo "${amd_devices}" | grep -iq 'Rembrandt'; then
        amd_gfx_version='gfx1035'
      elif echo "${amd_devices}" | grep -iEq 'Phoenix[0-9]?|Hawk ?Point ?[0-9]?|Radeon (780M|760M)'; then
        # Phoenix (Ryzen 7040) / Hawk Point (Ryzen 8040) — 780M & 760M are both gfx1103.
        # lspci device strings vary (Phoenix1/Phoenix2/Phoenix3, "Hawk Point", "HawkPoint1", or the bare
        # "Radeon 780M Graphics" marketing name), so match all of them or the marker goes
        # missing and the 780M silently drops to CPU. Kept before the Strix branches so a
        # "Radeon 780M" string can't be miscaught. See gfx1103 regression.
        amd_gfx_version='gfx1103'
      elif echo "${amd_devices}" | grep -iEq 'Strix Halo'; then
        amd_gfx_version='gfx1151'
      elif echo "${amd_devices}" | grep -iEq 'Strix( Point)?'; then
        amd_gfx_version='gfx1150'
      elif echo "${amd_devices}" | grep -iq 'Navi 31'; then
        amd_gfx_version='gfx1100'
      elif echo "${amd_devices}" | grep -iq 'Navi 32'; then
        amd_gfx_version='gfx1101'
      elif echo "${amd_devices}" | grep -iq 'Navi 33'; then
        amd_gfx_version='gfx1102'
      fi
    fi
  fi

  # Write detected GPU type to a marker file the admin container can read. The admin
  # container lacks lspci and AMD GPUs don't register a Docker runtime, so this is the
  # only reliable way for the admin to know an AMD GPU is present at install time.
  local gpu_marker_path="${NOMAD_DIR}/storage/.nomad-gpu-type"
  if command -v nvidia-smi &> /dev/null; then
    echo 'nvidia' | sudo tee "${gpu_marker_path}" > /dev/null 2>&1 || true
  elif [[ "${has_amd_gpu}" == 'true' ]]; then
    echo 'amd' | sudo tee "${gpu_marker_path}" > /dev/null 2>&1 || true
  else
    sudo rm -f "${gpu_marker_path}" 2>/dev/null || true
  fi

  # Companion marker used by the admin to pick the right HSA_OVERRIDE_GFX_VERSION for
  # the detected card. Absence of this file means "unknown gfx" — the admin falls back
  # to its built-in default. Always rewrite (or remove) on install to keep state fresh.
  local amd_gfx_marker_path="${NOMAD_DIR}/storage/.nomad-amd-gfx"
  if [[ -n "${amd_gfx_version}" ]]; then
    echo "${amd_gfx_version}" | sudo tee "${amd_gfx_marker_path}" > /dev/null 2>&1 || true
  else
    sudo rm -f "${amd_gfx_marker_path}" 2>/dev/null || true
  fi

  echo -e "${YELLOW}===========================================${RESET}\\n"

  # Summary
  if command -v nvidia-smi &> /dev/null && docker info 2>/dev/null | grep -q "nvidia"; then
    echo -e "${GREEN}#${RESET} L’accélération par la carte graphique est bien configurée ! L’Assistant IA utilisera votre carte graphique.\\n"
  elif [[ "${has_amd_gpu}" == 'true' ]]; then
    echo -e "${GREEN}#${RESET} L’accélération par la carte graphique (AMD/ROCm) sera activée quand l’Assistant IA sera installé depuis le tableau de bord.\\n"
  else
    echo -e "${YELLOW}#${RESET} Accélération par la carte graphique non détectée. L’Assistant IA fonctionnera sur le processeur seul.\\n"
    if command -v nvidia-smi &> /dev/null && ! docker info 2>/dev/null | grep -q "nvidia"; then
      echo -e "${YELLOW}#${RESET} Astuce : votre carte graphique est détectée, mais le runtime Docker n’est pas configuré.\\n"
      echo -e "${YELLOW}#${RESET} Essayez de redémarrer Docker : ${WHITE_R}sudo systemctl restart docker${RESET}\\n"
    fi
  fi
}

success_message() {
  echo -e "${GREEN}#${RESET} Installation de Project NOMAD terminée !\\n"
  echo -e "${GREEN}#${RESET} Les fichiers d’installation se trouvent dans /opt/project-nomad\\n\n"
  echo -e "${GREEN}#${RESET} Le Centre de commande de Project NOMAD devrait démarrer tout seul à chaque redémarrage de l’appareil. Pour le démarrer à la main, lancez : ${WHITE_R}${NOMAD_DIR}/start_nomad.sh${RESET}\\n"
  echo -e "${GREEN}#${RESET} L’interface de gestion est maintenant accessible sur http://localhost:8080 ou http://${local_ip_address}:8080\\n"
  echo -e "${GREEN}#${RESET} Merci de soutenir Project NOMAD !\\n"
}

###################################################################################################################################################################################################
#                                                                                                                                                                                                 #
#                                                                                           Main Script                                                                                           #
#                                                                                                                                                                                                 #
###################################################################################################################################################################################################

main() {
  # Pre-flight checks
  check_is_debian_based
  check_is_x86_64
  check_is_bash
  check_has_sudo
  ensure_dependencies_installed
  check_is_debug_mode

  # Main install
  banner
  get_install_confirmation
  accept_terms
  ensure_docker_installed
  check_docker_compose
  setup_nvidia_container_toolkit
  get_local_ip

  preflight_compose_file=$(mktemp)
  trap cleanup_preflight_compose_file EXIT
  if ! curl -fsSL "$MANAGEMENT_COMPOSE_FILE_URL" -o "$preflight_compose_file"; then
    echo -e "${RED}#${RESET} Impossible de télécharger le fichier compose de gestion pour les vérifications préalables de la machine."
    exit 1
  fi
  run_host_preflight "$preflight_compose_file"

  create_nomad_directory
  download_helper_scripts
  download_management_compose_file "$preflight_compose_file"
  start_management_containers
  verify_gpu_setup
  success_message
}

if [ "${BASH_SOURCE:-$0}" = "$0" ]; then
  main "$@"
fi

# free_space_check() {
#   if [[ "$(df -B1 / | awk 'NR==2{print $4}')" -le '5368709120' ]]; then
#     header_red
#     echo -e "${YELLOW}#${RESET} You only have $(df -B1 / | awk 'NR==2{print $4}' | awk '{ split( "B KB MB GB TB PB EB ZB YB" , v ); s=1; while( $1>1024 && s<9 ){ $1/=1024; s++ } printf "%.1f %s", $1, v[s] }') of disk space available on \"/\"... \\n"
#     while true; do
#       read -rp $'\033[39m#\033[0m Do you want to proceed with running the script? (y/N) ' yes_no
#       case "$yes_no" in
#          [Nn]*|"")
#             free_space_check_response="Cancel script"
#             free_space_check_date="$(date +%s)"
#             echo -e "${YELLOW}#${RESET} OK... Please free up disk space before running the script again..."
#             cancel_script
#             break;;
#          [Yy]*)
#             free_space_check_response="Proceed at own risk"
#             free_space_check_date="$(date +%s)"
#             echo -e "${YELLOW}#${RESET} OK... Proceeding with the script.. please note that failures may occur due to not enough disk space... \\n"; sleep 10
#             break;;
#          *) echo -e "\\n${RED}#${RESET} Invalid input, please answer Yes or No (y/n)...\\n"; sleep 3;;
#       esac
#     done
#     if [[ -n "$(command -v jq)" ]]; then
#       if [[ "$(dpkg-query --showformat='${version}' --show jq 2> /dev/null | sed -e 's/.*://' -e 's/-.*//g' -e 's/[^0-9.]//g' -e 's/\.//g' | sort -V | tail -n1)" -ge "16" && -e "${eus_dir}/db/db.json" ]]; then
#         jq '.scripts."'"${script_name}"'" += {"warnings": {"low-free-disk-space": {"response": "'"${free_space_check_response}"'", "detected-date": "'"${free_space_check_date}"'"}}}' "${eus_dir}/db/db.json" > "${eus_dir}/db/db.json.tmp" 2>> "${eus_dir}/logs/eus-database-management.log"
#       else
#         jq '.scripts."'"${script_name}"'" = (.scripts."'"${script_name}"'" | . + {"warnings": {"low-free-disk-space": {"response": "'"${free_space_check_response}"'", "detected-date": "'"${free_space_check_date}"'"}}})' "${eus_dir}/db/db.json" > "${eus_dir}/db/db.json.tmp" 2>> "${eus_dir}/logs/eus-database-management.log"
#       fi
#       eus_database_move
#     fi
#   fi
# }
