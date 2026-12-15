// Carnet des rencontres (Réglages → Aventure, bouton feuille de la carte) : les ennemis et les gardiens de chaque monde,
// leur image et la façon de les passer. Un ennemi y entre dès qu'il est passé à l'écran (`markFoeSeen`), ou si le niveau
// où il apparaît pour la première fois est déjà terminé (parties commencées avant le carnet) ; un gardien, une fois apaisé.
// La consigne écrite en jeu la première fois qu'on croise un ennemi est la même phrase (`foeTip`).
import { getSave } from './save';

/** Une image d'une planche : `frames` images sur une rangée, on montre la `frame`-ième ; `w` × `h` : taille d'une image. */
export type BestiaryPic = { file: string; frames: number; frame: number; w: number; h: number };

export type BestiaryEntry = {
  /** `kind` de l'ennemi dans `LevelScene`, ou identifiant du gardien. */
  id: string;
  name: string;
  world: number;
  chapter: 1 | 2;
  guardian?: boolean;
  /** Gardien de passage (`scenes/Warden.ts`) : il entre au carnet comme un ennemi, dès qu'il est passé à l'écran. */
  warden?: boolean;
  /** Ennemi : premier niveau où il apparaît. Gardien : son niveau. */
  level: string;
  pic: BestiaryPic;
  /** Ce qu'il fait et comment le passer, sans son nom (le jeu écrit « Nom : consigne »). */
  tip: string;
};

const foe = (file: string, frames: number, w: number, h: number, frame = 0): BestiaryPic => ({ file: 'characters/enemies/' + file, frames, frame, w, h });
const portrait = (file: string, w = 420, h = 420): BestiaryPic => ({ file: 'shared/ui/' + file, frames: 1, frame: 0, w, h });

export const BESTIARY: readonly BestiaryEntry[] = [
  // Monde 1, forêt des lucioles.
  { id: 'roncebulle', name: 'Roncebulle', world: 1, chapter: 1, level: 'w01-01', pic: foe('roncebulle_roll', 8, 192, 192),
    tip: 'elle roule sur son chemin et se ramasse avant de te heurter ; saute par-dessus, ou calme-la avec la lanterne' },
  { id: 'branchotin', name: 'Branchotin', world: 1, chapter: 1, level: 'w01-02', pic: foe('branchotin', 10, 180, 160, 4),
    tip: 'ses feuilles frémissent, puis il fonce droit devant ; saute par-dessus, ou calme-le avec la lanterne' },
  { id: 'snail', name: 'Escargot de mousse', world: 1, chapter: 1, level: 'w01-03', pic: foe('snail', 8, 216, 184),
    tip: 'il rampe lentement ; saute sur son dos (ou Lanterne) : il rentre dans sa coquille, qui te fait rebondir très haut' },
  { id: 'sylvandre', name: 'Sylvandre', world: 1, chapter: 1, guardian: true, level: 'w01-10', pic: portrait('sylv_portrait', 454, 420),
    tip: 'il annonce chaque geste, frappe, puis reprend son souffle : rallume alors un relais avec la lanterne. Trois relais, et il retrouve son calme' },
  { id: 'hog', name: 'Hérisson-bogues', world: 1, chapter: 2, level: 'w01-11', pic: foe('hog_idle', 4, 220, 180),
    tip: 'en boule, il fonce droit devant ; saute par-dessus, ou calme-le avec la lanterne' },
  { id: 'crow', name: 'Corbeau-brindilles', world: 1, chapter: 2, level: 'w01-11', pic: foe('crow_idle', 4, 220, 190),
    tip: 'passé sous sa souche, il pique là où tu es ; ne t\'arrête pas, ou calme-le avec la lanterne' },
  { id: 'mg02', name: 'Hulotte des averses', world: 1, chapter: 2, warden: true, level: 'w01-15', pic: portrait('mg02_portrait'),
    tip: 'elle garde une clairière fermée par un voile ; écarte-toi de la marque de son piqué, et quand elle se pose, fatiguée, calme-la avec la lanterne' },
  { id: 'mg03', name: 'Phalène des fougères', world: 1, chapter: 2, warden: true, level: 'w01-17', pic: portrait('mg03_portrait'),
    tip: 'elle garde une clairière fermée par un voile ; écarte-toi de la marque de son piqué, et quand elle se pose, fatiguée, calme-la avec la lanterne' },
  { id: 'roncemere', name: 'La Roncemère', world: 1, chapter: 2, guardian: true, level: 'w01-20', pic: portrait('mg01_portrait', 425, 420),
    tip: 'elle roule d\'un mur à l\'autre : esquive-la sur les branches hautes ; étourdie contre le mur, calme-la avec la lanterne. Deux fois, et elle s\'apaise' },
  // Monde 2, grottes de cristal.
  { id: 'eclatillon', name: 'Éclatillon', world: 2, chapter: 1, level: 'w02-01', pic: foe('eclat_idle', 4, 200, 176),
    tip: 'ses élytres s\'allument quand il te voit, puis il bondit vers toi ; écarte-toi, ou calme-le avec la lanterne' },
  { id: 'crab', name: 'Crabe-géode', world: 2, chapter: 1, level: 'w02-02', pic: foe('crab_idle', 4, 240, 200),
    tip: 'il pince de côté, passe quand il se repose, ou calme-le avec la lanterne' },
  { id: 'top', name: 'Toupie de quartz', world: 2, chapter: 1, level: 'w02-04', pic: foe('top_idle', 4, 200, 220),
    tip: 'elle suit ses balises, passe quand elle s\'éloigne ou saute par-dessus' },
  { id: 'shade', name: 'Luciole d\'ombre', world: 2, chapter: 1, level: 'w02-06', pic: foe('shade_idle', 4, 240, 210),
    tip: 'elle traverse son couloir d\'un trait, baisse-toi ou roule dessous' },
  { id: 'prismal', name: 'Prismal', world: 2, chapter: 1, guardian: true, level: 'w02-10', pic: portrait('prism_portrait', 381, 420),
    tip: 'coup de queue, chute de stalactites, roulade : esquive, puis fais résonner un prisme pendant qu\'il reprend son souffle. Trois prismes, et son cœur se rallume' },
  { id: 'slug', name: 'Limace-cristal', world: 2, chapter: 2, level: 'w02-11', pic: foe('slug_idle', 4, 220, 180),
    tip: 'elle se ramasse puis s\'étire d\'un coup ; saute par-dessus, ou endors-la avec la lanterne' },
  { id: 'mole', name: 'Taupe de géode', world: 2, chapter: 2, level: 'w02-11', pic: foe('mole_idle', 4, 264, 190),
    tip: 'sous le sol, ses cristaux filent devant toi ; quand la terre tremble, arrête-toi : elle surgit là, saute par-dessus ou passe quand elle replonge' },
  { id: 'mg05', name: 'Chauve-souris de quartz', world: 2, chapter: 2, warden: true, level: 'w02-15', pic: portrait('mg05_portrait', 630, 420),
    tip: 'elle garde une salle fermée par un voile ; écarte-toi de la marque de son piqué, et quand elle se pose, fatiguée, calme-la avec la lanterne' },
  { id: 'mg06', name: 'Grande luciole d\'ombre', world: 2, chapter: 2, warden: true, level: 'w02-17', pic: portrait('mg06_portrait'),
    tip: 'elle garde une salle fermée par un voile et la traverse d\'un trait à hauteur de tête ; baisse-toi, et quand elle se pose, fatiguée, calme-la avec la lanterne' },
  { id: 'royalcrab', name: 'Le crabe-géode royal', world: 2, chapter: 2, guardian: true, level: 'w02-20', pic: portrait('mg04_portrait', 414, 420),
    tip: 'saute ses vagues de cristaux, écarte-toi de la marque de son bond ; essoufflé, fais résonner un prisme. Deux prismes, et il s\'apaise' },
  // Monde 3, village perché.
  { id: 'beetle', name: 'Scarabée de cuivre', world: 3, chapter: 1, level: 'w03-01', pic: foe('beetle_idle', 4, 200, 150),
    tip: 'il file d\'un bout à l\'autre ; saute par-dessus, ou calme-le avec la lanterne' },
  { id: 'puppet', name: 'Poupon-poulie', world: 3, chapter: 1, level: 'w03-02', pic: foe('poupon_idle', 4, 260, 270),
    tip: 'il descend puis remonte en rythme ; passe dessous quand il est en haut, ou calme-le avec la lanterne' },
  { id: 'paperbird', name: 'Oiseau de papier', world: 3, chapter: 1, level: 'w03-03', pic: foe('paperbird_idle', 4, 200, 170),
    tip: 'il fait la navette ; baisse-toi ou saute quand il passe, ou calme-le avec la lanterne' },
  { id: 'windbag', name: 'Ballotin de vent', world: 3, chapter: 1, level: 'w03-03', pic: foe('windbag_idle', 4, 200, 190),
    tip: 'son souffle repousse ; saute par-dessus quand il se repose, ou calme-le avec la lanterne' },
  { id: 'louse', name: 'Cloporte-tonnelet', world: 3, chapter: 1, level: 'w03-01', pic: foe('louse_walk', 6, 180, 150),
    tip: 'il trottine sur les passerelles ; saute sur son dos (ou Lanterne) : il se roule en tonneau, qui te fait rebondir très haut' },
  { id: 'brindacier', name: 'Brindacier', world: 3, chapter: 1, guardian: true, level: 'w03-10', pic: portrait('brind_portrait', 429, 420),
    tip: 'écarte-toi de la marque de son piqué, accroupis-toi contre sa rafale ; à terre, relance un rouage avec la lanterne. Trois rouages, et son cœur se rallume' },
  { id: 'squirrel', name: 'Écureuil à ressort', world: 3, chapter: 2, level: 'w03-11', pic: foe('squirrel_idle', 4, 230, 190),
    tip: 'il bondit sur place ; passe dessous quand il est en l\'air, ou calme-le avec la lanterne' },
  { id: 'spider', name: 'Araignée de laiton', world: 3, chapter: 2, level: 'w03-11', pic: foe('spider_idle', 4, 220, 190),
    tip: 'elle descend sur qui s\'arrête sous elle ; passe sans t\'arrêter, ou calme-la avec la lanterne' },
  { id: 'mg08', name: 'Cerf-volant d\'orage', world: 3, chapter: 2, warden: true, level: 'w03-15', pic: portrait('mg08_portrait', 384, 420),
    tip: 'il garde un palier fermé par un voile ; écarte-toi de la marque de son piqué, et quand il se pose, fatigué, calme-le avec la lanterne' },
  { id: 'mg09', name: 'Araignée tisseuse', world: 3, chapter: 2, warden: true, level: 'w03-17', pic: portrait('mg09_portrait', 747, 420),
    tip: 'elle garde un palier fermé par un voile et bondit là où tu es ; écarte-toi de sa marque, et quand elle se pose, fatiguée, calme-la avec la lanterne' },
  { id: 'grandpoupon', name: 'Le Grand Poupon-poulie', world: 3, chapter: 2, guardian: true, level: 'w03-20', pic: portrait('mg07_portrait', 310, 420),
    tip: 'écarte-toi de sa marque, baisse-toi sous ses bras ; ses cordes emmêlées, calme-le avec la lanterne. Deux fois, et il s\'apaise' },
  // Monde 4, îles-nuages.
  { id: 'medusa', name: 'Méduse de nuage', world: 4, chapter: 1, level: 'w04-01', pic: foe('medusa_idle', 4, 220, 190),
    tip: 'elle flotte, puis descend doucement sur qui s\'arrête sous elle ; passe sans t\'arrêter, ou calme-la avec la lanterne' },
  { id: 'skyfish', name: 'Poisson-volant céleste', world: 4, chapter: 1, level: 'w04-02', pic: foe('skyfish_idle', 4, 200, 170),
    tip: 'il nage d\'un bout à l\'autre de son courant, à hauteur de tête ; baisse-toi quand il passe, ou calme-le avec la lanterne' },
  { id: 'plume', name: 'Plumette d\'orage', world: 4, chapter: 1, level: 'w04-03', pic: foe('plume_idle', 4, 200, 190),
    tip: 'elle se gonfle, puis souffle ; accroupis-toi contre son souffle, saute par-dessus quand elle se repose, ou calme-la avec la lanterne' },
  { id: 'whirl', name: 'Tourbillon de coton', world: 4, chapter: 1, level: 'w04-05', pic: foe('whirl_idle', 4, 240, 200),
    tip: 'il tourne plus vite, puis fonce d\'une impulsion ; laisse-le foncer dans le vide et saute par-dessus pendant qu\'il s\'essouffle, ou calme-le avec la lanterne' },
  { id: 'nimbelis', name: 'Nimbélis', world: 4, chapter: 1, guardian: true, level: 'w04-10', pic: portrait('nimb_portrait', 559, 420),
    tip: 'écarte-toi de la marque de son piqué, saute ses boules de nuage, accroupis-toi contre son tourbillon ; quand elle se repose, calme un courant sauvage avec la lanterne. Trois courants, et ses aurores se rallument' },
  { id: 'sheep', name: 'Mouton-nuage', world: 4, chapter: 2, level: 'w04-11', pic: foe('sheep_idle', 4, 220, 180),
    tip: 'il broute, puis baisse la tête et fonce droit devant jusqu\'au bout de son îlot ; saute par-dessus, ou calme-le avec la lanterne' },
  { id: 'kite', name: 'Cerf-volant vivant', world: 4, chapter: 2, level: 'w04-12', pic: foe('kite_idle', 4, 220, 230),
    tip: 'il plane au-dessus du chemin et pique là où il t\'a vu ; ne t\'arrête pas sous lui, ou calme-le avec la lanterne' },
  { id: 'medusaqueen', name: 'La grande méduse de nuage', world: 4, chapter: 2, guardian: true, level: 'w04-20', pic: portrait('mg10_portrait', 387, 420),
    tip: 'elle flotte au-dessus de toi et presse son chapeau : écarte-toi de la marque où sa pluie va tomber ; épuisée, elle descend : calme-la avec la lanterne, deux fois' },
  // Monde 5, marais lunaire.
  { id: 'frog', name: 'Grenouille de nacre', world: 5, chapter: 1, level: 'w05-01', pic: foe('frog_idle', 4, 200, 176),
    tip: 'elle se ramasse quand tu approches, puis bondit en arc vers toi ; écarte-toi, passe après son bond, ou calme-la avec la lanterne' },
  { id: 'reed', name: 'Roseau marcheur', world: 5, chapter: 1, level: 'w05-02', pic: foe('reed_idle', 4, 200, 210),
    tip: 'il patrouille sur la berge d\'un bout à l\'autre ; saute par-dessus, ou calme-le avec la lanterne' },
  { id: 'moth', name: 'Mite lunaire', world: 5, chapter: 1, level: 'w05-03', pic: foe('moth_idle', 4, 240, 210),
    tip: 'posée au bout de son couloir, elle frémit puis le traverse d\'un trait ; baisse-toi ou roule dessous, ou calme-la avec la lanterne' },
  { id: 'angler', name: 'Lueur des profondeurs', world: 5, chapter: 1, level: 'w05-05', pic: foe('angler_idle', 4, 264, 190),
    tip: 'seul son lumignon dépasse de la vase et file devant toi ; quand il tremble, arrête-toi : elle émerge là, saute par-dessus ou passe quand elle replonge' },
  { id: 'selunacre', name: 'Sélunacre', world: 5, chapter: 1, guardian: true, level: 'w05-10', pic: portrait('selu_portrait', 454, 420),
    tip: 'saute la vague de son plongeon et l\'ombre qui rampe vers toi ; quand elle reprend son souffle, allume une lanterne de pierre avec la lumière lunaire. Cinq lanternes, et sa source revit' },
  // Marais lunaire, chapitre 2 (crépuscule).
  { id: 'dragonfly', name: 'Libellule d\'argent', world: 5, chapter: 2, level: 'w05-11', pic: foe('dragonfly_idle', 4, 220, 230),
    tip: 'elle vole sur place au-dessus du chemin, recule pour prendre son élan et file là où elle t\'a vu ; ne t\'arrête pas sous elle, ou calme-la avec la lanterne' },
  { id: 'turtle', name: 'Tortue de vase', world: 5, chapter: 2, level: 'w05-12', pic: foe('turtle_walk', 3, 270, 216),
    tip: 'elle marche lentement sur la berge ; saute-lui dessus : elle rentre dans sa carapace, qui te fait rebondir très haut' },
  { id: 'giantfrog', name: 'La grenouille de nacre géante', world: 5, chapter: 2, guardian: true, level: 'w05-20', pic: portrait('mg13_portrait', 440, 420),
    tip: 'elle gonfle ses joues et bondit sur la marque : écarte-toi, puis saute les ondes de sa retombée ; essoufflée, elle s\'assied : calme-la avec la lanterne, deux fois' },
  // Monde 6, dunes chantantes.
  { id: 'scorpion', name: 'Scorpion de grès', world: 6, chapter: 1, level: 'w06-01', pic: foe('scorpion_idle', 4, 330, 270),
    tip: 'il lève la queue, puis fonce droit devant jusqu\'au bout de son chemin ; saute par-dessus quand il s\'arrête, ou calme-le avec la lanterne' },
  { id: 'snake', name: 'Serpent des sables', world: 6, chapter: 1, level: 'w06-02', pic: foe('snake_idle', 4, 396, 285),
    tip: 'sous le sable, il file sortir devant toi ; ne t\'approche pas, il se jetterait sur toi : passe pendant qu\'il replonge, ou calme-le avec la lanterne' },
  { id: 'jerboa', name: 'Gerboise-ressort', world: 6, chapter: 1, level: 'w06-04', pic: foe('jerboa_idle', 4, 300, 264),
    tip: 'elle se ramasse quand tu approches, puis bondit en arc vers toi ; écarte-toi, passe après son bond, ou calme-la avec la lanterne' },
  { id: 'cactus', name: 'Cactus-grelot', world: 6, chapter: 1, level: 'w06-06', pic: foe('cactus_idle', 4, 360, 300),
    tip: 'il roule sur le sable, tourne plus vite, puis fonce d\'une impulsion ; saute par-dessus pendant qu\'il reprend son souffle, ou calme-le avec la lanterne' },
  { id: 'dunaroc', name: 'Dunaroc', world: 6, chapter: 1, guardian: true, level: 'w06-10', pic: portrait('duna_portrait', 420, 420),
    tip: 'saute l\'onde de son coup de patte, écarte-toi de la marque du rocher, place-toi entre ses tourbillons ; quand il s\'affaisse, rends l\'eau à un puits avec la lanterne. Trois puits, et son oasis reverdit' },
  // Dunes chantantes, chapitre 2 (crépuscule).
  { id: 'lizard', name: 'Lézard-mirage', world: 6, chapter: 2, level: 'w06-11', pic: foe('lizard_idle', 4, 300, 225),
    tip: 'il miroite comme un mirage et patrouille sur le sable d\'un bout à l\'autre ; saute par-dessus, ou calme-le avec la lanterne' },
  { id: 'jar', name: 'Cruche vivante', world: 6, chapter: 2, level: 'w06-12', pic: foe('jar_idle', 4, 330, 270),
    tip: 'elle s\'éveille, penche, puis roule droit devant jusqu\'au bout de son chemin ; saute par-dessus quand elle s\'arrête, ou calme-la avec la lanterne' },
  { id: 'scarab', name: 'Le scarabée roule-dune', world: 6, chapter: 2, guardian: true, level: 'w06-20', pic: portrait('mg16_portrait', 555, 420),
    tip: 'il gratte le sable, puis pousse sa boule d\'un mur à l\'autre : monte sur une corniche haute ; essoufflé, calme-le avec la lanterne, deux fois' },
  // Monde 7, cimes de givre.
  { id: 'penguin', name: 'Pingouin-luge', world: 7, chapter: 1, level: 'w07-01', pic: foe('penguin_idle', 4, 330, 270),
    tip: 'il se penche, puis file à plat ventre droit devant jusqu\'au bout de son chemin ; saute par-dessus quand il s\'arrête, ou calme-le avec la lanterne' },
  { id: 'stoat', name: 'Hermine des congères', world: 7, chapter: 1, level: 'w07-02', pic: foe('stoat_idle', 4, 396, 285),
    tip: 'sous la neige, seules ses oreilles dépassent et filent sortir devant toi ; ne t\'approche pas, elle se jetterait sur toi : passe pendant qu\'elle replonge, ou calme-la avec la lanterne' },
  { id: 'icicle', name: 'Glaçon ailé', world: 7, chapter: 1, level: 'w07-04', pic: foe('icicle_idle', 4, 220, 190),
    tip: 'il plane au-dessus du chemin et pique droit vers le bas ; passe sous lui sans ralentir, ou calme-le avec la lanterne' },
  { id: 'snowball', name: 'Boule de neige', world: 7, chapter: 1, level: 'w07-06', pic: foe('snowball_idle', 4, 360, 320),
    tip: 'elle roule sur la neige, tourne plus vite, puis fonce d\'une impulsion ; saute par-dessus pendant qu\'elle reprend son souffle, ou calme-la avec la lanterne' },
  { id: 'givrelune', name: 'Givrelune', world: 7, chapter: 1, guardian: true, level: 'w07-10', pic: portrait('givre_portrait', 344, 420),
    tip: 'saute la vague de neige de sa rafale, écarte-toi de la marque du bloc de glace, place-toi entre ses tourbillons ; quand elle se tasse, dégèle un nid avec la chaleur de la lanterne. Trois nids, et elle s\'apaise' },
  // Cimes de givre, chapitre 2 (crépuscule).
  { id: 'pup', name: 'Phoque de givre', world: 7, chapter: 2, level: 'w07-11', pic: foe('pup_idle', 4, 300, 225),
    tip: 'il rampe sur la neige d\'un bout à l\'autre ; saute par-dessus, ou calme-le avec la lanterne' },
  { id: 'flake', name: 'Flocon tournoyant', world: 7, chapter: 2, level: 'w07-12', pic: foe('flake_idle', 4, 240, 210),
    tip: 'il traverse son couloir d\'un trait, à hauteur de tête, en tournant ; accroupis-toi (Bas), ou calme-le avec la lanterne' },
  { id: 'ibex', name: 'Le bouquetin de glace', world: 7, chapter: 2, guardian: true, level: 'w07-20', pic: portrait('mg19_portrait', 355, 420),
    tip: 'il racle la neige, puis charge d\'un mur à l\'autre : monte sur une corniche haute ; essoufflé, calme-le avec la lanterne, deux fois' },
  // Monde 8, lagune des coraux.
  { id: 'hermit', name: 'Bernard-l\'ermite', world: 8, chapter: 1, level: 'w08-01', pic: foe('hermit_idle', 4, 220, 160),
    tip: 'il marche sur le sable d\'un bout à l\'autre ; saute sur lui : il rentre dans sa coquille, qui te fait rebondir bien plus haut qu\'un saut' },
  { id: 'urchin', name: 'Oursin roulant', world: 8, chapter: 1, level: 'w08-02', pic: foe('urchin_idle', 4, 330, 280),
    tip: 'il se hérisse, puis roule droit devant jusqu\'au bout de son chemin ; saute par-dessus quand il s\'arrête, ou calme-le avec la lanterne' },
  { id: 'anemone', name: 'Anémone claqueuse', world: 8, chapter: 1, level: 'w08-03', pic: foe('anemone_idle', 4, 300, 280),
    tip: 'elle tremble quand tu approches, puis se referme d\'un coup en bouton ; saute par-dessus pendant qu\'elle reste fermée, ou calme-la avec la lanterne' },
  { id: 'puffer', name: 'Poisson-globe', world: 8, chapter: 1, level: 'w08-04', pic: foe('puffer_idle', 4, 380, 310),
    tip: 'il flotte au ras du sable, se gonfle, puis bondit trois fois tout rond ; passe dessous pendant qu\'il est en l\'air, ou calme-le avec la lanterne' },
  { id: 'gull', name: 'Mouette de corail', world: 8, chapter: 2, level: 'w08-11', pic: foe('gull_idle', 4, 220, 190),
    tip: 'perchée sur son pilier de coquilles, elle pique là où tu es quand tu passes dessous ; ne t\'arrête pas, ou calme-la avec la lanterne' },
  { id: 'shrimp', name: 'Crevette sauteuse', world: 8, chapter: 2, level: 'w08-12', pic: foe('shrimp_idle', 4, 200, 176),
    tip: 'elle se ramasse quand tu approches, puis bondit en arc vers toi ; écarte-toi, passe après son bond, ou calme-la avec la lanterne' },
  { id: 'hermitcrab', name: 'Le crabe-ermite géant', world: 8, chapter: 2, guardian: true, level: 'w08-20', pic: portrait('mg22_portrait', 400, 420),
    tip: 'il lève ses pinces, frappe le sable et traverse l\'arène : monte sur une corniche haute (resté au sol, saute la vague) ; essoufflé, calme-le avec la lanterne, deux fois' },
  { id: 'coralene', name: 'Corallène', world: 8, chapter: 1, guardian: true, level: 'w08-10', pic: portrait('coral_portrait', 211, 420),
    tip: 'saute la vague de sa marée, écarte-toi de la marque de ses bulles, place-toi entre ses tourbillons de courant ; quand elle se penche, épuisée, rallume un corail avec la lanterne. Trois coraux, et elle s\'apaise' },
  // Monde 9, forges endormies.
  { id: 'lavasnail', name: 'Escargot de lave', world: 9, chapter: 1, level: 'w09-01', pic: foe('lavasnail_idle', 4, 220, 160),
    tip: 'il rampe lentement, sa coquille veinée de braise ; saute sur lui : il rentre dans sa coquille, qui te fait rebondir bien plus haut qu\'un saut' },
  { id: 'soot', name: 'Boule de suie', world: 9, chapter: 1, level: 'w09-02', pic: foe('soot_idle', 4, 240, 210),
    tip: 'elle traverse son couloir d\'un trait, à hauteur de tête, en battant des ailes ; accroupis-toi (Bas), ou calme-la avec la lanterne' },
  { id: 'hammer', name: 'Marteau-pilon', world: 9, chapter: 1, level: 'w09-03', pic: foe('hammer_idle', 4, 300, 280),
    tip: 'il se lève quand tu approches, puis frappe le sol d\'un coup, sur place ; saute par-dessus pendant qu\'il reste écrasé, ou calme-le avec la lanterne' },
  { id: 'ant', name: 'Fourmi de cuivre', world: 9, chapter: 1, level: 'w09-05', pic: foe('ant_idle', 4, 300, 225),
    tip: 'elle patrouille vite d\'un bout à l\'autre de son chemin ; saute par-dessus, ou calme-la avec la lanterne' },
  { id: 'cauldron', name: 'Chaudron sautillant', world: 9, chapter: 2, level: 'w09-11', pic: foe('cauldron_idle', 4, 200, 176),
    tip: 'il se ramasse quand tu approches, puis bondit en arc vers toi ; écarte-toi, passe après son bond, ou calme-le avec la lanterne' },
  { id: 'spark', name: 'Étincelle errante', world: 9, chapter: 2, level: 'w09-12', pic: foe('spark_idle', 4, 200, 170),
    tip: 'elle file d\'un bout à l\'autre de son vol, à hauteur de tête, puis se pose un moment ; accroupis-toi (Bas) quand elle passe, ou calme-la avec la lanterne' },
  { id: 'braseole', name: 'Braséole', world: 9, chapter: 1, guardian: true, level: 'w09-10', pic: portrait('bras_portrait', 476, 420),
    tip: 'saute la roche qu\'elle crache, écarte-toi de la braise qui tombe, place-toi entre ses geysers ; quand elle se couche, épuisée, rallume une forge avec la lanterne. Trois forges, et elle s\'apaise' },
  { id: 'golem', name: 'Le golem de lave froide', world: 9, chapter: 2, guardian: true, level: 'w09-20', pic: portrait('mg25_portrait', 427, 420),
    tip: 'il lève les poings, frappe le sol et traverse l\'arène : monte sur une corniche haute (resté au sol, saute l\'onde) ; essoufflé, calme-le avec la lanterne, deux fois' },
  { id: 'lantern', name: 'Lanterne errante', world: 10, chapter: 1, level: 'w10-01', pic: foe('lantern_idle', 4, 300, 225),
    tip: 'elle patrouille d\'un bout à l\'autre de son chemin en se balançant ; saute par-dessus, ou calme-la avec la lanterne' },
  { id: 'ashmoth', name: 'Papillon de cendre', world: 10, chapter: 1, level: 'w10-02', pic: foe('ashmoth_idle', 4, 240, 210),
    tip: 'il traverse son couloir d\'un trait, à hauteur de tête ; accroupis-toi (Bas), ou calme-le avec la lanterne' },
  { id: 'statue', name: 'Statuette éveillée', world: 10, chapter: 1, level: 'w10-04', pic: foe('statue_idle', 4, 200, 176),
    tip: 'elle se ramasse quand tu approches, puis bondit vers toi ; écarte-toi, passe après son bond, ou calme-la avec la lanterne' },
  { id: 'shroud', name: 'Voile d\'oubli', world: 10, chapter: 1, level: 'w10-05', pic: foe('shroud_idle', 4, 220, 180),
    tip: 'il se ramasse quand tu approches, puis glisse au ras du sol droit devant lui ; saute par-dessus, ou calme-le avec la lanterne' },
  { id: 'lumaelle', name: 'Lumaëlle', world: 10, chapter: 1, guardian: true, level: 'w10-10', pic: portrait('luma_portrait', 315, 420),
    tip: 'saute son ruban de lumière, écarte-toi de la lanterne qui tombe, place-toi entre ses colonnes ; quand elle se pose, lasse, rallume une lanterne ancestrale avec la tienne. Trois lueurs rendues, et elle s\'apaise' },
  { id: 'glass', name: 'Miroir errant', world: 10, chapter: 2, level: 'w10-11', pic: foe('glass_idle', 4, 240, 200),
    tip: 'il dérive, tourne sur lui-même, puis fonce vers toi ; saute par-dessus quand il fonce, ou calme-le avec la lanterne' },
  { id: 'wisp', name: 'Lueur égarée', world: 10, chapter: 2, level: 'w10-12', pic: foe('wisp_idle', 4, 200, 170),
    tip: 'elle file d\'un bout à l\'autre de son vol, à hauteur de tête, puis se pose un moment ; accroupis-toi (Bas) quand elle passe, ou calme-la avec la lanterne' },
  { id: 'woodecho', name: 'L\'Écho des bois', world: 10, chapter: 2, guardian: true, level: 'w10-20', pic: portrait('mg28_portrait', 342, 420),
    tip: 'il gratte le sol, puis bondit d\'un mur à l\'autre : monte sur une corniche haute ; essoufflé, calme-le avec la lanterne, deux fois' },
  // Carte bonus (0.91.0, `level/bonus.ts`) : les ennemis de chaque thème, rhabillage d'un marcheur, d'un volant ou d'un
  // sauteur ; ils entrent au carnet sous leur nom (`look`) dès qu'ils sont passés à l'écran.
  { id: 'book', name: 'Livre battant', world: 11, chapter: 1, level: 'bonus-01', pic: foe('book_idle', 4, 260, 170),
    tip: 'il bat des pages et fait la navette ; baisse-toi ou saute quand il passe, ou calme-le avec la lanterne' },
  { id: 'mouse', name: 'Souris bouquineuse', world: 11, chapter: 1, level: 'bonus-01', pic: foe('mouse_idle', 4, 260, 150),
    tip: 'elle trotte d\'un bout à l\'autre de son étagère ; saute par-dessus, ou calme-la avec la lanterne' },
  { id: 'pea', name: 'Petit pois sauteur', world: 11, chapter: 1, level: 'bonus-02', pic: foe('pea_idle', 4, 260, 176),
    tip: 'il se ramasse quand il te voit, puis bondit vers toi ; écarte-toi, ou calme-le avec la lanterne' },
  { id: 'teapot', name: 'Théière trottinante', world: 11, chapter: 1, level: 'bonus-02', pic: foe('teapot_idle', 4, 260, 150),
    tip: 'elle trottine d\'un bout à l\'autre du plan de travail ; saute par-dessus, ou calme-la avec la lanterne' },
  { id: 'dustsheep', name: 'Mouton de poussière', world: 11, chapter: 1, level: 'bonus-03', pic: foe('dustsheep_idle', 4, 260, 150),
    tip: 'il roule d\'un bout à l\'autre sous les meubles ; saute par-dessus, ou calme-le avec la lanterne' },
  { id: 'spintop', name: 'Toupie à rubans', world: 11, chapter: 1, level: 'bonus-03', pic: foe('spintop_idle', 4, 260, 150),
    tip: 'elle file en tournant d\'un bout à l\'autre ; saute par-dessus, ou calme-la avec la lanterne' },
  { id: 'suitcase', name: 'Valise trotteuse', world: 11, chapter: 1, level: 'bonus-04', pic: foe('suitcase_idle', 4, 260, 150),
    tip: 'elle trotte d\'un bout à l\'autre du quai ; saute par-dessus, ou calme-la avec la lanterne' },
  { id: 'owl', name: 'Chouette contrôleuse', world: 11, chapter: 1, level: 'bonus-04', pic: foe('owl_idle', 4, 260, 170),
    tip: 'elle fait la navette au-dessus des wagons ; baisse-toi ou saute quand elle passe, ou calme-la avec la lanterne' },
  { id: 'salmon', name: 'Saumon sauteur', world: 11, chapter: 1, level: 'bonus-05', pic: foe('salmon_idle', 4, 260, 176),
    tip: 'il se ramasse quand il te voit, puis bondit vers toi ; écarte-toi, ou calme-le avec la lanterne' },
  { id: 'kingfisher', name: 'Martin-pêcheur', world: 11, chapter: 1, level: 'bonus-05', pic: foe('kingfisher_idle', 4, 260, 170),
    tip: 'il fait la navette au ras des rapides ; baisse-toi ou saute quand il passe, ou calme-le avec la lanterne' },
  { id: 'umbrellafrog', name: 'Grenouille à ombrelle', world: 11, chapter: 1, level: 'bonus-06', pic: foe('umbrellafrog_idle', 4, 260, 176),
    tip: 'elle se ramasse quand elle te voit, puis bondit vers toi ; écarte-toi, ou calme-la avec la lanterne' },
  { id: 'raccoon', name: 'Raton chapardeur', world: 11, chapter: 1, level: 'bonus-06', pic: foe('raccoon_idle', 4, 260, 150),
    tip: 'il file d\'un étal à l\'autre ; saute par-dessus, ou calme-le avec la lanterne' },
  { id: 'caterpillar', name: 'Chenille arpenteuse', world: 11, chapter: 1, level: 'bonus-07', pic: foe('caterpillar_idle', 4, 260, 150),
    tip: 'elle arpente sa branche d\'un bout à l\'autre ; saute par-dessus, ou calme-la avec la lanterne' },
  { id: 'ladybug', name: 'Coccinelle volante', world: 11, chapter: 1, level: 'bonus-07', pic: foe('ladybug_idle', 4, 260, 170),
    tip: 'elle fait la navette entre les feuilles ; baisse-toi ou saute quand elle passe, ou calme-la avec la lanterne' },
  { id: 'meteor', name: 'Météorite roulante', world: 11, chapter: 1, level: 'bonus-08', pic: foe('meteor_idle', 4, 260, 150),
    tip: 'elle roule d\'un bout à l\'autre de la terrasse ; saute par-dessus, ou calme-la avec la lanterne' },
  { id: 'planet', name: 'Planète-bulle', world: 11, chapter: 1, level: 'bonus-08', pic: foe('planet_idle', 4, 260, 170),
    tip: 'elle fait la navette dans le ciel de l\'observatoire ; baisse-toi ou saute quand elle passe, ou calme-la avec la lanterne' },
  { id: 'shadowcrow', name: 'Corbeau d’ombre', world: 11, chapter: 1, level: 'bonus-09', pic: foe('shadowcrow_idle', 4, 260, 198),
    tip: 'il fait la navette devant l\'écran ; baisse-toi ou saute quand il passe, ou calme-le avec la lanterne' },
  { id: 'shadowhog', name: 'Hérisson d’ombre', world: 11, chapter: 1, level: 'bonus-09', pic: foe('shadowhog_idle', 4, 260, 170),
    tip: 'il file d\'un bout à l\'autre de la scène ; saute par-dessus, ou calme-le avec la lanterne' },
];

const BY_ID = new Map(BESTIARY.map(b => [b.id, b]));

/** La consigne écrite en jeu pour cet ennemi : « Nom : ce qu'il fait ». */
export function foeTip(id: string): string {
  const b = BY_ID.get(id);
  return b ? `${b.name} : ${b.tip}` : '';
}

/** L'ennemi est dans le carnet (croisé) ; le gardien, apaisé. */
export function inBestiary(b: BestiaryEntry): boolean {
  const save = getSave();
  if (save.levels[b.level]?.done) return true;
  return !b.guardian && (save.seen?.includes(b.id) ?? false);
}
