/**
 * Le nom du jeu, dessiné comme sur le site (runner-game/website, titre de l'accueil) : « Nima » crème en Fraunces très gras,
 * une pousse verte posée sur un « ı » sans point, puis « & the Lost Lanterns » doré, plus petit. Styles : `.brand-title`
 * (index.css), en em : le titre se règle par sa seule taille de police.
 * `as` : `h1` pour le titre d'un écran, `div` ailleurs (Réglages → À propos).
 */
export function GameTitle({ className = '', as: Tag = 'h1' }: { className?: string; as?: 'h1' | 'div' }) {
  return (
    <Tag className={`brand-title ${className}`.trim()} aria-label="Nima & the Lost Lanterns">
      <span aria-hidden>
        N
        <span className="brand-i">
          ı
          <span className="brand-leaf"><img src="/pousse.svg" alt="" draggable={false} /></span>
        </span>
        ma
      </span>
      <small aria-hidden>&amp; the Lost Lanterns</small>
    </Tag>
  );
}
