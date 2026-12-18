// Registre des niveaux jouables. L'ordre est celui du déblocage.
import { HARD_GAP, isHard } from '../difficulty';
import { addRoom, ROOM_SITES } from './secretRoom';
import { addFoes } from './foes';
import { addHeart } from './heart';
import { doubleRoute } from './hard';
import type { Pack } from '../assets';
import type { LevelData } from './types';
import { EACH_GAP, MIN_GAP, spaceCheckpoints } from './checkpoints';
import { clearHouses } from './houses';
import { BONUS_SPECS, buildBonus } from './bonus';
import { buildW0101 } from './w01-01';
import { buildW0102 } from './w01-02';
import { buildW0103 } from './w01-03';
import { buildW0104 } from './w01-04';
import { buildW0105 } from './w01-05';
import { buildW0106 } from './w01-06';
import { buildW0107 } from './w01-07';
import { buildW0108 } from './w01-08';
import { buildW0109 } from './w01-09';
import { buildW0110 } from './w01-10';
import { buildW0201 } from './w02-01';
import { buildW0202 } from './w02-02';
import { buildW0203 } from './w02-03';
import { buildW0204 } from './w02-04';
import { buildW0205 } from './w02-05';
import { buildW0206 } from './w02-06';
import { buildW0207 } from './w02-07';
import { buildW0208 } from './w02-08';
import { buildW0209 } from './w02-09';
import { buildW0210 } from './w02-10';
import { buildW0111 } from './w01-11';
import { buildW0115 } from './w01-15';
import { buildW0119 } from './w01-19';
import { buildW0120 } from './w01-20';
import { buildW0112, buildW0113, buildW0114, buildW0116, buildW0117, buildW0118 } from './generated/w01';
import { buildW0211 } from './w02-11';
import { buildW0215 } from './w02-15';
import { buildW0219 } from './w02-19';
import { buildW0220 } from './w02-20';
import { buildW0212, buildW0213, buildW0214, buildW0216, buildW0217, buildW0218 } from './generated/w02';
import { buildW0301 } from './w03-01';
import { buildW0302 } from './w03-02';
import { buildW0303 } from './w03-03';
import { buildW0304 } from './w03-04';
import { buildW0305 } from './w03-05';
import { buildW0306 } from './w03-06';
import { buildW0307 } from './w03-07';
import { buildW0308 } from './w03-08';
import { buildW0309 } from './w03-09';
import { buildW0310 } from './w03-10';
import { buildW0311 } from './w03-11';
import { buildW0315 } from './w03-15';
import { buildW0319 } from './w03-19';
import { buildW0320 } from './w03-20';
import { buildW0410 } from './w04-10';
import { buildW0420 } from './w04-20';
import { buildW0411, buildW0412, buildW0413, buildW0414, buildW0415, buildW0416, buildW0417, buildW0418, buildW0419 } from './w04c2';
import { buildW0401, buildW0402, buildW0403, buildW0404, buildW0405, buildW0406, buildW0407, buildW0408, buildW0409 } from './w04';
import { buildW0510 } from './w05-10';
import { buildW0501, buildW0502, buildW0503, buildW0504, buildW0505, buildW0506, buildW0507, buildW0508, buildW0509 } from './w05';
import { buildW0511, buildW0512, buildW0513, buildW0514, buildW0515, buildW0516, buildW0517, buildW0518, buildW0519 } from './w05c2';
import { buildW0520 } from './w05-20';
import { buildW0610 } from './w06-10';
import { buildW0601, buildW0602, buildW0603, buildW0604, buildW0605, buildW0606, buildW0607, buildW0608, buildW0609 } from './w06';
import { buildW0611, buildW0612, buildW0613, buildW0614, buildW0615, buildW0616, buildW0617, buildW0618, buildW0619 } from './w06c2';
import { buildW0620 } from './w06-20';
import { buildW0710 } from './w07-10';
import { buildW0701, buildW0702, buildW0703, buildW0704, buildW0705, buildW0706, buildW0707, buildW0708, buildW0709 } from './w07';
import { buildW0711, buildW0712, buildW0713, buildW0714, buildW0715, buildW0716, buildW0717, buildW0718, buildW0719 } from './w07c2';
import { buildW0720 } from './w07-20';
import { buildW0801, buildW0802, buildW0803, buildW0804, buildW0805, buildW0806, buildW0807, buildW0808, buildW0809 } from './w08';
import { buildW0810 } from './w08-10';
import { buildW0820 } from './w08-20';
import { buildW0811, buildW0812, buildW0813, buildW0814, buildW0815, buildW0816, buildW0817, buildW0818, buildW0819 } from './w08c2';
import { buildW0901, buildW0902, buildW0903, buildW0904, buildW0905, buildW0906, buildW0907, buildW0908, buildW0909 } from './w09';
import { buildW0910 } from './w09-10';
import { buildW0920 } from './w09-20';
import { buildW0911, buildW0912, buildW0913, buildW0914, buildW0915, buildW0916, buildW0917, buildW0918, buildW0919 } from './w09c2';
import { buildW1001, buildW1002, buildW1003, buildW1004, buildW1005, buildW1006, buildW1007, buildW1008, buildW1009 } from './w10';
import { buildW1010 } from './w10-10';
import { buildW1020 } from './w10-20';
import { buildW1011, buildW1012, buildW1013, buildW1014, buildW1015, buildW1016, buildW1017, buildW1018, buildW1019 } from './w10c2';
import { buildW0312, buildW0313, buildW0314, buildW0316, buildW0317, buildW0318 } from './generated/w03';
import { buildTraining, TRAINING_ID } from './training';
import { placeLice } from './lice';
import { addLooks, addVoyageLooks } from './looks';

export { TRAINING_ID };

import type { WeatherId } from '../weather';

export type LevelInfo = {
  id: string;
  name: string;
  /** Monde : 1 forêt, 2 grottes de cristal, 3 village perché, 4 îles-nuages, 5 marais lunaire, 6 dunes chantantes,
   *  7 cimes de givre, 8 lagune des coraux, 9 forges endormies. */
  world: number;
  /** Emplacement sur la carte de son chapitre : 1 à 10. */
  slot: number;
  /** Chapitre du monde (guide § 8.4) : 1 à 5. Absent : le premier. */
  chapter?: number;
  build: () => LevelData;
  /** Images à charger en plus du tronc commun. */
  packs?: Pack[];
  /** Images isolées d'un autre lot, par leur nom dans le manifeste (le fond d'arène d'un autre gardien). */
  extra?: string[];
  guardian?: boolean;
  /** Planés disponibles dans le niveau (rendus à chaque réapparition). Absent : illimité, à partir de W01-06. */
  glides?: number;
  /** Lien des sentiers (débloqué en W03-04) : l'onde de la lanterne actionne aussi les leviers à portée. */
  link?: boolean;
  /** Souffle des aurores (débloqué en W04-04) : l'onde de la lanterne éveille les socles, dont le courant porte le panda. */
  aurora?: boolean;
  /** Lumière lunaire (débloquée en W05-04) : l'onde de la lanterne devient la lumière de la lune, qui dissipe les ombres
   *  bloquantes (P19). */
  moon?: boolean;
  /** Écho des dunes (débloqué en W06-04) : l'onde de la lanterne devient un écho qui fait monter les dalles de sable
   *  chantant en plateformes, quelques secondes. */
  echo?: boolean;
  /** Chaleur de la lanterne (débloquée en W07-04) : l'onde de la lanterne réchauffe, fait fondre les murs de glace et dégèle
   *  les mécanismes de bronze. */
  heat?: boolean;
  /** Bulle d'air (débloquée en W08-04) : deux appuis rapprochés sur la lanterne enferment le panda dans une bulle qui flotte sur l'eau
   *  quelques secondes ; il traverse une nappe d'eau trop large pour un saut, ou monte avec la marée. */
  bubble?: boolean;
  /** Cœur de braise (débloqué en W09-04) : l'onde de la lanterne devient une onde de chaleur rouge-orangé, qui rallume les
   *  forges éteintes (relais) et réveille les geysers dont le jet de vapeur porte le panda. */
  ember?: boolean;
  /** Mémoire des lanternes (débloquée en W10-03) : l'onde de la lanterne devient blanc doré ; elle rallume les
   *  lanternes-souvenirs du sanctuaire, qui font paraître leurs ponts de lumière. */
  memory?: boolean;
  /** Consigne écrite au départ, tant que le panda n'a pas fait dix tuiles (ce que le niveau apporte de nouveau). */
  intro?: string;
  /**
   * Niveau-récapitulatif : une balise avant chaque épreuve, comme le promet sa consigne. Elles ne sont espacées que de
   * `EACH_GAP` cases au moins (`checkpoints.ts`), au lieu de `MIN_GAP`.
   */
  everyChallenge?: boolean;
  /** Météo de décor (FX36 à FX38, `game/weather.ts`). */
  weather?: WeatherId;
};

const CHAIN: LevelInfo[] = [
  { id: 'w01-01', name: 'Sentier des lucioles', world: 1, slot: 1, build: buildW0101, glides: 2 },
  { id: 'w01-02', name: 'Les racines dorées', world: 1, slot: 2, build: buildW0102, glides: 2 },
  { id: 'w01-03', name: 'Le ruisseau des feuilles', world: 1, slot: 3, build: buildW0103, glides: 2 },
  { id: 'w01-04', name: 'La clairière des lanternes', world: 1, slot: 4, build: buildW0104, glides: 2 },
  { id: 'w01-05', name: 'Les lianes suspendues', world: 1, slot: 5, build: buildW0105, glides: 2 },
  { id: 'w01-06', name: 'Le vallon des vents', world: 1, slot: 6, build: buildW0106,
    intro: 'Saut tenu en l\'air : le panda plane, désormais aussi souvent que tu veux' },
  { id: 'w01-07', name: 'Les fleurs de ressort', world: 1, slot: 7, build: buildW0107,
    intro: 'Les fleurs te renvoient en l\'air : enchaîne les rebonds de l\'une à l\'autre' },
  { id: 'w01-08', name: 'Le chemin des lucioles', world: 1, slot: 8, build: buildW0108,
    intro: 'Pousse les caisses, brise la terre fissurée : le chemin a ses détours' },
  { id: 'w01-09', name: 'L\'arbre aux mille balises', world: 1, slot: 9, build: buildW0109,
    everyChallenge: true,
    intro: 'Tout ce que la forêt t\'a appris, à la suite : une balise à chaque épreuve' },
  { id: 'w01-10', name: 'Le sanctuaire de Sylvandre', world: 1, slot: 10, build: buildW0110, packs: ['boss'], guardian: true },
  // Chapitre 2 de la forêt, au crépuscule (guide § 8.4) : 11, 15, 19 et 20 faits main, les autres par `npm run niveaux`.
  { id: 'w01-11', name: 'Le sentier des bogues', world: 1, chapter: 2, slot: 1, build: buildW0111,
    intro: 'Le soir tombe sur la forêt : deux habitants nouveaux, à regarder d\'abord depuis les planches' },
  { id: 'w01-12', name: 'Les châtaigniers du soir', world: 1, chapter: 2, slot: 2, build: buildW0112, weather: 'leaves' },
  { id: 'w01-13', name: 'La mare aux corbeaux', world: 1, chapter: 2, slot: 3, build: buildW0113, weather: 'rain' },
  { id: 'w01-14', name: 'Les buttes hérissées', world: 1, chapter: 2, slot: 4, build: buildW0114 },
  { id: 'w01-15', name: 'Le grand châtaignier', world: 1, chapter: 2, slot: 5, build: buildW0115, packs: ['pass1'],
    intro: 'Le courant monte le long du grand châtaignier ; on dit que son tronc est creux' },
  { id: 'w01-16', name: 'Le vent des souches', world: 1, chapter: 2, slot: 6, build: buildW0116, weather: 'gust' },
  { id: 'w01-17', name: 'Le gué des lucioles', world: 1, chapter: 2, slot: 7, build: buildW0117, packs: ['pass1'] },
  { id: 'w01-18', name: 'Le bois des sentinelles', world: 1, chapter: 2, slot: 8, build: buildW0118 },
  { id: 'w01-19', name: 'La dernière clairière', world: 1, chapter: 2, slot: 9, build: buildW0119, packs: ['pass1'],
    everyChallenge: true,
    intro: 'Tout le crépuscule à la suite : une balise avant chaque épreuve, la plus dure pour finir' },
  { id: 'w01-20', name: 'Le roncier de la Roncemère', world: 1, chapter: 2, slot: 10, build: buildW0120, packs: ['mini1'], extra: ['bg_arena'], guardian: true,
    intro: 'Monte sur une branche quand elle roule ; étourdie contre le mur, calme la Roncemère avec la lanterne' },
  { id: 'w02-01', name: 'La galerie des échos', world: 2, slot: 1, build: buildW0201 },
  { id: 'w02-02', name: 'Le tunnel des reflets', world: 2, slot: 2, build: buildW0202,
    intro: 'Des stalactites se détachent du plafond : passe dessous sans t\'arrêter' },
  { id: 'w02-03', name: 'La chambre des prismes', world: 2, slot: 3, build: buildW0203,
    intro: 'Résonance : la lanterne réveille les prismes, qui font apparaître des ponts de cristal' },
  { id: 'w02-04', name: 'Les dalles de lumière', world: 2, slot: 4, build: buildW0204,
    intro: 'Plateformes lumineuses et ponts de prisme ne durent pas : rallume-les en avançant' },
  { id: 'w02-05', name: 'Le lac souterrain', world: 2, slot: 5, build: buildW0205,
    intro: 'Le lac est profond : saute de rocher en rocher, attends les plateformes qui passent' },
  { id: 'w02-06', name: 'La faille violette', world: 2, slot: 6, build: buildW0206,
    intro: 'Plane au-dessus de la faille : ses courants te portent vers le haut' },
  { id: 'w02-07', name: 'Le couloir des échos', world: 2, slot: 7, build: buildW0207,
    intro: 'Les cristaux du plafond s\'illuminent avant de tomber : passe quand ils remontent' },
  { id: 'w02-08', name: 'Le réseau des veines', world: 2, slot: 8, build: buildW0208,
    intro: 'Allume les relais : leurs veines de lumière réveillent les prismes au loin' },
  { id: 'w02-09', name: 'La cathédrale minérale', world: 2, slot: 9, build: buildW0209,
    intro: 'Tout ce que les grottes t\'ont appris : stalactites, prismes, relais, courants et cristaux' },
  { id: 'w02-10', name: 'Le cœur de Prismal', world: 2, slot: 10, build: buildW0210, packs: ['boss2'], guardian: true,
    intro: 'Esquive ses gestes ; quand Prismal s\'effondre, fais résonner un prisme avec la lanterne' },
  // Chapitre 2 des grottes, au crépuscule (guide § 8.4) : 11, 15, 19 et 20 faits main, les autres par `npm run niveaux`.
  { id: 'w02-11', name: 'Le sentier des limaces', world: 2, chapter: 2, slot: 1, build: buildW0211,
    intro: 'Le soir tombe sur les grottes : deux habitants nouveaux, à regarder d\'abord depuis la passerelle' },
  { id: 'w02-12', name: 'Les galeries creusées', world: 2, chapter: 2, slot: 2, build: buildW0212 },
  { id: 'w02-13', name: 'Le lac au crépuscule', world: 2, chapter: 2, slot: 3, build: buildW0213, weather: 'drips' },
  { id: 'w02-14', name: 'Les corniches de gelée', world: 2, chapter: 2, slot: 4, build: buildW0214 },
  { id: 'w02-15', name: 'Le puits des mille reflets', world: 2, chapter: 2, slot: 5, build: buildW0215, packs: ['pass2'],
    intro: 'Le courant du puits monte vers la galerie haute ; on dit qu\'une autre dort dessous' },
  { id: 'w02-16', name: 'La veine endormie', world: 2, chapter: 2, slot: 6, build: buildW0216, weather: 'drips' },
  { id: 'w02-17', name: 'Les pilons du soir', world: 2, chapter: 2, slot: 7, build: buildW0217, packs: ['pass2'] },
  { id: 'w02-18', name: 'La faille aux taupes', world: 2, chapter: 2, slot: 8, build: buildW0218 },
  { id: 'w02-19', name: 'Le dernier écho', world: 2, chapter: 2, slot: 9, build: buildW0219, packs: ['pass2'],
    everyChallenge: true,
    intro: 'Tout le crépuscule à la suite : une balise avant chaque épreuve, la plus dure pour finir' },
  { id: 'w02-20', name: 'La salle du crabe royal', world: 2, chapter: 2, slot: 10, build: buildW0220, packs: ['mini2'], extra: ['bg_arena_w02'], guardian: true,
    intro: 'Saute ses vagues de cristaux ; quand le crabe royal s\'essouffle, fais résonner un prisme avec la lanterne' },
  { id: 'w03-01', name: 'Les passerelles du matin', world: 3, slot: 1, build: buildW0301 },
  { id: 'w03-02', name: 'Les ateliers du vent', world: 3, slot: 2, build: buildW0302,
    intro: 'Actionne les leviers : les poulies mettent plateformes et nacelles en marche' },
  { id: 'w03-03', name: 'Le marché suspendu', world: 3, slot: 3, build: buildW0303,
    intro: 'Les nacelles du marché roulent seules ; en haut ou en bas, choisis ton chemin' },
  { id: 'w03-04', name: 'La tour des relais', world: 3, slot: 4, build: buildW0304, link: true,
    intro: 'Lien des sentiers : l\'onde de la lanterne actionne désormais les leviers à distance' },
  { id: 'w03-05', name: 'Les plateformes de l\'horloger', world: 3, slot: 5, weather: 'petals', build: buildW0305, link: true,
    intro: 'Les plateformes de l\'horloger montent et descendent en décalé : attends la bonne' },
  { id: 'w03-06', name: 'Les greniers fleuris', world: 3, slot: 6, build: buildW0306, link: true,
    intro: 'Dans les greniers, cherche comment passer : fleurs, caisses et leviers' },
  { id: 'w03-07', name: 'Le pont des rubans', world: 3, slot: 7, build: buildW0307, link: true,
    intro: 'Les ponts de cordes craquent puis cèdent : traverse-les sans t\'arrêter' },
  { id: 'w03-08', name: 'Les toits d\'ambre', world: 3, slot: 8, build: buildW0308, link: true,
    intro: 'Plane d\'un toit à l\'autre ; en retombant en boule, le panda brise le bois fissuré' },
  { id: 'w03-09', name: 'Le grand atelier', world: 3, slot: 9, build: buildW0309, link: true,
    intro: 'Le grand atelier : relais, leviers, poulies et ponts, tout ce que le village t\'a appris' },
  { id: 'w03-10', name: 'Le nid de Brindacier', world: 3, slot: 10, build: buildW0310, packs: ['boss3'], guardian: true,
    intro: 'Esquive ses gestes ; quand Brindacier s\'effondre, relance un rouage avec la lanterne' },
  // Chapitre 2 du village, au crépuscule (guide § 8.4) : 11, 15, 19 et 20 faits main, les autres par `npm run niveaux`.
  { id: 'w03-11', name: 'Les ressorts du couchant', world: 3, chapter: 2, slot: 1, build: buildW0311, link: true,
    intro: 'Le soir tombe sur le village : deux habitants nouveaux, chacun seul d\'abord sur un long plancher' },
  { id: 'w03-12', name: 'Les ressorts du soir', world: 3, chapter: 2, slot: 2, build: buildW0312, link: true, weather: 'petals' },
  { id: 'w03-13', name: 'Les nacelles du couchant', world: 3, chapter: 2, slot: 3, build: buildW0313, link: true },
  { id: 'w03-14', name: 'Les ponts aux araignées', world: 3, chapter: 2, slot: 4, build: buildW0314, link: true },
  { id: 'w03-15', name: 'La tour du sonneur', world: 3, chapter: 2, slot: 5, build: buildW0315, packs: ['pass3'], link: true,
    intro: 'Les planches montent à la galerie du sonneur ; son araignée guette sous la charpente' },
  { id: 'w03-16', name: 'Les greniers à ressorts', world: 3, chapter: 2, slot: 6, build: buildW0316, link: true, weather: 'shavings' },
  { id: 'w03-17', name: 'Les poutres de l\'horloger', world: 3, chapter: 2, slot: 7, build: buildW0317, packs: ['pass3'], link: true },
  { id: 'w03-18', name: 'Le guet des toits', world: 3, chapter: 2, slot: 8, build: buildW0318, link: true, weather: 'village-rain' },
  { id: 'w03-19', name: 'Le dernier atelier', world: 3, chapter: 2, slot: 9, build: buildW0319, packs: ['pass3'], link: true,
    everyChallenge: true,
    intro: 'Tout le crépuscule à la suite : une balise avant chaque épreuve, la plus dure pour finir' },
  { id: 'w03-20', name: 'L\'atelier du Grand Poupon-poulie', world: 3, chapter: 2, slot: 10, build: buildW0320, packs: ['mini3'], extra: ['bg_arena_w03'], guardian: true,
    intro: 'Écarte-toi de sa marque, baisse-toi sous ses bras ; ses cordes emmêlées, calme-le avec la lanterne' },
  // Monde 4, les îles-nuages (chapitre 1).
  { id: 'w04-01', name: 'Les îlots de coton', world: 4, slot: 1, build: buildW0401, packs: ['w04'], link: true,
    intro: 'Les méduses de nuage descendent sur qui s\'arrête sous elles : passe sans ralentir' },
  { id: 'w04-02', name: 'Les arches du ciel', world: 4, slot: 2, build: buildW0402, packs: ['w04'], link: true,
    intro: 'Les nuages solides se dissipent sous tes pas : traverse-les sans t\'arrêter' },
  { id: 'w04-03', name: 'Le moulin des nuages', world: 4, slot: 3, build: buildW0403, packs: ['w04'], link: true,
    intro: 'Quand le panneau frémit, le vent va souffler : accroupis-toi pour lui résister' },
  { id: 'w04-04', name: 'Le voile des aurores', world: 4, slot: 4, build: buildW0404, packs: ['w04'], link: true, aurora: true,
    intro: 'Souffle des aurores : la lanterne éveille les socles, leur courant te porte vers le haut' },
  { id: 'w04-05', name: 'Les jardins suspendus', world: 4, slot: 5, build: buildW0405, packs: ['w04'], link: true, aurora: true,
    intro: 'La liane élastique te renvoie très haut : saute en la touchant' },
  { id: 'w04-06', name: 'Les nuées capricieuses', world: 4, slot: 6, build: buildW0406, packs: ['w04'], link: true, aurora: true },
  { id: 'w04-07', name: 'Le pont de pluie', world: 4, slot: 7, build: buildW0407, packs: ['w04'], link: true, aurora: true },
  { id: 'w04-08', name: 'Les anneaux célestes', world: 4, slot: 8, build: buildW0408, packs: ['w04'], link: true, aurora: true },
  { id: 'w04-09', name: 'Le sommet des vents', world: 4, slot: 9, build: buildW0409, packs: ['w04'], link: true, aurora: true,
    everyChallenge: true,
    intro: 'Tout ce que les îles-nuages t\'ont appris : une balise avant chaque épreuve' },
  { id: 'w04-10', name: 'Le vol de Nimbélis', world: 4, slot: 10, build: buildW0410, packs: ['w04', 'boss4'], guardian: true,
    intro: 'Esquive ses gestes ; quand Nimbélis se repose, calme un courant sauvage avec la lanterne' },
  // Monde 4, chapitre 2 : les îles-nuages au crépuscule.
  { id: 'w04-11', name: 'Les bergeries du couchant', world: 4, chapter: 2, slot: 1, build: buildW0411, packs: ['w04'], link: true, aurora: true,
    intro: 'Le mouton-nuage baisse la tête puis fonce droit devant : laisse-le passer, puis saute par-dessus' },
  { id: 'w04-12', name: 'Les cerfs-volants du soir', world: 4, chapter: 2, slot: 2, build: buildW0412, packs: ['w04'], link: true, aurora: true,
    intro: 'Le cerf-volant vivant pique là où il te voit : ne t\'arrête pas sous lui' },
  { id: 'w04-13', name: 'Les prés venteux', world: 4, chapter: 2, slot: 3, build: buildW0413, packs: ['w04'], link: true, aurora: true },
  { id: 'w04-14', name: 'Le vent des ficelles', world: 4, chapter: 2, slot: 4, build: buildW0414, packs: ['w04'], link: true, aurora: true },
  { id: 'w04-15', name: 'Le troupeau des brumes', world: 4, chapter: 2, slot: 5, build: buildW0415, packs: ['w04'], link: true, aurora: true },
  { id: 'w04-16', name: 'Les ponts du crépuscule', world: 4, chapter: 2, slot: 6, build: buildW0416, packs: ['w04'], link: true, aurora: true },
  { id: 'w04-17', name: 'Les aurores du soir', world: 4, chapter: 2, slot: 7, build: buildW0417, packs: ['w04'], link: true, aurora: true },
  { id: 'w04-18', name: 'Les nuées pourpres', world: 4, chapter: 2, slot: 8, build: buildW0418, packs: ['w04'], link: true, aurora: true },
  { id: 'w04-19', name: 'La dernière bergerie', world: 4, chapter: 2, slot: 9, build: buildW0419, packs: ['w04'], link: true, aurora: true,
    everyChallenge: true,
    intro: 'Tout ce que les îles-nuages t\'ont appris, au crépuscule : une balise avant chaque épreuve' },
  { id: 'w04-20', name: 'Le nid de la grande méduse', world: 4, chapter: 2, slot: 10, build: buildW0420, packs: ['w04', 'mini4'], extra: ['bg_arena_w04'], guardian: true,
    intro: 'Écarte-toi de la marque où sa pluie va tomber ; épuisée, elle descend : calme-la avec la lanterne' },
  // Monde 5, le marais lunaire (chapitre 1), la nuit. La lumière lunaire est débloquée en W05-04.
  { id: 'w05-01', name: 'La berge argentée', world: 5, slot: 1, build: buildW0501, packs: ['w05'], link: true, aurora: true,
    intro: 'La grenouille de nacre bondit vers toi : attends qu\'elle retombe, puis passe' },
  { id: 'w05-02', name: 'Les saules de brume', world: 5, slot: 2, build: buildW0502, packs: ['w05'], link: true, aurora: true,
    intro: 'Les pontons s\'enfoncent sous ton poids : traverse-les sans t\'arrêter' },
  { id: 'w05-03', name: 'Le miroir des eaux', world: 5, slot: 3, build: buildW0503, packs: ['w05'], link: true, aurora: true,
    intro: 'La lanterne fait briller le miroir : son reflet tend un pont de nacre sur l\'eau' },
  { id: 'w05-04', name: 'La lampe de lune', world: 5, slot: 4, build: buildW0504, packs: ['w05'], link: true, aurora: true, moon: true,
    intro: 'Lumière lunaire : l\'onde de la lanterne dissipe désormais les ombres qui barrent le chemin' },
  { id: 'w05-05', name: 'Les îlots mouvants', world: 5, slot: 5, build: buildW0505, packs: ['w05'], link: true, aurora: true, moon: true,
    intro: 'La lueur des profondeurs suit tes pas sous la vase : ne t\'arrête pas au-dessus d\'elle' },
  { id: 'w05-06', name: 'Le bois des murmures', world: 5, slot: 6, build: buildW0506, packs: ['w05'], link: true, aurora: true, moon: true,
    intro: 'Le miroir ne s\'éveille que si ses pierres-reflets brillent toutes' },
  { id: 'w05-07', name: 'Les pierres de nacre', world: 5, slot: 7, build: buildW0507, packs: ['w05'], link: true, aurora: true, moon: true },
  { id: 'w05-08', name: 'Le chemin invisible', world: 5, slot: 8, build: buildW0508, packs: ['w05'], link: true, aurora: true, moon: true,
    intro: 'Le chemin ne paraît qu\'à la lumière : relance la lanterne de dalle en dalle' },
  { id: 'w05-09', name: 'Les cinq lanternes', world: 5, slot: 9, build: buildW0509, packs: ['w05'], link: true, aurora: true, moon: true,
    everyChallenge: true,
    intro: 'Tout ce que le marais t\'a appris : une balise avant chaque épreuve' },
  { id: 'w05-10', name: 'Le repos de Sélunacre', world: 5, slot: 10, build: buildW0510, packs: ['w05', 'boss5'], guardian: true, moon: true,
    intro: 'Esquive ses gestes ; quand Sélunacre se repose, allume une lanterne de pierre avec la lanterne' },
  // Monde 5, chapitre 2 : le marais au crépuscule.
  { id: 'w05-11', name: 'Les libellules du soir', world: 5, chapter: 2, slot: 1, build: buildW0511, packs: ['w05'], link: true, aurora: true, moon: true,
    intro: 'La libellule d\'argent recule, puis file là où elle t\'a vu : ne t\'arrête pas sous elle' },
  { id: 'w05-12', name: 'Les tortues de vase', world: 5, chapter: 2, slot: 2, build: buildW0512, packs: ['w05'], link: true, aurora: true, moon: true,
    intro: 'Saute sur la tortue de vase : sa carapace te fait rebondir très haut' },
  { id: 'w05-13', name: 'Les nénuphars du couchant', world: 5, chapter: 2, slot: 3, build: buildW0513, packs: ['w05'], link: true, aurora: true, moon: true },
  { id: 'w05-14', name: 'Les carapaces', world: 5, chapter: 2, slot: 4, build: buildW0514, packs: ['w05'], link: true, aurora: true, moon: true },
  { id: 'w05-15', name: 'Le soir des murmures', world: 5, chapter: 2, slot: 5, build: buildW0515, packs: ['w05'], link: true, aurora: true, moon: true },
  { id: 'w05-16', name: 'Le chemin des lucioles', world: 5, chapter: 2, slot: 6, build: buildW0516, packs: ['w05'], link: true, aurora: true, moon: true },
  { id: 'w05-17', name: 'Les reflets du couchant', world: 5, chapter: 2, slot: 7, build: buildW0517, packs: ['w05'], link: true, aurora: true, moon: true },
  { id: 'w05-18', name: 'Les eaux mêlées', world: 5, chapter: 2, slot: 8, build: buildW0518, packs: ['w05'], link: true, aurora: true, moon: true },
  { id: 'w05-19', name: 'Le dernier soir', world: 5, chapter: 2, slot: 9, build: buildW0519, packs: ['w05'], link: true, aurora: true, moon: true,
    everyChallenge: true,
    intro: 'Tout ce que le marais t\'a appris, au crépuscule : une balise avant chaque épreuve' },
  { id: 'w05-20', name: 'L\'étang de la grenouille géante', world: 5, chapter: 2, slot: 10, build: buildW0520, packs: ['w05', 'mini5'], extra: ['bg_arena_w05'], guardian: true, moon: true,
    intro: 'Écarte-toi de la marque de son bond, saute les ondes de sa retombée ; essoufflée, elle s\'assied : calme-la avec la lanterne' },
  // Monde 6, les dunes chantantes (chapitre 1), en plein jour. L'écho des dunes est débloqué en W06-04.
  { id: 'w06-01', name: 'La porte de l\'oasis', world: 6, slot: 1, build: buildW0601, packs: ['w06'], link: true, aurora: true,
    intro: 'Le scorpion de grès lève la queue, puis fonce droit devant : saute par-dessus quand il s\'arrête' },
  { id: 'w06-02', name: 'Les sables qui s\'écoulent', world: 6, slot: 2, build: buildW0602, packs: ['w06'], link: true, aurora: true,
    intro: 'Le sable s\'écoule sous ton poids : traverse les cadres sans t\'arrêter' },
  { id: 'w06-03', name: 'Les dunes qui rebondissent', world: 6, slot: 3, build: buildW0603, packs: ['w06'], link: true, aurora: true,
    intro: 'Touche la dune-tremplin : elle te renvoie bien plus haut qu\'un saut' },
  { id: 'w06-04', name: 'L\'écho des dunes', world: 6, slot: 4, build: buildW0604, packs: ['w06'], link: true, aurora: true, echo: true,
    intro: 'Écho des dunes : l\'onde de la lanterne fait désormais monter le sable chantant en dalle, quelques secondes' },
  { id: 'w06-05', name: 'La tempête annoncée', world: 6, slot: 5, build: buildW0605, packs: ['w06'], link: true, aurora: true, echo: true,
    intro: 'Quand le sable se lève, accroupis-toi (Bas) : la tempête ne te pousse plus' },
  { id: 'w06-06', name: 'La caravane endormie', world: 6, slot: 6, build: buildW0606, packs: ['w06'], link: true, aurora: true, echo: true,
    intro: 'Le cactus-grelot tourne plus vite, puis fonce : saute par-dessus pendant qu\'il reprend son souffle' },
  { id: 'w06-07', name: 'Le chemin de soleil', world: 6, slot: 7, build: buildW0607, packs: ['w06'], link: true, aurora: true, echo: true,
    intro: 'Le chemin ne paraît qu\'à la lumière : relance la lanterne de dalle en dalle' },
  { id: 'w06-08', name: 'Le puits des échos', world: 6, slot: 8, build: buildW0608, packs: ['w06'], link: true, aurora: true, echo: true },
  { id: 'w06-09', name: 'Les six vents', world: 6, slot: 9, build: buildW0609, packs: ['w06'], link: true, aurora: true, echo: true,
    everyChallenge: true,
    intro: 'Tout ce que les dunes t\'ont appris : une balise avant chaque épreuve' },
  { id: 'w06-10', name: 'Le réveil de Dunaroc', world: 6, slot: 10, build: buildW0610, packs: ['w06', 'boss6'], guardian: true, echo: true,
    intro: 'Esquive ses gestes ; quand Dunaroc s\'affaisse, rends l\'eau à un puits avec la lanterne' },
  // Monde 6, chapitre 2 : les dunes au crépuscule.
  { id: 'w06-11', name: 'Les mirages du soir', world: 6, chapter: 2, slot: 1, build: buildW0611, packs: ['w06'], link: true, aurora: true, echo: true,
    intro: 'Le lézard-mirage patrouille sur le sable : saute par-dessus' },
  { id: 'w06-12', name: 'Les cruches du couchant', world: 6, chapter: 2, slot: 2, build: buildW0612, packs: ['w06'], link: true, aurora: true, echo: true,
    intro: 'La cruche s\'éveille, penche, puis roule droit devant : saute par-dessus quand elle s\'arrête' },
  { id: 'w06-13', name: 'La caravane du soir', world: 6, chapter: 2, slot: 3, build: buildW0613, packs: ['w06'], link: true, aurora: true, echo: true },
  { id: 'w06-14', name: 'Le vent du soir', world: 6, chapter: 2, slot: 4, build: buildW0614, packs: ['w06'], link: true, aurora: true, echo: true },
  { id: 'w06-15', name: 'L\'écho du couchant', world: 6, chapter: 2, slot: 5, build: buildW0615, packs: ['w06'], link: true, aurora: true, echo: true },
  { id: 'w06-16', name: 'Le chemin des braises', world: 6, chapter: 2, slot: 6, build: buildW0616, packs: ['w06'], link: true, aurora: true, echo: true },
  { id: 'w06-17', name: 'Les dunes grondantes', world: 6, chapter: 2, slot: 7, build: buildW0617, packs: ['w06'], link: true, aurora: true, echo: true },
  { id: 'w06-18', name: 'Les sables mêlés', world: 6, chapter: 2, slot: 8, build: buildW0618, packs: ['w06'], link: true, aurora: true, echo: true },
  { id: 'w06-19', name: 'Le dernier soir des dunes', world: 6, chapter: 2, slot: 9, build: buildW0619, packs: ['w06'], link: true, aurora: true, echo: true,
    everyChallenge: true,
    intro: 'Tout ce que les dunes t\'ont appris, au crépuscule : une balise avant chaque épreuve' },
  { id: 'w06-20', name: 'La dune du scarabée', world: 6, chapter: 2, slot: 10, build: buildW0620, packs: ['w06', 'mini6'], extra: ['bg_arena_w06'], guardian: true, echo: true,
    intro: 'Quand il gratte le sable, monte sur une corniche haute ; essoufflé, il ne fait plus mal : calme-le avec la lanterne' },
  // Monde 7, les cimes de givre (chapitre 1), en plein jour. La chaleur de la lanterne est débloquée en W07-04.
  { id: 'w07-01', name: 'Le col des pingouins', world: 7, slot: 1, build: buildW0701, packs: ['w07'], link: true, aurora: true,
    intro: 'Le pingouin-luge se penche, puis file à plat ventre droit devant : saute par-dessus quand il s\'arrête' },
  { id: 'w07-02', name: 'Les ponts de neige', world: 7, slot: 2, build: buildW0702, packs: ['w07'], link: true, aurora: true,
    intro: 'Le pont de neige cède sous ton poids : traverse-le sans t\'arrêter' },
  { id: 'w07-03', name: 'La glace qui glisse', world: 7, slot: 3, build: buildW0703, packs: ['w07'], link: true, aurora: true,
    intro: 'Sur la glace, tu glisses longtemps avant de t\'arrêter : freine tôt' },
  { id: 'w07-04', name: 'La chaleur de la lanterne', world: 7, slot: 4, build: buildW0704, packs: ['w07'], link: true, aurora: true, heat: true,
    intro: 'Chaleur de la lanterne : son onde fait désormais fondre les murs de glace qui barrent le chemin' },
  { id: 'w07-05', name: 'L\'avalanche annoncée', world: 7, slot: 5, build: buildW0705, packs: ['w07'], link: true, aurora: true, heat: true,
    intro: 'Quand le tas de neige tremble, accroupis-toi (Bas) : l\'avalanche ne te pousse plus' },
  { id: 'w07-06', name: 'Le mécanisme gelé', world: 7, slot: 6, build: buildW0706, packs: ['w07'], link: true, aurora: true, heat: true,
    intro: 'Le mécanisme de bronze est gelé : réchauffe-le avec la lanterne, il met la corniche en marche' },
  { id: 'w07-07', name: 'Le chemin de givre', world: 7, slot: 7, build: buildW0707, packs: ['w07'], link: true, aurora: true, heat: true,
    intro: 'Le chemin ne paraît qu\'à la lumière : relance la lanterne de dalle en dalle' },
  { id: 'w07-08', name: 'Les murs de glace', world: 7, slot: 8, build: buildW0708, packs: ['w07'], link: true, aurora: true, heat: true },
  { id: 'w07-09', name: 'Le sommet des vents', world: 7, slot: 9, build: buildW0709, packs: ['w07'], link: true, aurora: true, heat: true,
    everyChallenge: true,
    intro: 'Tout ce que les cimes t\'ont appris : une balise avant chaque épreuve' },
  { id: 'w07-10', name: 'Le repos de Givrelune', world: 7, slot: 10, build: buildW0710, packs: ['w07', 'boss7'], guardian: true, heat: true,
    intro: 'Esquive ses gestes ; quand Givrelune se tasse, dégèle un nid avec la chaleur de la lanterne' },
  // Monde 7, chapitre 2 : les cimes au crépuscule.
  { id: 'w07-11', name: 'Les phoques du soir', world: 7, chapter: 2, slot: 1, build: buildW0711, packs: ['w07'], link: true, aurora: true, heat: true,
    intro: 'Le phoque de givre rampe sur la neige : saute par-dessus' },
  { id: 'w07-12', name: 'Les flocons du couchant', world: 7, chapter: 2, slot: 2, build: buildW0712, packs: ['w07'], link: true, aurora: true, heat: true,
    intro: 'Le flocon tournoyant traverse à hauteur de tête : accroupis-toi (Bas), ou calme-le avec la lanterne' },
  { id: 'w07-13', name: 'La cordée du soir', world: 7, chapter: 2, slot: 3, build: buildW0713, packs: ['w07'], link: true, aurora: true, heat: true },
  { id: 'w07-14', name: 'Le vent du soir', world: 7, chapter: 2, slot: 4, build: buildW0714, packs: ['w07'], link: true, aurora: true, heat: true },
  { id: 'w07-15', name: 'La chaleur du couchant', world: 7, chapter: 2, slot: 5, build: buildW0715, packs: ['w07'], link: true, aurora: true, heat: true },
  { id: 'w07-16', name: 'Le chemin des braises', world: 7, chapter: 2, slot: 6, build: buildW0716, packs: ['w07'], link: true, aurora: true, heat: true },
  { id: 'w07-17', name: 'Les cimes grondantes', world: 7, chapter: 2, slot: 7, build: buildW0717, packs: ['w07'], link: true, aurora: true, heat: true },
  { id: 'w07-18', name: 'Les neiges mêlées', world: 7, chapter: 2, slot: 8, build: buildW0718, packs: ['w07'], link: true, aurora: true, heat: true },
  { id: 'w07-19', name: 'Le dernier soir des cimes', world: 7, chapter: 2, slot: 9, build: buildW0719, packs: ['w07'], link: true, aurora: true, heat: true,
    everyChallenge: true,
    intro: 'Tout ce que les cimes t\'ont appris, au crépuscule : une balise avant chaque épreuve' },
  { id: 'w07-20', name: 'Le col du bouquetin', world: 7, chapter: 2, slot: 10, build: buildW0720, packs: ['w07', 'mini7'], extra: ['bg_arena_w07'], guardian: true, heat: true,
    intro: 'Quand il racle la neige, monte sur une corniche haute ; essoufflé, il ne fait plus mal : calme-le avec la lanterne' },
  // Monde 8, la lagune des coraux (chapitre 1), en plein jour. La bulle d'air de la lanterne est débloquée en W08-04.
  { id: 'w08-01', name: 'La plage rose', world: 8, slot: 1, build: buildW0801, packs: ['w08'], link: true, aurora: true,
    intro: 'Saute sur le bernard-l\'ermite : il rentre dans sa coquille, qui te fait rebondir très haut' },
  { id: 'w08-02', name: 'La marée basse', world: 8, slot: 2, build: buildW0802, packs: ['w08'], link: true, aurora: true,
    intro: 'La marée monte et descend dans les bassins : traverse-les à marée basse, quand le poteau est sec' },
  { id: 'w08-03', name: 'Les bulles porteuses', world: 8, slot: 3, build: buildW0803, packs: ['w08'], link: true, aurora: true,
    intro: 'Saute dans la colonne de bulles du coquillage : elle te porte jusqu\'en haut du récif' },
  { id: 'w08-04', name: 'La bulle d\'air', world: 8, slot: 4, build: buildW0804, packs: ['w08'], link: true, aurora: true, bubble: true,
    intro: 'Bulle d\'air : la lanterne deux fois de suite t\'enferme désormais dans une bulle qui flotte sur l\'eau quelques secondes' },
  { id: 'w08-05', name: 'Les courants', world: 8, slot: 5, build: buildW0805, packs: ['w08'], link: true, aurora: true, bubble: true,
    intro: 'Quand l\'eau se trouble, accroupis-toi (Bas) : le courant marin ne te pousse plus' },
  { id: 'w08-06', name: 'Le récif aux arches', world: 8, slot: 6, build: buildW0806, packs: ['w08'], link: true, aurora: true, bubble: true,
    intro: 'Rallume les coraux avec la lanterne : ils mettent la longue planche en marche' },
  { id: 'w08-07', name: 'La marée haute', world: 8, slot: 7, build: buildW0807, packs: ['w08'], link: true, aurora: true, bubble: true },
  { id: 'w08-08', name: 'Le jardin d\'anémones', world: 8, slot: 8, build: buildW0808, packs: ['w08'], link: true, aurora: true, bubble: true,
    intro: 'Le chemin de nacre ne paraît qu\'à la lumière : relance la lanterne de dalle en dalle' },
  { id: 'w08-09', name: 'L\'épave fleurie', world: 8, slot: 9, build: buildW0809, packs: ['w08'], link: true, aurora: true, bubble: true,
    everyChallenge: true,
    intro: 'Tout ce que la lagune t\'a appris : une balise avant chaque épreuve' },
  { id: 'w08-10', name: 'Le repos de Corallène', world: 8, slot: 10, build: buildW0810, packs: ['w08', 'boss8'], guardian: true, bubble: true,
    intro: 'Esquive ses gestes ; quand Corallène se penche, épuisée, rallume un corail avec la lanterne' },
  // Monde 8, chapitre 2 : la lagune au crépuscule.
  { id: 'w08-11', name: 'Les mouettes du soir', world: 8, chapter: 2, slot: 1, build: buildW0811, packs: ['w08'], link: true, aurora: true, bubble: true,
    intro: 'La mouette de corail pique là où tu es quand tu passes sous son pilier : ne t\'arrête pas' },
  { id: 'w08-12', name: 'Les crevettes du couchant', world: 8, chapter: 2, slot: 2, build: buildW0812, packs: ['w08'], link: true, aurora: true, bubble: true,
    intro: 'La crevette sauteuse bondit vers toi quand tu approches : écarte-toi, puis passe pendant qu\'elle reprend son souffle' },
  { id: 'w08-13', name: 'La marée du soir', world: 8, chapter: 2, slot: 3, build: buildW0813, packs: ['w08'], link: true, aurora: true, bubble: true },
  { id: 'w08-14', name: 'Les courants du couchant', world: 8, chapter: 2, slot: 4, build: buildW0814, packs: ['w08'], link: true, aurora: true, bubble: true },
  { id: 'w08-15', name: 'Les bulles du soir', world: 8, chapter: 2, slot: 5, build: buildW0815, packs: ['w08'], link: true, aurora: true, bubble: true },
  { id: 'w08-16', name: 'Le récif au couchant', world: 8, chapter: 2, slot: 6, build: buildW0816, packs: ['w08'], link: true, aurora: true, bubble: true },
  { id: 'w08-17', name: 'Les vagues du soir', world: 8, chapter: 2, slot: 7, build: buildW0817, packs: ['w08'], link: true, aurora: true, bubble: true },
  { id: 'w08-18', name: 'Les coraux mêlés', world: 8, chapter: 2, slot: 8, build: buildW0818, packs: ['w08'], link: true, aurora: true, bubble: true },
  { id: 'w08-19', name: 'Le dernier soir de la lagune', world: 8, chapter: 2, slot: 9, build: buildW0819, packs: ['w08'], link: true, aurora: true, bubble: true,
    everyChallenge: true,
    intro: 'Tout ce que la lagune t\'a appris, au crépuscule : une balise avant chaque épreuve' },
  { id: 'w08-20', name: 'L\'épave du crabe-ermite', world: 8, chapter: 2, slot: 10, build: buildW0820, packs: ['w08', 'mini8'], extra: ['bg_arena_w08'], guardian: true, bubble: true,
    intro: 'Quand il lève ses pinces, monte sur une corniche haute ; essoufflé, il ne fait plus mal : calme-le avec la lanterne' },
  // Monde 9, les forges endormies (chapitre 1), au pied du volcan. Le cœur de braise de la lanterne est débloqué en W09-04.
  { id: 'w09-01', name: 'Le pied du volcan', world: 9, slot: 1, build: buildW0901, packs: ['w09'], link: true, aurora: true,
    intro: 'Saute sur l\'escargot de lave : il rentre dans sa coquille, qui te fait rebondir très haut' },
  { id: 'w09-02', name: 'Les geysers', world: 9, slot: 2, build: buildW0902, packs: ['w09'], link: true, aurora: true,
    intro: 'Saute dans le jet de vapeur du geyser : il te porte jusqu\'en haut des colonnes' },
  { id: 'w09-03', name: 'Les roches tièdes', world: 9, slot: 3, build: buildW0903, packs: ['w09'], link: true, aurora: true,
    intro: 'Les roches tièdes fondent sous ton poids : traverse-les sans t\'arrêter' },
  { id: 'w09-04', name: 'Le cœur de braise', world: 9, slot: 4, build: buildW0904, packs: ['w09'], link: true, aurora: true, ember: true,
    intro: 'Cœur de braise : la lanterne réveille désormais les geysers endormis et rallume les forges' },
  { id: 'w09-05', name: 'Les coulées annoncées', world: 9, slot: 5, build: buildW0905, packs: ['w09'], link: true, aurora: true, ember: true,
    intro: 'Le filet de lave s\'allonge avant que la coulée tombe : passe quand elle s\'est retirée' },
  { id: 'w09-06', name: 'Les forges éteintes', world: 9, slot: 6, build: buildW0906, packs: ['w09'], link: true, aurora: true, ember: true,
    intro: 'Rallume les forges avec la lanterne : elles mettent la grande dalle en marche' },
  { id: 'w09-07', name: 'Les tapis de laiton', world: 9, slot: 7, build: buildW0907, packs: ['w09'], link: true, aurora: true, ember: true,
    intro: 'Le tapis de laiton t\'emporte ; la grille siffle avant que la vapeur jaillisse' },
  { id: 'w09-08', name: 'Les cheminées', world: 9, slot: 8, build: buildW0908, packs: ['w09'], link: true, aurora: true, ember: true,
    intro: 'Les dalles de braise ne paraissent qu\'à la lumière : relance la lanterne de dalle en dalle' },
  { id: 'w09-09', name: 'La grande enclume', world: 9, slot: 9, build: buildW0909, packs: ['w09'], link: true, aurora: true, ember: true,
    everyChallenge: true,
    intro: 'Tout ce que les forges t\'ont appris : une balise avant chaque épreuve' },
  { id: 'w09-10', name: 'Le repos de Braséole', world: 9, slot: 10, build: buildW0910, packs: ['w09', 'boss9'], guardian: true, ember: true,
    intro: 'Esquive ses gestes ; quand Braséole s\'allonge, épuisée, rallume une forge avec la lanterne' },
  // Monde 9, chapitre 2 : les forges au crépuscule.
  { id: 'w09-11', name: 'Les chaudrons du soir', world: 9, chapter: 2, slot: 1, build: buildW0911, packs: ['w09'], link: true, aurora: true, ember: true,
    intro: 'Le chaudron sautillant bondit vers toi quand tu approches : écarte-toi, puis passe pendant qu\'il reprend son souffle' },
  { id: 'w09-12', name: 'Les étincelles', world: 9, chapter: 2, slot: 2, build: buildW0912, packs: ['w09'], link: true, aurora: true, ember: true,
    intro: 'L\'étincelle errante file d\'un bout à l\'autre de son couloir : baisse-toi quand elle passe' },
  { id: 'w09-13', name: 'Les roches du couchant', world: 9, chapter: 2, slot: 3, build: buildW0913, packs: ['w09'], link: true, aurora: true, ember: true },
  { id: 'w09-14', name: 'Les tapis du soir', world: 9, chapter: 2, slot: 4, build: buildW0914, packs: ['w09'], link: true, aurora: true, ember: true },
  { id: 'w09-15', name: 'Les becs du crépuscule', world: 9, chapter: 2, slot: 5, build: buildW0915, packs: ['w09'], link: true, aurora: true, ember: true },
  { id: 'w09-16', name: 'Les forges du soir', world: 9, chapter: 2, slot: 6, build: buildW0916, packs: ['w09'], link: true, aurora: true, ember: true },
  { id: 'w09-17', name: 'Les cheminées du soir', world: 9, chapter: 2, slot: 7, build: buildW0917, packs: ['w09'], link: true, aurora: true, ember: true },
  { id: 'w09-18', name: 'Les forges mêlées', world: 9, chapter: 2, slot: 8, build: buildW0918, packs: ['w09'], link: true, aurora: true, ember: true },
  { id: 'w09-19', name: 'Le dernier soir des forges', world: 9, chapter: 2, slot: 9, build: buildW0919, packs: ['w09'], link: true, aurora: true, ember: true,
    everyChallenge: true,
    intro: 'Tout ce que les forges t\'ont appris, au crépuscule : une balise avant chaque épreuve' },
  { id: 'w09-20', name: 'L\'enclume du golem', world: 9, chapter: 2, slot: 10, build: buildW0920, packs: ['w09', 'mini9'], extra: ['bg_arena_w09'], guardian: true, ember: true,
    intro: 'Quand il lève les poings, monte sur une corniche haute ; essoufflé, il ne fait plus mal : calme-le avec la lanterne' },
  // Monde 10, le sanctuaire des lanternes perdues (chapitre 1). La mémoire des lanternes est débloquée en W10-03.
  { id: 'w10-01', name: 'Le seuil du sanctuaire', world: 10, slot: 1, build: buildW1001, packs: ['w10'], link: true, aurora: true,
    intro: 'La lanterne errante patrouille sur les dalles : saute par-dessus, ou calme-la avec la lanterne' },
  { id: 'w10-02', name: 'Les ponts de lumière', world: 10, slot: 2, build: buildW1002, packs: ['w10'], link: true, aurora: true,
    intro: 'Le papillon de cendre traverse à hauteur de tête : baisse-toi quand il passe' },
  { id: 'w10-03', name: 'La mémoire des lanternes', world: 10, slot: 3, build: buildW1003, packs: ['w10'], link: true, aurora: true, memory: true,
    intro: 'Mémoire des lanternes : la lanterne rallume désormais les lanternes-souvenirs et leurs ponts de lumière' },
  { id: 'w10-04', name: 'La salle des souvenirs', world: 10, slot: 4, build: buildW1004, packs: ['w10'], link: true, aurora: true, memory: true,
    intro: 'Les dalles de mémoire se défont sous ton poids : traverse-les sans t\'arrêter' },
  { id: 'w10-05', name: 'Le voile d\'oubli', world: 10, slot: 5, build: buildW1005, packs: ['w10'], link: true, aurora: true, memory: true,
    intro: 'Le voile d\'oubli glisse au ras du sol : saute par-dessus ; les habitants de la forêt reviennent' },
  { id: 'w10-06', name: 'La salle des pendules', world: 10, slot: 6, build: buildW1006, packs: ['w10'], link: true, aurora: true, memory: true,
    intro: 'Le pendule balaie le passage : passe quand sa boule est remontée, ou baisse-toi dessous' },
  { id: 'w10-07', name: 'Les portes rondes', world: 10, slot: 7, build: buildW1007, packs: ['w10'], link: true, aurora: true, memory: true,
    intro: 'Ouvre la porte ronde avec la lanterne : la grande dalle se met en marche' },
  { id: 'w10-08', name: 'La galerie des contrées', world: 10, slot: 8, build: buildW1008, packs: ['w10'], link: true, aurora: true, memory: true,
    intro: 'Les dalles fendues de pourpre s\'effondrent : traverse-les d\'une traite' },
  { id: 'w10-09', name: 'L\'escalier des lueurs', world: 10, slot: 9, build: buildW1009, packs: ['w10'], link: true, aurora: true, memory: true,
    everyChallenge: true,
    intro: 'Tout ce que le sanctuaire t\'a appris : une balise avant chaque épreuve' },
  { id: 'w10-10', name: 'La rencontre de Lumaëlle', world: 10, slot: 10, build: buildW1010, packs: ['w10', 'boss10'], guardian: true, memory: true,
    intro: 'Esquive ses gestes ; quand Lumaëlle se pose, lasse, rallume une lanterne ancestrale avec la tienne' },
  // Monde 10, chapitre 2 : le sanctuaire la nuit.
  { id: 'w10-11', name: 'Les miroirs de la nuit', world: 10, chapter: 2, slot: 1, build: buildW1011, packs: ['w10'], link: true, aurora: true, memory: true,
    intro: 'Le miroir errant tourne sur lui-même, puis fonce vers toi : saute par-dessus' },
  { id: 'w10-12', name: 'Les lueurs égarées', world: 10, chapter: 2, slot: 2, build: buildW1012, packs: ['w10'], link: true, aurora: true, memory: true,
    intro: 'La lueur égarée file d\'un bout à l\'autre de son vol : baisse-toi quand elle passe' },
  { id: 'w10-13', name: 'Les pendules de minuit', world: 10, chapter: 2, slot: 3, build: buildW1013, packs: ['w10'], link: true, aurora: true, memory: true },
  { id: 'w10-14', name: 'Les ponts de la nuit', world: 10, chapter: 2, slot: 4, build: buildW1014, packs: ['w10'], link: true, aurora: true, memory: true },
  { id: 'w10-15', name: 'Les dalles oubliées', world: 10, chapter: 2, slot: 5, build: buildW1015, packs: ['w10'], link: true, aurora: true, memory: true },
  { id: 'w10-16', name: 'Les portes de la nuit', world: 10, chapter: 2, slot: 6, build: buildW1016, packs: ['w10'], link: true, aurora: true, memory: true },
  { id: 'w10-17', name: 'Le grand cortège', world: 10, chapter: 2, slot: 7, build: buildW1017, packs: ['w10'], link: true, aurora: true, memory: true },
  { id: 'w10-18', name: 'Les souvenirs mêlés', world: 10, chapter: 2, slot: 8, build: buildW1018, packs: ['w10'], link: true, aurora: true, memory: true },
  { id: 'w10-19', name: 'La dernière nuit du sanctuaire', world: 10, chapter: 2, slot: 9, build: buildW1019, packs: ['w10'], link: true, aurora: true, memory: true,
    everyChallenge: true,
    intro: 'Tout ce que le sanctuaire t\'a appris, la nuit : une balise avant chaque épreuve' },
  { id: 'w10-20', name: 'L\'Écho des bois', world: 10, chapter: 2, slot: 10, build: buildW1020, packs: ['w10', 'mini10'], extra: ['bg_arena_w10'], guardian: true, memory: true,
    intro: 'Quand il gratte le sol, monte sur une corniche haute ; essoufflé, il ne fait plus mal : calme-le avec la lanterne' },
];

/** La chaîne des niveaux, balises espacées par une seule règle (`checkpoints.ts`). */
/** Balises espacées (`checkpoints.ts`) ; au village, hors niveaux de gardien, cloportes-tonnelets (`lice.ts`) ; enfin,
 * aucune cabane du décor derrière un objet en bois (`houses.ts`). */
// Puis la pièce secrète du monde, dans le niveau qui en a l'entrée (`secretRoom.ts`) : ses images (lot `room`) en plus ;
// enfin, dans les mondes 4 à 9, des ennemis en plus sur les sols calmes (`foes.ts`) ; en Difficile, dans tous les mondes, toutes
// les espèces du monde et deux fois plus d'ennemis par colonne (0.93.3).
export const LEVELS: LevelInfo[] = CHAIN.map(l => ({ ...l, ...(ROOM_SITES[l.id] ? { packs: [...(l.packs ?? []), 'room' as const] } : {}), build: () => {
  // Difficile (`game/difficulty.ts`) : parcours deux fois plus long (`level/hard.ts`), deux fois moins de balises.
  const hard = isHard() && !l.guardian;
  const base = l.build();
  const long = hard && !base.boss ? doubleRoute(base, l.world) : { lv: base, col: (c: number) => c };
  const lv = spaceCheckpoints(long.lv, (l.everyChallenge ? EACH_GAP : MIN_GAP) * (hard ? HARD_GAP : 1));
  // Enfin, le cœur caché du monde (`heart.ts`), une fois tout le reste posé.
  const full = addHeart(addFoes(addRoom(clearHouses(l.world === 3 && !l.guardian ? placeLice(lv, hard) : lv), long.col), hard, long.col), long.col, hard && !base.boss);
  // Tout à la fin : les nouvelles espèces du monde prennent l'allure d'un exemplaire sur deux de leur hôte (`looks.ts`, 0.97.0).
  return l.guardian ? full : addLooks(full);
} }));

/** Les mondes, dans l'ordre. `map` : image de la carte (C06 à C11, puis C13 à C16). */
export const WORLDS = [
  { n: 1, name: 'Forêt des lucioles', map: 'map_w01' },
  { n: 2, name: 'Grottes de cristal', map: 'map_w02' },
  { n: 3, name: 'Village perché', map: 'map_w03' },
  { n: 4, name: 'Îles-nuages', map: 'map_w04' },
  { n: 5, name: 'Marais lunaire', map: 'map_w05' },
  { n: 6, name: 'Dunes chantantes', map: 'map_w06' },
  { n: 7, name: 'Cimes de givre', map: 'map_w07' },
  { n: 8, name: 'Lagune des coraux', map: 'map_w08' },
  { n: 9, name: 'Forges endormies', map: 'map_w09' },
  { n: 10, name: 'Sanctuaire des lanternes perdues', map: 'map_w10' },
] as const;

/** Ambiance des chapitres d'un monde (guide § 8.4), dans l'ordre ; les chapitres 3 à 5 sont en réserve (objectif de 200 niveaux, 2 chapitres par monde). */
export const CHAPTERS = ['Jour', 'Crépuscule'] as const;

/** Numéro du niveau dans son monde : 1 à 50 (W02-11 est le niveau 11). */
export const levelNumber = (l: LevelInfo) => ((l.chapter ?? 1) - 1) * 10 + l.slot;

/**
 * L'entraînement (training.ts) : hors de la chaîne des niveaux. Il n'est pas sur la carte, ne débloque rien et ne compte
 * pas dans les statistiques ; il se lance depuis l'accueil des nouveaux joueurs et Réglages → Jeu.
 */
export const TRAINING: LevelInfo = { id: TRAINING_ID, name: 'L’entraînement', world: 1, slot: 0, build: buildTraining };

export const isTraining = (id: string) => id === TRAINING_ID;

/**
 * Carte bonus (0.91.0, `bonus.ts`, guide § 12.64) : dix niveaux à trois étages, hors de la chaîne des 200 niveaux (ni
 * fin du jeu, ni statistiques de la chaîne) ; ils s'ouvrent quand les 200 niveaux sont finis, l'un après l'autre. Le mode
 * Difficile ne les rallonge pas : deux fois moins de balises et un tiers d'ennemis en plus, posés par `buildBonus`.
 */
export const BONUS_WORLD = 11;
export const BONUS_LEVELS: LevelInfo[] = BONUS_SPECS.map((spec, i) => ({
  id: spec.id, name: spec.name, world: BONUS_WORLD, slot: i + 1,
  packs: [...(spec.worlds ? ['w05', 'w06', 'w07', 'w08', 'w09', 'w10'] as const : ['w10'] as const), 'bx', `b${String(i + 1).padStart(2, '0')}` as Pack],
  // Voyage de Nima : ses tronçons gardent les ennemis de leur monde, donc aussi leurs nouvelles espèces (`looks.ts`).
  build: () => (spec.worlds ? addVoyageLooks(buildBonus(spec, isHard())) : buildBonus(spec, isHard())),
  // Voyage de Nima : il traverse la lagune, dont il charge les images ; ses nappes d'eau se passent dans la bulle d'air.
  ...(spec.worlds ? { bubble: true } : {}),
  intro: 'Trois étages mènent au même portail : monte dans un courant, ou descends par une trouée. Suis les panneaux !',
}));
export const isBonus = (id: string) => BONUS_LEVELS.some(l => l.id === id);

export function levelInfo(id: string): LevelInfo {
  return isTraining(id) ? TRAINING : LEVELS.find(l => l.id === id) ?? BONUS_LEVELS.find(l => l.id === id) ?? LEVELS[0];
}

/** Le niveau suivant dans la chaîne des 200 niveaux, ou dans la carte bonus. */
export function nextLevel(id: string): string | null {
  for (const list of [LEVELS, BONUS_LEVELS]) {
    const i = list.findIndex(l => l.id === id);
    if (i >= 0) return i + 1 < list.length ? list[i + 1].id : null;
  }
  return null;
}
