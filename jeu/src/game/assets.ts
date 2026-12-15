// Manifeste produit par tools/slice-sprites (public/assets/manifest.json).

/** `boss`, `boss2`, `boss3`, `boss4` : chargés seulement à l'entrée de l'arène (Sylvandre, Prismal, Brindacier, Nimbélis) ; `mini1`, `mini2`,
 *  `mini3` : les mini-gardiens du chapitre 2 (Roncemère W01-20, crabe-géode royal W02-20, Grand Poupon-poulie W03-20).
 *  `pass1`, `pass2`, `pass3` : les gardiens de passage de la forêt (hulotte MG02, phalène MG03), des grottes (chauve-souris
 *  MG05, grande luciole MG06) et du village (cerf-volant MG08, araignée MG09). `w04` : tout le décor et les ennemis des
 *  îles-nuages, `w05` ceux du marais lunaire (Sélunacre : `boss5`), `w06` ceux des dunes chantantes (Dunaroc : `boss6`, scarabée roule-dune : `mini6`), `w07` ceux des cimes de givre (Givrelune : `boss7`, bouquetin de glace : `mini7`), `w08` ceux de la lagune des coraux (Corallène : `boss8`, crabe-ermite géant : `mini8`), `w09` ceux des forges endormies (Braséole : `boss9`, golem de lave froide : `mini9`), `w10` ceux du sanctuaire des lanternes perdues (Lumaëlle : `boss10`, Écho des bois : `mini10`), chargés à l'entrée de leurs niveaux. `b01` à `b10` : les images de chaque niveau bonus (carte bonus, `level/bonus.ts`) ; `bx` : celles de tous les niveaux bonus (le portail). `dom` : utilisé par l'interface React,
 *  jamais chargé par Phaser. */
export type Pack = 'boss' | 'boss2' | 'boss3' | 'boss4' | 'boss5' | 'boss6' | 'boss7' | 'boss8' | 'boss9' | 'boss10' | 'mini1' | 'mini2' | 'mini3' | 'mini4' | 'mini5' | 'mini6' | 'mini7' | 'mini8' | 'mini9' | 'mini10' | 'pass1' | 'pass2' | 'pass3' | 'w04' | 'w05' | 'w06' | 'w07' | 'w08' | 'w09' | 'w10' | 'room' | 'dom' | 'bx'
  | 'b01' | 'b02' | 'b03' | 'b04' | 'b05' | 'b06' | 'b07' | 'b08' | 'b09' | 'b10';
export type SpriteEntry = {
  file: string; frameWidth: number; frameHeight: number; frames: number; fps?: number; loop?: boolean; pack?: Pack;
  /** Position horizontale du corps dans la cellule (0 à 1) quand il n'est pas au centre. */
  ox?: number;
};
export type ImageEntry = { file: string; width: number; height: number; pack?: Pack };
export type Manifest = { sprites: Record<string, SpriteEntry>; images: Record<string, ImageEntry> };

export async function loadManifest(): Promise<Manifest> {
  const res = await fetch(import.meta.env.BASE_URL + 'assets/manifest.json');
  if (!res.ok) throw new Error('Manifeste des images introuvable : lancer « npm run assets ».');
  return res.json();
}

/** Pixels écran par unité logique : la vue fait 960 × 540 unités, le canevas 1920 × 1080. */
export const RS = 2;
export const VIEW_W = 960;
export const VIEW_H = 540;
