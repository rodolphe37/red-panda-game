# Monde 9 — Forges endormies : toutes les demandes, dans l'ordre

**Version 3 des prompts — 12 décembre 2026** · Fichier de travail compagnon de `prompts-chatgpt.md` (v2.40) et du guide (§ 12.50). Il remplace, pour le monde 9, les prompts en français de `prompts-chatgpt.md` : chaque prompt ci-dessous est **en anglais, complet, préambule compris**, à coller tel quel. Même méthode que `prompts-W08.md`, avec les leçons du monde 8 (guide § 12.46) écrites d'avance dans chaque prompt : écart d'au moins 3 % entre deux dessins, marge de 5 % sur les quatre côtés, transparence vraie sans voile, sourire toujours fermé, œil fermé en **U** (jamais en arc qui fait froncer), une forme de corps bien distincte par dessin pour les sauts et les marches, dessins sur une seule ligne droite (le jeu fait l'arc), **portrait (J) avant l'apaisement (I)**, le portrait validé joint à l'apaisement pour garder le visage heureux. Monde validé pour la génération le 12 décembre 2026 (l'utilisateur a demandé de passer au monde 9 après le monde 8).

Déjà fait avant : la carte du monde C15. Le décor du chapitre 2 est une teinte de crépuscule faite par le jeu : rien à générer pour lui. Les chapitres 3 à 5 restent en réserve.

**Nouveau par rapport aux fiches :** W09-07 (plateformes lumineuses des forges) et W09-18 (blocs cassable et secret des forges), comme aux mondes 4 à 8, pour que le monde 9 n'emprunte rien à la forêt. 46 demandes en tout.

**Écarts voulus par rapport aux fiches :**
- **Palette** : basalte gris anthracite, brun de cendre, laiton terne et quelques braises **rouge-orangé sombre**. Les braises ne sont **jamais ambre doré** : l'ambre reste la lumière de la lanterne (plateformes lumineuses, fissures des blocs). Le rose et le magenta sont exclus de tout le jeu ; au tri, le contrôle du rose distingue le rouge-orangé des braises (vert au-dessus du bleu) du rose (bleu proche du vert ou au-dessus).
- **Mécanismes (W09-06)** : quatre lignes de quatre ; le geyser n'a pas de socle seul (la bouche de pierre est dans chaque dessin), la roche qui durcit et le tapis roulant ont 4 dessins au lieu de 3, pour garder une grille régulière ; le tapis a deux milieux (deux pas de l'animation).
- **Ciel (W09-13, couche 1)** : ciel de cendre seul ; le volcan et les cheminées vont sur la couche 2.
- **Fumée, vapeur et lave** : toujours attachées à leur source (bouche, grille, bec) ; le jeu ajoute les panaches, les geysers d'attaque et les braises qui tombent.
- **Braséole** : salamandre à quatre pattes sans griffes, crête de colonnes de basalte à bouts plats et arrondis ; elle « crache » sa coulée **bouche fermée** (joues gonflées, tête en avant, comme le souffle de Corallène), le jeu fait rouler la roche.
- **Marteau-pilon EN35** : faces de frappe plates à bords arrondis, jamais tranchantes.
- **Fourmi de cuivre EN36** : ni mandibules ni dard.
- **Étincelle errante EN58** : flamme feutrée au bout arrondi, sa lumière reste dans son corps.
- **Golem de lave froide MG25** : planche E « frappe puis avance », comme le crabe-ermite (le jeu s'en sert pour l'action et le déplacement).
- **Pièges** : coulée, grille de vapeur et piston en une seule demande (trois lignes), comme sur la fiche.
- **Style des ennemis et des gardiens** pris sur R-ENNEMI-2, comme aux mondes 7 et 8.

## Marche à suivre

1. **Une nouvelle conversation par demande**, dans l'ordre des numéros. Une image ratée se redemande dans une nouvelle conversation, jamais en discutant dans la même.
2. **Choisir le format** indiqué **avant** d'envoyer : un format différent change le nombre de dessins.
3. **Joindre seulement les images listées, dans l'ordre** : le prompt les appelle « Image 1 », « Image 2 » et dit à quoi sert chacune. Elles sont toutes dans `prompts-reference/` (et dans `prompts-reference.zip`).
4. **Coller le bloc entier**, préambule compris, sans le résumer ni le traduire.
5. **Une image presque bonne** (un seul détail faux) : outil de sélection de ChatGPT, entourer la zone, écrire « Change only this area: … ». Pour tout le reste, nouvelle conversation.
6. **Ne pas demander d'autres versions** dans la conversation d'une image réussie : elles reviennent hors fiche.
7. **Refuser une image « assemblée par programme »** : si ChatGPT annonce une « méthode hybride », du code ou une image « vérifiée pixel par pixel », nouvelle conversation, même prompt.
8. Déposer les résultats dans `assets-10-12/W09/`. Une référence marquée « créée au tri de la demande … » attend le tri de cette demande :
   - **01, le kit** → **R-FORGE** (le kit entier) et **R-BLOC-FORGE** (son bloc de remplissage seul) : presque tout le monde en dépend, c'est la première demande ;
   - **12, la couche 3 de la parallaxe** → **R-FORGE-FOND**, pour l’arène (26) ;
   - **la planche A de chaque ennemi** → sa vue de profil seule, pour sa planche B ;
   - **le concept, l'attente et le portrait de Braséole et du golem** → leurs vues de profil, d'attente et leur visage heureux, pour leurs autres planches.
   Le portail (09) et les concepts de Braséole (27) et du golem (41) ne dépendent pas du kit : ils peuvent se faire à tout moment.

## Comment ces prompts sont écrits (et pourquoi)

- **Préambule court en tête** : il annonce une planche de production, pas une illustration.
- **Format, nombre et disposition dans la première ligne**, redits dans « FINAL CHECK » à la fin : le milieu d'un long prompt compte moins.
- **Le rôle de chaque image jointe** (« copy ONLY its colour palette ») : sans cela, il mélange tout ce qu'on lui joint.
- **Le sujet décrit en positif**, puis une seule ligne « DO NOT INCLUDE ».
- **Palette des forges** : basalte, cendre, laiton terne, braises rouge-orangé sombre ; jamais d'ambre doré pour les braises, jamais de rose. Le **violet-pourpre** n'apparaît que sur les dangers (coulée, vapeur, piston), comme dans tout le jeu (guide § 1).
- **Ce qui tourne** (vanne W09-06) : « only the wheel turns: its light always comes from the top left ».
- **Personnages sombres** (boule de suie, Braséole, golem) : « shaded with soft warm grey highlights » pour que leur contour se lise sur le fond sombre du monde.
- **Apaisement et portrait** : le corps reste de profil mais la tête se tourne un peu vers nous pour que le sourire se voie ; sourire toujours fermé ; le personnage guéri n'est plus décrit triste ; le portrait se fait avant et se joint à l'apaisement.
- **Ennemis inoffensifs** : ni dents, ni griffes, ni pointes ; tous les bouts sont arrondis.
- **Fond** : vraie transparence pour les objets et les personnages ; noir pur pour la lumière (W09-07, FX34).

## Chapitre 1 (W09-01 à W09-10)

### 01 · W09-01 — Kit de terrain · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SOL__TL01_terrain-W01_6_v2_voile-coupe.png` — principe du kit seulement (bandes de sol, échelle d’une tuile, rendu)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** six morceaux (3 + 3 : extrémité gauche, bande répétable, extrémité droite ; bloc de remplissage, dessous de bloc suspendu, coin intérieur), dessus de la bande parfaitement plat, raccords gauche-droite sans couture, braises rouge-orangé sombre (jamais ambre doré, jamais rose). Au tri : le kit validé devient **R-FORGE** ; son bloc de remplissage (morceau 4) découpé seul devient **R-BLOC-FORGE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly SIX pieces on two rows of three, all strictly from the side, in cross-section. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the terrain kit of the forest world of the same game: use it ONLY for its principle (strips of ground, proportions, the scale of one tile, soft 3D rendering, light from the top left); do not copy its colours, its materials, its leaves or its layout.
SUBJECT: the terrain kit of the sleeping-forges world, at the foot of a sleeping volcano. Materials: on top, the flat tops of tightly packed hexagonal basalt columns, charcoal grey, dusted with fine pale grey ash, their edges softly rounded; below them, layered dark basalt rock in soft horizontal layers, crossed by a few thin veins of deep red-orange ember, dull and dark as if almost cold, the colour staying inside the veins.
LAYOUT: Row 1 (3 pieces): 1 the left end of a ground strip, rounded and finished on its left side; 2 the repeatable ground strip, its top perfectly flat and horizontal, its left and right sides cut straight so that they join seamlessly when the strip is repeated; 3 the right end, rounded and finished on its right side (the mirror of piece 1). Row 2 (3 pieces): 4 a square fill block of the same layered basalt with a few thin ember veins, no column tops and no ash on top, repeatable in both directions (all four sides join seamlessly); 5 the underside of a floating block: short basalt columns hanging down at different lengths, their ends flat and rounded, with two small rounded drops of cooled grey rock under them; 6 an inner corner: an L-shaped piece where the ash-topped ground strip meets a wall of the same basalt rising on its right, its bottom and its left side cut straight.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta.
DO NOT INCLUDE: forest leaves, grass, flowers, mushrooms, brown forest earth, flowing lava, fire, flames, glow outside the veins, sparkles, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 3 + 3 = 6 pieces; the strip top perfectly flat; no pink and no golden amber anywhere; transparent background.
```

### 02 · W09-02 + W09-11 — Plateformes et architecture · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** douze pièces (6 + 6), dessus plats, rien de suspendu (ni corde ni chaîne), cheminée froide sans fumée, porte vide sans battants, aucune fenêtre éclairée.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly TWELVE separate pieces on two rows of six, all strictly from the side, each one whole and finished on every side. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sleeping-forges world (flat-topped columns of charcoal basalt dusted with fine grey ash on top, layered dark basalt below with thin deep red-orange ember veins): keep exactly its materials, colours, rendering and scale (one tile = the height of its ground strip); do not copy its pieces.
SUBJECT: platforms and architecture of the sleeping-forges world.
LAYOUT: Row 1, six platforms, each with a perfectly flat, horizontal top: 1 a flat basalt slab two tiles wide; 2 a block of hexagonal basalt columns three tiles wide, its column tops forming one flat surface; 3 a long flat forge slab five tiles wide, with a rounded finished end on each side and a regular middle (so that it can be cut into a left end, a repeatable middle and a right end); 4 a riveted beam of dull brass, three tiles wide; 5 a giant iron anvil, its top flat; 6 an iron grate three tiles wide, flat on top, standing on two short basalt pillars. Row 2, six architecture pieces: 7 an arch of basalt columns; 8 a tall pillar of stacked hexagonal basalt columns; 9 a cold brick forge chimney, no smoke; 10 a big forge bellows of brown leather and wood, at rest; 11 a forge doorway framed with riveted brass, an empty dark opening with no doors; 12 a thick bent brass pipe, both ends finished with a round flange.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta.
DO NOT INCLUDE: rope, chain, ladder, pulley, smoke, fire, flowing lava, lit window, glow, sparkles, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 + 6 = 12 pieces; every platform top flat; transparent background.
```

### 03 · W09-03 — Grands éléments de décor · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** six éléments entiers, inoffensifs ; forge éteinte, roue arrêtée, aucun visage, aucune fumée.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly SIX large scenery elements, side view, standing side by side on the same invisible ground line, each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sleeping-forges world (flat-topped columns of charcoal basalt dusted with fine grey ash on top, layered dark basalt below with thin deep red-orange ember veins): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 a cold, extinguished stone forge with a tall brick chimney, its fire mouth dark and empty; 2 a large dull brass wheel with thick spokes, standing still on a stone base; 3 a big heap of dark ore lumps with a few dull brass glints; 4 a giant cast-iron cauldron lying on its side, empty; 5 a broken basalt column, its broken top rounded; 6 a burnt tree, its trunk charred dark grey, no leaves, its few branches short with rounded ends. Each one is two to six times as tall as a small red panda (do not draw the panda). Scenery only, harmless.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta.
DO NOT INCLUDE: sharp points, face, eyes, smoke, fire, flowing lava, rope, chain, glow, sparkles, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: six elements on one ground line; no pink anywhere; transparent background.
```

### 04 · W09-04 — Petits éléments de décor · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** dix éléments (5 + 5), inoffensifs, aucune pointe, rien de suspendu, aucune fumée.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly TEN small scenery elements, side view, on two rows of five, each row standing on its own invisible ground line, each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sleeping-forges world (flat-topped columns of charcoal basalt dusted with fine grey ash on top, layered dark basalt below with thin deep red-orange ember veins): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: Row 1 (5 elements): 1 a small heap of black coal lumps; 2 a bigger heap of coal; 3 a pair of iron forge tongs lying flat; 4 a forge hammer lying on its side, a wooden handle and a blunt iron head; 5 a wooden bucket full of grey ash. Row 2 (5 elements): 6 a short iron chain lying coiled on the ground; 7 a small stack of two dull brass ingots; 8 a small cold stone vent shaped like a low cone, no smoke; 9 a fallen brass cogwheel leaning on a small stone, its teeth short and rounded; 10 a small iron anvil. Harmless, no sharp points.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta.
DO NOT INCLUDE: sharp points, hanging chain, smoke, fire, flowing lava, glow, sparkles, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 5 + 5 = 10 elements; transparent background.
```

### 05 · W09-06 — Mécanismes du monde · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** seize dessins (4 lignes de 4) ; dans chaque ligne le même objet au même endroit et à la même taille ; le geyser reste attaché à sa bouche de pierre ; la lumière de la vanne ne tourne pas ; les bords du tapis se raccordent ; aucun personnage. Écarts voulus : la roche qui durcit et le tapis ont 4 dessins au lieu de 3 (grille régulière).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. Exactly SIXTEEN drawings on four rows of four, strictly from the side; in each row, the same object at the same place and the same size in its four states. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sleeping-forges world (flat-topped columns of charcoal basalt dusted with fine grey ash on top, layered dark basalt below with thin deep red-orange ember veins): use ONLY its colours, its soft 3D rendering and its scale (one tile = the height of its ground strip); draw none of its pieces: no ground strip, no fill block.
SUBJECT: four mechanisms of the sleeping-forges world.
Draw ONLY the four objects described; each object stands alone in empty transparent space.
LAYOUT: Row 1, a steam geyser: a low round stone vent one tile wide, with a jet of soft white steam rising straight up from its mouth and always attached to it (the steam is a soft rounded column with puffy edges, never detached clouds): 1 the vent with one tiny wisp; 2 the jet rising, one tile tall; 3 the jet at full height, three tiles tall; 4 the jet falling back, half height, softer. Row 2, a block of lava rock cooling down, two tiles wide and one tile tall, its top flat: 5 soft molten rock, deep red-orange, rounded like thick dough; 6 a dark crust forming on top, red-orange cracks; 7 mostly grey stone, a few thin red-orange cracks; 8 cold solid grey basalt, no red at all. Row 3, a dull brass valve wheel one tile wide on a short brass stem, seen from the front, with four thick spokes and ONE spoke marked with a small round red-orange knob: 9 the marked spoke at 12 o'clock; 10 at 3 o'clock; 11 at 6 o'clock; 12 at 9 o'clock; only the wheel turns: its light always comes from the top left and its shadow stays at the bottom right. Row 4, a conveyor belt of iron treads on brass rollers, one tile tall: 13 its left end, rounded and finished; 14 its repeatable middle, two tiles wide, its left and right sides cut straight so that they join seamlessly; 15 the same middle with its treads moved half a tread to the right (second step of the animation); 16 its right end, rounded and finished (the mirror of 13).
STYLE AND COLOURS: soft 3D rendering, light from the top left, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta.
DO NOT INCLUDE: ground, platform, terrain piece, character, rays, halo, glow, sparkles, fire, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 + 4 + 4 + 4 = 16 drawings; transparent background.
```

### 06 · W09-07 — Plateformes lumineuses des forges · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
  2. `R-FX__FX01-FX10_collecte-luciole-balise_12_v2_fond-noir.png` — douceur de la lumière seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** fond noir pur ; ligne 1 : contour pointillé puis la dalle qui s’emplit de lumière (6) ; ligne 2 : extinction jusqu’au contour (4) ; les deux lignes à la même taille. Même découpe que P04, W02-07 et W04-07 à W08-07.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. A grid of six equal columns and two rows: exactly 6 drawings in row 1 and exactly 4 drawings in row 2, the 4 drawings of row 2 sitting exactly under drawings 1 to 4 of row 1, in the same columns. The same slab at the same size and the same position in every cell: every slab, in both rows, has exactly the same length (about 13 % of the image width) and the same thickness; row 2 is never bigger, never longer and never more spread out than row 1. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. Plain pure black background (#000000), no gradient.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sleeping-forges world (flat-topped columns of charcoal basalt dusted with fine grey ash on top, layered dark basalt below with thin deep red-orange ember veins): copy only its materials and colours. Image 2 shows light effects from the same game on black: copy ONLY the softness of their light. Do not copy the drawings of either image.
SUBJECT: a glowing platform of the forges: a thin, long slab of smooth basalt, about six times longer than it is tall, its top perfectly flat and horizontal, each rounded end capped with one small round dull brass rivet.
LAYOUT: Row 1, the slab lights up: drawing 1, only a thin dotted outline in pale dull brass showing the switched-off slab; drawings 2 to 6, the stone fills with a warm amber light coming from inside, until it glows fully on drawing 6. Row 2, the slab switches off: from full light down to the dotted outline alone. Soft, tight glow around the slab only.
DO NOT INCLUDE: rays, sparkles flying away, flames, smoke, lava, leaf, plant, purple, violet, pink, magenta, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in row 1, 4 in row 2 under the first four columns, 10 in all, all exactly the same length, on pure black.
```

### 07 · W09-18 (1) — Bloc cassable des forges · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** 4:3
- **Au tri, vérifier :** trois blocs puis six débris ; le bloc reprend le bloc de remplissage du kit ; fissures ambre (lumière de la lanterne), veines de braise rouge-orangé sombre.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: 4:3. A grid of 3 columns and 3 rows. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sleeping-forges world (flat-topped columns of charcoal basalt dusted with fine grey ash on top, layered dark basalt below with thin deep red-orange ember veins): keep exactly its materials, colours and rendering.
SUBJECT: a breakable block of the forges, seen strictly from the side.
LAYOUT: Row 1, exactly 3 drawings, same size and same position in each cell: 1 a square block of layered dark basalt with a few thin deep red-orange ember veins, the size of one tile of Image 1 (the same stone as the kit fill block), no column tops and no ash on top; 2 the same block at the same place and size, split by cracks that glow with a soft amber light; 3 the same block collapsed into a small heap of basalt chunks and grey ash. Rows 2 and 3, exactly 6 separate pieces of debris of decreasing size: three basalt chunks, two short pieces of hexagonal basalt column, one small lump of grey ash.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta.
DO NOT INCLUDE: ash on top of the block, grass, leaf, crystal, sparkles, fire, flames, lava, purple, violet, pink, magenta, salmon, text, letters, numbers, logo.
FINAL CHECK: 3 blocks, then 6 pieces of debris; transparent background.
```

### 08 · W09-18 (2) — Bloc du passage secret des forges · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-BLOC-FORGE__W09-01_bloc-remplissage_v3.png` — le bloc de remplissage du kit seul, à reprendre tel quel (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** trois dessins peints, pas collés par programme ; le 1 identique au bloc de remplissage du kit (pas au bloc cassable) ; fissures du 2 discrètes mais lisibles ; passage du 3 peint en profondeur. Si ChatGPT annonce une « méthode hybride » ou du code, refuser et redemander.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. One single row of exactly THREE drawings, same size and same position in each cell. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the exact block to draw: the square ground fill block of the world, layered dark basalt with thin deep red-orange ember veins. Copy its shape, its size, its materials and its colours exactly. Paint all three drawings with the image generator, in one and the same soft painted 3D rendering: do not paste Image 1 and do not edit it with code.
SUBJECT: the same block in three states, seen strictly from the side. Drawing 1, normal: identical to Image 1, so that it hides among the ground blocks; nothing on it catches the eye. Drawing 2, hint: identical to drawing 1, except that thin cracks running between its layers glow with a faint warm amber light, as if a light were shining behind them: thin painted cracks, soft and integrated in the stone, still readable when the block is shown small; the light stays inside the cracks. Drawing 3, open: the same block with a rounded passage carved through its middle, as tall as two thirds of the block: inside, a short tunnel of the same basalt, painted in depth (walls lit from the top left, darker toward the back), its rim made of broken basalt; a few basalt chunks and a little grey ash pushed aside on its edges. The passage is part of the painting, never a flat black shape.
STYLE AND COLOURS: exactly the stone of Image 1, soft 3D rendering, light from the top left. The ember veins stay a deep, dark red-orange, never golden amber, never pink.
DO NOT INCLUDE: ash on top, grass, plants, runes, stars, gold, fire, lava, violet, purple, pink, magenta, glow outside the block, stone bricks, a doorway with steps, text, letters, numbers, logo.
FINAL CHECK: three drawings in one row; drawing 1 matches Image 1; transparent background.
```

### 09 · W09-12 — Portail de fin de niveau · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-PORTAIL__O06_portail-cadre_v2.png` — forme et construction du portail seulement
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** cadre seul, intérieur vide et transparent, rune de laiton éteinte. Peut se faire avant le kit.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single object, front view, with an empty margin of at least 5 % all around it; nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the end-of-level portal of the forest world of the same game: keep exactly its shape, its size, its proportions and its arch construction; change only its materials.
SUBJECT: the same portal frame for the sleeping-forges world, front view: the arch is built of hexagonal charcoal basalt columns bound with riveted dull brass bands, with two small brass cogwheels set into the posts; at the top of the arch sits a lantern rune cut in dull brass, unlit. Frame only: the inside of the arch is empty and fully transparent (no surface, no fire, no light, no smoke inside it).
STYLE AND COLOURS: soft 3D rendering, light from the top left, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta.
DO NOT INCLUDE: glow, lit lantern, fire, lava, smoke, sparkles, gold, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one portal frame, its inside empty and transparent; no pink anywhere.
```

### 10 · W09-13 (1) — Parallaxe, couche 1 : ciel de cendre · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** image opaque : ciel seul, lueur rouge sombre en bas ; aucun volcan, aucune terre (ils sont sur la couche 2) ; raccord gauche-droite (mêmes couleurs à la même hauteur).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the sleeping-forges world. Fully opaque.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sleeping-forges world (flat-topped columns of charcoal basalt dusted with fine grey ash on top, layered dark basalt below with thin deep red-orange ember veins): use ONLY its colours; draw none of its pieces.
SUBJECT: SKY ONLY: an ash-grey sky, dark warm grey-brown at the top, softening toward a dull, deep red-orange glow along the bottom fifth of the image, as if a sleeping volcano warmed the horizon; four or five soft rounded clouds of grey ash, each one whole, all of them in the middle 80 % of the width: no cloud touches or is cut by the left or right edge, so that the left and right edges show only plain sky. No land of any kind. The left and right edges must match seamlessly so that the image can be repeated horizontally: the same colours at the same height on both edges.
STYLE AND COLOURS: soft painted style, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers, low contrast so the action stays readable. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, ladder, lantern, floating lights, volcano, mountains, chimneys, smoke plumes, sun disc, sun rays, birds, fire, lava, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one single layer: sky only; its left and right edges match seamlessly.
```

### 11 · W09-13 (2) — Parallaxe, couche 2 : lointain · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** volcan lointain endormi et cheminées, haut transparent, seule la bande de collines touche les deux bords à 70 % de la hauteur, rien coupé par un bord, aucune lave qui coule.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the sleeping-forges world. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sleeping-forges world (flat-topped columns of charcoal basalt dusted with fine grey ash on top, layered dark basalt below with thin deep red-orange ember veins): use only its colours; draw none of its pieces and ignore its background.
SUBJECT: the far distance: a big sleeping volcano, hazy and softened by distance, in dusky grey-brown, its peak at about 55 % of the width and about 20 % from the top, its crater quiet with only a faint dull red line at its rim; two groups of thin distant forge chimneys at about 25 % and 80 % of the width, rising up to about 40 % from the top, none of them touching or cut by the left or right edge. Below them, a band of low dark hazy hills meets the left and right edges at exactly the same height, 70 % from the top, with the same colours on both sides, and fills everything below down to the bottom edge. Draw no sky, no clouds and no smoke: everything above the volcano, the chimneys and the hills is fully transparent.
STYLE AND COLOURS: soft painted style, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers, low contrast so the action stays readable. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, ladder, lantern, floating lights, sky, clouds, smoke plume, flowing lava, eruption, fire, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 12 · W09-13 (3) — Parallaxe, couche 3 : intermédiaire · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** forges et ateliers de basalte, tuyaux de laiton, cheminées jamais coupées par les bords, haut transparent, la bande descend jusqu’en bas ; raccord à 70 %. Au tri : la couche validée (voile coupé) devient **R-FORGE-FOND**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the sleeping-forges world. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sleeping-forges world (flat-topped columns of charcoal basalt dusted with fine grey ash on top, layered dark basalt below with thin deep red-orange ember veins): use only its colours; draw none of its pieces and ignore its background.
This layer is far behind the action: it must NEVER look like the playable ground of Image 1. Paint it softly and flatly, paler and hazier than the ground, its colours mixed with a warm grey haze, with little detail and low contrast: no sharp column edges, no bright ember veins, no 3D shine.
SUBJECT: mid-distance: a continuous band of low basalt workshops and cold forges whose rooftops stay between 60 % and 75 % of the image height from the top, joined by a few thick dull brass pipes, with three groups of brick chimneys. The chimneys rise higher, up to about 25 % from the top, and none of them is cut by the left or right edge. Only the band of workshops meets the left and right edges, at the same height (70 % from the top) and with the same colours on both sides, so that the layer can be repeated horizontally without a seam. The band fills everything below its top line down to the bottom edge of the image, with no gap and no straight cut. Draw no sky, no clouds, no smoke and no volcano: everything above the workshops and the chimneys is fully transparent.
STYLE AND COLOURS: soft painted style, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers, low contrast so the action stays readable. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, ladder, lantern, floating lights, lit windows, sky, clouds, smoke, volcano, flowing lava, fire, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 13 · W09-13 (4) — Parallaxe, couche 4 : proche · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-COUCHE-PROCHE__W03-16_couche4-mid-near_deux-troncs_v2.png` — composition d’une couche proche seulement
  2. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** deux grandes piles de colonnes de basalte entières à un quart de chaque bord, bords gauche et droit vides, rien de suspendu.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the sleeping-forges world. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is a validated near layer of another world of the same game: copy ONLY its composition (two complete trunks, each about a quarter of the image width from its side edge, rising from the bottom edge and leaving through the top edge, a wide fully transparent margin on the left and on the right), not its trees, not its rope bands and not its colours. Image 2 is the validated terrain kit of the sleeping-forges world: take its colours and materials.
SUBJECT: near the action: exactly two tall stacks of hexagonal basalt columns, charcoal grey with a few thin deep red-orange ember veins, each about a quarter of the image width from its side edge, rising from the bottom edge and leaving through the top edge; at the foot of each stack, one rounded basalt boulder and a small heap of grey ash. Nothing between the stacks. The left and right edges stay empty: no column, boulder or ash touches or is cut by the left or right edge; a wide fully transparent margin on each side. Everything around the stacks is fully transparent.
STYLE AND COLOURS: soft painted style, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers, low contrast so the action stays readable. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, ladder, lantern, floating lights, sky, smoke, chains, pipes between the stacks, rope bands, horizontal beam, fire, lava, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 14 · W09-14 — Avant-plan · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-AVANT-PLAN__W04-14_avant-plan-silhouettes_5_v2.png` — composition d’un avant-plan seulement
  2. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** cinq éléments sombres (chaîne, tuyau, tas de minerai, colonne de basalte, engrenage), séparés, seule la chaîne touche un bord, rien le long du bas, tous plus sombres que le kit.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly FIVE separate foreground elements, side view, each one whole, each surrounded by empty transparent space. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated foreground sheet of another world of the same game: copy ONLY its composition (five separate dark elements, almost silhouettes, floating on a fully transparent background, far apart, one element coming down from the top edge, nothing standing on a ground and nothing along the bottom edge); do not copy its clouds, its branch, its sail, its rock or its lilac colours. Image 2 is the validated terrain kit of the sleeping-forges world: take only its materials (basalt, brass, iron).
SUBJECT: the foreground elements of the sleeping-forges world, the things that pass between the camera and the hero.
LAYOUT: 1 top left: a heavy iron chain hanging down from the top edge, cut flat by the top edge (the only element that touches an edge), its bottom link rounded; 2 top right: a short piece of thick brass pipe floating on its own, well below the top edge; 3 middle: a dark heap of ore lumps floating on its own; 4 lower left: a short broken basalt column floating, its base well above the bottom edge; 5 lower right: a big cogwheel seen from the side, floating, its base well above the bottom edge.
STYLE AND COLOURS: all five in dark charcoal and dark brown-brass, nearly flat, very soft, like shapes seen against the light; the brightest part of any element is darker than mid-grey. The bottom tenth of the image is completely empty and transparent.
DO NOT INCLUDE: ground strip, rocks along the bottom, bright colours, ember veins, fire, smoke, specks of light, lantern, glow, light yellow, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: five separate elements, none standing on the bottom edge; transparent background.
```

### 15 · EN33-A — Escargot de lave, planche A · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; coquille de basalte à fissures rouge-orangé sombre (jamais ambre, jamais rose), corps cendre, sourires fermés. Au tri, découper la vue de profil seule : elle devient **R-ESCARGOT-LAVE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (charcoal basalt grey, warm ash brown, dull brass, deep red-orange embers); draw none of its pieces.
CHARACTER: the Lava Snail: a small snail made of matte felted wool (not glossy, not plastic): its soft body in warm ash-brown felt with a paler belly; on its back, a round spiral shell of charcoal basalt crossed by a few thin deep red-orange cracks, the colour staying inside the cracks; two short eye stalks with rounded tips; two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line. It has no teeth and no sharp points. Its look is slow and sleepy, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, on the ground: 1 at rest; 2 eye stalks raised; 3 at rest; 4 a slow blink, its closed eyes drawn as soft U-shaped curves like gentle smiles. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 its body half tucked into its shell, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 tucked into its shell up to its eyes, resting, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: smoke, fire, flames, lava drips, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; no pink anywhere; transparent background.
```

### 16 · EN33-B — Escargot de lave, planche B · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ESCARGOT-LAVE__EN33-A_escargot-lave_profil-seul.png` — vue de profil seule de EN33-A validée (créée au tri de la demande 15)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, reptation (corps qui s’allonge et se ramasse), même sol, formes bien distinctes.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Lava Snail: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Lava Snail: a small snail made of matte felted wool (not glossy, not plastic): its soft body in warm ash-brown felt with a paler belly; on its back, a round spiral shell of charcoal basalt crossed by a few thin deep red-orange cracks, the colour staying inside the cracks; two short eye stalks with rounded tips; two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line. It has no teeth and no sharp points. Its look is slow and sleepy, never scary.
LAYOUT: all six in strict side view facing right, a slow crawl to the right, all six on the same invisible ground line; each drawing has a clearly different body shape: 1 body stretched forward, head reaching ahead; 2 the middle of its body bunching up; 3 its body gathered under the shell, shortest; 4 its head pushing forward again; 5 body stretched, eye stalks tilted forward; 6 body long and flat, eye stalks up. Eyes open, never frowning.
DO NOT INCLUDE: smoke, fire, flames, lava drips, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 17 · EN34-A — Boule de suie, planche A · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; boule de suie feutrée aux touffes douces (jamais piquante), petites ailes, ombrée de gris chaud pour se lire sur fond sombre. Au tri, découper la vue de profil seule : elle devient **R-SUIE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, all centred at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (charcoal basalt grey, warm ash brown, dull brass, deep red-orange embers); draw none of its pieces.
CHARACTER: the Soot Ball: a small round ball of soot made of soft matte felted wool, charcoal black-grey, its outline fuzzy with short soft felt tufts, never spiky; two tiny round felt wings of warm ash grey on its sides; two big round cream-white eyes with dark pupils and a small closed smile drawn as a thin dark line. It has no teeth, no legs and no sharp points. Shaded with soft warm grey highlights on its top left so that its round shape reads clearly against a dark background. Its look is curious and dizzy, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, floating in the air, all four at the same height: 1 wings up; 2 wings down; 3 wings up; 4 a slow blink, its closed eyes drawn as soft U-shaped curves like gentle smiles. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 floating lower, wings still, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 resting on its belly, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: smoke, fire, flames, lava drips, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; no pink anywhere; transparent background.
```

### 18 · EN34-B — Boule de suie, planche B · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SUIE__EN34-A_boule-suie_profil-seul.png` — vue de profil seule de EN34-A validée (créée au tri de la demande 17)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil à la même hauteur, ailes qui battent, corps qui s’étire et se tasse.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Soot Ball: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Soot Ball: a small round ball of soot made of soft matte felted wool, charcoal black-grey, its outline fuzzy with short soft felt tufts, never spiky; two tiny round felt wings of warm ash grey on its sides; two big round cream-white eyes with dark pupils and a small closed smile drawn as a thin dark line. It has no teeth, no legs and no sharp points. Shaded with soft warm grey highlights on its top left so that its round shape reads clearly against a dark background. Its look is curious and dizzy, never scary.
LAYOUT: all six in strict side view facing right, a wavy flight to the right, all six centred at the same height in their cells (never placed along a wave: the game moves it); each drawing has a clearly different shape: 1 wings up, body round; 2 wings level, body a little stretched forward; 3 wings down, body squashed a little; 4 wings down, body round; 5 wings level, body stretched upward; 6 wings up, body round again. Eyes open, never frowning.
DO NOT INCLUDE: smoke, fire, flames, lava drips, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 19 · EN35-A — Marteau-pilon vivant, planche A · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; tête de marteau en fer aux faces plates et bords arrondis, manche de bois, pattes de laiton, sourires fermés. Au tri, découper la vue de profil seule : elle devient **R-PILON**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (charcoal basalt grey, warm ash brown, dull brass, deep red-orange embers); draw none of its pieces.
CHARACTER: the Trip-Hammer: a small living trip-hammer: its body is a rounded block of dark iron shaped like a big hammer head, its two striking faces flat with softly rounded edges, never sharp; a short thick wooden handle rises from its top like a little chimney; it stands on two short dull brass legs with round feet; on the side of the iron block, two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line, with soft felted wool texture on the iron (matte, not glossy). It has no teeth and no sharp points. Its look is stubborn and clumsy, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, standing on its legs: 1 at rest; 2 legs stretched a little, body raised; 3 at rest; 4 a slow blink, its closed eyes drawn as soft U-shaped curves like gentle smiles. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 sitting down, legs folded under it, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 sitting, leaning a little, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: smoke, fire, flames, lava drips, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; no pink anywhere; transparent background.
```

### 20 · EN35-B — Marteau-pilon vivant, planche B · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-PILON__EN35-A_marteau-pilon_profil-seul.png` — vue de profil seule de EN35-A validée (créée au tri de la demande 19)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil : il se lève (2-3), frappe (4-5), revient ; pieds sur la même ligne.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Trip-Hammer: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Trip-Hammer: a small living trip-hammer: its body is a rounded block of dark iron shaped like a big hammer head, its two striking faces flat with softly rounded edges, never sharp; a short thick wooden handle rises from its top like a little chimney; it stands on two short dull brass legs with round feet; on the side of the iron block, two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line, with soft felted wool texture on the iron (matte, not glossy). It has no teeth and no sharp points. Its look is stubborn and clumsy, never scary.
LAYOUT: all six in strict side view facing right, it rises, then strikes the ground, all six with their feet on the same invisible ground line; each drawing has a clearly different shape: 1 at rest, legs bent; 2 a warning: legs stretching, body rising, eyes wide; 3 legs fully stretched, body at its highest, eyes wide; 4 legs folding fast, body coming down, eyes squeezed shut; 5 squashed flat against the ground, legs bent wide, eyes squeezed shut; 6 back to rest, a little dizzy, eyes open. The shock on the ground is added by the game: draw nothing around it. Never frowning.
DO NOT INCLUDE: smoke, fire, flames, lava drips, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 21 · EN36-A — Fourmi de cuivre, planche A · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; cuivre feutré mat, antennes de laiton à boules, sans mandibules ni dard, sourires fermés. Au tri, découper la vue de profil seule : elle devient **R-FOURMI**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (charcoal basalt grey, warm ash brown, dull brass, deep red-orange embers); draw none of its pieces.
CHARACTER: the Copper Ant: a small mechanical ant made of soft matte felted wool coloured like warm copper (not glossy, not metal shine), its body in three rounded parts, six short legs with round feet, two antennae of dull brass, each ending in a small round bead; two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line; a few round brass rivets on its back. It has no teeth, no mandibles, no stinger and no sharp points. Its look is busy and eager, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, standing on its six legs: 1 at rest; 2 antennae raised; 3 at rest; 4 a slow blink, its closed eyes drawn as soft U-shaped curves like gentle smiles. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 lying down, legs folded under it, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 curled up, antennae lowered, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: smoke, fire, flames, lava drips, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; no pink anywhere; transparent background.
```

### 22 · EN36-B — Fourmi de cuivre, planche B · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FOURMI__EN36-A_fourmi-cuivre_profil-seul.png` — vue de profil seule de EN36-A validée (créée au tri de la demande 21)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, pattes en deux groupes alternés, même sol.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Copper Ant: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Copper Ant: a small mechanical ant made of soft matte felted wool coloured like warm copper (not glossy, not metal shine), its body in three rounded parts, six short legs with round feet, two antennae of dull brass, each ending in a small round bead; two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line; a few round brass rivets on its back. It has no teeth, no mandibles, no stinger and no sharp points. Its look is busy and eager, never scary.
LAYOUT: all six in strict side view facing right, a fast walk to the right, all six on the same invisible ground line; its legs move in two groups of three, so that each drawing has a clearly different leg position: 1 front and back legs forward on the near side; 2 legs passing under the body; 3 front and back legs backward on the near side; 4 legs passing again; 5 like 1, body leaning forward a little more; 6 like 3. Antennae swept back a little. Eyes open, never frowning.
DO NOT INCLUDE: smoke, fire, flames, lava drips, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 23 · FX34 — Cœur de braise · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FX__FX01-FX10_collecte-luciole-balise_12_v2_fond-noir.png` — douceur de la lumière seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** fond noir pur ; ligne 1 : la braise s’embrase en petite flamme rouge-orangé puis se stabilise (6) ; ligne 2 : onde de chaleur et quelques étincelles (6) ; jamais un disque plein, jamais ambre doré. Le panda reprend son animation de lanterne PL12 : rien d’autre à générer pour ce pouvoir.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Two rows of exactly SIX cells each, same size, the effect centred at the same place in each cell. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. Plain pure black background (#000000), no gradient.
ATTACHED IMAGES: Image 1 shows light effects from the same game on black: copy ONLY the softness of their light; do not copy its drawings.
SUBJECT: the ember heart, a power of the hero. Row 1, an ember catches fire: 1 a small dark ember, a rounded lump with a faint deep red-orange line; 2 the ember warming, deep red-orange inside; 3 a tiny rounded flame rising from it; 4 a small flame in deep red-orange with a warm orange core, its tip rounded; 5 the flame at its fullest, still small and soft; 6 the flame settled, steady and calm. Row 2, a wave of heat: 7 a small soft ring of warm red-orange light around the centre; 8 the ring wider and softer, three tiny round sparks; 9 wider and fainter, the sparks spreading; 10 a faint wide ring, the sparks drifting; 11 almost gone; 12 a few last tiny sparks fading.
DO NOT INCLUDE: filled disc, flash, rays, stars, smoke, character, golden amber, yellow, pink, magenta, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 + 6 = 12 drawings, deep red-orange, on pure black.
```

### 24 · O30 — Forge à rallumer · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois états de la même forge au même endroit : éteinte et froide, braises qui rougeoient, feu vif rouge-orangé ; feu dans la bouche seulement, aucune fumée détachée.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly THREE drawings of the same object, same size and same place in each cell, strict side view. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sleeping-forges world (flat-topped columns of charcoal basalt dusted with fine grey ash on top, layered dark basalt below with thin deep red-orange ember veins): copy ONLY its materials, its colours and its scale; draw none of its pieces.
SUBJECT: a small stone forge about two tiles wide and two tiles tall, with a rounded fire mouth in front, dull brass bands around it and a short brick chimney on top. 1 cold: the fire mouth dark and empty, a little grey ash inside, the brass dull; 2 waking: a bed of embers glowing deep red-orange inside the fire mouth; 3 lit: a lively deep red-orange fire inside the fire mouth, its flames rounded, the brass bands catching a warm reflection. The fire always stays inside the fire mouth.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta.
DO NOT INCLUDE: smoke, sparks flying away, flames outside the forge, character, face, eyes, rays, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three drawings in one row of the same forge; no pink and no golden amber anywhere; transparent background.
```

### 25 · P30 + P31 + P32 — Coulée, grille de vapeur et piston · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** ligne 1 : coulée en 4 dessins, toujours attachée à son bec ; ligne 2 : grille de vapeur en 3 états, la vapeur attachée à la grille ; ligne 3 : piston en 4 dessins ; touche pourpre seulement sur les dangers.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Three rows: exactly 4 drawings in row 1, 3 drawings in row 2 and 4 drawings in row 3, strictly from the side; in each row, the same object at the same place and the same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sleeping-forges world (flat-topped columns of charcoal basalt dusted with fine grey ash on top, layered dark basalt below with thin deep red-orange ember veins): copy ONLY its materials, its colours and its scale; draw none of its pieces.
SUBJECT: three dangers of the forges; in this game, a dusky purple touch marks a danger.
LAYOUT: Row 1, a stream of molten rock pouring down from a small basalt spout set in the top of each cell, the stream always attached to the spout: 1 a thin trickle seeping out of the spout; 2 the stream pouring down, two tiles long; 3 the stream wide and full, three tiles long, its hot core deep red-orange streaked with dusky purple; 4 the stream crusting over, darker, breaking off. The molten rock is soft and rounded like thick dough, never splashing drops. Row 2, a steam grate set in the ground, one tile wide, an iron grate in a basalt frame: 5 cold and quiet; 6 hissing: two small soft wisps of white steam rising from it, attached to it, with a dusky purple tint at their base; 7 a tall jet of white steam, two tiles tall, attached to the grate, its base tinted dusky purple. Row 3, a heavy forge piston one tile wide, a round iron head on a thick brass rod coming down from a brass housing, the iron head painted with two dusky purple warning bands: 8 the head up, inside its housing; 9 the head coming down, halfway; 10 the head down at the bottom, pressed flat on a basalt slab; 11 the head rising again.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta. The dusky purple only on the dangerous parts.
DO NOT INCLUDE: character, face, eyes, glow, sparkles, sharp points, smoke clouds detached from their source, splashes, pink, magenta, salmon, glowing amber, purple anywhere else, text, letters, numbers, logo.
FINAL CHECK: 4 lava drawings, 3 grate drawings, 4 piston drawings; transparent background.
```

### 26 · W09-15 — Arène de Braséole (fond) · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FORGE-FOND__W09-13_couche3-intermediaire_v3.png` — la couche 3 de W09-13 validée : style peint et couleurs du fond (créé au tri de la demande 12)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** image opaque, exactement trois forges éteintes, tiers bas calme et uni, aucun personnage, aucune salamandre, aucune lave qui coule.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9, fully opaque, painted background of a guardian arena.
ATTACHED IMAGES: Image 1 is a background layer of the same world: copy ONLY its soft painted style and its colours; do not copy its shapes.
SUBJECT: a vast forge hall carved inside the sleeping volcano, its walls made of tall basalt columns fading into a warm grey haze. Exactly THREE big stone forges, cold and extinguished, their fire mouths dark: one on the left, one in the centre slightly bigger, one on the right. A few giant anvils and thick chains hanging far in the background, and a wide river of cooled dark rock at the back with a faint dull red line in its cracks. The bottom third of the image is a calm, even area of dark warm grey shadow, with no detail.
STYLE AND COLOURS: soft painted style, a sleeping volcanic forge world painted only in charcoal basalt grey, warm ash brown, dull brass and a few deep red-orange embers, low contrast so the action stays readable. The embers are a deep, dark red-orange, never golden amber, never pink, never magenta.
DO NOT INCLUDE: salamander, character, guardian, lantern, floating lights, fire, flowing lava, smoke, sun rays, sparks, rocks or anvils in the bottom third, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three cold forges, not two, not four; the bottom third calm and even.
```

### 27 · G09-A — Braséole, concept · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-PANDA__REF01_M09_profils_droite_gauche.png` — échelle et rendu peluche seulement
  2. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois vues ; salamandre de basalte aux veines de braise éteintes, crête de colonnes à bouts arrondis, cœur de braise gris au milieu de la poitrine, quatre pattes sans griffes ; sourcils tristes vers le haut ; aucun rose. Peut se faire avant le kit. Au tri : le concept entier devient **R-BRASEOLE**, la vue de profil seule **R-BRASEOLE-PROFIL**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly THREE views of the same character side by side, same scale, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the hero of the game, a small red panda plush: use it ONLY for scale; do not draw it. Image 2 is an enemy from the same game: copy ONLY its soft felted 3D rendering and its light from the top left; do not draw it.
CHARACTER: the guardian of the sleeping-forges world, Braséole, a large, majestic and gentle salamander made of matte felted wool (not glossy, not plastic): a long soft body in charcoal basalt grey with a warm ash-brown belly, crossed by thin veins of deep red-orange ember; four short sturdy legs with round soft toes, no claws; a long thick tail with a rounded tip; along its back, from its head to its tail, a crest of short hexagonal basalt columns, every column top flat with softly rounded edges, never sharp; a broad rounded head, big round dark eyes with white highlights; in the middle of its chest, one heart-shaped ember stone; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws, no spikes and no armour. Its ember veins dull and dark, its heart stone grey and unlit. Shaded with soft warm grey highlights so that its dark outline reads clearly. Standing on its four legs, its head held up, about three times as tall as the red panda. Lost and sad rather than mean: a sad, worried face, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
LAYOUT: 1 front view; 2 strict side view facing right, its whole long body, its four legs, its tail, its crest and the heart stone on its chest clearly visible; 3 three-quarter view.
DO NOT INCLUDE: ground, rocks, lava, fire, smoke, glow or effect outside its body, resemblance to any Nintendo, Pokémon or Sega character, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three views of the same character, well apart; no pink anywhere; transparent background.
```

### 28 · G09-B — Braséole, attente · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-BRASEOLE-PROFIL__G09-A_braseole_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; crête de colonnes à bouts arrondis, cœur de braise gris, sourcils jamais froncés, bouche toujours fermée, œil fermé en U au 4, rien dessiné hors du corps, aucun rose. Au tri : la planche validée devient **R-BRASEOLE-ATTENTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: Braséole, a large, majestic and gentle salamander made of matte felted wool (not glossy, not plastic): a long soft body in charcoal basalt grey with a warm ash-brown belly, crossed by thin veins of deep red-orange ember; four short sturdy legs with round soft toes, no claws; a long thick tail with a rounded tip; along its back, from its head to its tail, a crest of short hexagonal basalt columns, every column top flat with softly rounded edges, never sharp; a broad rounded head, big round dark eyes with white highlights; in the middle of its chest, one heart-shaped ember stone; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws, no spikes and no armour. Its ember veins dull and dark, its heart stone grey and unlit. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, idle, standing on its four legs and breathing slowly: 1 at rest; 2 its chest rises a little, its tail curling; 3 chest at its highest; 4 chest coming down, a slow blink: its eyes closed, each drawn as ONE soft curved line shaped like a U, its two ends higher than its middle, like a gentle smile (never an upside-down U, never an arch that looks like a frown; no flat heavy eyelid lying across an open eye); 5 at rest; 6 head tilted a little, eyes open. Tired and a little sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning. The heart stone stays grey.
DO NOT INCLUDE: smoke, fire, flames, lava, sparks, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 29 · G09-C — Braséole, marche · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-BRASEOLE-PROFIL__G09-A_braseole_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-BRASEOLE-ATTENTE__G09-B_braseole_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 8 dessins de profil, aussi grands que l’attente ; crête de colonnes à bouts arrondis, cœur de braise, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 8 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Braséole, a large, majestic and gentle salamander made of matte felted wool (not glossy, not plastic): a long soft body in charcoal basalt grey with a warm ash-brown belly, crossed by thin veins of deep red-orange ember; four short sturdy legs with round soft toes, no claws; a long thick tail with a rounded tip; along its back, from its head to its tail, a crest of short hexagonal basalt columns, every column top flat with softly rounded edges, never sharp; a broad rounded head, big round dark eyes with white highlights; in the middle of its chest, one heart-shaped ember stone; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws, no spikes and no armour. Its ember veins dull and dark, its heart stone grey and unlit. Majestic, lost rather than mean, readable.
LAYOUT: all 8 in strict side view facing right, drawn as big as on the idle sheet, a slow, heavy walk to the right on its four legs, all eight on the same invisible ground line: its legs move in diagonal pairs (front near leg with back far leg), so that each drawing has a clearly different leg position: 1 near front leg forward, near back leg back; 2 legs passing; 3 near front leg back, near back leg forward; 4 legs passing; 5 to 8 the same cycle again, its tail swaying gently from side to side and its head nodding a little. Eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: smoke, fire, flames, lava, sparks, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 8 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 30 · G09-D — Braséole, avertissement · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-BRASEOLE-PROFIL__G09-A_braseole_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-BRASEOLE-ATTENTE__G09-B_braseole_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil, aussi grands que l’attente ; crête de colonnes à bouts arrondis, cœur de braise, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Braséole, a large, majestic and gentle salamander made of matte felted wool (not glossy, not plastic): a long soft body in charcoal basalt grey with a warm ash-brown belly, crossed by thin veins of deep red-orange ember; four short sturdy legs with round soft toes, no claws; a long thick tail with a rounded tip; along its back, from its head to its tail, a crest of short hexagonal basalt columns, every column top flat with softly rounded edges, never sharp; a broad rounded head, big round dark eyes with white highlights; in the middle of its chest, one heart-shaped ember stone; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws, no spikes and no armour. Its ember veins dull and dark, its heart stone grey and unlit. Majestic, lost rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, drawn as big as on the idle sheet, a clear warning before an attack: 1 it freezes, worried, eyes wide open; 2 it rears up on its back legs, its front legs lifted; 3 reared up high, its crest columns standing straight, its ember veins darkening; 4 reared up at its highest, crest standing, tail pressed to the ground. Worried, eyebrows slanting up toward the middle, never down toward the nose, never frowning; never angry, mouth closed.
DO NOT INCLUDE: smoke, fire, flames, lava, sparks, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 31 · G09-E — Braséole, attaque 1, queue et geyser · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-BRASEOLE-PROFIL__G09-A_braseole_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-BRASEOLE-ATTENTE__G09-B_braseole_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, aussi grands que l’attente ; crête de colonnes à bouts arrondis, cœur de braise, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Braséole, a large, majestic and gentle salamander made of matte felted wool (not glossy, not plastic): a long soft body in charcoal basalt grey with a warm ash-brown belly, crossed by thin veins of deep red-orange ember; four short sturdy legs with round soft toes, no claws; a long thick tail with a rounded tip; along its back, from its head to its tail, a crest of short hexagonal basalt columns, every column top flat with softly rounded edges, never sharp; a broad rounded head, big round dark eyes with white highlights; in the middle of its chest, one heart-shaped ember stone; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws, no spikes and no armour. Its ember veins dull and dark, its heart stone grey and unlit. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, drawn as big as on the idle sheet, phase 1 attack: 1 standing on its four legs; 2 it lifts its tail high behind it; 3 tail raised at its highest, its body tensed; 4 tail slamming down onto the ground behind it, eyes squeezed shut; 5 tail pressed on the ground; 6 back to standing. The geyser is added by the game: draw no steam and nothing around it. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: smoke, fire, flames, lava, sparks, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 32 · G09-F — Braséole, attaque 2, coulée de roche · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-BRASEOLE-PROFIL__G09-A_braseole_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-BRASEOLE-ATTENTE__G09-B_braseole_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, aussi grands que l’attente ; crête de colonnes à bouts arrondis, cœur de braise, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Braséole, a large, majestic and gentle salamander made of matte felted wool (not glossy, not plastic): a long soft body in charcoal basalt grey with a warm ash-brown belly, crossed by thin veins of deep red-orange ember; four short sturdy legs with round soft toes, no claws; a long thick tail with a rounded tip; along its back, from its head to its tail, a crest of short hexagonal basalt columns, every column top flat with softly rounded edges, never sharp; a broad rounded head, big round dark eyes with white highlights; in the middle of its chest, one heart-shaped ember stone; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws, no spikes and no armour. Its ember veins dull and dark, its heart stone grey and unlit. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, drawn as big as on the idle sheet, phase 2 attack: 1 standing on its four legs; 2 it breathes in, its chest and cheeks puffing up; 3 cheeks fully puffed, eyes squeezed shut; 4 its head thrust forward and low, cheeks emptying, as if blowing; 5 head forward, cheeks almost empty; 6 back to standing. The rolling rock is added by the game: draw no rock, no lava and nothing in front of it. The mouth stays closed in all six. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: smoke, fire, flames, lava, sparks, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 33 · G09-G — Braséole, attaque 3, crête et braises · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-BRASEOLE-PROFIL__G09-A_braseole_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-BRASEOLE-ATTENTE__G09-B_braseole_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, aussi grands que l’attente ; crête de colonnes à bouts arrondis, cœur de braise, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Braséole, a large, majestic and gentle salamander made of matte felted wool (not glossy, not plastic): a long soft body in charcoal basalt grey with a warm ash-brown belly, crossed by thin veins of deep red-orange ember; four short sturdy legs with round soft toes, no claws; a long thick tail with a rounded tip; along its back, from its head to its tail, a crest of short hexagonal basalt columns, every column top flat with softly rounded edges, never sharp; a broad rounded head, big round dark eyes with white highlights; in the middle of its chest, one heart-shaped ember stone; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws, no spikes and no armour. Its ember veins dull and dark, its heart stone grey and unlit. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, drawn as big as on the idle sheet, phase 3 attack: 1 standing on its four legs; 2 it lowers its head and braces its legs; 3 it shakes its whole body, its crest columns tilted to the left; 4 crest columns tilted to the right, eyes squeezed shut; 5 crest columns tilted to the left again; 6 back to standing, crest upright. The falling embers are added by the game: draw no ember, no spark and nothing around it. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: smoke, fire, flames, lava, sparks, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 34 · G09-H — Braséole, récupération · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-BRASEOLE-PROFIL__G09-A_braseole_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-BRASEOLE-ATTENTE__G09-B_braseole_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil, aussi grands que l’attente ; crête de colonnes à bouts arrondis, cœur de braise, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Braséole, a large, majestic and gentle salamander made of matte felted wool (not glossy, not plastic): a long soft body in charcoal basalt grey with a warm ash-brown belly, crossed by thin veins of deep red-orange ember; four short sturdy legs with round soft toes, no claws; a long thick tail with a rounded tip; along its back, from its head to its tail, a crest of short hexagonal basalt columns, every column top flat with softly rounded edges, never sharp; a broad rounded head, big round dark eyes with white highlights; in the middle of its chest, one heart-shaped ember stone; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws, no spikes and no armour. Its ember veins dull and dark, its heart stone grey and unlit. Majestic, lost rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, drawn as big as on the idle sheet, recovery, out of breath: in ALL FOUR drawings exactly the same pose: lying flat on its belly, legs folded, its head resting on the ground, its crest columns drooping, its tail limp, its eyes closed and drawn as soft curved lines bowed downward like gentle smiles (the curve hanging down like a U, never an arch, never squeezed or strained), its brows relaxed, a small closed smile. Only its chest moves as it breathes: 1 chest low; 2 chest rising; 3 chest at its highest; 4 chest coming down. Tired and calm, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: smoke, fire, flames, lava, sparks, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 35 · G09-J — Braséole, portrait · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-BRASEOLE__G09-A_braseole_concept_3_v3.png` — concept entier validé (créé au tri de la demande 27)
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** portrait de trois quarts, guéri : veines de braise chaudes, cœur de braise allumé dedans seulement, yeux grands ouverts, sourire fermé net ; aucun rose. Fait avant l’apaisement (leçon du crabe-ermite, guide § 12.46) : au tri, le portrait validé devient **R-BRASEOLE-HEUREUX**, joint à l’apaisement (36).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single large portrait, with an empty margin of at least 5 % all around it; nothing touches any edge, the crest included. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated concept of this exact character: keep its shape, colours and matte felted rendering; do not copy its sad expression, its dull veins or its grey heart stone.
CHARACTER: Braséole, a large, majestic and gentle salamander made of matte felted wool (not glossy, not plastic): a long soft body in charcoal basalt grey with a warm ash-brown belly, crossed by thin veins of deep red-orange ember; four short sturdy legs with round soft toes, no claws; a long thick tail with a rounded tip; along its back, from its head to its tail, a crest of short hexagonal basalt columns, every column top flat with softly rounded edges, never sharp; a broad rounded head, big round dark eyes with white highlights; in the middle of its chest, one heart-shaped ember stone; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws, no spikes and no armour. Its ember veins warm deep red-orange; big round dark eyes wide open and bright (eyelids fully raised, never heavy), with white highlights; its heart stone softly lit from inside with a warm deep red-orange light, the light staying inside the stone. It is HEALED and HAPPY, no longer lost or sad.
LAYOUT: a friendly portrait in three-quarter view, head, crest, front legs and chest; calm and happy, eyes wide open, eyebrows relaxed, high and smoothly rounded like little happy arches, never slanted, never worried, a clearly visible closed smile drawn as a thin dark curved line, cheeks lifted; the heart stone on its chest softly lit, the light staying inside the stone.
DO NOT INCLUDE: open mouth, tongue, pink mouth, heavy eyelids, glow outside its body, fire, smoke, sparks, sparkles, golden amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one three-quarter portrait, smiling with a closed smile, eyes open, lit heart stone; no pink anywhere; transparent background.
```

### 36 · G09-I — Braséole, apaisement · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-BRASEOLE-PROFIL__G09-A_braseole_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-BRASEOLE-ATTENTE__G09-B_braseole_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
  3. `R-BRASEOLE-HEUREUX__G09-J_braseole_portrait_v3.png` — portrait validé : visage heureux seulement (créé au tri de la demande 35)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins, corps de profil, tête un peu tournée vers nous au 5-6 ; cœur de braise allumé dedans seulement, veines qui se réchauffent ; sourcils en arcs, sourires fermés ; aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images. Image 3 is its validated happy portrait: copy ONLY its happy face: the eyes, the relaxed arched eyebrows and the thin closed smile. Do not copy the sad expression of Images 1 and 2.
CHARACTER: Braséole, a large, majestic and gentle salamander made of matte felted wool (not glossy, not plastic): a long soft body in charcoal basalt grey with a warm ash-brown belly, crossed by thin veins of deep red-orange ember; four short sturdy legs with round soft toes, no claws; a long thick tail with a rounded tip; along its back, from its head to its tail, a crest of short hexagonal basalt columns, every column top flat with softly rounded edges, never sharp; a broad rounded head, big round dark eyes with white highlights; in the middle of its chest, one heart-shaped ember stone; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws, no spikes and no armour. It is HEALED and HAPPY now, no longer lost or sad.
LAYOUT: all 6 standing on its four legs, its body in strict side view facing right, appeasement: 1 eyes closed, drawn as two soft curved lines bowed upward like happy little arches, face calm, veins dull, heart stone grey; 2 the heart stone on its chest begins to warm softly, the light staying inside the stone, its veins warming near the heart; 3 the heart stone fully lit with a soft deep red-orange light, the veins half warmed; 4 all its veins warm deep red-orange, crest upright, eyes closed, drawn as two soft curved lines bowed upward like happy little arches; 5 its head turned slightly toward the viewer so that both eyes and its smile are clearly visible: eyes open, round and bright, a small relieved smile; 6 head still turned slightly toward the viewer, eyes open and bright, a warm smile, cheeks lifted, heart lit. Relieved and happy, its eyebrows relaxed, high and smoothly rounded like little happy arches, both ends at the same height: never slanted, never worried, never frowning (unlike the sad brows of Images 1 and 2) in all six drawings, never bored, never sad, never heavy eyelids; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink.
DO NOT INCLUDE: smoke, fire, flames, lava, sparks, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Images 1 and 3; no pink anywhere; transparent background.
```

## Chapitre 2 (W09-11 à W09-20)

Le décor du chapitre 2 est une teinte de crépuscule faite par le jeu : rien à générer pour lui.

### 37 · EN57-A — Chaudron sautillant, planche A · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; chaudron de fonte feutré à bord de laiton, vide, sans couvercle, trois pattes, sourires fermés. Au tri, découper la vue de profil seule : elle devient **R-CHAUDRON**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (charcoal basalt grey, warm ash brown, dull brass, deep red-orange embers); draw none of its pieces.
CHARACTER: the Hopping Cauldron: a small cast-iron cauldron made of soft matte felted wool (not glossy, not metal shine), dark charcoal grey with a dull brass rim, standing on three short round legs; two small round handles on its sides like ears; on its round belly, two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line; it is empty and has no lid. It has no teeth and no sharp points. Its look is bouncy and cheerful, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, standing on its legs: 1 at rest; 2 legs bent, ready to hop; 3 at rest; 4 a slow blink, its closed eyes drawn as soft U-shaped curves like gentle smiles. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 sitting down, legs tucked under it, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 sitting, tilted a little, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: smoke, fire, flames, lava drips, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; no pink anywhere; transparent background.
```

### 38 · EN57-B — Chaudron sautillant, planche B · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-CHAUDRON__EN57-A_chaudron-sautillant_profil-seul.png` — vue de profil seule de EN57-A validée (créée au tri de la demande 37)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil sur une seule ligne : accroupi, poussée, en l’air, réception ; formes bien distinctes.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Hopping Cauldron: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Hopping Cauldron: a small cast-iron cauldron made of soft matte felted wool (not glossy, not metal shine), dark charcoal grey with a dull brass rim, standing on three short round legs; two small round handles on its sides like ears; on its round belly, two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line; it is empty and has no lid. It has no teeth and no sharp points. Its look is bouncy and cheerful, never scary.
LAYOUT: all six in strict side view facing right, a hop to the right. All six drawn side by side on ONE straight line, all centred at the same height (never placed along an arc: the game moves it); each drawing has a clearly different shape: 1 crouched, legs bent, body squashed wide; 2 pushing off, legs stretched down, body stretched tall; 3 in the air, legs tucked up under it, body round; 4 in the air, tilted forward, legs reaching forward; 5 landing, legs touching down, body squashed wide; 6 standing again, a little wobbly. The six shapes must be easy to tell apart at a glance. Eyes open, never frowning.
DO NOT INCLUDE: smoke, fire, flames, lava drips, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 39 · EN58-A — Étincelle errante, planche A · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-FORGE__W09-01_kit-forge_6_v3.png` — le kit W09-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; flamme feutrée rouge-orangé à cœur orange (jamais jaune, jamais ambre, jamais rose), bout arrondi, aucune lueur autour. Au tri, découper la vue de profil seule : elle devient **R-ETINCELLE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, all centred at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (charcoal basalt grey, warm ash brown, dull brass, deep red-orange embers); draw none of its pieces.
CHARACTER: the Wandering Spark: a small living flame made of soft matte felted wool, shaped like a round drop with a soft rounded tip on top, in deep red-orange with a warm orange core, never yellow, never golden amber, never pink; two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line; two tiny round felt arms. It has no teeth and no sharp points; its tip is soft and rounded, never pointed. Its light stays inside its body: no glow around it. Its look is curious and restless, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, floating in the air, all four at the same height: 1 at rest; 2 its tip leaning left; 3 at rest; 4 its tip leaning right, a slow blink, its closed eyes drawn as soft U-shaped curves like gentle smiles. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 floating lower, smaller and calmer, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 resting, a little squashed, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: smoke, fire, flames, lava drips, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; no pink anywhere; transparent background.
```

### 40 · EN58-B — Étincelle errante, planche B · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ETINCELLE__EN58-A_etincelle-errante_profil-seul.png` — vue de profil seule de EN58-A validée (créée au tri de la demande 39)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil à la même hauteur, flamme qui s’étire et se tasse, aucune lueur autour.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Wandering Spark: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Wandering Spark: a small living flame made of soft matte felted wool, shaped like a round drop with a soft rounded tip on top, in deep red-orange with a warm orange core, never yellow, never golden amber, never pink; two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line; two tiny round felt arms. It has no teeth and no sharp points; its tip is soft and rounded, never pointed. Its light stays inside its body: no glow around it. Its look is curious and restless, never scary.
LAYOUT: all six in strict side view facing right, a crackling float, all six centred at the same height in their cells (the game moves it); each drawing has a clearly different shape: 1 round, tip up; 2 stretched tall, tip leaning back; 3 squashed wide; 4 stretched tall, tip leaning forward; 5 round, arms up; 6 squashed a little, arms down. Eyes open, never frowning.
DO NOT INCLUDE: smoke, fire, flames, lava drips, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 41 · MG25-A — Golem de lave froide, concept · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-PANDA__REF01_M09_profils_droite_gauche.png` — échelle et rendu peluche seulement
  2. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois vues ; golem trapu de lave refroidie, fissures rouge-orangé sombre (jamais ambre), poings en moufles ; sourcils tristes vers le haut ; aucun rose. Au tri : le concept entier devient **R-MG25**, la vue de profil seule **R-MG25-PROFIL**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly THREE views of the same character side by side, same scale, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the hero of the game, a small red panda plush: use it ONLY for scale; do not draw it. Image 2 is an enemy from the same game: copy ONLY its soft felted 3D rendering and its light from the top left; do not draw it.
CHARACTER: a mini-guardian of the sleeping-forges world, the Cold Lava Golem, a big, stocky golem made of matte felted wool (not glossy, not plastic) shaped like cooled lava rock: rounded lumpy body in dark charcoal grey, crossed by a few thin cracks of deep red-orange, dull and dark, the colour staying inside the cracks; two short thick legs; two big arms ending in round soft fists like mittens, no fingers, no claws; a small rounded head sunk between its shoulders, two big round dark eyes with white highlights; a mouth that stays closed. It has no teeth, no spikes and no sharp points. Shaded with soft warm grey highlights so that its dark outline reads clearly. About twice as tall as the red panda. Lost and sad rather than mean: a sad, worried face, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
LAYOUT: 1 front view; 2 strict side view facing right, both arms, both legs and its cracks clearly visible; 3 three-quarter view.
DO NOT INCLUDE: ground, rocks around it, lava, fire, smoke, glow or effect outside its body, resemblance to any Nintendo, Pokémon or Sega character, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three views of the same character, well apart; no pink anywhere; transparent background.
```

### 42 · MG25-B — Golem de lave froide, attente · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-MG25-PROFIL__MG25-A_golem-lave-froide_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 41)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; fissures sombres, poings en moufles, bouche fermée, œil fermé en U au 4, sourcils jamais froncés, aucun rose. Au tri : la planche validée devient **R-MG25-ATTENTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Cold Lava Golem, a big, stocky golem made of matte felted wool (not glossy, not plastic) shaped like cooled lava rock: rounded lumpy body in dark charcoal grey, crossed by a few thin cracks of deep red-orange, dull and dark, the colour staying inside the cracks; two short thick legs; two big arms ending in round soft fists like mittens, no fingers, no claws; a small rounded head sunk between its shoulders, two big round dark eyes with white highlights; a mouth that stays closed. It has no teeth, no spikes and no sharp points. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, idle loop, standing on its legs: 1 at rest, arms down; 2 shoulders rising a little as it breathes, fists lifted a little; 3 at rest; 4 a slow blink: its eyes closed, each drawn as ONE soft curved line shaped like a U, its two ends higher than its middle, like a gentle smile (never an upside-down U, never an arch that looks like a frown; no flat heavy eyelid lying across an open eye); on this blink its eyebrows are relaxed and level. Calm and a little sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: lava, fire, smoke, sparks, dust, debris, rock chips, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, the same character as Image 1; the closed eyes of drawing 4 are U-shaped smile lines (ends up, middle down), never arches; no pink anywhere; transparent background.
```

### 43 · MG25-D — Golem de lave froide, avertissement · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-MG25-PROFIL__MG25-A_golem-lave-froide_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 41)
  2. `R-MG25-ATTENTE__MG25-B_golem-lave-froide_attente_4_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 42)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil, aussi grands que l’attente ; fissures rouge-orangé sombre, poings en moufles, bouche fermée, sourcils jamais froncés, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: the Cold Lava Golem, a big, stocky golem made of matte felted wool (not glossy, not plastic) shaped like cooled lava rock: rounded lumpy body in dark charcoal grey, crossed by a few thin cracks of deep red-orange, dull and dark, the colour staying inside the cracks; two short thick legs; two big arms ending in round soft fists like mittens, no fingers, no claws; a small rounded head sunk between its shoulders, two big round dark eyes with white highlights; a mouth that stays closed. It has no teeth, no spikes and no sharp points. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, drawn as big as on the idle sheet, a clear warning before its action: 1 it freezes, eyes wide; 2 it raises both fists to shoulder height; 3 fists raised above its head, legs bracing apart, its cracks darkening; 4 fists raised as high as they go, ready to slam down. Worried rather than angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: lava, fire, smoke, sparks, dust, debris, rock chips, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, the same character as Image 1; no pink anywhere; transparent background.
```

### 44 · MG25-E — Golem de lave froide, action · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-MG25-PROFIL__MG25-A_golem-lave-froide_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 41)
  2. `R-MG25-ATTENTE__MG25-B_golem-lave-froide_attente_4_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 42)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, aussi grands que l’attente ; fissures rouge-orangé sombre, poings en moufles, bouche fermée, sourcils jamais froncés, aucun rose. Le 1 reprend la pose du 4 de l’avertissement (poings tout en haut).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: the Cold Lava Golem, a big, stocky golem made of matte felted wool (not glossy, not plastic) shaped like cooled lava rock: rounded lumpy body in dark charcoal grey, crossed by a few thin cracks of deep red-orange, dull and dark, the colour staying inside the cracks; two short thick legs; two big arms ending in round soft fists like mittens, no fingers, no claws; a small rounded head sunk between its shoulders, two big round dark eyes with white highlights; a mouth that stays closed. It has no teeth, no spikes and no sharp points. Lost and sad rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, drawn as big as on the idle sheet (not smaller), it slams the ground with both fists, then walks forward: 1 fists raised high above its head (the same pose as the end of its warning); 2 fists slamming down onto the ground in front of it, eyes squeezed shut; 3 fists pressed on the ground, body bent forward; 4 walking forward, near leg forward; 5 walking, legs passing; 6 walking, near leg back. The shock on the ground is added by the game: draw nothing around it. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: lava, fire, smoke, sparks, dust, debris, rock chips, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, the same character as Image 1; no pink anywhere; transparent background.
```

### 45 · MG25-J — Golem de lave froide, portrait · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-MG25__MG25-A_golem-lave-froide_concept_3_v3.png` — concept entier validé (créé au tri de la demande 41)
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** portrait de face, guéri, sourire fermé, yeux grands ouverts, fissures réchauffées ; aucun rose. Fait avant l’apaisement (leçon du crabe-ermite, guide § 12.46) : au tri, le portrait validé devient **R-MG25-HEUREUX**, joint à l’apaisement (46).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single large portrait, with an empty margin of at least 5 % all around it; nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated concept of this exact character: keep its shape, colours and matte felted rendering; do not copy its sad expression.
CHARACTER: the Cold Lava Golem, a big, stocky golem made of matte felted wool (not glossy, not plastic) shaped like cooled lava rock: rounded lumpy body in dark charcoal grey, crossed by a few thin cracks of deep red-orange, dull and dark, the colour staying inside the cracks; two short thick legs; two big arms ending in round soft fists like mittens, no fingers, no claws; a small rounded head sunk between its shoulders, two big round dark eyes with white highlights; a mouth that stays closed. It has no teeth, no spikes and no sharp points. Its cracks softly warm deep red-orange, the colour staying inside the cracks. It is HEALED and HAPPY now, no longer lost or sad.
LAYOUT: a friendly portrait, front view, head, shoulders and fists; calm and happy, eyes wide open and bright (eyelids fully raised, never heavy), eyebrows relaxed, high and smoothly rounded like little happy arches, never slanted, never worried, a clearly visible closed smile drawn as a thin dark curved line, cheeks lifted; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink.
DO NOT INCLUDE: open mouth, tongue, pink mouth, heavy eyelids, glow outside its body, lava, fire, smoke, hearts, sparkles, lit lantern, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one front portrait, smiling with a closed smile; no pink anywhere; transparent background.
```

### 46 · MG25-I — Golem de lave froide, apaisement · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-MG25-PROFIL__MG25-A_golem-lave-froide_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 41)
  2. `R-MG25-ATTENTE__MG25-B_golem-lave-froide_attente_4_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 42)
  3. `R-MG25-HEUREUX__MG25-J_golem-lave-froide_portrait_v3.png` — portrait validé : visage heureux seulement (créé au tri de la demande 45)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins, corps de profil, tête un peu tournée vers nous ; visage du portrait (sourcils en arcs, sourires fermés) ; fissures qui se réchauffent ; aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images. Image 3 is its validated happy portrait: copy ONLY its happy face: the eyes, the relaxed arched eyebrows and the thin closed smile. Do not copy the sad expression of Images 1 and 2.
CHARACTER: the Cold Lava Golem, a big, stocky golem made of matte felted wool (not glossy, not plastic) shaped like cooled lava rock: rounded lumpy body in dark charcoal grey, crossed by a few thin cracks of deep red-orange, dull and dark, the colour staying inside the cracks; two short thick legs; two big arms ending in round soft fists like mittens, no fingers, no claws; a small rounded head sunk between its shoulders, two big round dark eyes with white highlights; a mouth that stays closed. It has no teeth, no spikes and no sharp points. It is HEALED and HAPPY now, no longer lost or sad.
LAYOUT: all 4, its body in strict side view facing right, it calms down: its body stays in side view but its face is turned slightly toward the viewer so that both eyes and its smile are clearly visible in all four, its head exactly as in Image 3; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. 1 standing, fists lowered, eyes open, round and bright, a small relieved smile; 2 it sits down heavily, legs folded, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile, its cracks starting to warm; 3 sitting, resting, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a wider gentle closed smile, its cracks warm deep red-orange; 4 sitting peacefully, eyes open and bright, a warm closed smile, cheeks lifted. Relieved and happy, its eyebrows relaxed, high and smoothly rounded like little happy arches, both ends at the same height: never slanted, never worried, never frowning (unlike the sad brows of Images 1 and 2) in all four drawings, never bored, never sad, never heavy eyelids.
DO NOT INCLUDE: lava, fire, smoke, sparks, dust, debris, rock chips, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, the same character as Image 1 and Image 3; no pink anywhere; transparent background.
```
