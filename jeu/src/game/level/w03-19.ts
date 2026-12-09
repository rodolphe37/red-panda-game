// W03-19 « Le dernier atelier » : l'avant-dernier niveau du chapitre 2 du village (place 9) : tout le crépuscule à la
// suite, une balise avant chaque épreuve, la plus dure pour finir. Tiré par `npm run niveaux` puis retouché à la main :
// les deux écureuils et les deux araignées viennent en fin de niveau, après le pont double.
import { araignees, araigneeTrouee, balise, ecureuilEtroit, ecureuils, entree, garde, grenier, lumis, nacelle, pontsCordes, sortie } from './chunks/village';
import { assemble } from './chunks/kit';

export const buildW0319 = () => assemble('w03-19', 'Le dernier atelier', 30319, [
  [entree],
  [garde],
  [balise],
  [ecureuilEtroit],
  [balise],
  [lumis, { frag: true }],
  [balise],
  [araigneeTrouee],
  [balise],
  [nacelle],
  [grenier],
  [balise],
  [pontsCordes, { n: 2, frag: true }],
  [balise],
  [ecureuils, { n: 2 }],
  [balise],
  [araignees, { n: 2 }],
  [sortie],
], 'dusk', 'village');
