# Monde 5 — Marais lunaire : toutes les demandes qui restent, dans l'ordre

**Version 3 des prompts — 11 décembre 2026** · Fichier de travail compagnon de `prompts-chatgpt.md` (v2.29) et du guide (§ 12.29). Il remplace, pour le monde 5, les « Version 2 » de `prompts-chatgpt.md` : chaque prompt ci-dessous est **complet, préambule compris**, à coller tel quel.

**Monde 5 terminé le 11 décembre 2026 : les 35 demandes sont faites et validées (guide § 12.30, § 12.31 et § 12.39), plus rien à générer.**

**Fait et validé, ne pas redemander :** tout le décor du chapitre 1 (W05-01 à W05-07, W05-12, les quatre couches de W05-13, l'avant-plan W05-14), le bloc cassable W05-18 (1) et la carte C10. Le décor du chapitre 2 est une teinte de crépuscule faite par le jeu : rien à générer.

## Marche à suivre

1. **Une nouvelle conversation par demande**, dans l'ordre des numéros. Une image ratée se redemande dans une nouvelle conversation, jamais en discutant dans la même.
2. **Choisir le format** indiqué (sélecteur de format de ChatGPT) **avant** d'envoyer : un format différent change le nombre de dessins.
3. **Joindre seulement les images listées, dans l'ordre** : le prompt les appelle « Image 1 », « Image 2 » et dit à quoi sert chacune. Elles sont toutes dans `prompts-reference/` (et dans `prompts-reference.zip`).
4. **Coller le bloc entier**, préambule compris, sans le résumer ni le traduire.
5. **Une image presque bonne** (un seul détail faux) : outil de sélection de ChatGPT, entourer la zone, écrire « Change only this area: … ». Pour tout le reste, nouvelle conversation.
6. **Ne pas demander d'autres versions** dans la conversation d'une image réussie : elles reviennent hors fiche (lotus violets, lucioles, lanternes allumées, lune dorée : X71, X72, X74, X79 à X82).
7. **Refuser une image « assemblée par programme »** : si ChatGPT annonce une « méthode hybride », du code ou une image « vérifiée pixel par pixel », il a collé la référence et dessiné le reste par script (fissures en traits plats, trou en forme noire, X83). Nouvelle conversation, même prompt.
8. Déposer les résultats dans `assets-10-12/W05/` ; une demande dont la colonne « Joindre » cite une référence marquée *n'existe pas encore* attend le tri de la demande précédente (la vue de profil d'un ennemi, le concept d'un gardien).

## Comment ces prompts sont écrits (et pourquoi)

- **Préambule court en tête** : il annonce une planche de production, pas une illustration. Un préambule long de règles générales ne sert à rien : le générateur ne relit pas son image.
- **Format, nombre et disposition dans la première ligne**, redits dans « FINAL CHECK » à la fin : le milieu d'un long prompt compte moins.
- **Le rôle de chaque image jointe** (« copy ONLY its colour palette ») : sans cela, il mélange tout ce qu'on lui joint, d'où les planches hors fiche et le panorama complet.
- **Le sujet décrit en positif**, puis une seule ligne « DO NOT INCLUDE » : citer « lotus » ou « lucioles » au milieu de la description les fait dessiner.
- **Une seule référence de style d'ennemi** (R-ENNEMI-2) au lieu de deux : la planche de l'escargot R-ENNEMI-1 garde des signes dessinés qu'il recopie.
- **Fond** : vraie transparence pour les objets et les personnages (le voile presque transparent qu'il laisse parfois se coupe proprement au tri) ; noir pur pour la lumière (FX23). Pas de fond vert à détourer : le vert d'eau du marais partirait avec.
- **Les planches de deux objets différents sont séparées** (P18 et P19) : au-delà de six à huit dessins ou de deux sujets, il en perd ou en fusionne.

## Chapitre 1 (W05-01 à W05-10)

### 01 · W05-18 (2) — Bloc du passage secret · ✅ FAIT ET VALIDÉ (11 déc. 2026, W05-18_bloc-passage-secret_3_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-BLOC-MARAIS__W05-01_bloc-de-remplissage_seul.png` — le bloc de remplissage du kit, à reprendre tel quel (le bloc secret doit se cacher dans le terrain)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** trois dessins peints, pas collés par programme (X83 : fissures en traits plats, trou en forme noire collée) ; le 1 identique au bloc de remplissage du kit (pas au bloc cassable, X84) ; fissures du 2 discrètes mais lisibles à la taille d’une tuile ; passage du 3 peint en profondeur ; aucune lune, aucun croissant, aucune fleur, aucune mousse ni lierre. Si ChatGPT annonce une « méthode hybride » ou du code, refuser et redemander.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. One single row of exactly THREE drawings, same size and same position in each cell, cells well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the exact block to draw: the square ground fill block of the world, dark damp blue-grey earth in rounded lumps with dark olive-green patches, pale silvery roots and small pearl stones. Copy its shape, its size, its materials and its colours exactly. Paint all three drawings with the image generator, in one and the same soft painted 3D rendering: do not paste Image 1 and do not edit it with code.
SUBJECT: the same block in three states, seen strictly from the side. Drawing 1, normal: identical to Image 1, so that it hides among the ground blocks; nothing on it catches the eye. Drawing 2, hint: identical to drawing 1, except that the thin cracks around its pearl stones glow with a faint warm amber light, as if a light were shining behind them: thin painted cracks, soft and integrated in the earth, still readable when the block is shown small; the light stays inside the cracks. Drawing 3, open: the same block with a rounded passage dug through its middle, as tall as two thirds of the block: inside, a short tunnel of the same dark earth, painted in depth (walls lit from the top left, darker toward the back), its rim made of broken earth and roots; a few earth clods and pearl pebbles pushed aside on its edges. The passage is part of the painting, never a flat black shape.
STYLE AND COLOURS: exactly the dark earth, roots and pearl stones of Image 1, soft 3D rendering, light from the top left.
DO NOT INCLUDE: moss, ivy, vines, leaves, flowers, lotus, moon, crescent, stars, runes, gold, violet, purple, pink, bright blue, glow outside the block, fireflies, stone bricks, a doorway with steps, text, letters, numbers, logo.
FINAL CHECK: three drawings in one row; drawing 1 matches Image 1; transparent background.
```

### 02 · EN17-A — Grenouille de nacre, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, obtenue par l’utilisateur : EN17-A_grenouille-nacre_face-profil-attente-apaisement_10_v3.png ; peau gris-vert pâle à taches bleues au lieu du blanc nacré, gardée : la description des prompts suivants est alignée sur elle)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-MARAIS__W05-01_terrain-marais-lunaire_6_v2.png` — couleurs et matières du monde seulement
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; peau gris-vert pâle à taches bleues (comme R-GRENOUILLE), sans rose ni violet, yeux sur le dessus de la tête, aucune queue ni dent ; lignes 2 et 3 toutes de profil. Au tri, découper la vue de profil seule : elle devient **R-GRENOUILLE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (night blue, water green, silver, pearl); draw none of its pieces.
CHARACTER: the Pearl Frog: a small, plump frog made of matte felted wool (not glossy, not plastic, not rubber): pale grey-sage skin with round soft-blue spots on its back and legs, a pale water-green belly and throat; two big round eyes on top of its head like two full moons (pale cream irises, a small dark night-blue pupil, a white highlight); soft brow ridges above them; a small closed mouth, a wide gentle line; four legs, each foot with three short round-tipped toes. It has no tail, no ears, no teeth and no clothes. Its look is wary and a little mischievous, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, sitting: 1 at rest; 2 throat slightly puffed; 3 at rest; 4 a slow blink, eyes half closed. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open; 2 eyes half closed; 3 eyes closed; 4 eyes closed with a small smile. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: lily pad, water, splash, dust, glow, halo, motion lines, symbols, pink, violet, purple, rainbow colours, amber, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 03 · EN17-B — Grenouille de nacre, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN17-B_grenouille-nacre_saut_6_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-GRENOUILLE__EN17_grenouille-nacre_profil-seul.png` — vue de profil seule de EN17-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** six dessins de profil sur une ligne, même personnage que la planche A.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Pearl Frog: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Pearl Frog: a small, plump frog made of matte felted wool (not glossy, not plastic, not rubber): pale grey-sage skin with round soft-blue spots on its back and legs, a pale water-green belly and throat; two big round eyes on top of its head like two full moons (pale cream irises, a small dark night-blue pupil, a white highlight); soft brow ridges above them; a small closed mouth, a wide gentle line; four legs, each foot with three short round-tipped toes. It has no tail, no ears, no teeth and no clothes.
LAYOUT: all six in strict side view facing right, a telegraphed jump to the right, all six drawn at the same height in their cells (the game moves it up and down): 1 sitting, eyes on the target ahead; 2 crouching low, hind legs folded, body squashed (the warning); 3 take-off, hind legs pushing, body stretching up and forward; 4 in the air, body stretched, hind legs straight back, front legs forward; 5 coming down, front legs reaching forward and down; 6 landing, crouched, body slightly squashed. Eyes open in all six, never frowning.
DO NOT INCLUDE: lily pad, water, splash, dust, glow, halo, motion lines, symbols, pink, violet, purple, rainbow colours, amber, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 04 · EN18-A — Mite lunaire, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN18-A_mite-lunaire_face-profil-attente-apaisement_10_v3_voile-a-couper.png)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-MARAIS__W05-01_terrain-marais-lunaire_6_v2.png` — couleurs et matières du monde seulement
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; quatre ailes mates en croissant vues à plat (jamais de profil en trait), aucune lueur autour. Au tri, découper la vue de profil seule : elle devient **R-MITE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, floating at the same height, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (night blue, water green, silver, pearl); draw none of its pieces.
CHARACTER: the Moon Moth: a small moth made of matte felted wool and soft fuzz (not glossy, not plastic): a round, fluffy silver-grey body with a fluffy pale collar, two big round dark night-blue eyes with white highlights, a tiny mouth, two feathery pale-silver antennae; exactly four matte wings that do not glow: two large upper wings each shaped like a crescent moon, pale silver with a soft water-green edge, and two small rounded lower wings in pale grey-blue; six tiny legs tucked under the body. It has no stinger, no tail and no arms. In every side view the near upper wing is raised above its back and seen flat, its whole crescent shape visible, never edge-on. Its look is curious and a little mischievous, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, hovering in place: 1 upper wings raised high; 2 wings halfway down; 3 wings at their lowest; 4 wings halfway up. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open, wings slowing; 2 eyes half closed, wings folding down; 3 eyes closed, wings folded down along its body; 4 eyes closed with a small smile, wings folded. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: glow or halo around the wings or antennae, dust, motion lines, symbols, ground, pink, violet, purple, amber, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 05 · EN18-B — Mite lunaire, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN18-B_mite-lunaire_vol_6_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-MITE__EN18_mite-lunaire_profil-seul.png` — vue de profil seule de EN18-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** six dessins de profil sur une ligne, même personnage que la planche A.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Moon Moth: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Moon Moth: a small moth made of matte felted wool and soft fuzz (not glossy, not plastic): a round, fluffy silver-grey body with a fluffy pale collar, two big round dark night-blue eyes with white highlights, a tiny mouth, two feathery pale-silver antennae; exactly four matte wings that do not glow: two large upper wings each shaped like a crescent moon, pale silver with a soft water-green edge, and two small rounded lower wings in pale grey-blue; six tiny legs tucked under the body. It has no stinger, no tail and no arms. In every side view the near upper wing is raised above its back and seen flat, its whole crescent shape visible, never edge-on.
LAYOUT: all six in strict side view facing right, a looping flight, all six at the same height, the near upper wing always seen flat with its whole crescent visible: 1 upper wings fully raised; 2 wings coming down; 3 wings level with the body; 4 wings at their lowest, body a little higher; 5 wings coming up; 6 wings almost fully raised, body a little lower. Eyes open in all six.
DO NOT INCLUDE: glow or halo around the wings or antennae, dust, motion lines, symbols, ground, pink, violet, purple, amber, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 06 · EN19-A — Roseau marcheur, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN19-A_roseau-marcheur_face-profil-attente-apaisement_10_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-MARAIS__W05-01_terrain-marais-lunaire_6_v2.png` — couleurs et matières du monde seulement
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; deux jambes seulement, aucun bras, pas de massette sur la tête. Au tri, découper la vue de profil seule : elle devient **R-ROSEAU**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (night blue, water green, silver, pearl); draw none of its pieces.
CHARACTER: the Reed Walker: a tall, thin creature made of a bundle of reeds and rushes, matte and felted (not glossy, not plastic): its body is a bundle of straight sage-green and pale water-green reed stalks, tied at the waist by a braided band of pale straw-coloured rush; three long reed leaves sprout from the top of the bundle and bend backward; a face on the upper part of the bundle with two big round dark night-blue eyes with white highlights and a small mouth; exactly two very long, thin reed legs, each with one small knobbly knee, and two small flat feet like tufts of roots. It has no arms, no hands, no hat, no flowers and no cattail head. Its look is serious and a little grumpy, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, standing, its body and its three top leaves swaying gently: 1 upright; 2 leaning slightly forward; 3 upright; 4 leaning slightly back. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open, standing; 2 eyes half closed, knees bending; 3 eyes closed, sitting down, long legs folded; 4 sitting, eyes closed, a small smile. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: water, dust, glow, halo, motion lines, symbols, pink, violet, purple, amber, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 07 · EN19-B — Roseau marcheur, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN19-B_roseau-marcheur_marche_6_v3_decouper-par-forme.png : dessins 1-2 et 4-5 se chevauchent en largeur sans se toucher, découper par forme)
- **Joindre, dans cet ordre :**
  1. `R-ROSEAU__EN19_roseau-marcheur_profil-seul.png` — vue de profil seule de EN19-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** six dessins de profil sur une ligne, même personnage que la planche A.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Reed Walker: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Reed Walker: a tall, thin creature made of a bundle of reeds and rushes, matte and felted (not glossy, not plastic): its body is a bundle of straight sage-green and pale water-green reed stalks, tied at the waist by a braided band of pale straw-coloured rush; three long reed leaves sprout from the top of the bundle and bend backward; a face on the upper part of the bundle with two big round dark night-blue eyes with white highlights and a small mouth; exactly two very long, thin reed legs, each with one small knobbly knee, and two small flat feet like tufts of roots. It has no arms, no hands, no hat, no flowers and no cattail head.
LAYOUT: all six in strict side view facing right, a slow patrol walk to the right, on the same invisible ground line: 1 near leg forward, heel down, far leg stretched back; 2 near leg flat under the body, far leg lifting; 3 far leg passing forward, body at its highest; 4 far leg forward, heel down, near leg stretched back; 5 far leg flat under the body, near leg lifting; 6 near leg passing forward, body at its highest. The three top leaves sway a little with each step; eyes open, never frowning.
DO NOT INCLUDE: water, dust, glow, halo, motion lines, symbols, pink, violet, purple, amber, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 08 · EN20-A — Lueur des profondeurs, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN20-A_lueur-profondeurs_face-profil-attente-apaisement_10_v3_voile-a-couper.png ; dessin 10 bouche triste au lieu du sourire)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-MARAIS__W05-01_terrain-marais-lunaire_6_v2.png` — couleurs et matières du monde seulement
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; lumière argentée dans le bouton seulement (ni jaune ni halo), aucune eau ni bulle. Au tri, découper la vue de profil seule : elle devient **R-LUEUR**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, floating at the same height, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (night blue, water green, silver, pearl); draw none of its pieces.
CHARACTER: the Deep Glow: a small, shy water creature made of matte felted wool (not glossy, not plastic, not slimy): a plump round body shaped like a big tadpole, deep night blue on top and soft water green underneath, a short fan-shaped tail fin and two small rounded side fins in pale water green; two big round shy eyes, dark night-blue with white highlights, eyebrows slanting up toward the middle; a tiny closed mouth; on top of its head, one short thin curved stalk ending in one small round bud of pale silver light, the light staying inside the bud. It has no legs, no arms, no spikes, no teeth and no big mouth. It is shy, never scary. It swims: do not draw any water.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, swimming in place: 1 tail fin up, stalk leaning back; 2 tail fin level, stalk upright; 3 tail fin down, stalk leaning forward; 4 tail fin level, stalk upright. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open, bud lit; 2 eyes half closed, bud dimmer; 3 eyes closed, bud dim pale grey; 4 eyes closed with a small smile, bud unlit pale grey. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: water, bubbles, glow or halo around the body or the bud, motion lines, symbols, yellow light, pink, violet, purple, amber, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 09 · EN20-B — Lueur des profondeurs, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN20-B_lueur-profondeurs_nage_6_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-LUEUR__EN20_lueur-profondeurs_profil-seul.png` — vue de profil seule de EN20-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** six dessins de profil sur une ligne, même personnage que la planche A.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Deep Glow: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Deep Glow: a small, shy water creature made of matte felted wool (not glossy, not plastic, not slimy): a plump round body shaped like a big tadpole, deep night blue on top and soft water green underneath, a short fan-shaped tail fin and two small rounded side fins in pale water green; two big round shy eyes, dark night-blue with white highlights, eyebrows slanting up toward the middle; a tiny closed mouth; on top of its head, one short thin curved stalk ending in one small round bud of pale silver light, the light staying inside the bud. It has no legs, no arms, no spikes, no teeth and no big mouth.
LAYOUT: all six in strict side view facing right, a swimming loop to the right, all six at the same height, the light bud swinging on its stalk like a pendulum: 1 tail fin up, stalk leaning far back; 2 tail fin level, stalk slightly back; 3 tail fin down, stalk slightly forward; 4 tail fin level, stalk leaning far forward; 5 tail fin up, stalk slightly forward; 6 tail fin level, stalk slightly back. The bud is lit pale silver in all six, the light staying inside it; eyes open, shy, never frowning.
DO NOT INCLUDE: water, bubbles, glow or halo around the body or the bud, motion lines, symbols, yellow light, pink, violet, purple, amber, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 10 · PL22 — Panda qui lève sa lanterne · ✅ FAIT ET VALIDÉ (11 déc. 2026, 2e essai, PL22_leve-lanterne_6_v3_src.png ; lanterne à hauteur des lunettes plutôt qu’au-dessus des oreilles ; 1er essai X85)
- **Joindre, dans cet ordre :**
  1. `R-PANDA__REF01_M09_profils_droite_gauche.png` — le héros exact
  2. `R-PROFIL__REF06_profil-strict_course.png` — la vue de profil strict
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** une seule lanterne par dessin (rien à la sacoche quand il la tient), aucune lueur dessinée, tous de profil.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly SIX drawings, 3 columns by 2 rows, same size, feet on the same invisible ground line, well apart. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the hero of the game, a small red panda plush: keep this character EXACTLY (fur colours, cream face markings, brown goggles with teal lenses on his forehead, green scarf with a small yellow leaf, cream tunic with a brown belt, brown satchel, striped red-and-cream tail, soft plush 3D rendering, ONE small lantern hanging from his satchel). Image 2 shows his strict side view: copy only that angle and those proportions. Do not reuse the layout of either image.
CHARACTER: the red panda raises his lantern above his head with both paws, all six drawings in strict side view facing right.
LAYOUT: 1 standing, he reaches back with both paws and unhooks the lantern from his satchel; 2 he holds the lantern in both paws in front of his chest, looking at it; 3 he lifts it high above his head with both paws, both arms stretched straight up, the whole lantern higher than the tips of his ears, eyes closed, concentrating; 4 the same pose, arms straight up, the lantern still above his ears, eyes closed, a calm little smile, feet steady; 5 he lowers it back to his chest, eyes open; 6 he hooks it back on his satchel and stands as in drawing 1. Exactly ONE lantern in every drawing: while it is in his paws, nothing hangs from the satchel. Its small warm light stays inside its glass.
DO NOT INCLUDE: moonlight, rays, halo, sparkles, glow around the lantern or the panda, a second lantern, front view, three-quarter view, back view, text, letters, numbers, logo.
FINAL CHECK: six drawings, all facing right, one lantern in each; transparent background.
```

### 11 · FX23 — Lumière lunaire · ✅ FAIT ET VALIDÉ (11 déc. 2026, FX23_lumiere-lunaire_6_v3_fond-noir.png ; plus vert que l’argent demandé, teinte à régler dans le jeu)
- **Joindre, dans cet ordre :**
  1. `R-FX__FX01-FX10_collecte-luciole-balise_12_v2_fond-noir.png` — douceur de la lumière seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** fond noir pur, six anneaux au centre toujours sombre, aucun disque plein, aucune étoile ni éclat, aucune couleur chaude.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX cells of the same size, well apart, the effect centred at the same place in each cell. Plain pure black background (#000000), no gradient.
ATTACHED IMAGES: Image 1 shows light effects from the same game on black: copy ONLY the softness of their light; do not copy its drawings.
SUBJECT: moonlight spreading in a soft ring, pale silver with a faint water-green tint. 1 a small soft ring of light, about a sixth of the cell width; 2 the ring wider, still soft; 3 wider, with a second, fainter ring inside it; 4 almost the full width of the cell, at its brightest; 5 full width, thinner and fainter; 6 almost faded, only a faint thin ring left. The centre of the ring stays dark in every drawing.
DO NOT INCLUDE: filled disc, flash, rays, stars, sparkles, particles, crescent shapes, character, amber, yellow, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: six rings in one row on pure black, the centre dark in all six.
```

### 12 · O24 — Miroir lunaire · ✅ FAIT ET VALIDÉ (11 déc. 2026, O24_miroir-lunaire_3_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-MARAIS__W05-01_terrain-marais-lunaire_6_v2.png` — couleurs et matières du monde seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** miroir vu de face (jamais en tranche), trois états, lumière dans la surface seulement.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly THREE drawings of the same object, same size and same place in each cell, well apart. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the terrain of the world: copy ONLY its materials, its colours and its scale (pearl stone, silver, night blue); draw none of its pieces.
SUBJECT: a round mirror facing the viewer (front view, never edge-on), held by a chiselled silver stand on a small base of pearl stone, about one and a half terrain tiles tall. 1 off: its surface dull grey; 2 one faint pale reflection crossing its surface; 3 active: a soft silver light inside the surface only.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cold, quiet night marsh painted only in night blue, water green, silver and pale pearl.
DO NOT INCLUDE: beam, rays, glow outside the mirror, character, water, gold, amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three drawings in one row, the mirror seen from the front in all three; transparent background.
```

### 13 · P18 — Nénuphar mobile · ✅ FAIT ET VALIDÉ (11 déc. 2026, P18_nenuphar-mobile_4_v3_voile-a-couper.png)
- **Joindre, dans cet ordre :**
  1. `R-MARAIS__W05-01_terrain-marais-lunaire_6_v2.png` — couleurs et matières du monde seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** quatre dessins, la feuille et son bouton seulement, aucune eau, bouton fermé et pâle (pas de fleur violette).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly FOUR drawings of the same object, same size and same place in each cell, well apart, strict side view. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the terrain of the world: copy ONLY its materials, its colours and its scale (one tile = the height of its ground strip); draw none of its pieces.
SUBJECT: a large flat water-lily pad about three tiles wide, a thick water-green leaf with a perfectly flat top, with one small closed pale-cream bud on it, floating and bobbing gently: 1 level; 2 slightly tilted to the left; 3 level and a little lower; 4 slightly tilted to the right. Only the pad and the bud.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cold, quiet night marsh painted only in night blue, water green, silver and pale pearl.
DO NOT INCLUDE: water, ripples, open flower, lotus, violet, purple, pink, fireflies, glow, character, text, letters, numbers, logo.
FINAL CHECK: four drawings in one row of the same pad; transparent background.
```

### 14 · P19 — Ombre bloquante · ✅ FAIT ET VALIDÉ (11 déc. 2026, P19_ombre-bloquante_3_v3_voile-a-couper.png)
- **Joindre, dans cet ordre :**
  1. `R-MARAIS__W05-01_terrain-marais-lunaire_6_v2.png` — couleurs et matières du monde seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois dessins de même contour, bleu ardoise (jamais violet), voile à couper au tri.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly THREE drawings, same outline and same size, well apart. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the terrain of the world: copy ONLY its colours and its scale (one tile = the height of its ground strip); draw none of its pieces.
SUBJECT: a tall blocking curtain of dark slate-blue shadow with a soft outline, two tiles tall and one tile wide, standing upright: 1 closed and dense, almost opaque; 2 revealed: thinner, a pale silver light passing through its middle; 3 dissipated: only a few faint wisps left.
STYLE AND COLOURS: soft painted shadow in dark slate blue and night blue.
DO NOT INCLUDE: violet, purple, pink, amber, face, eyes, character, ground, glow around it, text, letters, numbers, logo.
FINAL CHECK: three drawings in one row, slate blue, same outline; transparent background.
```

### 15 · W05-15 — Arène de Sélunacre (fond) · ✅ FAIT ET VALIDÉ (11 déc. 2026, W05-15_arene-selunacre_v3.png ; saules plus verts qu’argentés)
- **Joindre, dans cet ordre :**
  1. `R-MARAIS-FOND__W05-13_couche3-mid-far_v2_voile-coupe.png` — style peint et couleurs du fond seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** image opaque, cinq socles vides, tiers bas sombre et uni, aucune lanterne ni lueur, aucun violet.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9, fully opaque, painted background of a guardian arena.
ATTACHED IMAGES: Image 1 is a background layer of the same world: copy ONLY its soft painted style and its colours; do not copy its shapes.
SUBJECT: a clearing of calm, still water under a night sky with one pale moon. In the centre, a dried-up spring: a round basin of pearl stone, empty, dull and a little cracked. Around it, exactly FIVE empty stone lantern pedestals in a wide arc: two on the left, one in the centre behind the spring, two on the right, all bare, nothing on top of them. Old silvery willows far behind, a few veils of pale mist. The bottom third of the image is a calm, dark, even area of deep night blue.
STYLE AND COLOURS: a cold, quiet night marsh painted only in night blue, water green, silver and pale pearl, low contrast so the action stays readable.
DO NOT INCLUDE: lantern, fireflies, floating lights, stars, amber glow, pink, violet, purple, character, guardian, frog, bird, foreground rocks, reeds or flowers in the bottom third, text, letters, numbers, logo.
FINAL CHECK: five empty pedestals, not four, not six; the bottom third dark and even.
```

### 16 · G05-A — Sélunacre, concept · ✅ FAIT ET VALIDÉ (11 déc. 2026, G05-A_selunacre_concept_3_v3.png ; devenu R-SELUNACRE et R-SELUNACRE-PROFIL)
- **Joindre, dans cet ordre :**
  1. `R-PANDA__REF01_M09_profils_droite_gauche.png` — le héros exact
  2. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois vues, carapace en cape (pas un dôme de tortue), croissant terne, sourcils tristes vers le haut. Au tri : le concept entier devient **R-SELUNACRE**, la vue de profil seule **R-SELUNACRE-PROFIL**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly THREE views of the same character side by side, same scale, standing on the same invisible ground line, well apart. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the hero of the game, a small red panda plush: use it ONLY for scale; do not draw it. Image 2 is an enemy from the same game: copy ONLY its soft felted 3D rendering and its light from the top left; do not draw it.
CHARACTER: the guardian of the night-marsh world, Sélunacre, a huge, heavy and gentle moon amphibian, like a giant ancient toad, made of matte felted wool (not glossy, not plastic, not rubber, not slimy): a broad rounded head with a wide closed mouth; deep night-blue skin with a few soft darker blue spots, a pale water-green belly and a pale water-green throat pouch under its chin, flat at rest; two big round gentle eyes set high on its head, dark night-blue with white highlights, soft brow ridges above them; on its forehead, one crescent moon of pale grey pearl, points up; on its back, a broad rounded shell of overlapping mother-of-pearl plates that covers its back like a cloak (not a turtle dome: its head, legs and belly stay outside it), the pearl sheen softly painted on matte felt in pale silver, pale water green and pale blue; a few soft silvery highlights on its shoulders, not glowing; exactly four sturdy legs, each foot webbed with three round-tipped toes. It has no tail, no teeth, no claws, no horns, no crown and no armour. About three times taller than the red panda. Lost and sad rather than mean: a sad, worried face, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed. The crescent on its forehead is dull and unlit.
LAYOUT: 1 front view; 2 strict side view facing right, the shell and all four legs clearly visible; 3 three-quarter view.
DO NOT INCLUDE: glow or effect outside its body, water, lily pad, ground, resemblance to any Nintendo or Sega character, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: three views of the same character; transparent background.
```

### 17 · G05-B — Sélunacre, attente · ✅ FAIT ET VALIDÉ (11 déc. 2026, G05-B_selunacre_attente_6_v3.png ; devenu R-SELUNACRE-ATTENTE)
- **Joindre, dans cet ordre :**
  1. `R-SELUNACRE-PROFIL__G05-A_selunacre_profil-seul.png` — vue de profil seule du concept validé
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; carapace en cape, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. Au tri : la planche validée devient **R-SELUNACRE-ATTENTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: Sélunacre, a huge, heavy and gentle moon amphibian, like a giant ancient toad, made of matte felted wool (not glossy, not plastic, not rubber, not slimy): a broad rounded head with a wide closed mouth; deep night-blue skin with a few soft darker blue spots, a pale water-green belly and a pale water-green throat pouch under its chin, flat at rest; two big round gentle eyes set high on its head, dark night-blue with white highlights, soft brow ridges above them; on its forehead, one crescent moon of pale grey pearl, points up; on its back, a broad rounded shell of overlapping mother-of-pearl plates that covers its back like a cloak (not a turtle dome: its head, legs and belly stay outside it), the pearl sheen softly painted on matte felt in pale silver, pale water green and pale blue; a few soft silvery highlights on its shoulders, not glowing; exactly four sturdy legs, each foot webbed with three round-tipped toes. It has no tail, no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, idle, breathing in place, standing on its four legs: 1 at rest; 2 its body rises a little, throat pouch slightly fuller; 3 body at its highest, throat pouch at its fullest (still small); 4 body coming down, a slow blink; 5 at rest; 6 body slightly lower, eyes open. Calm and a little sad in every drawing, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed. The crescent stays dull.
DO NOT INCLUDE: water, wave, splash, mist, shadow shape, glow outside its body, motion lines, exclamation mark, symbols, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 18 · G05-C — Sélunacre, marche · ✅ FAIT ET VALIDÉ (11 déc. 2026, 2e essai, G05-C_selunacre_marche_8_v3.png ; 1er essai X86)
- **Joindre, dans cet ordre :**
  1. `R-SELUNACRE-PROFIL__G05-A_selunacre_profil-seul.png` — vue de profil seule du concept validé
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 8 dessins de profil ; carapace en cape, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 8 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: Sélunacre, a huge, heavy and gentle moon amphibian, like a giant ancient toad, made of matte felted wool (not glossy, not plastic, not rubber, not slimy): a broad rounded head with a wide closed mouth; deep night-blue skin with a few soft darker blue spots, a pale water-green belly and a pale water-green throat pouch under its chin, flat at rest; two big round gentle eyes set high on its head, dark night-blue with white highlights, soft brow ridges above them; on its forehead, one crescent moon of pale grey pearl, points up; on its back, a broad rounded shell of overlapping mother-of-pearl plates that covers its back like a cloak (not a turtle dome: its head, legs and belly stay outside it), the pearl sheen softly painted on matte felt in pale silver, pale water green and pale blue; a few soft silvery highlights on its shoulders, not glowing; exactly four sturdy legs, each foot webbed with three round-tipped toes. It has no tail, no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 8 in strict side view facing right, a slow, heavy walk toward the right, always on its four legs: 1 near front leg lifting; 2 near front leg planted forward, body low; 3 near back leg lifting; 4 near back leg planted forward; 5 far front leg lifting; 6 far front leg planted forward, body low; 7 far back leg lifting; 8 far back leg planted forward. The head stays level. Calm and a little sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning. The crescent stays dull.
DO NOT INCLUDE: water, wave, splash, mist, shadow shape, glow outside its body, motion lines, exclamation mark, symbols, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: 8 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 19 · G05-D — Sélunacre, avertissement · ✅ FAIT ET VALIDÉ (11 déc. 2026, G05-D_selunacre_avertissement_4_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-SELUNACRE-PROFIL__G05-A_selunacre_profil-seul.png` — vue de profil seule du concept validé
  2. `R-SELUNACRE-ATTENTE__G05-B_selunacre_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; carapace en cape, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Sélunacre, a huge, heavy and gentle moon amphibian, like a giant ancient toad, made of matte felted wool (not glossy, not plastic, not rubber, not slimy): a broad rounded head with a wide closed mouth; deep night-blue skin with a few soft darker blue spots, a pale water-green belly and a pale water-green throat pouch under its chin, flat at rest; two big round gentle eyes set high on its head, dark night-blue with white highlights, soft brow ridges above them; on its forehead, one crescent moon of pale grey pearl, points up; on its back, a broad rounded shell of overlapping mother-of-pearl plates that covers its back like a cloak (not a turtle dome: its head, legs and belly stay outside it), the pearl sheen softly painted on matte felt in pale silver, pale water green and pale blue; a few soft silvery highlights on its shoulders, not glowing; exactly four sturdy legs, each foot webbed with three round-tipped toes. It has no tail, no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, a warning before an attack: 1 it freezes, worried, eyes wide open, on its four legs; 2 it starts to rise on its hind legs, front legs lifting; 3 it stands on its hind legs, front legs held up in front of its chest, the shell upright behind it; 4 it holds this pose and the crescent on its forehead is now dark grey. Worried, eyebrows slanting up toward the middle, never down toward the nose, never frowning; mouth closed or a tiny round "o"; never angry, never happy.
DO NOT INCLUDE: water, wave, splash, mist, shadow shape, glow outside its body, motion lines, exclamation mark, symbols, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 20 · G05-E — Sélunacre, attaque 1, plongeon · ✅ FAIT ET VALIDÉ (11 déc. 2026, G05-E_selunacre_plongeon_6_v3_decouper-par-forme.png : dessins 3 et 4 se chevauchent en largeur sans se toucher)
- **Joindre, dans cet ordre :**
  1. `R-SELUNACRE-PROFIL__G05-A_selunacre_profil-seul.png` — vue de profil seule du concept validé
  2. `R-SELUNACRE-ATTENTE__G05-B_selunacre_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; carapace en cape, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Sélunacre, a huge, heavy and gentle moon amphibian, like a giant ancient toad, made of matte felted wool (not glossy, not plastic, not rubber, not slimy): a broad rounded head with a wide closed mouth; deep night-blue skin with a few soft darker blue spots, a pale water-green belly and a pale water-green throat pouch under its chin, flat at rest; two big round gentle eyes set high on its head, dark night-blue with white highlights, soft brow ridges above them; on its forehead, one crescent moon of pale grey pearl, points up; on its back, a broad rounded shell of overlapping mother-of-pearl plates that covers its back like a cloak (not a turtle dome: its head, legs and belly stay outside it), the pearl sheen softly painted on matte felt in pale silver, pale water green and pale blue; a few soft silvery highlights on its shoulders, not glowing; exactly four sturdy legs, each foot webbed with three round-tipped toes. It has no tail, no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, phase 1 attack, a plunge: 1 it crouches low on its four legs; 2 it springs up and forward; 3 in the air, body arched, legs stretched; 4 it lands flat on its belly, legs spread wide; 5 pressed flat and low, eyes squeezed shut; 6 it pushes itself back up onto its four legs. The wave is added by the game. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, no teeth.
DO NOT INCLUDE: water, wave, splash, mist, shadow shape, glow outside its body, motion lines, exclamation mark, symbols, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 21 · G05-F — Sélunacre, attaque 2, ombre qui rampe · ✅ FAIT ET VALIDÉ (11 déc. 2026, G05-F_selunacre_ombre-qui-rampe_6_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-SELUNACRE-PROFIL__G05-A_selunacre_profil-seul.png` — vue de profil seule du concept validé
  2. `R-SELUNACRE-ATTENTE__G05-B_selunacre_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; carapace en cape, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Sélunacre, a huge, heavy and gentle moon amphibian, like a giant ancient toad, made of matte felted wool (not glossy, not plastic, not rubber, not slimy): a broad rounded head with a wide closed mouth; deep night-blue skin with a few soft darker blue spots, a pale water-green belly and a pale water-green throat pouch under its chin, flat at rest; two big round gentle eyes set high on its head, dark night-blue with white highlights, soft brow ridges above them; on its forehead, one crescent moon of pale grey pearl, points up; on its back, a broad rounded shell of overlapping mother-of-pearl plates that covers its back like a cloak (not a turtle dome: its head, legs and belly stay outside it), the pearl sheen softly painted on matte felt in pale silver, pale water green and pale blue; a few soft silvery highlights on its shoulders, not glowing; exactly four sturdy legs, each foot webbed with three round-tipped toes. It has no tail, no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, phase 2 attack: 1 it lowers its head, eyes on the ground ahead; 2 it lifts its near front foot high; 3 it presses that foot flat on the ground, body low; 4 it holds, body pressed low, the crescent dark grey; 5 it lifts the foot again; 6 back to standing on its four legs. The shadow is added by the game. Worried and sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: water, wave, splash, mist, shadow shape, glow outside its body, motion lines, exclamation mark, symbols, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 22 · G05-G — Sélunacre, attaque 3, brume · ✅ FAIT ET VALIDÉ (11 déc. 2026, G05-G_selunacre_brume_6_v3.png ; poche de gorge moins ronde que demandé, mais lisible)
- **Joindre, dans cet ordre :**
  1. `R-SELUNACRE-PROFIL__G05-A_selunacre_profil-seul.png` — vue de profil seule du concept validé
  2. `R-SELUNACRE-ATTENTE__G05-B_selunacre_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; carapace en cape, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Sélunacre, a huge, heavy and gentle moon amphibian, like a giant ancient toad, made of matte felted wool (not glossy, not plastic, not rubber, not slimy): a broad rounded head with a wide closed mouth; deep night-blue skin with a few soft darker blue spots, a pale water-green belly and a pale water-green throat pouch under its chin, flat at rest; two big round gentle eyes set high on its head, dark night-blue with white highlights, soft brow ridges above them; on its forehead, one crescent moon of pale grey pearl, points up; on its back, a broad rounded shell of overlapping mother-of-pearl plates that covers its back like a cloak (not a turtle dome: its head, legs and belly stay outside it), the pearl sheen softly painted on matte felt in pale silver, pale water green and pale blue; a few soft silvery highlights on its shoulders, not glowing; exactly four sturdy legs, each foot webbed with three round-tipped toes. It has no tail, no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, phase 3 attack: 1 standing on its four legs, mouth closed; 2 its throat pouch starts to swell; 3 the throat pouch swollen into a big round ball under its chin; 4 the pouch at its biggest, cheeks puffed; 5 it breathes out, mouth open in a small round "o", the pouch shrinking; 6 the pouch flat again, mouth closed. The mist is added by the game. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, no teeth.
DO NOT INCLUDE: water, wave, splash, mist, shadow shape, glow outside its body, motion lines, exclamation mark, symbols, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 23 · G05-H — Sélunacre, récupération · ✅ FAIT ET VALIDÉ (11 déc. 2026, G05-H_selunacre_recuperation_4_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-SELUNACRE-PROFIL__G05-A_selunacre_profil-seul.png` — vue de profil seule du concept validé
  2. `R-SELUNACRE-ATTENTE__G05-B_selunacre_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; carapace en cape, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Sélunacre, a huge, heavy and gentle moon amphibian, like a giant ancient toad, made of matte felted wool (not glossy, not plastic, not rubber, not slimy): a broad rounded head with a wide closed mouth; deep night-blue skin with a few soft darker blue spots, a pale water-green belly and a pale water-green throat pouch under its chin, flat at rest; two big round gentle eyes set high on its head, dark night-blue with white highlights, soft brow ridges above them; on its forehead, one crescent moon of pale grey pearl, points up; on its back, a broad rounded shell of overlapping mother-of-pearl plates that covers its back like a cloak (not a turtle dome: its head, legs and belly stay outside it), the pearl sheen softly painted on matte felt in pale silver, pale water green and pale blue; a few soft silvery highlights on its shoulders, not glowing; exactly four sturdy legs, each foot webbed with three round-tipped toes. It has no tail, no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, recovery, out of breath, lying slumped flat on its belly, legs spread, chin down, eyes half closed, mouth a tiny "o": 1 back low; 2 back rising as it breathes in; 3 back at its highest; 4 back coming down. Tired and sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning. The crescent is dark grey.
DO NOT INCLUDE: water, wave, splash, mist, shadow shape, glow outside its body, motion lines, exclamation mark, symbols, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 24 · G05-I — Sélunacre, apaisement · ✅ FAIT ET VALIDÉ (11 déc. 2026, G05-I_selunacre_apaisement_6_v3.png ; sourire à peine visible au dessin 5, net au 6)
- **Joindre, dans cet ordre :**
  1. `R-SELUNACRE-PROFIL__G05-A_selunacre_profil-seul.png` — vue de profil seule du concept validé
  2. `R-SELUNACRE-ATTENTE__G05-B_selunacre_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; carapace en cape, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Sélunacre, a huge, heavy and gentle moon amphibian, like a giant ancient toad, made of matte felted wool (not glossy, not plastic, not rubber, not slimy): a broad rounded head with a wide closed mouth; deep night-blue skin with a few soft darker blue spots, a pale water-green belly and a pale water-green throat pouch under its chin, flat at rest; two big round gentle eyes set high on its head, dark night-blue with white highlights, soft brow ridges above them; on its forehead, one crescent moon of pale grey pearl, points up; on its back, a broad rounded shell of overlapping mother-of-pearl plates that covers its back like a cloak (not a turtle dome: its head, legs and belly stay outside it), the pearl sheen softly painted on matte felt in pale silver, pale water green and pale blue; a few soft silvery highlights on its shoulders, not glowing; exactly four sturdy legs, each foot webbed with three round-tipped toes. It has no tail, no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, appeasement: 1 eyes closed, face calm, crescent dull grey; 2 the crescent begins to light up softly in pale silver; 3 the crescent fully lit in pale silver, the light staying inside it; 4 the pearl plates of its shell take on a soft silver sheen, the light staying inside the shell; 5 it opens its eyes and smiles gently, eyebrows relaxed; 6 it sits calmly on its hind legs, smiling, crescent and shell softly lit. Never frowning.
DO NOT INCLUDE: water, wave, splash, mist, shadow shape, glow outside its body, motion lines, exclamation mark, symbols, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 25 · G05-J — Sélunacre, portrait · ✅ FAIT ET VALIDÉ (11 déc. 2026, G05-J_selunacre_portrait_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-SELUNACRE__G05-A_selunacre_concept_3_v3.png` — concept entier validé
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** portrait de face, souriant, croissant allumé dedans seulement.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single large portrait. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated concept of this exact character: keep its shape, colours and matte felted rendering.
CHARACTER: Sélunacre, a huge, heavy and gentle moon amphibian, like a giant ancient toad, made of matte felted wool (not glossy, not plastic, not rubber, not slimy): a broad rounded head with a wide closed mouth; deep night-blue skin with a few soft darker blue spots, a pale water-green belly and a pale water-green throat pouch under its chin, flat at rest; two big round gentle eyes set high on its head, dark night-blue with white highlights, soft brow ridges above them; on its forehead, one crescent moon of pale grey pearl, points up; on its back, a broad rounded shell of overlapping mother-of-pearl plates that covers its back like a cloak (not a turtle dome: its head, legs and belly stay outside it), the pearl sheen softly painted on matte felt in pale silver, pale water green and pale blue; a few soft silvery highlights on its shoulders, not glowing; exactly four sturdy legs, each foot webbed with three round-tipped toes. It has no tail, no teeth, no claws, no horns, no crown and no armour.
LAYOUT: a friendly portrait, front view, showing its head, its throat pouch and the front of its shell; calm and smiling, eyes open, eyebrows relaxed and slanting gently up toward the middle; the crescent on its forehead softly lit in pale silver, the light staying inside the crescent.
DO NOT INCLUDE: glow outside its body, water, mist, pink, violet, purple, amber, text, letters, numbers, logo.
FINAL CHECK: one front portrait, smiling; transparent background.
```

## Chapitre 2 (W05-11 à W05-20)

### 26 · EN49-A — Libellule d'argent, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN49-A_libellule-argent_face-profil-attente-apaisement_10_v3.png ; devenu R-LIBELLULE)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-MARAIS__W05-01_terrain-marais-lunaire_6_v2.png` — couleurs et matières du monde seulement
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; quatre ailes givrées en V bien visibles, aucun dard, aucune lueur. Au tri, découper la vue de profil seule : elle devient **R-LIBELLULE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, floating at the same height, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (night blue, water green, silver, pearl); draw none of its pieces.
CHARACTER: the Silver Dragonfly: a small dragonfly made of matte felted wool (not glossy, not plastic, not metal): a round head with two big round dark night-blue eyes with white highlights and a tiny mouth; a short fuzzy silver-grey thorax; a long thin abdomen of eight small rounded segments alternating night blue and silver, ending in a small rounded tip; exactly four long, narrow wings of translucent silvery frosted glass with fine pale veins, two on each side, not glowing; six thin tiny legs tucked under the thorax. It has no stinger, no arms and no long antennae. In every side view the wings are raised in a V above its back, their whole shape visible, never edge-on. Its look is alert and a little mischievous, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, hovering in place: 1 wings raised high in a V; 2 wings halfway down; 3 wings lowered below the body; 4 wings halfway up. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open, wings slowing; 2 eyes half closed, legs lowered, settling; 3 eyes closed, wings folded back along its abdomen; 4 eyes closed with a small smile, wings folded. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: glow or halo around the wings, motion lines, speed lines, trail, symbols, ground, water, bright blue, pink, violet, purple, amber, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 27 · EN49-B — Libellule d'argent, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN49-B_libellule-argent_vol-elan_6_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-LIBELLULE__EN49_libellule-argent_profil-seul.png` — vue de profil seule de EN49-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** six dessins de profil sur une ligne, même personnage que la planche A.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Silver Dragonfly: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Silver Dragonfly: a small dragonfly made of matte felted wool (not glossy, not plastic, not metal): a round head with two big round dark night-blue eyes with white highlights and a tiny mouth; a short fuzzy silver-grey thorax; a long thin abdomen of eight small rounded segments alternating night blue and silver, ending in a small rounded tip; exactly four long, narrow wings of translucent silvery frosted glass with fine pale veins, two on each side, not glowing; six thin tiny legs tucked under the thorax. It has no stinger, no arms and no long antennae. In every side view the wings are raised in a V above its back, their whole shape visible, never edge-on.
LAYOUT: all six in strict side view facing right, it hovers, then darts forward, all six at the same height, the wings always raised in a V and fully visible: 1 hovering, wings raised high; 2 hovering, wings halfway; 3 hovering, wings lowered; 4 it pulls back, its abdomen tilted down, eyes fixed ahead (the warning); 5 the dart: body stretched straight and horizontal, wings swept back along its abdomen; 6 end of the dart, body still horizontal, wings opening again. Eyes open in all six, never frowning.
DO NOT INCLUDE: glow or halo around the wings, motion lines, speed lines, trail, symbols, ground, water, bright blue, pink, violet, purple, amber, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 28 · EN50-A — Tortue de vase, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN50-A_tortue-vase_face-profil-attente-cachette_10_v3.png ; mousse vert vif plutôt que vert d’eau ; devenu R-TORTUE)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-MARAIS__W05-01_terrain-marais-lunaire_6_v2.png` — couleurs et matières du monde seulement
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; carapace de boue sans motif hexagonal, toujours à quatre pattes. Au tri, découper la vue de profil seule : elle devient **R-TORTUE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (night blue, water green, silver, pearl); draw none of its pieces.
CHARACTER: the Mud Turtle: a small turtle made of matte felted wool (not glossy, not plastic): its shell is a rounded, lumpy clump of dark wet mud in deep blue-grey and dark olive tones, with a few short rush blades, two small tufts of water-green moss and one tiny pearl pebble on top; its head, four short stubby legs and short pointed tail are soft sage green, with a pale cream-green belly plate; two big round dark night-blue eyes with white highlights under sleepy, heavy eyelids; a small closed beak-like mouth. It always stands on its four legs, never on two. It has no shoes, no clothes, no hexagon pattern on the shell and no spikes. Its look is sleepy and stubborn, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop: 1 head out, standing; 2 head lowered, a slow blink; 3 head out; 4 head raised a little, eyes open. Row 3 (4 drawings), strict side view facing right, it hides in its shell, never frowning: 1 eyes open; 2 eyes half closed, head pulling back; 3 eyes closed, head half inside the shell, legs pulling in; 4 head and legs fully inside, only the mud shell visible, resting on the ground line. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: water, puddle, mud splashes, dust, glow, motion lines, symbols, pink, violet, purple, amber, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 29 · EN50-B — Tortue de vase, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN50-B_tortue-vase_sortie-marche-cachette_6_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-TORTUE__EN50_tortue-vase_profil-seul.png` — vue de profil seule de EN50-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** six dessins de profil sur une ligne, même personnage que la planche A.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Mud Turtle: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Mud Turtle: a small turtle made of matte felted wool (not glossy, not plastic): its shell is a rounded, lumpy clump of dark wet mud in deep blue-grey and dark olive tones, with a few short rush blades, two small tufts of water-green moss and one tiny pearl pebble on top; its head, four short stubby legs and short pointed tail are soft sage green, with a pale cream-green belly plate; two big round dark night-blue eyes with white highlights under sleepy, heavy eyelids; a small closed beak-like mouth. It always stands on its four legs, never on two. It has no shoes, no clothes, no hexagon pattern on the shell and no spikes.
LAYOUT: all six in strict side view facing right, it comes out, walks, then hides, on the same invisible ground line: 1 fully hidden, only the mud shell visible; 2 its head peeks out, eyes half open; 3 head and four legs out, looking ahead, eyes open; 4 one step forward, near front leg and far back leg forward; 5 next step, far front leg and near back leg forward; 6 it pulls its head and legs back in, half hidden, eyes closed. Never frowning.
DO NOT INCLUDE: water, puddle, mud splashes, dust, glow, motion lines, symbols, pink, violet, purple, amber, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 30 · MG13-A — Grenouille de nacre géante, concept · ✅ FAIT ET VALIDÉ (11 déc. 2026, 2e essai, MG13-A_grenouille-geante_concept_3_v3.png ; devenu R-MG13 et R-MG13-PROFIL ; 1er essai X87)
- **Joindre, dans cet ordre :**
  1. `R-PANDA__REF01_M09_profils_droite_gauche.png` — le héros exact
  2. `R-GRENOUILLE__EN17_grenouille-nacre_profil-seul.png` — la petite grenouille EN17 : même créature, en plus grand
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois vues ; joues gonflées ; même peau que EN17. Au tri : le concept entier devient **R-MG13**, la vue de profil seule **R-MG13-PROFIL**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly THREE views of the same character side by side, same scale, standing on the same invisible ground line, well apart. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the hero of the game, a small red panda plush: use it ONLY for scale and plush rendering; do not draw it. Image 2 is the Pearl Frog, a small enemy of the same world: the mini-guardian is the same creature, much bigger and older, with puffed cheeks.
CHARACTER: the Giant Pearl Frog, a big, plump frog made of matte felted wool (not glossy, not plastic, not rubber): pale grey-sage skin with round soft-blue spots on its back and legs, a pale water-green belly and throat; two big round cheeks puffed out on each side of its face, pale water green; two big round eyes on top of its head like two full moons (pale cream irises, a small dark night-blue pupil, a white highlight); soft brow ridges above them; a small closed mouth; four legs, each foot with three short round-tipped toes. It has no tail, no ears, no teeth and no clothes. About twice as tall as the red panda. Lost and sad rather than mean: a sad, worried face, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
LAYOUT: 1 front view; 2 strict side view facing right, all four legs visible; 3 three-quarter view.
DO NOT INCLUDE: glow or effect outside its body, water, lily pad, ground, resemblance to any Nintendo or Sega character, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: three views of the same character; transparent background.
```

### 31 · MG13-B — Grenouille de nacre géante, attente · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG13-B_grenouille-geante_attente_4_v3.png ; clignement du dessin 4 un peu blasé ; devenu R-MG13-ATTENTE)
- **Joindre, dans cet ordre :**
  1. `R-MG13-PROFIL__MG13-A_grenouille-geante_profil-seul.png` — vue de profil seule du concept validé
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; joues gonflées, quatre pattes, sourcils jamais froncés. Au tri : la planche validée devient **R-MG13-ATTENTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Giant Pearl Frog, a big, plump frog made of matte felted wool (not glossy, not plastic, not rubber): pale grey-sage skin with round soft-blue spots on its back and legs, a pale water-green belly and throat; two big round cheeks puffed out on each side of its face, pale water green; two big round eyes on top of its head like two full moons (pale cream irises, a small dark night-blue pupil, a white highlight); soft brow ridges above them; a small closed mouth; four legs, each foot with three short round-tipped toes. It has no tail, no ears, no teeth and no clothes. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, idle loop, sitting: 1 at rest; 2 its cheeks and throat a little fuller; 3 at rest; 4 a slow blink, eyes half closed. Calm and a little sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: water, lily pad, splash, dust, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 32 · MG13-D — Grenouille de nacre géante, avertissement · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG13-D_grenouille-geante_avertissement_4_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-MG13-PROFIL__MG13-A_grenouille-geante_profil-seul.png` — vue de profil seule du concept validé
  2. `R-MG13-ATTENTE__MG13-B_grenouille-geante_attente_4_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; joues gonflées, quatre pattes, sourcils jamais froncés. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: the Giant Pearl Frog, a big, plump frog made of matte felted wool (not glossy, not plastic, not rubber): pale grey-sage skin with round soft-blue spots on its back and legs, a pale water-green belly and throat; two big round cheeks puffed out on each side of its face, pale water green; two big round eyes on top of its head like two full moons (pale cream irises, a small dark night-blue pupil, a white highlight); soft brow ridges above them; a small closed mouth; four legs, each foot with three short round-tipped toes. It has no tail, no ears, no teeth and no clothes. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, it senses danger: 1 it freezes, worried, eyes wide open, sitting; 2 its cheeks puff up bigger; 3 it crouches low on its folded hind legs, front feet planted; 4 it holds still, crouched, cheeks puffed, eyes wide and worried. Worried, eyebrows slanting up toward the middle, never down toward the nose, never frowning; mouth small and closed; never angry, never happy.
DO NOT INCLUDE: water, lily pad, splash, dust, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 33 · MG13-E — Grenouille de nacre géante, action · ✅ FAIT ET VALIDÉ (11 déc. 2026, 2e essai, MG13-E_grenouille-geante_saut_6_v3_decouper-par-forme.png : dessins 3-4 et 4-5 se chevauchent en largeur ; 1er essai X88)
- **Joindre, dans cet ordre :**
  1. `R-MG13-PROFIL__MG13-A_grenouille-geante_profil-seul.png` — vue de profil seule du concept validé
  2. `R-MG13-ATTENTE__MG13-B_grenouille-geante_attente_4_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; joues gonflées, quatre pattes, sourcils jamais froncés. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, all drawn at the same height in their cells (the game moves it up and down), well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: the Giant Pearl Frog, a big, plump frog made of matte felted wool (not glossy, not plastic, not rubber): pale grey-sage skin with round soft-blue spots on its back and legs, a pale water-green belly and throat; two big round cheeks puffed out on each side of its face, pale water green; two big round eyes on top of its head like two full moons (pale cream irises, a small dark night-blue pupil, a white highlight); soft brow ridges above them; a small closed mouth; four legs, each foot with three short round-tipped toes. It has no tail, no ears, no teeth and no clothes. Lost and sad rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, it crouches, then makes a big jump to the right: 1 it crouches low, hind legs folded; 2 crouched lowest, body squashed, cheeks puffed; 3 take-off, hind legs pushing, body stretching up and forward; 4 in the air, body stretched, hind legs straight back, front legs forward; 5 coming down, front legs reaching forward and down; 6 landing, crouched, body slightly squashed. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: water, lily pad, splash, dust, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 34 · MG13-I — Grenouille de nacre géante, apaisement · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG13-I_grenouille-geante_apaisement_4_v3.png)
- **Joindre, dans cet ordre :**
  1. `R-MG13-PROFIL__MG13-A_grenouille-geante_profil-seul.png` — vue de profil seule du concept validé
  2. `R-MG13-ATTENTE__MG13-B_grenouille-geante_attente_4_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; joues gonflées, quatre pattes, sourcils jamais froncés. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: the Giant Pearl Frog, a big, plump frog made of matte felted wool (not glossy, not plastic, not rubber): pale grey-sage skin with round soft-blue spots on its back and legs, a pale water-green belly and throat; two big round cheeks puffed out on each side of its face, pale water green; two big round eyes on top of its head like two full moons (pale cream irises, a small dark night-blue pupil, a white highlight); soft brow ridges above them; a small closed mouth; four legs, each foot with three short round-tipped toes. It has no tail, no ears, no teeth and no clothes. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, it calms down: 1 sitting, eyes half closed, eyebrows relaxed, cheeks slowly deflating; 2 eyes closed, cheeks back to their size at rest; 3 eyes closed, a small gentle smile; 4 sitting peacefully, eyes closed, smiling, front feet together. Never frowning.
DO NOT INCLUDE: water, lily pad, splash, dust, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, pink, violet, purple, rainbow colours, amber, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 35 · MG13-J — Grenouille de nacre géante, portrait · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG13-J_grenouille-geante_portrait_v3_voile-a-couper.png)
- **Joindre, dans cet ordre :**
  1. `R-MG13__MG13-A_grenouille-geante_concept_3_v3.png` — concept entier validé
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** portrait de face, souriant.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single large portrait. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated concept of this exact character: keep its shape, colours and matte felted rendering.
CHARACTER: the Giant Pearl Frog, a big, plump frog made of matte felted wool (not glossy, not plastic, not rubber): pale grey-sage skin with round soft-blue spots on its back and legs, a pale water-green belly and throat; two big round cheeks puffed out on each side of its face, pale water green; two big round eyes on top of its head like two full moons (pale cream irises, a small dark night-blue pupil, a white highlight); soft brow ridges above them; a small closed mouth; four legs, each foot with three short round-tipped toes. It has no tail, no ears, no teeth and no clothes.
LAYOUT: a friendly portrait, front view, its head, puffed cheeks and the top of its body; calm and smiling, eyes open, eyebrows relaxed and slanting gently up toward the middle.
DO NOT INCLUDE: glow outside its body, water, lily pad, hearts, sparkles, pink, violet, purple, amber, text, letters, numbers, logo.
FINAL CHECK: one front portrait, smiling; transparent background.
```
