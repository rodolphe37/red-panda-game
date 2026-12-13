#!/usr/bin/env bash
# Sauvegarde quotidienne de Nima & the Lost Lanterns sur le VPS (une par copie : panda-dev, et les joueurs dans /opt/nima) : tout data/ dans une archive chiffrée avec age,
# conservée 14 jours dans /opt/backups/panda-dev (récupérée ensuite par le NAS, comme les autres projets).
#   - backups/         sauvegardes en ligne des joueurs (déjà chiffrées par leur code de récupération)
#   - vapid.json       clé des rappels (la perdre coupe toutes les notifications)
#   - reminders.json   abonnements aux rappels du jour
# Même clé publique que les autres projets du VPS : seule la clé privée du Mac (~/.config/age/backup-vps.key)
# peut relire l'archive.
#
# Déchiffrer (sur le Mac) :
#   age -d -i ~/.config/age/backup-vps.key data_AAAA-MM-JJ_HHMMSS.tar.gz.age | tar xzf -
#
# Crontab de deploy (3 h 23 UTC, après backup-config à 3 h 20 et my-meditation-time à 3 h 21 ; la version des joueurs,
# /opt/nima, à 3 h 25 dans son propre dossier) :
#   23 3 * * * /opt/panda-dev/jeu/scripts/backup.sh >> /opt/backups/logs/panda-dev.log 2>&1
#   25 3 * * * BACKUP_DIR=/opt/backups/nima /opt/nima/jeu/scripts/backup.sh >> /opt/backups/logs/nima.log 2>&1
set -euo pipefail

cd "$(dirname "$0")/.."

BACKUP_DIR="${BACKUP_DIR:-/opt/backups/panda-dev}"
DATA_DIR="${DATA_DIR:-data}"
DATE="$(date +%Y-%m-%d_%H%M%S)"
RETENTION_DAYS=14
AGE_RECIPIENT="age1s62ntnz94khg0tqf2jqgepfdgr5gvxs955k55zrswwsn7jtd7ajs5en9jw"
OUT="$BACKUP_DIR/data_${DATE}.tar.gz.age"

mkdir -p "$BACKUP_DIR"
trap 'rm -f "$OUT.tmp"' EXIT

echo "[backup] Archive chiffrée de data/..."
# Le serveur écrit ses fichiers en .tmp puis les renomme : on les ignore. tar répond 1 si un fichier change
# pendant la lecture : simple avertissement.
set +o pipefail
tar czf - --exclude='*.tmp' --warning=no-file-changed --warning=no-file-removed -C "$DATA_DIR" . \
  | age -r "$AGE_RECIPIENT" > "$OUT.tmp"
status=("${PIPESTATUS[@]}")
set -o pipefail
if [ "${status[0]}" -gt 1 ] || [ "${status[1]}" -ne 0 ]; then
  echo "[backup] ÉCHEC (tar ${status[0]}, age ${status[1]})" >&2
  exit 1
fi
mv "$OUT.tmp" "$OUT"

echo "[backup] Purge des sauvegardes de plus de ${RETENTION_DAYS} jours..."
find "$BACKUP_DIR" -type f -name 'data_*.tar.gz.age' -mtime "+${RETENTION_DAYS}" -delete

echo "[backup] OK - $OUT ($(du -h "$OUT" | cut -f1))"
