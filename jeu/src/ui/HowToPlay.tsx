import { isTouch } from '../game/platform';
import { Sprite } from './Sprite';

/** Les commandes du jeu : au clavier, ou avec les boutons tactiles (réglages, accueil, pause). */
export function HowToPlay({ touch = isTouch() }: { touch?: boolean }) {
  // Sur écran tactile : les vrais boutons du jeu (planche ui_pad, mêmes images que ui/TouchControls.tsx).
  const pad = (frame: number) => <Sprite sheet="ui_pad" frames={7} frame={frame} className="pad-ico" />;
  return touch ? (
    <table className="keys touch-keys">
      <tbody>
        <tr><td>{pad(0)}{pad(1)}</td><td>Marcher, courir (le pouce glisse d’une flèche à l’autre)</td></tr>
        <tr><td>{pad(3)}</td><td>Glissade en courant ; en l’air, roulade : au sol, tape Bas pour lancer la boule, dorée elle brise la terre fissurée</td></tr>
        <tr><td>{pad(2)}</td><td>Sauter (maintenir pour sauter plus haut, puis planer)</td></tr>
        <tr><td>{pad(6)}</td><td>L’onde de la lanterne</td></tr>
        <tr><td>{pad(5)}</td><td>Ouvrir un coffre, actionner un levier</td></tr>
      </tbody>
    </table>
  ) : (
    <table className="keys">
      <tbody>
        <tr><td>Flèches ou Q / D</td><td>Marcher, courir</td></tr>
        <tr><td>Espace</td><td>Sauter (maintenir pour sauter plus haut)</td></tr>
        <tr><td>Bas en courant</td><td>Glissade</td></tr>
        <tr><td>Bas en l’air</td><td>Roulade ; au sol, chaque appui sur Bas lance la boule : dorée, elle brise la terre fissurée</td></tr>
        <tr><td>Bas + Espace</td><td>Traverser une plateforme fine</td></tr>
        <tr><td>E</td><td>Lanterne</td></tr>
        <tr><td>F ou Haut</td><td>Ouvrir un coffre, actionner un levier</td></tr>
        <tr><td>Échap</td><td>Pause</td></tr>
      </tbody>
    </table>
  );
}
