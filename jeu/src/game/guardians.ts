// Gardiens et mini-gardiens : nom et portrait de l'écran de fin d'une arène (`ui/Overlays.tsx`). Le contrôle des niveaux
// (`scripts/check-levels.mjs`) vérifie que chaque arène a le sien, et que son portrait existe (0.76.0 : la fin de W07-10
// montrait Sylvandre, Givrelune manquait ici).
/** Gardien de chaque monde : nom et portrait de l'écran de fin. */
/** `fem` : gardienne (« Nimbélis est apaisée »). */
export const GUARDIANS: Record<number, { name: string; portrait: string; fem?: boolean }> = {
  1: { name: 'Sylvandre', portrait: 'sylv_portrait' },
  2: { name: 'Prismal', portrait: 'prism_portrait' },
  3: { name: 'Brindacier', portrait: 'brind_portrait' },
  4: { name: 'Nimbélis', portrait: 'nimb_portrait', fem: true },
  5: { name: 'Sélunacre', portrait: 'selu_portrait' },
  6: { name: 'Dunaroc', portrait: 'duna_portrait' },
  7: { name: 'Givrelune', portrait: 'givre_portrait', fem: true },
  8: { name: 'Corallène', portrait: 'coral_portrait', fem: true },
  9: { name: 'Braséole', portrait: 'bras_portrait', fem: true },
  10: { name: 'Lumaëlle', portrait: 'luma_portrait', fem: true },
};

/** Mini-gardiens des chapitres 2 à 4 (guide § 9.2), par niveau. */
export const MINI_GUARDIANS: Record<string, { name: string; portrait: string; fem?: boolean }> = {
  'w01-20': { name: 'la Roncemère', portrait: 'mg01_portrait', fem: true },
  'w02-20': { name: 'le crabe-géode royal', portrait: 'mg04_portrait' },
  'w03-20': { name: 'le Grand Poupon-poulie', portrait: 'mg07_portrait' },
  'w04-20': { name: 'la grande méduse de nuage', portrait: 'mg10_portrait', fem: true },
  'w05-20': { name: 'la grenouille de nacre géante', portrait: 'mg13_portrait', fem: true },
  'w06-20': { name: 'le scarabée roule-dune', portrait: 'mg16_portrait' },
  'w07-20': { name: 'le bouquetin de glace', portrait: 'mg19_portrait' },
  'w08-20': { name: 'le crabe-ermite géant', portrait: 'mg22_portrait' },
  'w09-20': { name: 'le golem de lave froide', portrait: 'mg25_portrait' },
  'w10-20': { name: 'l\'Écho des bois', portrait: 'mg28_portrait' },
};
