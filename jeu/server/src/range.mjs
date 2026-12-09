// Requêtes par plages (en-tête Range) : un navigateur lit une vidéo morceau par morceau, et Safari refuse de la lire si le
// serveur ne sait pas répondre à « bytes=0-1 ». Une seule plage par requête (c'est ce que demandent les lecteurs vidéo).

/**
 * Lit l'en-tête Range pour un fichier de `size` octets.
 *   - null : pas de plage (ou une forme non gérée, plusieurs plages par exemple) → tout le fichier, statut 200 ;
 *   - { start, end } : octets de start à end inclus → statut 206 ;
 *   - 'unsatisfiable' : plage hors du fichier → statut 416.
 */
export function parseRange(header, size) {
  if (!header) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(String(header).trim());
  if (!m || (m[1] === '' && m[2] === '')) return null;
  if (m[1] === '') {
    // « bytes=-500 » : les 500 derniers octets.
    const suffix = Number(m[2]);
    if (suffix === 0) return 'unsatisfiable';
    return { start: Math.max(0, size - suffix), end: size - 1 };
  }
  const start = Number(m[1]);
  const end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
  if (start >= size || end < start) return 'unsatisfiable';
  return { start, end };
}
