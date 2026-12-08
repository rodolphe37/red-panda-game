import type * as Phaser from 'phaser';

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/** [clé, planche, images, images par seconde, en boucle]. Les poses pilotées par la physique sont choisies image par image. */
const ANIMS: [string, string, number[], number, boolean][] = [
  ['panda_idle', 'panda_idle', range(0, 5), 6, true],
  ['panda_walk', 'panda_walk', range(0, 7), 10, true],
  ['panda_run', 'panda_run', range(0, 7), 14, true],
  ['panda_glide', 'panda_glide', range(0, 5), 10, true],
  ['panda_climb', 'panda_climb', range(0, 5), 9, true],
  ['panda_push', 'panda_push', range(0, 2), 8, true],
  ['panda_land', 'panda_land', [1, 2, 3], 22, false],
  ['panda_lantern', 'panda_lantern', range(0, 5), 14, false],
  ['panda_hurt', 'panda_hurt', range(0, 3), 10, false],
  ['panda_respawn', 'panda_respawn', range(0, 3), 7, false],
  ['panda_victory', 'panda_victory', range(0, 7), 9, true],
  ['panda_party', 'panda_party', range(0, 7), 9, true],

  ['firefly_fly', 'firefly', range(0, 5), 10, true],
  ['gold_fly', 'firefly', range(6, 11), 10, true],
  ['fragment_spin', 'fragment', range(0, 5), 8, true],
  ['checkpoint_light', 'checkpoint', [1, 2, 3], 8, false],
  ['checkpoint_lit', 'checkpoint', range(3, 8), 9, true],
  ['portal_open', 'portal_loop', [0, 1, 2], 6, false],
  ['portal_idle', 'portal_loop', range(3, 11), 9, true],
  ['flower_bounce', 'flower', [1, 2, 4, 0], 18, false],
  ['roncebulle_roll', 'roncebulle_roll', range(0, 7), 10, true],
  ['roncebulle_warn', 'roncebulle_react', [0, 1, 2, 3, 4], 9, false],
  ['roncebulle_shelter', 'roncebulle_react', [5, 6, 7], 8, false],
  ['branchotin_warn', 'branchotin', [0, 1, 2, 3, 2, 3], 9, false],
  ['branchotin_walk', 'branchotin', range(4, 9), 10, true],
  ['eclat_idle', 'eclat_idle', range(0, 3), 5, true],
  ['prism_wake', 'prism', range(0, 5), 12, false],
  ['eclat_shelter', 'eclat_shelter', range(0, 3), 8, false],
  ['snail_crawl', 'snail', range(0, 3), 5, true],
  ['snail_hide', 'snail', [4, 5, 6], 9, false],

  ['chest_open', 'chest', range(0, 7), 10, false],
  ['fragile_break', 'fragile', [2, 3, 4, 5], 11, false],
  ['lumi_on', 'lumi_on', range(0, 5), 14, false],
  ['lumi_off', 'lumi_off', range(0, 3), 8, false],
  ['env_bird', 'env_bird', range(0, 3), 9, true],
  ['env_butterfly', 'env_butterfly', range(0, 3), 9, true],
  ['env_squirrel', 'env_squirrel', [0, 0, 0, 1, 0, 0, 2, 3, 2, 0], 4, true],

  ['fx_glide', 'fx_glide', range(0, 3), 10, true],
  ['fx_slide', 'fx_slide', range(0, 3), 12, false],
  ['fx_portal', 'fx_portal', range(0, 7), 12, false],
  ['fx_secret', 'fx_secret', range(0, 5), 11, false],
  ['fx_boom', 'fx_boom', range(0, 7), 16, false],
  ['fx_calm', 'fx_calm', range(0, 6), 10, false],
  ['fx_restore', 'fx_restore', range(0, 6), 9, false],
  ['fx_chest', 'fx_chest', range(0, 5), 11, false],
  ['fx_shelter', 'fx_shelter', range(0, 3), 7, false],

  ['sylv_walk', 'sylv_walk', range(0, 7), 7, true],
  ['sylv_warn', 'sylv_warn', range(0, 3), 7, false],
  ['sylv_strike', 'sylv_strike', range(0, 5), 8, false],
  ['sylv_sweep', 'sylv_sweep', range(0, 5), 8, false],
  ['sylv_shake', 'sylv_shake', range(0, 5), 7, false],
  ['sylv_recover', 'sylv_recover', range(0, 3), 6, false],
  ['sylv_rise', 'sylv_recover', [3, 2, 1, 0], 9, false],
  ['sylv_appease', 'sylv_appease', range(0, 5), 4, false],
  ['prism_idle', 'prism_idle', range(0, 5), 5, true],
  ['prism_walk', 'prism_walk', range(0, 7), 8, true],
  ['prism_warn', 'prism_warn', range(0, 3), 6, false],
  ['prism_tail', 'prism_tail', range(0, 5), 8, false],
  ['prism_slam', 'prism_slam', range(0, 4), 8, false],
  ['prism_curl', 'prism_slam', [1, 2], 10, false],
  ['prism_roll', 'prism_roll', range(0, 3), 12, true],
  ['prism_uncurl', 'prism_slam', [3, 4], 9, false],
  ['prism_recover', 'prism_recover', [0, 1, 2, 3, 2, 1], 4, true],
  ['prism_rise', 'prism_slam', [2, 3, 4], 9, false],
  ['prism_appease', 'prism_appease', range(0, 5), 4, false],

  ['brind_idle', 'brind_idle', range(0, 5), 5, true],
  ['brind_fly', 'brind_fly', range(0, 7), 11, true],
  ['brind_warn', 'brind_warn', range(0, 3), 6, false],
  ['brind_gust', 'brind_gust', range(0, 5), 7, false],
  ['brind_throw', 'brind_throw', range(0, 5), 9, false],
  ['brind_recover', 'brind_recover', [0, 1, 2, 3, 2, 1], 4, true],
  ['brind_appease', 'brind_appease', range(0, 5), 4, false],
];

/** Crée les animations dont la planche est chargée. Rappelée après le chargement d'un lot (gardien). */
export function ensureAnims(scene: Phaser.Scene) {
  for (const [key, sheet, frames, fps, loop] of ANIMS) {
    if (scene.anims.exists(key) || !scene.textures.exists(sheet)) continue;
    scene.anims.create({ key, frames: frames.map(frame => ({ key: sheet, frame })), frameRate: fps, repeat: loop ? -1 : 0 });
  }
}
