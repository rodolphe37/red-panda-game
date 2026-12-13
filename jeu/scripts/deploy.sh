#!/bin/sh
# Met à jour le jeu du panda sur le VPS : récupère main et reconstruit son seul conteneur (les autres projets du serveur
# ne sont pas touchés). Même principe que Gemmora Blast.
#
# Deux copies sur le VPS, chacune avec son .env : /opt/panda-dev (panda-dev.rodolphe-augusto.fr, mot de passe) et
# /opt/nima (game.nimalanterns.com, version des joueurs). Ce script met à jour celle où il se trouve.
#
# Lancé par la CI à chaque tag vX.Y.Z (panda-dev, puis les joueurs), par une clé SSH par copie, limitée à son script
# dans ~/.ssh/authorized_keys de deploy :
#   command="/opt/panda-dev/jeu/scripts/deploy.sh",restrict ssh-ed25519 … github-actions red-panda-game
#   command="/opt/nima/jeu/scripts/deploy.sh",restrict ssh-ed25519 … github-actions red-panda-game joueurs
# Peut aussi être lancé à la main sur le VPS : scripts/deploy.sh [vX.Y.Z] (sans tag : dernière version de main).
set -eu
cd "$(dirname "$0")/.."

# Un seul déploiement à la fois, toutes copies confondues (deux constructions en même temps chargeraient trop le VPS).
exec 9>/tmp/panda-dev-deploy.lock
flock 9

# Version à déployer : le tag que la CI passe (ssh … vX.Y.Z, reçu dans SSH_ORIGINAL_COMMAND par la commande forcée),
# ou en argument à la main. Sans tag, la dernière version de main. Déployer le tag, et non main, évite de mettre en
# ligne un commit poussé sur main pendant le déploiement (0.83.2 : main avait déjà la 0.84.0, la vérification de la CI
# attendait 0.83.2).
TAG="${1:-${SSH_ORIGINAL_COMMAND:-}}"
case "$TAG" in
  '') ;;
  v[0-9]*.[0-9]*.[0-9]*) case "$TAG" in *[!0-9v.]*) echo "Tag refusé : $TAG" >&2; exit 2 ;; esac ;;
  *) echo "Tag refusé : $TAG" >&2; exit 2 ;;
esac

if [ -z "${PANDA_DEPLOY_PULLED:-}" ]; then
  echo "Déploiement de Nima, $(grep '^PANDA_HOST=' .env | cut -d= -f2) ($(date -u '+%F %T') UTC)"
  if [ -n "$TAG" ]; then
    # Seulement ce tag (forcé) : un « git fetch --tags » échoue dès qu'un vieux tag local diffère de GitHub (v0.41.0 sur
    # panda-dev, d'avant la réécriture de l'historique), et le déploiement de la 0.86.0 s'est arrêté là.
    git fetch -q --force origin "+refs/tags/$TAG:refs/tags/$TAG"
    git checkout -q --detach "refs/tags/$TAG"
  else
    git checkout -q main
    git pull --ff-only -q
  fi
  echo "Code : $(git log --oneline -1)"
  # Relance la version du script qui vient d'être récupérée (le verrou est libéré par exec puis repris).
  exec 9>&-
  PANDA_DEPLOY_PULLED=1 exec "$0" "$TAG"
fi

# Sortie gardée dans un fichier : en cas d'échec du build, on montre l'erreur et on échoue (un « | tail » masquerait
# l'échec, et la CI croirait le déploiement réussi). Le conteneur en place continue alors de tourner.
LOG=$(mktemp)
if ! docker compose up -d --build panda >"$LOG" 2>&1; then
  tail -n 30 "$LOG" >&2
  rm -f "$LOG"
  echo "Échec du déploiement : la version en ligne n'a pas changé." >&2
  exit 1
fi
tail -n 4 "$LOG"
rm -f "$LOG"
