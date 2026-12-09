// W02-19 « Le dernier écho » : épreuve du chapitre 2 des grottes, avant le crabe-géode royal (guide § 8.4, place 9).
// Tiré par le générateur (`npm run niveaux -- --brouillon w02-19` : rang 69, essai 0), puis retouché à la main :
// la salle secrète quitte l'entrée pour le milieu du niveau, et le dernier couloir de pilons est remplacé par
// « l'écho », la combinaison la plus dure du chapitre, juste après une balise : trois cristaux-pilons rapides, une
// toupie de quartz entre les deux premiers, et une taupe de géode qui interdit d'attendre sous le troisième.
// Les six ennemis des grottes y sont : limace (corniche), luciole d'ombre, crabe, taupes, éclatillons, toupie.
import { balise, crabes, eclats, entree, falaise, ombres, relais, salleSecrete, sortie, taupes } from './chunks/caves';
import { assemble, type Chunk } from './chunks/kit';

const echo: Chunk = {
  id: 'echo',
  fiche: { worlds: [2], mechanics: ['cristal-pilon', 'toupie', 'taupe'], difficulty: 5, in: 10, out: 10, slots: ['fragment'] },
  width: () => 25,
  build(s) {
    s.ground(0, 24);
    s.ceiling(2, 22);
    s.crusher(4.5, 3.1, 0);
    s.crusher(10.5, 3.1, 0.37);
    s.crusher(16.5, 3.1, 0.74);
    s.foe('top', 7.3, 6.3, 8.2);
    s.foe('mole', 19, 12.6, 21.5);
    s.fragment(10.5, s.G - 92);
    s.opt(() => s.jump(10.5 - 79 / 48, 10.5 + 79 / 48, { for: 'crusher' }));
    s.go(24.5);
  },
};

export const buildW0219 = () => assemble('w02-19', 'Le dernier écho', 20419, [
  [entree],
  [falaise, { frag: true }],
  [balise],
  [ombres],
  [balise],
  [crabes],
  [balise],
  [taupes, { n: 2 }],
  [salleSecrete],
  [balise],
  [eclats, { n: 2 }],
  [balise],
  [relais],
  [balise],
  [echo],
  [sortie],
], 'dusk');
