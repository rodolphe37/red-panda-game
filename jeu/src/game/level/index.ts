// Registre des niveaux jouables. L'ordre est celui du déblocage.
import type { Pack } from '../assets';
import type { LevelData } from './types';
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
import { buildTraining, TRAINING_ID } from './training';

export { TRAINING_ID };

export type LevelInfo = {
  id: string;
  name: string;
  /** Monde : 1 forêt, 2 grottes de cristal, 3 village perché. */
  world: number;
  /** Emplacement sur la carte de son monde : 1 à 10. */
  slot: number;
  build: () => LevelData;
  /** Images à charger en plus du tronc commun. */
  packs?: Pack[];
  guardian?: boolean;
  /** Planés disponibles dans le niveau (rendus à chaque réapparition). Absent : illimité, à partir de W01-06. */
  glides?: number;
  /** Lien des sentiers (débloqué en W03-04) : l'onde de la lanterne actionne aussi les leviers à portée. */
  link?: boolean;
  /** Consigne écrite au départ, tant que le panda n'a pas fait dix tuiles (ce que le niveau apporte de nouveau). */
  intro?: string;
};

export const LEVELS: LevelInfo[] = [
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
    intro: 'Tout ce que la forêt t\'a appris, à la suite : une balise à chaque épreuve' },
  { id: 'w01-10', name: 'Le sanctuaire de Sylvandre', world: 1, slot: 10, build: buildW0110, packs: ['boss'], guardian: true },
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
  { id: 'w03-01', name: 'Les passerelles du matin', world: 3, slot: 1, build: buildW0301 },
  { id: 'w03-02', name: 'Les ateliers du vent', world: 3, slot: 2, build: buildW0302,
    intro: 'Actionne les leviers : les poulies mettent plateformes et nacelles en marche' },
  { id: 'w03-03', name: 'Le marché suspendu', world: 3, slot: 3, build: buildW0303,
    intro: 'Les nacelles du marché roulent seules ; en haut ou en bas, choisis ton chemin' },
  { id: 'w03-04', name: 'La tour des relais', world: 3, slot: 4, build: buildW0304, link: true,
    intro: 'Lien des sentiers : l\'onde de la lanterne actionne désormais les leviers à distance' },
  { id: 'w03-05', name: 'Les plateformes de l\'horloger', world: 3, slot: 5, build: buildW0305, link: true,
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
];

/** Les mondes, dans l'ordre. `map` : image de la carte (C06 à C11). */
export const WORLDS = [
  { n: 1, name: 'Forêt des lucioles', map: 'map_w01' },
  { n: 2, name: 'Grottes de cristal', map: 'map_w02' },
  { n: 3, name: 'Village perché', map: 'map_w03' },
  // Mondes 4 à 6 : leurs cartes (C09 à C11) sont prêtes, leurs niveaux pas encore.
  { n: 4, name: 'Îles-nuages', map: 'map_w04' },
  { n: 5, name: 'Marais lunaire', map: 'map_w05' },
  { n: 6, name: 'Dunes chantantes', map: 'map_w06' },
] as const;

/**
 * L'entraînement (training.ts) : hors de la chaîne des niveaux. Il n'est pas sur la carte, ne débloque rien et ne compte
 * pas dans les statistiques ; il se lance depuis l'accueil des nouveaux joueurs et Réglages → Jeu.
 */
export const TRAINING: LevelInfo = { id: TRAINING_ID, name: 'L’entraînement', world: 1, slot: 0, build: buildTraining };

export const isTraining = (id: string) => id === TRAINING_ID;

export function levelInfo(id: string): LevelInfo { return isTraining(id) ? TRAINING : LEVELS.find(l => l.id === id) ?? LEVELS[0]; }

export function nextLevel(id: string): string | null {
  const i = LEVELS.findIndex(l => l.id === id);
  return i >= 0 && i + 1 < LEVELS.length ? LEVELS[i + 1].id : null;
}
