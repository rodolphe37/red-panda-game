// Textes de l'écran de chargement d'un niveau (première ouverture) : chaque monde a les siens, le crépuscule aussi, et
// l'arène d'un gardien dit son nom. Les étapes : images du lieu (si elles ne sont pas encore là), construction, musique.
import { isTraining, levelInfo, levelNumber } from './level';

type WorldText = { title: string; dusk: string; build: string; music: string; guardian: string; mini: string };

const WORLD: Record<number, WorldText> = {
  1: {
    title: 'La forêt s’éveille…', dusk: 'Le crépuscule descend sur la forêt…',
    build: 'Les sentiers de mousse se tracent, les lucioles s’allument dans les fougères…',
    music: 'Les oiseaux de la forêt accordent leur chant…', guardian: 'Sylvandre', mini: 'la Roncemère',
  },
  2: {
    title: 'Les cristaux s’allument…', dusk: 'Le crépuscule gagne les grottes…',
    build: 'Les galeries se creusent, les cristaux prennent leur lueur…',
    music: 'L’écho des grottes s’accorde…', guardian: 'Prismal', mini: 'le crabe-géode royal',
  },
  3: {
    title: 'Le village perché s’éveille…', dusk: 'Le soir tombe sur le village perché…',
    build: 'Les passerelles se tendent, les rouages et les poulies se mettent en place…',
    music: 'Les carillons du village s’accordent…', guardian: 'Brindacier', mini: 'le Grand Poupon-poulie',
  },
  4: {
    title: 'Les nuages se lèvent…', dusk: 'Le couchant dore les îles-nuages…',
    build: 'Les îlots de coton se posent, les courants d’air se lèvent…',
    music: 'Le vent des îles-nuages s’accorde…', guardian: 'Nimbélis', mini: 'la grande méduse de nuage',
  },
  5: {
    title: 'La lune se lève sur le marais…', dusk: 'La brume monte sur le marais lunaire…',
    build: 'Les berges de mousse se dessinent, les nénuphars s’ouvrent sur l’eau sombre…',
    music: 'Les grenouilles du marais accordent leur chant…', guardian: 'Sélunacre', mini: 'la grenouille de nacre géante',
  },
  6: {
    title: 'Le soleil se lève sur les dunes…', dusk: 'Le couchant cuivre les dunes chantantes…',
    build: 'Les dunes se dessinent, le sable chante sous le vent de l’oasis…',
    music: 'Les dunes accordent leur chant…', guardian: 'Dunaroc', mini: 'le scarabée roule-dune',
  },
  7: {
    title: 'Le jour se lève sur les cimes…', dusk: 'Le couchant rosit les cimes de givre…',
    build: 'Les pentes de neige se dessinent, les lacs gèlent sous le vent des sommets…',
    music: 'Les cimes remontent leur boîte à musique…', guardian: 'Givrelune', mini: 'le bouquetin de glace',
  },
  8: {
    title: 'Le soleil se lève sur la lagune…', dusk: 'Le couchant dore la lagune des coraux…',
    build: 'Le sable se dépose entre les coraux, la marée se retire et les coquillages s’ouvrent…',
    music: 'Les vagues de la lagune s’accordent…', guardian: 'Corallène', mini: 'le crabe-ermite géant',
  },
  9: {
    title: 'Les forges s’éveillent au pied du volcan…', dusk: 'Le couchant rougit les forges endormies…',
    build: 'Les colonnes de basalte se dressent, la braise rougeoie sous la cendre…',
    music: 'Les enclumes des forges s’accordent…', guardian: 'Braséole', mini: 'le golem de lave froide',
  },
  10: {
    title: 'Les lanternes du sanctuaire s’éveillent…', dusk: 'La nuit descend sur le sanctuaire des lanternes perdues…',
    build: 'Les dalles d’ivoire se posent sur les bassins, les ponts de lumière se souviennent…',
    music: 'Les lanternes du sanctuaire s’accordent…', guardian: 'Lumaëlle', mini: 'l’Écho des bois',
  },
};

export type EntryTexts = { title: string; level: string; images: string; build: string; music: string; ready: string };

export function entryTexts(id: string): EntryTexts {
  const info = levelInfo(id);
  const images = 'Les images de ce lieu arrivent : un instant, la première fois seulement…';
  if (isTraining(id)) {
    return {
      title: 'L’entraînement se prépare…', level: info.name, images,
      build: 'Le petit parcours se dessine : planches, fleurs et leviers…', music: 'La musique de la forêt s’accorde…',
      ready: 'Tout est prêt : à toi de jouer !',
    };
  }
  const w = WORLD[info.world] ?? WORLD[1];
  const dusk = (info.chapter ?? 1) >= 2;
  const level = `Niveau ${levelNumber(info)} · ${info.name}`;
  if (info.guardian) {
    const name = dusk ? w.mini : w.guardian;
    const cap = name.charAt(0).toUpperCase() + name.slice(1);
    return {
      title: `${cap} t’attend…`, level, images,
      build: `L’arène se prépare pour ${name}…`,
      music: 'La musique du gardien s’accorde…',
      ready: `Tout est prêt : calme ${name} avec ta lanterne !`,
    };
  }
  return { title: dusk ? w.dusk : w.title, level, images, build: w.build, music: w.music, ready: 'Tout est prêt : bonne route !' };
}
