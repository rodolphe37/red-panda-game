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
# Peut aussi être lancé à la main sur le VPS.
set -eu
cd "$(dirname "$0")/.."

# Un seul déploiement à la fois, toutes copies confondues (deux constructions en même temps chargeraient trop le VPS).
exec 9>/tmp/panda-dev-deploy.lock
flock 9

if [ -z "${PANDA_DEPLOY_PULLED:-}" ]; then
  echo "Déploiement de Nima, $(grep '^PANDA_HOST=' .env | cut -d= -f2) ($(date -u '+%F %T') UTC)"
  git pull --ff-only -q
  echo "Code : $(git log --oneline -1)"
  # Relance la version du script qui vient d'être récupérée (le verrou est libéré par exec puis repris).
  exec 9>&-
  PANDA_DEPLOY_PULLED=1 exec "$0"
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
