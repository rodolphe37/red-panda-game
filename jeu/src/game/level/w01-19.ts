// W01-19 « La dernière clairière » : épreuve du chapitre 2 de la forêt, avant la Roncemère (guide § 8.4, place 9).
// Tiré par le générateur (`npm run niveaux -- --brouillon w01-19` : rang 19, essai 0), puis retouché à la main : le
// terrier secret quitte le début du niveau pour le milieu, les plateformes lumineuses rendent leur fragment, et la
// dernière épreuve est « la lisière », la combinaison la plus dure du chapitre, juste après une balise : une trouée
// et le fragment 3 au-dessus du vide, le pré d'un corbeau à la retombée, puis un hérisson qui attend plus loin.
import { balise, branchotins, buttes, corbeauVide, corbeaux, courant, entree, escargots, fleur, garde, herissons, lumis, radeau, roncebulles, rondins, sortie, terrier, trouees, gardien } from './chunks/forest';
import { assemble, type Chunk } from './chunks/kit';

const lisiere: Chunk = {
  id: 'lisiere',
  fiche: { worlds: [1], mechanics: ['corbeau', 'hérisson', 'saut'], difficulty: 5, in: 10, out: 10, slots: ['fragment'] },
  width: () => 27,
  build(s) {
    s.ground(0, 5);
    s.ground(8, 26);
    // La trouée et son fragment, puis le pré du corbeau ; le hérisson attend plus loin, hors de la remontée du corbeau.
    s.fragment(7, s.G - 105);
    s.jump(5.4, 8.6);
    s.foe('crow', 11, 9, 18);
    s.foe('hog', 24, 21, 25);
    s.go(26.5);
  },
};

export const buildW0119 = () => assemble('w01-19', 'La dernière clairière', 20219, [
  [entree],
  [trouees, { frag: true }],
  [balise],
  [roncebulles, { n: 2 }],
  [balise],
  [fleur],
  [herissons],
  [balise],
  [corbeauVide],
  [balise],
  [herissons, { n: 2 }],
  [balise],
  [radeau],
  [corbeaux],
  [gardien, { warden: 'mg02' }],
  [escargots, { n: 2 }],
  [buttes],
  [balise],
  [terrier],
  [balise],
  [lumis],
  [balise],
  [garde],
  [rondins],
  [balise],
  [corbeauVide],
  [branchotins, { n: 2 }],
  [balise],
  [courant],
  [gardien, { warden: 'mg03' }],
  [corbeaux, { n: 2 }],
  [balise],
  [fleur],
  [herissons, { n: 2 }],
  [balise],
  [lumis],
  [corbeaux],
  [balise],
  [garde],
  [balise],
  [lisiere],
  [sortie],
], 'dusk', 'forest');
