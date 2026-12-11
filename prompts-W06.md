# Monde 6 — Dunes chantantes : toutes les demandes, dans l'ordre

**Version 3 des prompts — 11 décembre 2026** · Fichier de travail compagnon de `prompts-chatgpt.md` (v2.32) et du guide (§ 12.32). Il remplace, pour le monde 6, les prompts en français de `prompts-chatgpt.md` : chaque prompt ci-dessous est **en anglais, complet, préambule compris**, à coller tel quel. Même méthode que `prompts-W05.md`.

**Déjà fait et validé, ne pas redemander :** la carte du monde C11. Tout le reste est à générer. Le décor du chapitre 2 est une teinte de crépuscule faite par le jeu : rien à générer pour lui.

**Nouveau par rapport aux fiches :** W06-07 (plateformes lumineuses des dunes) et W06-18 (blocs cassable et secret des dunes), comme aux mondes 4 et 5, pour que le monde 6 n'emprunte rien à la forêt. Les pièges P21 à P23 sont répartis en deux demandes (tempête + épines, puis rocher roulant).

**Écarts voulus par rapport aux fiches :**
- **Lézard-mirage EN51** : dessiné opaque ; c'est le jeu qui le rend translucide et le fait s'effacer. Une transparence peinte par ChatGPT revient en voile impossible à découper proprement. Sa planche B devient une course puis un arrêt.
- **Serpent des sables EN22** : dessiné en entier sur sa planche B ; c'est le jeu qui le cache sous la surface du sable.
- **Scarabée roule-dune MG16** : le style est pris sur R-ENNEMI-2 et non sur l'escargot R-ENNEMI-1, qui garde des signes dessinés que ChatGPT recopie.

## Marche à suivre

1. **Une nouvelle conversation par demande**, dans l'ordre des numéros. Une image ratée se redemande dans une nouvelle conversation, jamais en discutant dans la même.
2. **Choisir le format** indiqué **avant** d'envoyer : un format différent change le nombre de dessins.
3. **Joindre seulement les images listées, dans l'ordre** : le prompt les appelle « Image 1 », « Image 2 » et dit à quoi sert chacune. Elles sont toutes dans `prompts-reference/` (et dans `prompts-reference.zip`).
4. **Coller le bloc entier**, préambule compris, sans le résumer ni le traduire.
5. **Une image presque bonne** (un seul détail faux) : outil de sélection de ChatGPT, entourer la zone, écrire « Change only this area: … ». Pour tout le reste, nouvelle conversation.
6. **Ne pas demander d'autres versions** dans la conversation d'une image réussie : elles reviennent hors fiche.
7. **Refuser une image « assemblée par programme »** : si ChatGPT annonce une « méthode hybride », du code ou une image « vérifiée pixel par pixel », il a collé la référence et dessiné le reste par script (X83). Nouvelle conversation, même prompt.
8. Déposer les résultats dans `assets-10-12/W06/`. Une demande dont la colonne « Joindre » cite une référence marquée *n'existe pas encore* attend le tri de la demande qui la produit :
   - **01, le kit** → **R-DUNES** (le kit entier) et **R-BLOC-DUNES** (son bloc de remplissage seul) : presque tout le monde en dépend, c'est la première demande ;
   - **12, la couche 3 de la parallaxe** → **R-DUNES-FOND**, pour l’arène (27) ;
   - **la planche A de chaque ennemi** → sa vue de profil seule, pour sa planche B ;
   - **le concept et l'attente de Dunaroc et du scarabée** → leurs vues de profil et d'attente, pour leurs autres planches.
   Le portail (09) et le concept de Dunaroc (28) ne dépendent pas du kit : ils peuvent se faire à tout moment.

## Comment ces prompts sont écrits (et pourquoi)

- **Préambule court en tête** : il annonce une planche de production, pas une illustration.
- **Format, nombre et disposition dans la première ligne**, redits dans « FINAL CHECK » à la fin : le milieu d'un long prompt compte moins.
- **Le rôle de chaque image jointe** (« copy ONLY its colour palette ») : sans cela, il mélange tout ce qu'on lui joint.
- **Le sujet décrit en positif**, puis une seule ligne « DO NOT INCLUDE ».
- **Palette du désert** : sable doré pâle, ocre, terre cuite, turquoise d'oasis. Le sable reste jaune pâle et ocre, jamais ambre lumineux : l'ambre est la lumière de la lanterne. Le **violet-pourpre** n'apparaît que sur les dangers (épines de P22, cœur de la tempête P21, fissure du rocher P23), comme dans tout le jeu (guide § 1).
- **Ennemis inoffensifs** : ni dard, ni épines, ni crochets, ni dents ; le scorpion a une plume au bout de la queue, le cactus des points crème au lieu d'épines.
- **Fond** : vraie transparence pour les objets et les personnages ; noir pur pour la lumière (W06-07, FX31).

## Chapitre 1 (W06-01 à W06-10)

### 01 · W06-01 — Kit de terrain · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-01_terrain-dunes-chantantes_6_v3.png ; 6 morceaux, dessus de bande plat à 4 px près, léger voile (3,4 %) ; → R-DUNES, R-BLOC-DUNES (morceau 4))
- **Joindre, dans cet ordre :**
  1. `R-SOL__TL01_terrain-W01_6_v2_voile-coupe.png` — principe du kit seulement (bandes de sol, échelle d’une tuile, rendu)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** six morceaux (3 + 3 : extrémité gauche, bande répétable, extrémité droite ; bloc de remplissage, dessous de bloc suspendu, coin intérieur), dessus de la bande parfaitement plat, raccords gauche-droite sans couture, sable jaune pâle et ocre (jamais ambre lumineux), grès terre cuite à strates. Au tri : le kit validé devient **R-DUNES** ; son bloc de remplissage (morceau 4) découpé seul devient **R-BLOC-DUNES**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly SIX pieces on two rows of three, well apart, nothing cut off, all strictly from the side, in cross-section. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the terrain kit of the forest world of the same game: use it ONLY for its principle (strips of ground, proportions, the scale of one tile, soft 3D rendering, light from the top left); do not copy its colours, its materials, its leaves or its layout.
SUBJECT: the terrain kit of the singing-dunes world. Materials: on top, a thick layer of packed pale golden sand whose surface carries soft, regular wind ripples; below it, terracotta sandstone in warm orange-red and ochre tones with clear horizontal strata, a few small embedded pale pebbles and, here and there, one small inlaid square tile of oasis turquoise.
LAYOUT: Row 1 (3 pieces): 1 the left end of a ground strip, rounded and finished on its left side, the sand curling softly over the edge; 2 the repeatable ground strip, its top perfectly flat and horizontal, its left and right sides cut straight so that they join seamlessly when the strip is repeated; 3 the right end, rounded and finished on its right side (the mirror of piece 1). Row 2 (3 pieces): 4 a square fill block of the same terracotta sandstone with strata and pebbles, no sand on top, repeatable in both directions (all four sides join seamlessly); 5 the underside of a floating block: the sandstone tapering downward, a few short dry roots hanging under it, two thin trickles of sand falling from its tip; 6 an inner corner: an L-shaped piece where the sand-topped ground strip meets a wall of the same sandstone rising on its right, the sand piling softly into the corner, its bottom and its left side cut straight.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise. The sand stays pale yellow and ochre, never glowing.
DO NOT INCLUDE: forest leaves, grass, moss, flowers, mushrooms, brown forest earth, water, lantern, glow, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 3 + 3 = 6 pieces; the strip top perfectly flat; transparent background.
```

### 02 · W06-02 + W06-11 — Plateformes et architecture · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-02_plateformes-architecture-dunes_12_v3.png ; 12 pièces ; colonne cassée (6) avec un cran sur le dessus, à aplanir à la découpe ; voile léger 5 %)
- **Joindre, dans cet ordre :**
  1. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** douze pièces (6 + 6), dessus plats, rien de suspendu (ni corde ni échelle), aucun battant à la porte.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly TWELVE separate pieces on two rows of six, well apart, all strictly from the side, each one whole and finished on every side, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the singing-dunes world (packed pale golden sand with wind ripples on top, terracotta sandstone with horizontal strata below): keep exactly its materials, colours, rendering and scale (one tile = the height of its ground strip); do not copy its pieces.
SUBJECT: platforms and architecture of the singing-dunes world.
LAYOUT: Row 1, six platforms, each with a perfectly flat, horizontal top: 1 a sandstone slab two tiles wide; 2 a flat terracotta rock three tiles wide; 3 a long sandstone ledge five tiles wide, with a rounded finished end on each side and a regular middle (so that it can be cut into a left end, a repeatable middle and a right end); 4 a horizontal beam of sun-bleached pale wood; 5 an ochre woven carpet stretched flat between two short wooden posts; 6 a broken column with a flat cut top. Row 2, six architecture pieces: 7 a sandstone arch carved by the wind; 8 a tall pillar of stacked sandstone strata; 9 a caravanserai doorway of terracotta, an empty opening with no door leaves; 10 a section of wall with carved geometric patterns and a few small turquoise tiles; 11 an open tent of ochre canvas on wooden poles; 12 a round stone well, its opening dark and empty.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise.
DO NOT INCLUDE: rope ladder, rope, pulley, handle, hanging cloth, lantern, water, glow, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 + 6 = 12 pieces; every platform top flat; transparent background.
```

### 03 · W06-03 — Grands éléments de décor · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-03_grands-elements-decor-dunes_6_v3.png ; 6 éléments ; palmier et cactus à 2 px l'un de l'autre (séparés) ; feuillage de l'acacia couleur sable)
- **Joindre, dans cet ordre :**
  1. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** six éléments entiers, inoffensifs : aucune épine dessinée, aucun visage.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly SIX large scenery elements, side view, standing side by side on the same invisible ground line, well apart, each one whole, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the singing-dunes world (packed pale golden sand with wind ripples on top, terracotta sandstone with horizontal strata below): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 a date palm with a slightly curved trunk and a full crown of fronds; 2 a tall column cactus, smooth and ribbed, with two short rounded arms and no spines; 3 an acacia shaped like a flat parasol; 4 a big mushroom-shaped rock of terracotta sandstone with strata, narrow at its foot and wide at its top; 5 a giant clay jar half buried in a mound of sand; 6 a small crescent-shaped dune of pale golden sand. Each one is two to six times as tall as a small red panda (do not draw the panda). Scenery only, harmless.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise.
DO NOT INCLUDE: spines, thorns, face, eyes, water, rope, vine, lantern, glow, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: six elements on one ground line; transparent background.
```

### 04 · W06-04 — Petits éléments de décor · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-04_petits-elements-decor-dunes_10_v3_voile-a-couper.png ; 10 éléments ; voile léger à couper (8 % presque transparent))
- **Joindre, dans cet ordre :**
  1. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** dix éléments (5 + 5), inoffensifs, aucune épine pointue.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly TEN small scenery elements, side view, on two rows of five, each row standing on its own invisible ground line, well apart, each one whole, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the singing-dunes world (packed pale golden sand with wind ripples on top, terracotta sandstone with horizontal strata below): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: Row 1 (5 elements): 1 a tuft of dry golden grass; 2 a second tuft of dry grass, shorter and wider; 3 a small round cactus, smooth, without spines, with one small cream flower on top; 4 a second small cactus, taller, with two round lobes, without spines; 5 a small terracotta pot with a turquoise band painted around it. Row 2 (5 elements): 6 a tall clay amphora; 7 a rolled-up ochre carpet lying on its side; 8 a small woven basket full of brown dates; 9 a fallen palm frond lying flat; 10 a small cairn of three stacked sandstone stones. Harmless, no sharp points.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise.
DO NOT INCLUDE: spines, thorns, water, lantern, glow, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 5 + 5 = 10 elements; transparent background.
```

### 05 · W06-06 — Mécanismes du monde · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-06_mecanismes-dunes_12_v3.png ; 12 dessins ; voile presque invisible (alpha 1 à 7, enlevé par le nettoyage habituel) ; lueur de la pierre qui chante déborde un peu des traits)
- **Joindre, dans cet ordre :**
  1. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** douze dessins (4 lignes de 3) ; dans chaque ligne le même objet au même endroit et à la même taille ; aucun personnage. Le sable qui s’écoule a 3 états au lieu des 4 de la fiche (grille régulière).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. Exactly TWELVE drawings on four rows of three, strictly from the side, cells well apart, nothing cut off; in each row, the same object at the same place and the same size in its three states. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the singing-dunes world (packed pale golden sand with wind ripples on top, terracotta sandstone with horizontal strata below): keep its materials, its rendering and its scale; do not copy its pieces.
SUBJECT: four mechanisms of the singing-dunes world.
LAYOUT: Row 1, a sand platform that drains away, a flat-topped block of packed pale sand in a terracotta frame: 1 full, its top flat; 2 half drained, its top sunk into a funnel, a thin trickle of sand falling from its underside; 3 empty: only the terracotta frame left, one last thin trickle of sand falling. Row 2, a singing stone, an upright sandstone stone engraved with wavy lines: 4 silent, plain; 5 vibrating: its engraved lines filled with a pale turquoise colour; 6 singing: its engraved lines lit with a soft pale turquoise light from inside, the light staying inside the lines. Row 3, a springy dune, a low rounded mound of pale sand with a terracotta stone base: 7 at rest; 8 squashed flat and wide; 9 stretched up tall and narrow. Row 4, a singing-sand slab that rises from the ground: 10 only a few soft ripples on a flat strip of sand; 11 a slab of packed sand half raised out of the strip; 12 a solid slab of packed sand, flat-topped, fully raised.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise.
DO NOT INCLUDE: character, water, rays, halo, sparkles, lantern, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 3 + 3 + 3 + 3 = 12 drawings; transparent background.
```

### 06 · W06-07 — Plateformes lumineuses des dunes · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-07_plateforme-lumineuse-dunes_10_v3_fond-noir.png ; 6 + 4 sur noir pur ; la ligne 2 est dessinée environ 25 % plus grande que la ligne 1 : à ramener à la même taille à la découpe)
- **Joindre, dans cet ordre :**
  1. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
  2. `R-FX__FX01-FX10_collecte-luciole-balise_12_v2_fond-noir.png` — douceur de la lumière seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** fond noir pur ; ligne 1 : contour pointillé puis la dalle qui s’emplit de lumière (6) ; ligne 2 : extinction jusqu’au contour (4). Même découpe que P04, W02-07, W04-07 et W05-07.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Two rows: exactly 6 drawings in row 1 and exactly 4 drawings in row 2, the same slab at the same size and the same position in every cell, cells well apart, nothing cut off. Plain pure black background (#000000), no gradient.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the singing-dunes world (packed pale golden sand with wind ripples on top, terracotta sandstone with horizontal strata below): copy only its materials and colours. Image 2 shows light effects from the same game on black: copy ONLY the softness of their light. Do not copy the drawings of either image.
SUBJECT: a glowing platform of the singing dunes: a thin, long slab of terracotta sandstone with fine horizontal strata, about six times longer than it is tall, its top perfectly flat and horizontal, a row of small square oasis-turquoise tiles inlaid along its side, each rounded end set with one small round turquoise stone.
LAYOUT: Row 1, the slab lights up: drawing 1, only a thin dotted outline in pale turquoise showing the switched-off slab; drawings 2 to 6, the sandstone fills with a warm amber light coming from inside, until it glows fully on drawing 6. Row 2, the slab switches off: from full light down to the dotted outline alone. Soft, tight glow around the slab only.
DO NOT INCLUDE: rays, sparkles flying away, leaf, flower, plant, crystal, purple, violet, pink, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in row 1, 4 in row 2, 10 in all, on pure black.
```

### 07 · W06-18 (1) — Bloc cassable des dunes · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-18-1_bloc-cassable-dunes_9_v3.png ; 3 blocs + 6 débris, fissures ambre)
- **Joindre, dans cet ordre :**
  1. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** 4:3
- **Au tri, vérifier :** trois blocs puis six débris ; le bloc reprend le bloc de remplissage du kit ; fissures ambre ; aucun sable doré lumineux.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: 4:3. A grid of 3 columns and 3 rows, sprites well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the singing-dunes world (packed pale golden sand with wind ripples on top, terracotta sandstone with horizontal strata below): keep exactly its materials, colours and rendering.
SUBJECT: a breakable block of the singing dunes, seen strictly from the side.
LAYOUT: Row 1, exactly 3 drawings, same size and same position in each cell: 1 a square block of terracotta sandstone with horizontal strata and small pale pebbles, the size of one tile of Image 1 (the same stone as the kit fill block), no sand on top; 2 the same block at the same place and size, split by cracks that glow with a soft amber light; 3 the same block collapsed into a small heap of sandstone chunks and sand. Rows 2 and 3, exactly 6 separate pieces of debris of decreasing size: three sandstone chunks with strata, two small pale pebbles, one small turquoise tile.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise.
DO NOT INCLUDE: sand on top of the block, grass, leaf, crystal, purple, violet, pink, bright blue, text, letters, numbers, logo.
FINAL CHECK: 3 blocks, then 6 pieces of debris; transparent background.
```

### 08 · W06-18 (2) — Bloc du passage secret des dunes · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-18-2_bloc-passage-secret-dunes_3_v3.png ; 3 dessins peints, le 1 reprend le bloc du kit, fissures discrètes, passage peint en profondeur)
- **Joindre, dans cet ordre :**
  1. `R-BLOC-DUNES__W06-01_bloc-de-remplissage_seul.png` — le bloc de remplissage du kit seul, à reprendre tel quel (découpé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** trois dessins peints, pas collés par programme ; le 1 identique au bloc de remplissage du kit (pas au bloc cassable) ; fissures du 2 discrètes mais lisibles ; passage du 3 peint en profondeur. Si ChatGPT annonce une « méthode hybride » ou du code, refuser et redemander.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. One single row of exactly THREE drawings, same size and same position in each cell, cells well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the exact block to draw: the square ground fill block of the world, terracotta sandstone with horizontal strata and small pale pebbles. Copy its shape, its size, its materials and its colours exactly. Paint all three drawings with the image generator, in one and the same soft painted 3D rendering: do not paste Image 1 and do not edit it with code.
SUBJECT: the same block in three states, seen strictly from the side. Drawing 1, normal: identical to Image 1, so that it hides among the ground blocks; nothing on it catches the eye. Drawing 2, hint: identical to drawing 1, except that thin cracks along its strata glow with a faint warm amber light, as if a light were shining behind them: thin painted cracks, soft and integrated in the stone, still readable when the block is shown small; the light stays inside the cracks. Drawing 3, open: the same block with a rounded passage carved through its middle, as tall as two thirds of the block: inside, a short tunnel of the same sandstone, painted in depth (walls lit from the top left, darker toward the back), its rim made of broken stone; a few sandstone chunks and a little sand pushed aside on its edges. The passage is part of the painting, never a flat black shape.
STYLE AND COLOURS: exactly the sandstone of Image 1, soft 3D rendering, light from the top left.
DO NOT INCLUDE: sand dune on top, grass, plants, runes, stars, gold, violet, purple, pink, bright blue, glow outside the block, stone bricks, a doorway with steps, text, letters, numbers, logo.
FINAL CHECK: three drawings in one row; drawing 1 matches Image 1; transparent background.
```

### 09 · W06-12 — Portail de fin de niveau · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-12_portail-dunes_v3.png ; cadre seul, intérieur transparent, rune turquoise éteinte ; sable du sommet à 3 px du bord haut)
- **Joindre, dans cet ordre :**
  1. `R-PORTAIL__O06_portail-cadre_v2.png` — forme et construction du portail seulement
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** cadre seul, intérieur vide et transparent, rune turquoise éteinte. Peut se faire avant le kit.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single object, front view, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the end-of-level portal of the forest world of the same game: keep exactly its shape, its size, its proportions and its arch construction; change only its materials.
SUBJECT: the same portal frame for the singing-dunes world, front view: the arch is built of terracotta sandstone carved with simple geometric patterns, with small inlaid oasis-turquoise tiles; two strips of ochre canvas hang straight down along the outer side of each post, attached at the top; at the top of the arch sits a lantern rune of turquoise stone, unlit. Frame only: the inside of the arch is empty and fully transparent (no surface, no light, no mist, no sand inside it).
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise.
DO NOT INCLUDE: glow, lit lantern, gold, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one portal frame, its inside empty and transparent.
```

### 10 · W06-13 (1) — Parallaxe, couche 1 : ciel · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-13_couche1-ciel_v3.png ; opaque, soleil voilé à 31 % de la largeur, raccord gauche-droite mesuré (écart moyen 1,8 sur 255) ; 1672 × 941)
- **Joindre, dans cet ordre :**
  1. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** image opaque, soleil voilé loin des bords, raccord gauche-droite (mêmes couleurs à la même hauteur).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the singing-dunes world. Fully opaque.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the singing-dunes world (packed pale golden sand with wind ripples on top, terracotta sandstone with horizontal strata below): use ONLY its colours; draw none of its pieces.
SUBJECT: the sky: a pale desert sky, pale blue at the top, softening to pale yellow near the horizon at the bottom; one veiled sun, a soft pale cream disc without rays, in the upper part of the image at about 30 % of its width, well away from both side edges; two or three long, thin, pale streaks of high cloud drifting horizontally. The left and right edges must match seamlessly so that the image can be repeated horizontally: the same colours at the same height on both edges.
STYLE AND COLOURS: soft painted style, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise, low contrast so the action stays readable.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, ladder, lantern, floating lights, glowing amber, pink, violet, purple, ground, dunes, sun rays, stars, birds, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 11 · W06-13 (2) — Parallaxe, couche 2 : lointain · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-13_couche2-lointain_v3.png ; dunes + mesa à 64 % de la largeur ; la crête touche les deux bords à 66 % de la hauteur (au lieu de 60), à la même hauteur des deux côtés, couleurs raccord (écart moyen 3,5))
- **Joindre, dans cet ordre :**
  1. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** bande de dunes lointaines, haut transparent, la ligne de crête touche les deux bords à 60 % de la hauteur.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the singing-dunes world. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the singing-dunes world (packed pale golden sand with wind ripples on top, terracotta sandstone with horizontal strata below): use only its colours; draw none of its pieces and ignore its background.
SUBJECT: the far distance: a low band of large, distant rolling dunes and one flat-topped mesa, hazy and softened by distance, in pale ochre and soft terracotta, running across the whole width of the image. The mesa stands at about 60 % of the width, well away from both edges. The top line of the band gently undulates between 55 % and 65 % of the image height from the top, and meets the left and right edges at exactly the same height, 60 % from the top, with the same colours on both sides. The band fills everything below it down to the bottom edge. Draw no sky, no sun and no clouds: everything above the band is fully transparent.
STYLE AND COLOURS: soft painted style, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise, low contrast so the action stays readable.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, ladder, lantern, floating lights, glowing amber, pink, violet, purple, sky, sun, clouds, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 12 · W06-13 (3) — Parallaxe, couche 3 : intermédiaire · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-13_couche3-intermediaire_v3_voile-a-couper.png ; dunes jusqu'au bas, oasis au milieu, palmiers loin des bords, raccord à 66 % des deux côtés ; voile 6,6 % coupé → R-DUNES-FOND)
- **Joindre, dans cet ordre :**
  1. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** dunes moyennes, palmiers jamais coupés par les bords, haut transparent ; raccord à 65 %. Au tri : la couche validée (voile coupé) devient **R-DUNES-FOND**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the singing-dunes world. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the singing-dunes world (packed pale golden sand with wind ripples on top, terracotta sandstone with horizontal strata below): use only its colours; draw none of its pieces and ignore its background.
SUBJECT: mid-distance: a continuous band of medium dunes whose top stays between 55 % and 70 % of the image height from the top, with three small groups of date palms and, in the middle, a distant oasis: a small pool of turquoise water among a few palms. The palms rise higher, up to about 30 % from the top, and none of them is cut by the left or right edge. Only the dunes meet the left and right edges, at the same height (65 % from the top) and with the same colours on both sides, so that the layer can be repeated horizontally without a seam. The dunes fill everything below their top line down to the bottom edge of the image, with no gap and no straight cut. Draw no sky, no sun and no clouds: everything above the dunes and the palms is fully transparent.
STYLE AND COLOURS: soft painted style, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise, low contrast so the action stays readable.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, ladder, lantern, floating lights, glowing amber, pink, violet, purple, sky, sun, clouds, hanging palm fronds reaching the ground, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 13 · W06-13 (4) — Parallaxe, couche 4 : proche · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-13_couche4-proche_deux-palmiers_v3.png ; deux troncs de palmier à 22 % et 75 % de la largeur, marges vides de 187 et 190 px ; le pied (rocher) s'arrête 13 px au-dessus du bas, caché par le sol)
- **Joindre, dans cet ordre :**
  1. `R-COUCHE-PROCHE__W03-16_couche4-mid-near_deux-troncs_v2.png` — composition d’une couche proche seulement
  2. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** deux troncs de palmier entiers à un quart de chaque bord, bords gauche et droit vides, rien de suspendu.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the singing-dunes world. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is a validated near layer of another world of the same game: copy ONLY its composition (two complete trunks, each about a quarter of the image width from its side edge, rising from the bottom edge and leaving through the top edge, a wide fully transparent margin on the left and on the right), not its trees, not its rope bands and not its colours. Image 2 is the validated terrain kit of the singing-dunes world: take its colours and materials.
SUBJECT: near the action: exactly two tall date-palm trunks, ringed and slightly curved, each about a quarter of the image width from its side edge, rising from the bottom edge and leaving through the top edge (only a few frond tips visible at the very top); at the foot of each trunk, one rounded terracotta sandstone rock and a tuft of dry grass. Nothing between the trunks. The left and right edges stay empty: no trunk, frond, rock or grass touches or is cut by the left or right edge; a wide fully transparent margin on each side. Everything around the trunks is fully transparent.
STYLE AND COLOURS: soft painted style, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise, low contrast so the action stays readable.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, ladder, lantern, floating lights, glowing amber, pink, violet, purple, sky, sun, rope bands, horizontal rope, hanging fronds reaching the ground, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 14 · W06-14 — Avant-plan · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-14_avant-plan-silhouettes_5_v3.png ; 5 éléments séparés, seule la palme touche le haut (bord gauche libre à 3 px), luminance max 127 (≤ gris moyen), bas vide)
- **Joindre, dans cet ordre :**
  1. `R-AVANT-PLAN__W04-14_avant-plan-silhouettes_5_v2.png` — composition d’un avant-plan seulement
  2. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** cinq éléments sombres (palme, rocher, jarre, deux touffes d’herbes), séparés, aucun ne touche le bas de l’image, aucune bande de sol, tous plus sombres que le kit.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly FIVE separate foreground elements, side view, each one whole, each surrounded by empty transparent space. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated foreground sheet of another world of the same game: copy ONLY its composition (five separate dark elements, almost silhouettes, floating on a fully transparent background, far apart, one branch coming down from the top edge, nothing standing on a ground and nothing along the bottom edge); do not copy its clouds, its branch, its sail, its rock or its lilac colours. Image 2 is the validated terrain kit of the singing-dunes world: take only its materials (sandstone, sand, palm wood).
SUBJECT: the foreground elements of the singing-dunes world, the things that pass between the camera and the hero.
LAYOUT: 1 top left: one palm frond coming down from the top edge, cut flat by the top edge (the only element that touches an edge); 2 top right: a dark rounded sandstone rock floating on its own; 3 middle: a big clay jar floating on its own, no ground under it; 4 lower left: a tall clump of dry grass bending to the right, bound at its base, floating, its base well above the bottom edge; 5 lower right: a second tall clump of dry grass bending to the left, bound at its base, floating, its base well above the bottom edge.
STYLE AND COLOURS: all five in dark terracotta and dark ochre, nearly flat, very soft, like shapes seen against the light; the brightest part of any element is darker than mid-grey. The bottom tenth of the image is completely empty and transparent.
DO NOT INCLUDE: branch, ground strip, sand bank, dune along the bottom, stones along the bottom, flowers, fireflies, specks of light, lantern, flag, bunting, glow, light yellow, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: five separate elements, none standing on the bottom edge; transparent background.
```

### 15 · EN21-A — Scorpion de grès, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN21-A_scorpion-gres_concept_10_v3.png ; 10 dessins, plume au bout de la queue, pinces rondes ; air grognon (sourcils froncés) en vue de face et en ligne 2, comme demandé (« grumpy ») ; → R-SCORPION)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; queue terminée par une plume douce, aucun dard, pinces arrondies sans pointe. Au tri, découper la vue de profil seule : elle devient **R-SCORPION**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (pale golden sand, ochre, terracotta, oasis turquoise); draw none of its pieces.
CHARACTER: the Sandstone Scorpion: a small scorpion made of matte felted wool (not glossy, not plastic): a rounded body of soft overlapping plates in terracotta and pale sand, with faint horizontal strata like smooth sandstone; on the front of its head, two big round dark-brown eyes with white highlights and a small closed mouth; two short rounded pincers like soft mittens, with no sharp points; six short stubby legs; a curled tail of five rounded segments ending in one soft pale-cream feather instead of a stinger. It has no stinger, no teeth and no spikes. Its look is grumpy and proud, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, the tail swaying: 1 tail curled high above its back; 2 tail leaning back; 3 tail curled high; 4 tail leaning slightly forward, pincers raised a little. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open; 2 eyes half closed, pincers lowered; 3 eyes closed, tail lowered and curled beside its body; 4 eyes closed with a small smile, resting low. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: stinger, sharp points, sand, dust, glow, motion lines, symbols, glowing amber, pink, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 16 · EN21-B — Scorpion de grès, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN21-B_scorpion-gres_alerte-marche_6_v3.png ; 6 profils (alerte puis marche) ; sourcils froncés repris du profil validé (air grognon de la planche A) alors que la fiche dit « never frowning » ; pinces ouvertes du 2 à bouts arrondis)
- **Joindre, dans cet ordre :**
  1. `R-SCORPION__EN21-A_scorpion-gres_profil-seul.png` — vue de profil seule de EN21-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, même personnage que la planche A.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Sandstone Scorpion: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Sandstone Scorpion: a small scorpion made of matte felted wool (not glossy, not plastic): a rounded body of soft overlapping plates in terracotta and pale sand, with faint horizontal strata like smooth sandstone; on the front of its head, two big round dark-brown eyes with white highlights and a small closed mouth; two short rounded pincers like soft mittens, with no sharp points; six short stubby legs; a curled tail of five rounded segments ending in one soft pale-cream feather instead of a stinger. It has no stinger, no teeth and no spikes.
LAYOUT: all six in strict side view facing right, a warning, then a walk to the right, on the same invisible ground line: 1 standing, tail curled; 2 tail raised straight up, feather high, pincers open (the warning); 3 tail held high, body low, eyes on the target ahead; 4 walking to the right, its near legs forward; 5 its far legs forward; 6 its near legs forward again, tail curled. Eyes open in all six, never frowning.
DO NOT INCLUDE: stinger, sharp points, sand, dust, glow, motion lines, symbols, glowing amber, pink, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 17 · EN22-A — Serpent des sables, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN22-A_serpent-sables_concept_10_v3.png ; 10 dessins, yeux turquoise, écailles en tuiles, ni crochets ni langue → R-SERPENT)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; yeux turquoise, écailles en petites tuiles, ni crochets ni langue fourchue. Au tri, découper la vue de profil seule : elle devient **R-SERPENT**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (pale golden sand, ochre, terracotta, oasis turquoise); draw none of its pieces.
CHARACTER: the Sand Snake: a small snake made of matte felted wool (not glossy, not plastic): pale golden sand colour, its back covered with small rounded tile-like scales in sand and pale terracotta, a pale cream belly; a rounded head with two big round oasis-turquoise eyes with dark pupils and white highlights, and a small closed smile. It has no fangs, no forked tongue, no rattle and no hood. Its look is curious and sly, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, coiled loosely with its head raised: 1 head upright; 2 head leaning back; 3 head upright; 4 head leaning forward, a slow blink. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open; 2 eyes half closed, head lowering; 3 eyes closed, head resting on its coils; 4 coiled in a round spiral, eyes closed, a small smile. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: sand, dust, splash, fangs, tongue, glow, motion lines, symbols, glowing amber, pink, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 18 · EN22-B — Serpent des sables, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN22-B_serpent-sables_glisse-bond_6_v3.png ; 6 profils (glisse puis bond) ; le bond du 4 est plus une montée en S qu'une haute arche)
- **Joindre, dans cet ordre :**
  1. `R-SERPENT__EN22-A_serpent-sables_profil-seul.png` — vue de profil seule de EN22-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, même personnage que la planche A.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Sand Snake: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Sand Snake: a small snake made of matte felted wool (not glossy, not plastic): pale golden sand colour, its back covered with small rounded tile-like scales in sand and pale terracotta, a pale cream belly; a rounded head with two big round oasis-turquoise eyes with dark pupils and white highlights, and a small closed smile. It has no fangs, no forked tongue, no rattle and no hood.
LAYOUT: all six in strict side view facing right, it slithers along the ground, then leaps in an arc, all six drawn at the same height in their cells (the sand surface and the height are added by the game: draw the whole snake, no sand): 1 slithering low and flat in a gentle S-curve, head forward; 2 the same, the curve shifted; 3 head starting to rise; 4 the leap: body rising in a high arch, head forward and up; 5 top of the arch, head turning down; 6 coming down head first, body following in a curve. Eyes open in all six, never frowning.
DO NOT INCLUDE: sand, dust, splash, fangs, tongue, glow, motion lines, symbols, glowing amber, pink, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 19 · EN23-A — Cactus-grelot, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN23-A_cactus-grelot_concept_10_v3.png ; 10 dessins, sans épines, fleur crème (cœur jaune), grelot ; au dernier dessin le grelot posé est séparé du corps (à garder avec lui à la découpe) ; voile léger 8,5 % → R-CACTUS)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; aucune épine, une petite fleur crème sur la tête (repère de la roulade), grelot de graines dans une main. Au tri, découper la vue de profil seule : elle devient **R-CACTUS**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (pale golden sand, ochre, terracotta, oasis turquoise); draw none of its pieces.
CHARACTER: the Rattle Cactus: a small round barrel cactus made of matte felted wool (not glossy, not plastic): soft sage green with rounded vertical ribs and tiny pale cream dots instead of spines; on top of its head, one small pale-cream flower; two big round dark-brown eyes with white highlights and a small closed smile; two short stubby arms, one of them holding a small round dry seed-pod rattle in pale tan; two short round feet. It has no spines, no thorns and no teeth. Its look is mischievous, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, shaking its rattle: 1 rattle held low; 2 rattle raised to the height of its eyes; 3 rattle held low; 4 rattle raised, a slow blink. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open; 2 eyes half closed, rattle lowered; 3 eyes closed, sitting down, arms against its body; 4 eyes closed with a small smile, the rattle resting at its feet. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: spines, thorns, sand, dust, glow, motion lines, symbols, yellow-orange flower, glowing amber, pink, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 20 · EN23-B — Cactus-grelot, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN23-B_cactus-grelot_roulade_8_v3.png ; le cactus entier tourne, fleur à 12 h, 1 h 30, 3 h… 10 h 30, à l'envers au 5 ; yeux plissés dessinés en petits traits doublés)
- **Joindre, dans cet ordre :**
  1. `R-CACTUS__EN23-A_cactus-grelot_profil-seul.png` — vue de profil seule de EN23-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** 8 dessins de profil, même personnage que la planche A.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly EIGHT drawings on two rows of four, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Rattle Cactus: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Rattle Cactus: a small round barrel cactus made of matte felted wool (not glossy, not plastic): soft sage green with rounded vertical ribs and tiny pale cream dots instead of spines; on top of its head, one small pale-cream flower; two big round dark-brown eyes with white highlights and a small closed smile; two short stubby arms, one of them holding a small round dry seed-pod rattle in pale tan; two short round feet. It has no spines, no thorns and no teeth.
LAYOUT: all eight in strict side view facing right, it rolls to the right like a ball, arms and feet tucked in, eyes squeezed shut, the rattle held against its body; the cream flower is the marker of the rotation: eight drawings on two rows of four, the cactus turning clockwise: the flower at 12 o’clock on drawing 1, then 1:30, 3, 4:30, 6, 7:30, 9 and 10:30 on drawing 8. The WHOLE cactus turns as one solid ball, like a wheel: its face, its tucked arms, its feet and its rattle turn with the flower, by 45 degrees from one drawing to the next; on drawing 5 the cactus is completely upside down, its face at the bottom and its feet at the top. Same size and same centre in every cell.
DO NOT INCLUDE: spines, thorns, sand, dust, glow, motion lines, symbols, yellow-orange flower, glowing amber, pink, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: eight drawings on two rows of four, all facing right, the same character as Image 1; transparent background.
```

### 21 · EN24-A — Gerboise-ressort, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN24-A_gerboise-ressort_concept_10_v3.png ; 10 dessins, grandes oreilles, longues pattes arrière, queue à houppe (moins longue que demandé) → R-GERBOISE)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; grandes oreilles, longues pattes arrière, longue queue à houppe. Au tri, découper la vue de profil seule : elle devient **R-GERBOISE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (pale golden sand, ochre, terracotta, oasis turquoise); draw none of its pieces.
CHARACTER: the Spring Jerboa: a small jerboa made of matte felted wool (not glossy, not plastic): pale sand fur with a cream belly; very big rounded ears with pale terracotta insides; two big round dark-brown eyes with white highlights, a tiny nose and a small closed mouth; tiny front paws held against its chest; very long thin hind legs with long feet; a very long thin tail ending in a fluffy cream tuft. It has no teeth showing, no claws and no clothes. Its look is jumpy and nervous, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, standing on its hind legs: 1 upright; 2 ears twitching back; 3 crouching slightly; 4 upright, a slow blink. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open; 2 eyes half closed, ears lowering; 3 sitting down, ears folded back, eyes closed; 4 curled up, its tail around its feet, eyes closed, a small smile. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: sand, dust, glow, motion lines, symbols, glowing amber, pink, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 22 · EN24-B — Gerboise-ressort, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN24-B_gerboise-ressort_bond_6_v3.png ; 6 profils du bond ; dessinés le long d'un arc au lieu de la même hauteur : chaque dessin est à recaler à la découpe (séparés, rien de coupé) ; voile léger 7,9 %)
- **Joindre, dans cet ordre :**
  1. `R-GERBOISE__EN24-A_gerboise-ressort_profil-seul.png` — vue de profil seule de EN24-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, même personnage que la planche A.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Spring Jerboa: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Spring Jerboa: a small jerboa made of matte felted wool (not glossy, not plastic): pale sand fur with a cream belly; very big rounded ears with pale terracotta insides; two big round dark-brown eyes with white highlights, a tiny nose and a small closed mouth; tiny front paws held against its chest; very long thin hind legs with long feet; a very long thin tail ending in a fluffy cream tuft. It has no teeth showing, no claws and no clothes.
LAYOUT: all six in strict side view facing right, a bounce in an arc to the right, all six drawn at the same height in their cells (the game moves it up and down): 1 crouched low, ready; 2 take-off, hind legs stretched straight; 3 rising, body stretched forward; 4 top of the arc, legs tucked, tail stretched back; 5 coming down, hind legs reaching forward; 6 landing, crouched. Eyes open in all six, never frowning.
DO NOT INCLUDE: sand, dust, glow, motion lines, symbols, glowing amber, pink, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 23 · FX31 — Écho des dunes · ✅ FAIT ET VALIDÉ (11 déc. 2026, FX31_echo-des-dunes_12_v3_fond-noir.png ; noir pur ; 6 anneaux turquoise au centre sombre, aucun disque plein ; 6 états du sable jusqu'à la dalle)
- **Joindre, dans cet ordre :**
  1. `R-FX__FX01-FX10_collecte-luciole-balise_12_v2_fond-noir.png` — douceur de la lumière seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** fond noir pur ; ligne 1 : anneaux turquoise au centre toujours sombre ; ligne 2 : sable qui monte puis devient dalle ; aucun disque plein. Le panda reprend son animation de lanterne PL12 : rien d’autre à générer pour ce pouvoir.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Two rows of exactly SIX cells each, same size, well apart, the effect centred at the same place in each cell. Plain pure black background (#000000), no gradient.
ATTACHED IMAGES: Image 1 shows light effects from the same game on black: copy ONLY the softness of their light; do not copy its drawings.
SUBJECT: the dune echo. Row 1, a sound wave: 1 a small soft ring of pale oasis-turquoise light, about a sixth of the cell width; 2 the ring wider; 3 wider, with a second, fainter ring inside it; 4 almost the full width of the cell, at its brightest; 5 full width, thinner and fainter; 6 almost faded. The centre of the rings stays dark in every drawing. Row 2, singing sand rising into a slab, pale golden sand grains with a faint turquoise shimmer: 7 a low swirl of grains on an invisible line; 8 the grains rising in a short column; 9 a tall column of grains; 10 the column spreading sideways; 11 the grains packing into a flat horizontal slab; 12 a solid flat slab of pale packed sand with a faint turquoise edge.
DO NOT INCLUDE: filled disc, flash, rays, stars, sparkles, character, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 rings in row 1, 6 sand drawings in row 2, on pure black.
```

### 24 · O27 — Puits de l’oasis · ✅ FAIT ET VALIDÉ (11 déc. 2026, O27_puits-oasis_3_v3.png ; 3 états au même endroit (sec, eau qui monte, plein) ; jeune palmier qui reverdit, fleurs crème)
- **Joindre, dans cet ordre :**
  1. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois états du même puits au même endroit ; eau turquoise seulement dans le dernier ; fleur du palmier crème, jamais rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly THREE drawings of the same object, same size and same place in each cell, well apart, strict side view. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the singing-dunes world (packed pale golden sand with wind ripples on top, terracotta sandstone with horizontal strata below): copy ONLY its materials, its colours and its scale; draw none of its pieces.
SUBJECT: a round stone well of terracotta sandstone, about one and a half tiles tall, with a small young date palm growing beside it on its right. 1 dry: the well cracked and dusty, its opening dark, the young palm withered with drooping brown fronds; 2 the water rising: a glint of turquoise water visible at the top of the opening, the young palm straightening up, its fronds turning pale green; 3 full: the well filled to the brim with calm oasis-turquoise water, the young palm green and healthy with a few small cream flowers.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise.
DO NOT INCLUDE: water overflowing, splash, rays, glow, character, rope, bucket, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three drawings in one row of the same well; transparent background.
```

### 25 · P21 + P22 — Tempête de sable et buissons d’épines · ✅ FAIT ET VALIDÉ (11 déc. 2026, P21-P22_tempete-sable-buissons-epines_6_v3.png ; rideau de tempête en 3 états (pourpre au plus épais), 3 buissons aux épines en perles pourpres ; voile presque invisible (alpha 1 à 7))
- **Joindre, dans cet ordre :**
  1. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** ligne 1 : trois états du même rideau de tempête ; ligne 2 : trois buissons aux épines arrondies pourpres (le violet-pourpre signale un danger dans tout le jeu, guide § 1).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Two rows of exactly THREE drawings each, same size, well apart, nothing cut off, strictly from the side. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the singing-dunes world (packed pale golden sand with wind ripples on top, terracotta sandstone with horizontal strata below): copy ONLY its materials, its colours and its scale; draw none of its pieces.
SUBJECT: two dangers of the singing dunes; in this game, a dusky purple touch marks a danger.
LAYOUT: Row 1, a sandstorm curtain announced, two tiles wide and three tiles tall, the same outline in all three: 1 first grains: a thin, sparse veil of pale sand grains; 2 the thick curtain: a dense swirling wall of ochre sand with a few dusky purple streaks in its thickest part; 3 falling back: a low, thinning cloud of grains settling down. Row 2, three dry thorn bushes, each about one tile tall, different shapes: dry pale-ochre twigs whose thorns are tinted a clear dusky purple; every thorn is a short, blunt rounded nub with a soft ball-shaped tip, like a felt bead, never a sharp point.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise, the dusky purple only on the dangerous parts.
DO NOT INCLUDE: ground, character, face, eyes, glow, pink, glowing amber, purple anywhere else, text, letters, numbers, logo.
FINAL CHECK: 3 storm drawings in row 1, 3 thorn bushes in row 2; transparent background.
```

### 26 · P23 — Rocher roulant · ✅ FAIT ET VALIDÉ (11 déc. 2026, P23_rocher-roulant_8_v3.png ; fissure pourpre à 12 h, 1 h 30… 10 h 30, strates qui tournent avec (prompt précisé d'avance comme pour le cactus) ; les cailloux incrustés changent un peu de place d'un dessin à l'autre)
- **Joindre, dans cet ordre :**
  1. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** huit dessins du même rocher, même taille et même centre ; la fissure pourpre (danger) sert de repère de rotation.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly EIGHT drawings on two rows of four, same size and same centre in every cell, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the singing-dunes world (packed pale golden sand with wind ripples on top, terracotta sandstone with horizontal strata below): copy ONLY its materials, its colours and its scale; draw none of its pieces.
SUBJECT: a round boulder of terracotta sandstone with horizontal strata, about one and a half tiles tall, rolling to the right. One crack on its surface is tinted a clear dusky purple (in this game, purple marks a danger) and serves as the marker of the rotation: the boulder turns clockwise, the crack at 12 o’clock on drawing 1, then 1:30, 3, 4:30, 6, 7:30, 9 and 10:30 on drawing 8. The WHOLE boulder turns as one solid ball, like a wheel: its strata, its pebbles and the crack all turn together, by 45 degrees from one drawing to the next, while the light stays from the top left.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise.
DO NOT INCLUDE: ground, sand, dust, motion lines, face, eyes, glow, pink, glowing amber, purple anywhere else than the crack, text, letters, numbers, logo.
FINAL CHECK: eight drawings of the same boulder; transparent background.
```

### 27 · W06-15 — Arène de Dunaroc (fond) · ✅ FAIT ET VALIDÉ (11 déc. 2026, W06-15_arene-dunaroc_fond_v3.png ; opaque ; 3 puits vides, bassin sec craquelé au centre, palmiers flétris ; tiers bas uni ocre plus sombre)
- **Joindre, dans cet ordre :**
  1. `R-DUNES-FOND__W06-13_couche3-intermediaire_v3_voile-coupe.png` — la couche 3 de W06-13 validée : style peint et couleurs du fond (créée au tri de la demande 12)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** image opaque, exactement trois puits vides, tiers bas calme et uni, aucun personnage.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9, fully opaque, painted background of a guardian arena.
ATTACHED IMAGES: Image 1 is a background layer of the same world: copy ONLY its soft painted style and its colours; do not copy its shapes.
SUBJECT: a dried-up oasis among the dunes under a pale, hazy, white-hot sky. In the centre, a dry pool: a shallow round basin of pale stone, empty and cracked. Around it, exactly THREE round stone wells, empty and dry: one on the left, one in the centre behind the pool, one on the right. A few withered date palms with drooping brown fronds; large dunes far behind. The bottom third of the image is a calm, even area of shaded ochre sand, slightly darker than the rest, with no detail.
STYLE AND COLOURS: a warm, quiet desert painted only in pale golden sand, ochre, terracotta and oasis turquoise, low contrast so the action stays readable.
DO NOT INCLUDE: water, lantern, floating lights, sun rays, character, guardian, tortoise, rocks or plants in the bottom third, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three empty wells, not two, not four; the bottom third calm and even.
```

### 28 · G06-A — Dunaroc, concept · ✅ FAIT ET VALIDÉ (11 déc. 2026, G06-A_dunaroc-concept_3_v3.png ; 3 vues ; carapace en dunes, bassin sec + 2 palmiers flétris, cœur turquoise (un peu brillant), sourcils tristes relevés au milieu ; → R-DUNAROC + R-DUNAROC-PROFIL (vue 2 seule))
- **Joindre, dans cet ordre :**
  1. `R-PANDA__REF01_M09_profils_droite_gauche.png` — échelle et rendu peluche seulement
  2. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois vues ; carapace en dunes avec la petite oasis asséchée et deux palmiers flétris ; cœur turquoise éteint ; sourcils tristes vers le haut. Peut se faire avant le kit. Au tri : le concept entier devient **R-DUNAROC**, la vue de profil seule **R-DUNAROC-PROFIL**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly THREE views of the same character side by side, same scale, standing on the same invisible ground line, well apart. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the hero of the game, a small red panda plush: use it ONLY for scale; do not draw it. Image 2 is an enemy from the same game: copy ONLY its soft felted 3D rendering and its light from the top left; do not draw it.
CHARACTER: the guardian of the singing-dunes world, Dunaroc, a huge, heavy and gentle old tortoise made of matte felted wool (not glossy, not plastic, not stone shine): its head, neck and four thick legs are terracotta sandstone with faint horizontal strata, each foot with three round toenails; a broad, high-domed shell of pale golden sand covered in soft rolling dunes, with no spikes and no plates; on top of the shell, a small dried-up oasis: an empty round pool of cracked pale stone and two small withered date palms with drooping brown fronds; set in the middle of the side of its shell, one round oasis-turquoise stone like a heart, dull and unlit; big gentle tired eyes, dark brown with white highlights, under heavy eyelids; a small closed mouth; a short stubby tail. It has no teeth, no claws, no horns, no crown and no armour. About three times taller than the red panda. Lost and tired rather than mean: a sad, weary face, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
LAYOUT: 1 front view; 2 strict side view facing right, the shell, the oasis and all four legs clearly visible; 3 three-quarter view.
DO NOT INCLUDE: glow or effect outside its body, water, sand around it, ground, resemblance to any Nintendo, Pokémon or Sega character, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three views of the same character; transparent background.
```

### 29 · G06-B — Dunaroc, attente · ✅ FAIT ET VALIDÉ (11 déc. 2026, G06-B_dunaroc-attente_6_v3.png ; 6 dessins séparés mais serrés (5 à 7 px entre eux), plus petits que la référence (≈ 355 px de large) ; respiration de la carapace, clignement au 4 ; sourcils de profil comme sur R-DUNAROC-PROFIL (paupières lourdes) ; → R-DUNAROC-ATTENTE)
- **Joindre, dans cet ordre :**
  1. `R-DUNAROC-PROFIL__G06-A_dunaroc_profil-seul.png` — vue de profil seule du concept validé
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; carapace en dunes, oasis et deux palmiers, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. Au tri : la planche validée devient **R-DUNAROC-ATTENTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: Dunaroc, a huge, heavy and gentle old tortoise made of matte felted wool (not glossy, not plastic, not stone shine): its head, neck and four thick legs are terracotta sandstone with faint horizontal strata, each foot with three round toenails; a broad, high-domed shell of pale golden sand covered in soft rolling dunes, with no spikes and no plates; on top of the shell, a small dried-up oasis: an empty round pool of cracked pale stone and two small withered date palms with drooping brown fronds; set in the middle of the side of its shell, one round oasis-turquoise stone like a heart, dull and unlit; big gentle tired eyes, dark brown with white highlights, under heavy eyelids; a small closed mouth; a short stubby tail. It has no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, idle, breathing slowly in place on its four legs: 1 at rest; 2 its shell rises a little as it breathes in; 3 shell at its highest; 4 shell coming down, a slow blink; 5 at rest; 6 head lowered a little, eyes open. Tired and a little sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed. The turquoise heart stays dull.
DO NOT INCLUDE: sand wave, sandstorm, flying rocks, dust, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 30 · G06-C — Dunaroc, marche · ✅ FAIT ET VALIDÉ (11 déc. 2026, G06-C_dunaroc-marche_8_v3.png ; 8 dessins séparés, petits (≈ 253 px de large) ; museau du dessin 8 au bord droit (dernière colonne alpha ≤ 98, au plus 1 px perdu) ; pattes qui se lèvent tour à tour)
- **Joindre, dans cet ordre :**
  1. `R-DUNAROC-PROFIL__G06-A_dunaroc_profil-seul.png` — vue de profil seule du concept validé
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 8 dessins de profil ; carapace en dunes, oasis et deux palmiers, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 8 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: Dunaroc, a huge, heavy and gentle old tortoise made of matte felted wool (not glossy, not plastic, not stone shine): its head, neck and four thick legs are terracotta sandstone with faint horizontal strata, each foot with three round toenails; a broad, high-domed shell of pale golden sand covered in soft rolling dunes, with no spikes and no plates; on top of the shell, a small dried-up oasis: an empty round pool of cracked pale stone and two small withered date palms with drooping brown fronds; set in the middle of the side of its shell, one round oasis-turquoise stone like a heart, dull and unlit; big gentle tired eyes, dark brown with white highlights, under heavy eyelids; a small closed mouth; a short stubby tail. It has no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 8 in strict side view facing right, a slow, heavy walk toward the right, always on its four legs: 1 near front leg lifting; 2 near front leg planted forward; 3 near back leg lifting; 4 near back leg planted forward; 5 far front leg lifting; 6 far front leg planted forward; 7 far back leg lifting; 8 far back leg planted forward. The head stays level, the palms on its shell sway a little. eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: sand wave, sandstorm, flying rocks, dust, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 8 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 31 · G06-D — Dunaroc, avertissement · ✅ FAIT ET VALIDÉ (11 déc. 2026, G06-D_dunaroc-avertissement_4_v3.png ; 4 dessins ; s'arrête inquiet, rentre la tête par étapes, pattes qui plient ; sourcils inquiets)
- **Joindre, dans cet ordre :**
  1. `R-DUNAROC-PROFIL__G06-A_dunaroc_profil-seul.png` — vue de profil seule du concept validé
  2. `R-DUNAROC-ATTENTE__G06-B_dunaroc-attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; carapace en dunes, oasis et deux palmiers, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Dunaroc, a huge, heavy and gentle old tortoise made of matte felted wool (not glossy, not plastic, not stone shine): its head, neck and four thick legs are terracotta sandstone with faint horizontal strata, each foot with three round toenails; a broad, high-domed shell of pale golden sand covered in soft rolling dunes, with no spikes and no plates; on top of the shell, a small dried-up oasis: an empty round pool of cracked pale stone and two small withered date palms with drooping brown fronds; set in the middle of the side of its shell, one round oasis-turquoise stone like a heart, dull and unlit; big gentle tired eyes, dark brown with white highlights, under heavy eyelids; a small closed mouth; a short stubby tail. It has no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, a warning before an attack: 1 it freezes, worried, eyes wide open; 2 it starts to pull its head into its shell; 3 head half inside the shell, legs bending, its body lowering; 4 head almost hidden, only its worried eyes visible, legs bent low as if sinking (the sand is added by the game). Worried, eyebrows slanting up toward the middle, never down toward the nose, never frowning; never angry.
DO NOT INCLUDE: sand wave, sandstorm, flying rocks, dust, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 32 · G06-E — Dunaroc, attaque 1, coup de patte · ✅ FAIT ET VALIDÉ (11 déc. 2026, G06-E_dunaroc-coup-de-patte_6_v3.png ; 6 dessins ; patte levée (2-3), frappée (4), yeux fermés (5) ; 3 petits morceaux (poussières) à nettoyer ; sourcils du dessin 4 un peu bas)
- **Joindre, dans cet ordre :**
  1. `R-DUNAROC-PROFIL__G06-A_dunaroc_profil-seul.png` — vue de profil seule du concept validé
  2. `R-DUNAROC-ATTENTE__G06-B_dunaroc-attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; carapace en dunes, oasis et deux palmiers, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Dunaroc, a huge, heavy and gentle old tortoise made of matte felted wool (not glossy, not plastic, not stone shine): its head, neck and four thick legs are terracotta sandstone with faint horizontal strata, each foot with three round toenails; a broad, high-domed shell of pale golden sand covered in soft rolling dunes, with no spikes and no plates; on top of the shell, a small dried-up oasis: an empty round pool of cracked pale stone and two small withered date palms with drooping brown fronds; set in the middle of the side of its shell, one round oasis-turquoise stone like a heart, dull and unlit; big gentle tired eyes, dark brown with white highlights, under heavy eyelids; a small closed mouth; a short stubby tail. It has no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, phase 1 attack, a stamp: 1 standing on its four legs; 2 it lifts its near front leg high; 3 the leg at its highest, body leaning back; 4 it stamps the leg down flat, body low; 5 it holds, body low, eyes squeezed shut; 6 back to standing. The sand wave is added by the game. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, no teeth.
DO NOT INCLUDE: sand wave, sandstorm, flying rocks, dust, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 33 · G06-F — Dunaroc, attaque 2, carapace secouée · ✅ FAIT ET VALIDÉ (11 déc. 2026, G06-F_dunaroc-carapace-secouee_6_v3.png ; 6 dessins ; inclinaison légère gauche/droite (le jeu peut l'accentuer), yeux fermés au 5)
- **Joindre, dans cet ordre :**
  1. `R-DUNAROC-PROFIL__G06-A_dunaroc_profil-seul.png` — vue de profil seule du concept validé
  2. `R-DUNAROC-ATTENTE__G06-B_dunaroc-attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; carapace en dunes, oasis et deux palmiers, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Dunaroc, a huge, heavy and gentle old tortoise made of matte felted wool (not glossy, not plastic, not stone shine): its head, neck and four thick legs are terracotta sandstone with faint horizontal strata, each foot with three round toenails; a broad, high-domed shell of pale golden sand covered in soft rolling dunes, with no spikes and no plates; on top of the shell, a small dried-up oasis: an empty round pool of cracked pale stone and two small withered date palms with drooping brown fronds; set in the middle of the side of its shell, one round oasis-turquoise stone like a heart, dull and unlit; big gentle tired eyes, dark brown with white highlights, under heavy eyelids; a small closed mouth; a short stubby tail. It has no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, phase 2 attack: 1 standing, braced on its four legs; 2 its shell tilts to the left; 3 its shell tilts to the right; 4 tilted left again; 5 tilted right again, eyes squeezed shut; 6 back to standing. The rolling rocks are added by the game: draw nothing falling. Worried, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: sand wave, sandstorm, flying rocks, dust, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 34 · G06-G — Dunaroc, attaque 3, souffle · ✅ FAIT ET VALIDÉ (11 déc. 2026, G06-G_dunaroc-souffle_6_v3.png ; 6 dessins presque collés (0 à 1 px, morceaux séparés : découpe par composante) ; joues gonflées au 3, petit « o » au 4 et 5)
- **Joindre, dans cet ordre :**
  1. `R-DUNAROC-PROFIL__G06-A_dunaroc_profil-seul.png` — vue de profil seule du concept validé
  2. `R-DUNAROC-ATTENTE__G06-B_dunaroc-attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; carapace en dunes, oasis et deux palmiers, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Dunaroc, a huge, heavy and gentle old tortoise made of matte felted wool (not glossy, not plastic, not stone shine): its head, neck and four thick legs are terracotta sandstone with faint horizontal strata, each foot with three round toenails; a broad, high-domed shell of pale golden sand covered in soft rolling dunes, with no spikes and no plates; on top of the shell, a small dried-up oasis: an empty round pool of cracked pale stone and two small withered date palms with drooping brown fronds; set in the middle of the side of its shell, one round oasis-turquoise stone like a heart, dull and unlit; big gentle tired eyes, dark brown with white highlights, under heavy eyelids; a small closed mouth; a short stubby tail. It has no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, phase 3 attack, a long breath: 1 standing, mouth closed; 2 it stretches its neck forward; 3 it breathes in, cheeks puffed; 4 it breathes out, mouth open in a small round "o"; 5 still breathing out, neck stretched; 6 mouth closed again, neck back. The sandstorm is added by the game. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, no teeth.
DO NOT INCLUDE: sand wave, sandstorm, flying rocks, dust, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 35 · G06-H — Dunaroc, récupération · ✅ FAIT ET VALIDÉ (11 déc. 2026, G06-H_dunaroc-recuperation_4_v3.png ; 4 dessins ; à plat, menton au sol, yeux mi-clos, carapace qui monte (3) et redescend)
- **Joindre, dans cet ordre :**
  1. `R-DUNAROC-PROFIL__G06-A_dunaroc_profil-seul.png` — vue de profil seule du concept validé
  2. `R-DUNAROC-ATTENTE__G06-B_dunaroc-attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; carapace en dunes, oasis et deux palmiers, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Dunaroc, a huge, heavy and gentle old tortoise made of matte felted wool (not glossy, not plastic, not stone shine): its head, neck and four thick legs are terracotta sandstone with faint horizontal strata, each foot with three round toenails; a broad, high-domed shell of pale golden sand covered in soft rolling dunes, with no spikes and no plates; on top of the shell, a small dried-up oasis: an empty round pool of cracked pale stone and two small withered date palms with drooping brown fronds; set in the middle of the side of its shell, one round oasis-turquoise stone like a heart, dull and unlit; big gentle tired eyes, dark brown with white highlights, under heavy eyelids; a small closed mouth; a short stubby tail. It has no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, recovery, out of breath, lying flat with its chin resting on the ground, legs spread, eyes half closed: 1 shell low; 2 shell rising as it breathes in; 3 shell at its highest; 4 shell coming down. Tired and sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: sand wave, sandstorm, flying rocks, dust, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 36 · G06-I — Dunaroc, apaisement · ✅ FAIT ET VALIDÉ (11 déc. 2026, G06-I_dunaroc-apaisement_6_v3.png ; 6 dessins ; cœur qui s'allume (2-3), bassin rempli + palmiers verts (4), yeux ouverts et sourire (5-6) ; cœur du dessin 1 déjà assez turquoise)
- **Joindre, dans cet ordre :**
  1. `R-DUNAROC-PROFIL__G06-A_dunaroc_profil-seul.png` — vue de profil seule du concept validé
  2. `R-DUNAROC-ATTENTE__G06-B_dunaroc-attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; carapace en dunes, oasis et deux palmiers, quatre pattes, sourcils jamais froncés, rien dessiné hors du corps. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Dunaroc, a huge, heavy and gentle old tortoise made of matte felted wool (not glossy, not plastic, not stone shine): its head, neck and four thick legs are terracotta sandstone with faint horizontal strata, each foot with three round toenails; a broad, high-domed shell of pale golden sand covered in soft rolling dunes, with no spikes and no plates; on top of the shell, a small dried-up oasis: an empty round pool of cracked pale stone and two small withered date palms with drooping brown fronds; set in the middle of the side of its shell, one round oasis-turquoise stone like a heart, dull and unlit; big gentle tired eyes, dark brown with white highlights, under heavy eyelids; a small closed mouth; a short stubby tail. It has no teeth, no claws, no horns, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, appeasement: 1 eyes closed, face calm, heart dull; 2 the turquoise heart on its shell begins to light up softly, the light staying inside the stone; 3 the heart fully lit in soft turquoise; 4 the small pool on its shell fills with turquoise water and its two palms turn green and stand up straight; 5 it opens its eyes and smiles gently, eyebrows relaxed; 6 it stands calmly, smiling, heart lit, oasis green. Never frowning.
DO NOT INCLUDE: sand wave, sandstorm, flying rocks, dust, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 37 · G06-J — Dunaroc, portrait · ✅ FAIT ET VALIDÉ (11 déc. 2026, G06-J_dunaroc-portrait_v3.png ; trois quarts, sourire, palmiers verts, bassin plein, cœur allumé dans la pierre)
- **Joindre, dans cet ordre :**
  1. `R-DUNAROC__G06-A_dunaroc-concept_3_v3.png` — concept entier validé
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** portrait de trois quarts, souriant, cœur turquoise allumé dedans seulement, oasis verte.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single large portrait. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated concept of this exact character: keep its shape, colours and matte felted rendering.
CHARACTER: Dunaroc, a huge, heavy and gentle old tortoise made of matte felted wool (not glossy, not plastic, not stone shine): its head, neck and four thick legs are terracotta sandstone with faint horizontal strata, each foot with three round toenails; a broad, high-domed shell of pale golden sand covered in soft rolling dunes, with no spikes and no plates; on top of the shell, a small healed oasis: a round pool of pale stone full of calm turquoise water and two small healthy date palms with fresh green fronds standing up straight; set in the middle of the side of its shell, one round oasis-turquoise stone like a heart, softly lit from inside; big gentle eyes wide open, dark brown with white highlights; a small warm smile; a short stubby tail. It has no teeth, no claws, no horns, no crown and no armour.
LAYOUT: a friendly portrait in three-quarter view, showing its head, its front legs and the side of its shell with the turquoise heart; calm and smiling, eyes open, eyebrows relaxed and slanting gently up toward the middle; the heart softly lit in turquoise, the light staying inside the stone; the oasis on its shell green, its pool full of turquoise water.
DO NOT INCLUDE: glow outside its body, sand, sky, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one three-quarter portrait, smiling, green palms, full pool, lit heart; transparent background.
```

## Chapitre 2 (W06-11 à W06-20)

Le décor du chapitre 2 est une teinte de crépuscule faite par le jeu : rien à générer pour lui.

### 38 · EN51-A — Lézard-mirage, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN51-A_lezard-mirage_concept_10_v3.png ; 10 dessins (2, 4, 4) ; voile à alpha 1 à 7 seulement (45 % des pixels, invisible) ; 4 à 5 bandes turquoise au lieu de 3, couleurs un peu vives ; → R-LEZARD (profil seul))
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; corps opaque (le jeu le rend transparent), bandes turquoise pâle, contours de la queue ondulés. Au tri, découper la vue de profil seule : elle devient **R-LEZARD**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (pale golden sand, ochre, terracotta, oasis turquoise); draw none of its pieces.
CHARACTER: the Mirage Lizard: a small lizard made of matte felted wool (not glossy, not plastic), fully opaque: pale golden sand with three soft pale-turquoise bands across its back, a pale cream belly, its colours washed out like a heat haze; the outline of its tail and toes gently wavy; two big round dark eyes with white highlights and a small closed smile; four short legs with rounded toes; a long thin tail. It has no spikes, no frill and no teeth. Its look is shy and elusive, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, flat on the ground: 1 head raised; 2 head lowered, a slow blink; 3 head raised; 4 head turned slightly up, tail curling. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open; 2 eyes half closed; 3 eyes closed, lying flat; 4 eyes closed with a small smile, tail curled around it. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: transparency, ghostly or see-through body, sand, dust, glow, motion lines, symbols, glowing amber, pink, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 39 · EN51-B — Lézard-mirage, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN51-B_lezard-mirage_course-arret_6_v3.png ; 6 dessins ; course 1-4 (le 3 en l'air, 22 px au-dessus de la ligne), arrêt tête levée (5), à plat yeux mi-clos (6))
- **Joindre, dans cet ordre :**
  1. `R-LEZARD__EN51-A_lezard-mirage_profil-seul.png` — vue de profil seule de EN51-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, même personnage que la planche A.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Mirage Lizard: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Mirage Lizard: a small lizard made of matte felted wool (not glossy, not plastic), fully opaque: pale golden sand with three soft pale-turquoise bands across its back, a pale cream belly, its colours washed out like a heat haze; the outline of its tail and toes gently wavy; two big round dark eyes with white highlights and a small closed smile; four short legs with rounded toes; a long thin tail. It has no spikes, no frill and no teeth.
LAYOUT: all six in strict side view facing right, a quick run, then it freezes (the game makes it fade and reappear: draw it fully opaque in all six), on the same invisible ground line: 1 to 4 a quick run loop to the right, legs alternating, tail swaying; 5 it stops and raises its head, eyes wide open; 6 it presses itself flat against the ground, eyes half closed. Never frowning.
DO NOT INCLUDE: transparency, ghostly or see-through body, sand, dust, glow, motion lines, symbols, glowing amber, pink, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 40 · EN52-A — Cruche vivante, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN52-A_cruche-vivante_concept_10_v3.png ; 10 dessins (2, 4, 4) ; frise turquoise en triangles, anse, 2 pieds, pas de bras ; paupières mi-closes l'air endormi, pas fâché ; → R-CRUCHE (profil seul))
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit W06-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; cruche de terre cuite à frise turquoise, deux petites jambes, aucun bras, aucune eau qui coule. Au tri, découper la vue de profil seule : elle devient **R-CRUCHE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (pale golden sand, ochre, terracotta, oasis turquoise); draw none of its pieces.
CHARACTER: the Living Jug: a small round water jug of terracotta clay made of matte felted wool (not glossy, not ceramic shine): a round body, a short neck and a wide round mouth at the top, one small handle on its back; a band of simple oasis-turquoise geometric pattern painted around its belly; a gentle face on its front with two big round dark-brown eyes with white highlights and a small smile; two short stubby legs with round feet. It has no arms, no teeth and no water spilling. Its look is shy and gentle, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, standing: 1 upright; 2 leaning slightly back; 3 upright; 4 leaning slightly forward, a slow blink. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open; 2 eyes half closed; 3 eyes closed, sitting down, legs folded under it; 4 eyes closed with a small smile. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: water, spill, sand, dust, cracks, glow, motion lines, symbols, glowing amber, pink, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 41 · EN52-B — Cruche vivante, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN52-B_cruche-vivante_roulade_6_v3.png ; quart, demi et trois quarts de tour justes (bouche, anse, pieds, visage) ; le jeu tourne avec)
- **Joindre, dans cet ordre :**
  1. `R-CRUCHE__EN52-A_cruche-vivante_profil-seul.png` — vue de profil seule de EN52-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, même personnage que la planche A.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Living Jug: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Living Jug: a small round water jug of terracotta clay made of matte felted wool (not glossy, not ceramic shine): a round body, a short neck and a wide round mouth at the top, one small handle on its back; a band of simple oasis-turquoise geometric pattern painted around its belly; a gentle face on its front with two big round dark-brown eyes with white highlights and a small smile; two short stubby legs with round feet. It has no arms, no teeth and no water spilling.
LAYOUT: all six in strict side view facing right, it leans forward, then rolls to the right, legs tucked in, its body turning clockwise: 1 standing, eyes on the target ahead; 2 leaning far forward (the warning); 3 tipping over at about 45 degrees, legs tucked; 4 turned a quarter turn: mouth pointing right, handle on top, feet on the left, face at the bottom; 5 turned a half turn, upside down: mouth at the bottom, handle on the right, feet at the top, face on the left; 6 turned three quarters: mouth pointing left, handle at the bottom, feet on the right, face on top. The WHOLE jug turns as one solid piece, like a wheel: its face, its handle, its tucked feet and its pattern all turn together with its mouth. Same size and same centre in every cell; eyes open, never frowning.
DO NOT INCLUDE: water, spill, sand, dust, cracks, glow, motion lines, symbols, glowing amber, pink, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 42 · MG16-A — Scarabée roule-dune, concept · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG16-A_scarabee-roule-dune_concept_3_v3.png ; 3 vues ; cuivre terni à patine turquoise, sourcils tristes ; boule à peu près de sa taille (pas deux fois plus grande) ; → R-MG16 + R-MG16-PROFIL)
- **Joindre, dans cet ordre :**
  1. `R-PANDA__REF01_M09_profils_droite_gauche.png` — échelle et rendu peluche seulement
  2. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois vues avec la boule de sable ; cuivre terni à patine turquoise ; ni cornes ni pinces. Au tri : le concept entier devient **R-MG16**, la vue de profil seule (avec sa boule) **R-MG16-PROFIL**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly THREE views of the same character side by side, same scale, standing on the same invisible ground line, well apart. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the hero of the game, a small red panda plush: use it ONLY for scale; do not draw it. Image 2 is an enemy from the same game: copy ONLY its soft felted 3D rendering and its light from the top left; do not draw it.
CHARACTER: a mini-guardian of the singing-dunes world, the Dune-Roller Beetle, a big, round beetle made of matte felted wool (not glossy, not metal shine): its domed wing case is tarnished copper, a dull warm brown with soft patches of oasis-turquoise patina; a small dark-brown head with two big round dark eyes with white highlights and two short antennae ending in small round tips; six short sturdy legs; it always has with it a ball of packed pale golden sand twice as big as itself, with one small pale pebble stuck in it. It has no horns, no pincers, no teeth and no wings spread. The beetle is about twice as tall as the red panda. Lost and sad rather than mean: a sad, worried face, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
LAYOUT: 1 front view, the ball resting beside it on its right; 2 strict side view facing right, its front legs resting on the ball in front of it; 3 three-quarter view, the ball beside it.
DO NOT INCLUDE: glow or effect outside its body, ground, sand trail, resemblance to any Nintendo, Pokémon or Sega character, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three views of the same character with its sand ball; transparent background.
```

### 43 · MG16-B — Scarabée roule-dune, attente · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG16-B_scarabee-attente_4_v3.png ; 4 dessins, pattes avant sur la boule ; antennes levées (2), clignement (4) ; 4 pattes visibles de profil ; → R-MG16-ATTENTE)
- **Joindre, dans cet ordre :**
  1. `R-MG16-PROFIL__MG16-A_scarabee_profil-seul.png` — vue de profil seule du concept validé, avec sa boule
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil avec la boule ; six pattes, sourcils jamais froncés. Au tri : la planche validée devient **R-MG16-ATTENTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character with its sand ball: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Dune-Roller Beetle, a big, round beetle made of matte felted wool (not glossy, not metal shine): its domed wing case is tarnished copper, a dull warm brown with soft patches of oasis-turquoise patina; a small dark-brown head with two big round dark eyes with white highlights and two short antennae ending in small round tips; six short sturdy legs; it always has with it a ball of packed pale golden sand twice as big as itself, with one small pale pebble stuck in it. It has no horns, no pincers, no teeth and no wings spread. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, the sand ball always in front of it on its right, resting on the ground, idle loop, its front legs resting on the ball: 1 at rest; 2 antennae lifting; 3 at rest; 4 a slow blink. Calm and a little sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: sand trail, dust, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character and ball as Image 1; transparent background.
```

### 44 · MG16-D — Scarabée roule-dune, avertissement · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG16-D_scarabee-avertissement_4_v3.png ; 4 dessins ; s'arrête, tête contre la boule, pattes arrière enfoncées, corps bas ; sourcils inquiets (vérifiés de près))
- **Joindre, dans cet ordre :**
  1. `R-MG16-PROFIL__MG16-A_scarabee_profil-seul.png` — vue de profil seule du concept validé, avec sa boule
  2. `R-MG16-ATTENTE__MG16-B_scarabee-attente_4_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil avec la boule ; six pattes, sourcils jamais froncés. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character with its sand ball: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: the Dune-Roller Beetle, a big, round beetle made of matte felted wool (not glossy, not metal shine): its domed wing case is tarnished copper, a dull warm brown with soft patches of oasis-turquoise patina; a small dark-brown head with two big round dark eyes with white highlights and two short antennae ending in small round tips; six short sturdy legs; it always has with it a ball of packed pale golden sand twice as big as itself, with one small pale pebble stuck in it. It has no horns, no pincers, no teeth and no wings spread. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, the sand ball always in front of it on its right, resting on the ground, it gets ready to push: 1 it freezes, worried, eyes wide open; 2 it lowers its head against the ball; 3 it digs its back legs in, body low; 4 it holds, braced against the ball, eyes worried. Worried, eyebrows slanting up toward the middle, never down toward the nose, never frowning; never angry.
DO NOT INCLUDE: sand trail, dust, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character and ball as Image 1; transparent background.
```

### 45 · MG16-E — Scarabée roule-dune, action · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG16-E_scarabee-pousse-boule_6_v3.png ; 6 dessins ; caillou à ≈ 11 h, 2, 4, 6, 8, 10 h (phrase « WHOLE ball » ajoutée d'avance), stries qui tournent, pattes alternées)
- **Joindre, dans cet ordre :**
  1. `R-MG16-PROFIL__MG16-A_scarabee_profil-seul.png` — vue de profil seule du concept validé, avec sa boule
  2. `R-MG16-ATTENTE__MG16-B_scarabee-attente_4_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil avec la boule ; six pattes, sourcils jamais froncés. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character with its sand ball: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: the Dune-Roller Beetle, a big, round beetle made of matte felted wool (not glossy, not metal shine): its domed wing case is tarnished copper, a dull warm brown with soft patches of oasis-turquoise patina; a small dark-brown head with two big round dark eyes with white highlights and two short antennae ending in small round tips; six short sturdy legs; it always has with it a ball of packed pale golden sand twice as big as itself, with one small pale pebble stuck in it. It has no horns, no pincers, no teeth and no wings spread. Lost and sad rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, the sand ball always in front of it on its right, it pushes its ball to the right with its head and front legs, walking forward; the ball rolls clockwise: its pebble at 12 o’clock on drawing 1, then 2, 4, 6, 8 and 10 o’clock on drawing 6; the WHOLE ball turns like a wheel, its wavy ripples turning together with the pebble, by 60 degrees from one drawing to the next; the beetle’s legs alternate step by step. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: sand trail, dust, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character and ball as Image 1; transparent background.
```

### 46 · MG16-I — Scarabée roule-dune, apaisement · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG16-I_scarabee-apaisement_4_v3.png ; corps de profil, tête un peu tournée vers nous (sourires visibles) ; yeux fermés en arcs heureux (2-3), yeux ouverts et sourire (4))
- **Joindre, dans cet ordre :**
  1. `R-MG16-PROFIL__MG16-A_scarabee_profil-seul.png` — vue de profil seule du concept validé, avec sa boule
  2. `R-MG16-ATTENTE__MG16-B_scarabee-attente_4_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil avec la boule ; six pattes, sourcils jamais froncés. 

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character with its sand ball: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: the Dune-Roller Beetle, a big, round beetle made of matte felted wool (not glossy, not metal shine): its domed wing case is tarnished copper, a dull warm brown with soft patches of oasis-turquoise patina; a small dark-brown head with two big round dark eyes with white highlights and two short antennae ending in small round tips; six short sturdy legs; it always has with it a ball of packed pale golden sand twice as big as itself, with one small pale pebble stuck in it. It has no horns, no pincers, no teeth and no wings spread. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, the sand ball always in front of it on its right, resting on the ground, it calms down: its body stays in side view but its head is turned slightly toward the viewer so that both eyes and its mouth are clearly visible in all four; 1 it lets go of the ball, eyes open and soft, eyebrows raised gently, a small relieved smile; 2 it sits back, eyes closed like two happy little arches, a small smile; 3 eyes closed like two happy little arches, a wider gentle smile; 4 sitting peacefully beside its ball, eyes open and bright, a warm smile. Relieved and happy, never bored, never sad, never frowning.
DO NOT INCLUDE: sand trail, dust, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character and ball as Image 1; transparent background.
```

### 47 · MG16-J — Scarabée roule-dune, portrait · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG16-J_scarabee-portrait_v3.png ; de face, souriant, boule et caillou à côté, sourcils détendus)
- **Joindre, dans cet ordre :**
  1. `R-MG16__MG16-A_scarabee-roule-dune_concept_3_v3.png` — concept entier validé
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** portrait de face, souriant.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single large portrait. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated concept of this exact character: keep its shape, colours and matte felted rendering.
CHARACTER: the Dune-Roller Beetle, a big, round beetle made of matte felted wool (not glossy, not metal shine): its domed wing case is tarnished copper, a dull warm brown with soft patches of oasis-turquoise patina; a small dark-brown head with two big round dark eyes with white highlights and two short antennae ending in small round tips; six short sturdy legs; it always has with it a ball of packed pale golden sand twice as big as itself, with one small pale pebble stuck in it. It has no horns, no pincers, no teeth and no wings spread.
LAYOUT: a friendly portrait, front view, its head, antennae and the front of its copper wing case, the top of its sand ball visible beside it; calm and smiling, eyes open, eyebrows relaxed and slanting gently up toward the middle.
DO NOT INCLUDE: glow outside its body, hearts, sparkles, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one front portrait, smiling; transparent background.
```
