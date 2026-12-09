/**
 * La page, l'application et la scène ne défilent jamais : seuls les contenus prévus pour (onglets des réglages, listes)
 * ont leur propre défilement. Mais un élément masqué (`overflow: hidden`) peut encore être déplacé par le navigateur :
 * `scrollIntoView`, la mise au point d'un champ, ou sur iPhone un glissé qui déborde d'une liste. Le jeu remontait alors
 * d'une quarantaine de pixels, haut coupé et bande noire en bas (0.52.0 à 0.55.1, carnet des rencontres, sur iPhone comme sur Android). Tout
 * déplacement de ces cadres est remis à zéro aussitôt.
 */
const FRAMES = '#root, .app, .stage';

function reset(el: Element) {
  if (el.scrollTop !== 0 || el.scrollLeft !== 0) { el.scrollTop = 0; el.scrollLeft = 0; }
}

export function pinPage() {
  document.addEventListener('scroll', e => {
    const t = e.target;
    if (t === document) {
      if (window.scrollX !== 0 || window.scrollY !== 0) window.scrollTo(0, 0);
    } else if (t instanceof Element && t.matches(FRAMES)) reset(t);
  }, { capture: true, passive: true });
}
