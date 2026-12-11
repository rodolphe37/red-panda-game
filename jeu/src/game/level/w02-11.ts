// W02-11 « Le sentier des limaces » : découverte du chapitre 2 des grottes, au crépuscule (guide § 8.4, place 1).
// Fait main. Deux nouveautés, chacune vue d'abord sans danger, depuis une passerelle, avec sa consigne écrite :
// la limace-cristal (elle se ramasse puis s'étire d'un coup ; endormie par la lanterne, son dos de gelée fait
// rebondir) et la taupe de géode (ses cristaux suivent le panda sous le sol, elle surgit sous lui s'il s'arrête).
// Déroulé : entrée → passerelle au-dessus d'une limace → une limace sur le sentier → balise → une limace sous un
// fragment (1, par rebond) → corniche de gelée, qu'on ne monte que par le dos d'une limace → balise → passerelle
// au-dessus d'une taupe → une taupe sur le sentier → balise → dalles sur l'eau → deux taupes → salle secrète
// (fragment 2) → balise → corniche de gelée et son fragment (3) → portail.
// Allongé en 0.58.0 puis en 0.69.0 : d'autres épreuves s'intercalent (gradins, limace et taupe, éclat et pointes,
// luciole d'ombre et stalactites), chacune sous une forme que le niveau ne repose pas (`v`, voir `chunks/kit.ts`).
import {
  balise, crabes, dalles, eclatPointes, eclats, entree, falaise, gradins, lac, limaces, limaceTaupe, ombreStalactite,
  pointes, salleSecrete, sortie, stalactites, taupes, toupies,
} from './chunks/caves';
import { assemble, type Chunk } from './chunks/kit';

/**
 * Passerelle au-dessus d'un ennemi nouveau : on le regarde faire sans rien risquer, on peut aussi descendre le voir.
 * La taupe suit le panda même quand il marche sur la passerelle, et surgit sous lui sans pouvoir l'atteindre.
 */
const passerelle = (foe: 'slug' | 'mole'): Chunk => ({
  id: foe === 'slug' ? 'passerelleLimace' : 'passerelleTaupe',
  fiche: { worlds: [2], mechanics: [foe === 'slug' ? 'limace' : 'taupe'], difficulty: 1, in: 10, out: 10, slots: ['fireflies'] },
  width: () => 14,
  build(s) {
    s.ground(0, 13);
    s.plank(3, 7.5, s.G - 62);
    s.fireflies(4, 9, s.G - 62 - 30);
    if (foe === 'slug') s.foe('slug', 6.5, 4.6, 8.6);
    else s.foe('mole', 8, 3.4, 10);
    s.jump(2.4, 3.6);
    s.go(13);
  },
});

export const buildW0211 = () => assemble('w02-11', 'Le sentier des limaces', 20211, [
  [entree],
  [passerelle('slug')],
  [limaces, { v: 0 }],
  [balise],
  [pointes],
  [dalles],
  [balise],
  [eclats],
  [balise],
  [limaces, { frag: true }],
  [falaise],
  [balise],
  [toupies],
  [lac],
  [balise],
  [stalactites],
  [balise],
  [passerelle('mole')],
  [taupes, { v: 0 }],
  [balise],
  [gradins],
  [balise],
  [limaceTaupe],
  [balise],
  [dalles],
  [eclatPointes],
  [balise],
  [taupes, { n: 2 }],
  [salleSecrete],
  [balise],
  [crabes],
  [ombreStalactite],
  [balise],
  [eclats, { n: 2 }],
  [balise],
  [pointes],
  [falaise, { frag: true }],
  [sortie],
], 'dusk');
