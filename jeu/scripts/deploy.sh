#!/bin/sh
# Met à jour le jeu du panda sur le VPS : récupère main et reconstruit son seul conteneur (les autres projets du serveur
# ne sont pas touchés). Même principe que Gemmora Blast.
#
# Lancé par la CI à chaque tag vX.Y.Z, par une clé SSH limitée à ce script dans ~/.ssh/authorized_keys de deploy :
#   command="/opt/panda-dev/jeu/scripts/deploy.sh",restrict ssh-ed25519 … github-actions red-panda
# Peut aussi être lancé à la main sur le VPS.
set -eu
cd "$(dirname "$0")/.."

# Un seul déploiement à la fois.
exec 9>/tmp/panda-dev-deploy.lock
flock 9

if [ -z "${PANDA_DEPLOY_PULLED:-}" ]; then
  echo "Déploiement de Red Panda ($(date -u '+%F %T') UTC)"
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
