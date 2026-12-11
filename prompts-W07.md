# Monde 7 — Cimes de givre : toutes les demandes, dans l'ordre

**Version 3 des prompts — 11 décembre 2026** · Fichier de travail compagnon de `prompts-chatgpt.md` (v2.34) et du guide (§ 12.40). Il remplace, pour le monde 7, les prompts en français de `prompts-chatgpt.md` : chaque prompt ci-dessous est **en anglais, complet, préambule compris**, à coller tel quel. Même méthode que `prompts-W06.md`, avec ses leçons (guide § 12.40) appliquées d'avance.

**Tout le monde 7 est généré et validé** (11 déc. 2026, les 47 demandes, 59 images dont 12 écartées X97 à X108, guide § 12.44) : chaque titre ci-dessous porte l'image retenue et ses réserves de découpe. Les prompts envoyés ont reçu en plus les retouches du § 12.44 (écart entre dessins, vraie transparence, sourire fermé, cornes de glace…) : les reprendre si une planche est à refaire. La carte du monde C13 était déjà faite. Le décor du chapitre 2 est une teinte de crépuscule faite par le jeu : rien à générer pour lui.

**Nouveau par rapport aux fiches :** W07-07 (plateformes lumineuses des cimes) et W07-18 (blocs cassable et secret des cimes), comme aux mondes 4 à 6, pour que le monde 7 n'emprunte rien à la forêt. Les pièges P24 à P26 sont répartis en deux demandes (glace glissante + pics de glace, puis avalanche).

**Écarts voulus par rapport aux fiches :**
- **Pont de neige (W07-06)** : 3 états au lieu de 4, pour garder la grille régulière de 4 lignes de 3.
- **Flocon tournoyant EN54** : toujours vu de face, jamais par la tranche (un flocon de profil n'est qu'un trait) ; « tourné vers la droite » veut dire ici que ses yeux regardent à droite. Sa rotation tourne le flocon entier, visage compris.
- **Hermine EN27** : dessinée en entier sur sa planche B ; c'est le jeu qui la cache sous la neige.
- **Givrelune, attaque 3 (G07-G)** : un bond ailes déployées au lieu d'un tournoiement : ChatGPT dessine mal une rotation de profil, et le jeu peut faire tourner le sprite.
- **Pointes arrondies partout** : glaçons de la collerette, pointe du glaçon ailé, cornes du bouquetin, pics de glace (pointes en perle, teintées pourpre parce que ce sont des dangers).
- **Style des ennemis et des gardiens** pris sur R-ENNEMI-2 et non sur l'escargot R-ENNEMI-1, qui garde des signes dessinés que ChatGPT recopie.

## Marche à suivre

1. **Une nouvelle conversation par demande**, dans l'ordre des numéros. Une image ratée se redemande dans une nouvelle conversation, jamais en discutant dans la même.
2. **Choisir le format** indiqué **avant** d'envoyer : un format différent change le nombre de dessins.
3. **Joindre seulement les images listées, dans l'ordre** : le prompt les appelle « Image 1 », « Image 2 » et dit à quoi sert chacune. Elles sont toutes dans `prompts-reference/` (et dans `prompts-reference.zip`).
4. **Coller le bloc entier**, préambule compris, sans le résumer ni le traduire.
5. **Une image presque bonne** (un seul détail faux) : outil de sélection de ChatGPT, entourer la zone, écrire « Change only this area: … ». Pour tout le reste, nouvelle conversation.
6. **Ne pas demander d'autres versions** dans la conversation d'une image réussie : elles reviennent hors fiche.
7. **Refuser une image « assemblée par programme »** : si ChatGPT annonce une « méthode hybride », du code ou une image « vérifiée pixel par pixel », il a collé la référence et dessiné le reste par script (X83). Nouvelle conversation, même prompt.
8. Déposer les résultats dans `assets-10-12/W07/`. Une demande dont la colonne « Joindre » cite une référence marquée *n'existe pas encore* attend le tri de la demande qui la produit :
   - **01, le kit** → **R-GIVRE** (le kit entier) et **R-BLOC-GIVRE** (son bloc de remplissage seul) : presque tout le monde en dépend, c'est la première demande ;
   - **12, la couche 3 de la parallaxe** → **R-GIVRE-FOND**, pour l’arène (27) ;
   - **la planche A de chaque ennemi** → sa vue de profil seule (de face pour le flocon), pour sa planche B ;
   - **le concept et l'attente de Givrelune et du bouquetin** → leurs vues de profil et d'attente, pour leurs autres planches.
   Le portail (09) et le concept de Givrelune (28) ne dépendent pas du kit : ils peuvent se faire à tout moment.

## Comment ces prompts sont écrits (et pourquoi)

- **Préambule court en tête** : il annonce une planche de production, pas une illustration.
- **Format, nombre et disposition dans la première ligne**, redits dans « FINAL CHECK » à la fin : le milieu d'un long prompt compte moins.
- **Le rôle de chaque image jointe** (« copy ONLY its colour palette ») : sans cela, il mélange tout ce qu'on lui joint.
- **Le sujet décrit en positif**, puis une seule ligne « DO NOT INCLUDE ».
- **Palette des cimes** : blanc neige, bleu glacier, gris ardoise, pêche pâle d'aube. La glace reste bleu glacier pâle et la neige blanche, jamais lumineuses ; la pêche reste un beige orangé pâle, jamais rose. L'ambre est la lumière de la lanterne : seuls les plateformes lumineuses, les fissures du bloc cassable, la chaleur de lanterne (FX32) et le brasero l'emploient. Le **violet-pourpre** n'apparaît que sur les dangers (glace glissante, pics de glace, avalanche), comme dans tout le jeu (guide § 1).
- **Tout ce qui tourne** (boule de neige EN26, flocon EN54) : « the WHOLE … turns as one solid piece, like a wheel », avec l'angle d'un dessin à l'autre et le dessin où il est à l'envers.
- **Apaisement et portrait** : le corps reste de profil mais la tête se tourne un peu vers nous pour que le sourire se voie, avec l'expression dessin par dessin ; le portrait de Givrelune décrit son état guéri (cœur allumé, yeux grands ouverts, sourire).
- **Ennemis inoffensifs** : ni dents, ni griffes, ni serres, ni pointes ; tous les bouts sont arrondis.
- **Fond** : vraie transparence pour les objets et les personnages ; noir pur pour la lumière (W07-07, FX32).

## Chapitre 1 (W07-01 à W07-10)

### 01 · W07-01 — Kit de terrain · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-01_terrain-cimes-givre_6_v3.png ; 6 morceaux, dessus de la bande plat à 6 px près (les vagues de neige restent dans la matière), roche ardoise veinée de glace, glaçons à bout émoussé ; → R-GIVRE, R-BLOC-GIVRE (morceau 4))
- **Joindre, dans cet ordre :**
  1. `R-SOL__TL01_terrain-W01_6_v2_voile-coupe.png` — principe du kit seulement (bandes de sol, échelle d’une tuile, rendu)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** six morceaux (3 + 3 : extrémité gauche, bande répétable, extrémité droite ; bloc de remplissage, dessous de bloc suspendu, coin intérieur), dessus de la bande parfaitement plat, raccords gauche-droite sans couture, neige blanche (jamais bleutée lumineuse), roche gris-bleu veinée de glace. Au tri : le kit validé devient **R-GIVRE** ; son bloc de remplissage (morceau 4) découpé seul devient **R-BLOC-GIVRE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly SIX pieces on two rows of three, well apart, nothing cut off, all strictly from the side, in cross-section. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the terrain kit of the forest world of the same game: use it ONLY for its principle (strips of ground, proportions, the scale of one tile, soft 3D rendering, light from the top left); do not copy its colours, its materials, its leaves or its layout.
SUBJECT: the terrain kit of the frosty-peaks world. Materials: on top, a thick layer of packed white snow with soft rounded edges and a faint pale-blue shading in its hollows; below it, slate-blue rock with soft horizontal layers, crossed by a few veins of pale glacier-blue ice and dotted with a few small frosted pebbles.
LAYOUT: Row 1 (3 pieces): 1 the left end of a ground strip, rounded and finished on its left side, the snow curling softly over the edge; 2 the repeatable ground strip, its top perfectly flat and horizontal, its left and right sides cut straight so that they join seamlessly when the strip is repeated; 3 the right end, rounded and finished on its right side (the mirror of piece 1). Row 2 (3 pieces): 4 a square fill block of the same slate-blue rock with ice veins, no snow on top, repeatable in both directions (all four sides join seamlessly); 5 the underside of a floating block: the rock tapering downward, frosted, with a few short icicles with rounded tips hanging under it; 6 an inner corner: an L-shaped piece where the snow-topped ground strip meets a wall of the same rock rising on its right, the snow piling softly into the corner, its bottom and its left side cut straight.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach. The ice stays pale glacier blue and the snow stays white, never glowing.
DO NOT INCLUDE: forest leaves, grass, moss, flowers, mushrooms, brown forest earth, water, lantern, glow, sparkles, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 3 + 3 = 6 pieces; the strip top perfectly flat; transparent background.
```

### 02 · W07-02 + W07-11 — Plateformes et architecture · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-02_plateformes-architecture-cimes_12_v3.png ; 12 pièces, dessus plats (le tronc couché garde un moignon de branche sur le dessus, à couper) ; chalet porte fermée fenêtres sombres, grotte de glace ; voile léger à couper)
- **Joindre, dans cet ordre :**
  1. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** douze pièces (6 + 6), dessus plats, rien de suspendu (ni corde ni échelle), aucune fenêtre éclairée ni fumée au chalet.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly TWELVE separate pieces on two rows of six, well apart, all strictly from the side, each one whole and finished on every side, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the frosty-peaks world (thick packed white snow with soft rounded edges on top, slate-blue rock with veins of pale glacier-blue ice below): keep exactly its materials, colours, rendering and scale (one tile = the height of its ground strip); do not copy its pieces.
SUBJECT: platforms and architecture of the frosty-peaks world.
LAYOUT: Row 1, six platforms, each with a perfectly flat, horizontal top: 1 a slab of pale glacier-blue ice two tiles wide, dusted with snow on top, drawn solid; 2 a snow-capped slate rock three tiles wide; 3 a long snow ledge five tiles wide, with a rounded finished end on each side and a regular middle (so that it can be cut into a left end, a repeatable middle and a right end); 4 a fallen fir trunk lying flat, half covered with snow; 5 a thick slab of clear pale-blue ice with frosted edges, drawn solid; 6 a snow bridge three tiles wide, flat on top, its underside a gentle arch of packed snow. Row 2, six architecture pieces: 7 an arch of glacier ice; 8 a tall pillar of frosted slate rock; 9 a small chalet of dark wood with a thick snowy roof, its door closed, its windows dark; 10 a small round lookout tower of grey stone with a snowy top; 11 a section of wall built of square ice blocks; 12 the mouth of an ice cave, an empty dark opening framed by ice.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach. The ice stays pale glacier blue and the snow stays white, never glowing.
DO NOT INCLUDE: rope ladder, rope, pulley, chain, lit window, smoke, chimney fire, lantern, glow, sparkles, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 + 6 = 12 pieces; every platform top flat; transparent background.
```

### 03 · W07-03 — Grands éléments de décor · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-03_grands-elements-decor-cimes_6_v3.png ; 6 éléments entiers sur une ligne, sommets arrondis ; épicéa et bouleau à 1 px l'un de l'autre (séparés) ; voile presque invisible)
- **Joindre, dans cet ordre :**
  1. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** six éléments entiers, inoffensifs : stalagmite et cascade aux formes arrondies, aucun visage.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly SIX large scenery elements, side view, standing side by side on the same invisible ground line, well apart, each one whole, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the frosty-peaks world (thick packed white snow with soft rounded edges on top, slate-blue rock with veins of pale glacier-blue ice below): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 a snowy fir tree, its branches heavy with snow; 2 a tall blue spruce, slender, lightly frosted; 3 a frosted birch with a pale trunk and bare white-tipped branches; 4 a big rounded boulder of slate rock covered with a thick cap of snow; 5 a frozen waterfall, a tall column of pale glacier-blue ice pouring over a rock and frozen in place, its folds smooth and rounded; 6 a tall ice stalagmite, smooth, with a rounded top. Each one is two to six times as tall as a small red panda (do not draw the panda). Scenery only, harmless.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach. The ice stays pale glacier blue and the snow stays white, never glowing.
DO NOT INCLUDE: sharp points, face, eyes, flowing water, rope, vine, lantern, glow, sparkles, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: six elements on one ground line; transparent background.
```

### 04 · W07-04 — Petits éléments de décor · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-04_petits-elements-decor-cimes_10_v3.png ; 10 éléments (5 + 5) ; les congères sont de la neige sur des rochers ; voile presque invisible (alpha 1 à 7 surtout))
- **Joindre, dans cet ordre :**
  1. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** dix éléments (5 + 5), inoffensifs, aucune pointe.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly TEN small scenery elements, side view, on two rows of five, each row standing on its own invisible ground line, well apart, each one whole, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the frosty-peaks world (thick packed white snow with soft rounded edges on top, slate-blue rock with veins of pale glacier-blue ice below): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: Row 1 (5 elements): 1 a small snowy fir; 2 a second small fir, rounder, lightly frosted; 3 a soft rounded snowdrift; 4 a second snowdrift, longer and lower; 5 a tuft of frozen grass, its blades rounded and white-tipped. Row 2 (5 elements): 6 a second tuft of frozen grass, shorter; 7 a small cairn of three stacked stones capped with snow; 8 a small wooden sled with curled runners, empty; 9 a pair of wooden skis planted upright in a little mound of snow; 10 a fallen frosted branch lying flat. Harmless, no sharp points.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach. The ice stays pale glacier blue and the snow stays white, never glowing.
DO NOT INCLUDE: sharp points, rope, lantern, glow, sparkles, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 5 + 5 = 10 elements; transparent background.
```

### 05 · W07-06 — Mécanismes du monde · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-06_mecanismes-cimes_12_v3.png ; 12 dessins (4 × 3) : glace qui fond, pont de neige qui cède (3 états), mécanisme de bronze qui dégèle, brasero froid/braises/flamme ; gouttes et mottes en petits morceaux séparés (à garder avec leur dessin) ; voile invisible (alpha 1 à 7))
- **Joindre, dans cet ordre :**
  1. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** douze dessins (4 lignes de 3) ; dans chaque ligne le même objet au même endroit et à la même taille ; aucun personnage. Le pont de neige a 3 états au lieu des 4 de la fiche (grille régulière) ; seule la flamme du brasero est chaude.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. Exactly TWELVE drawings on four rows of three, strictly from the side, cells well apart, nothing cut off; in each row, the same object at the same place and the same size in its three states. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the frosty-peaks world (thick packed white snow with soft rounded edges on top, slate-blue rock with veins of pale glacier-blue ice below): keep its materials, its rendering and its scale; do not copy its pieces.
SUBJECT: four mechanisms of the frosty-peaks world.
LAYOUT: Row 1, a thin sheet of ice laid flat as a platform, one and a half tiles wide: 1 intact, smooth and clear; 2 melting: its edges rounded, a few drops of water falling from its underside; 3 melted: only a small flat puddle of pale water left, a last drop falling. Row 2, a snow bridge three tiles wide, flat on top: 4 intact; 5 cracking: a few thin dark cracks across it, small lumps of snow falling from its underside; 6 collapsed: only its two ends left, broken, a few chunks of snow falling between them. Row 3, a small bronze gear mechanism with a lever, trapped in a square block of clear pale-blue ice: 7 frozen: the whole mechanism inside the ice; 8 half thawed: the ice block smaller and rounded, dripping, the top of the lever free; 9 free: the bronze mechanism alone, a small puddle under it. Row 4, a round stone brazier on a short foot: 10 cold: empty, a little snow inside; 11 embers: a few small glowing orange embers inside; 12 lit: a small, calm, warm orange flame, its glow staying tight around the flame.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach. The ice stays pale glacier blue and the snow stays white, never glowing. The only warm colour is the orange of the embers and the flame in row 4.
DO NOT INCLUDE: character, rays, halo, sparkles, smoke, lantern, glowing amber anywhere else than row 4, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 3 + 3 + 3 + 3 = 12 drawings; transparent background.
```

### 06 · W07-07 — Plateformes lumineuses des cimes · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-07_plateforme-lumineuse-cimes_10_v3_fond-noir.png ; 6 + 4 sur noir, contour pointillé glacier, lumière ambre de l'intérieur, cristaux de glace aux bouts ; réserve : la 2e ligne est ~30 % plus grande que la 1re (à ramener à la taille de la 1re au découpage, comme au monde 6))
- **Joindre, dans cet ordre :**
  1. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
  2. `R-FX__FX01-FX10_collecte-luciole-balise_12_v2_fond-noir.png` — douceur de la lumière seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** fond noir pur ; ligne 1 : contour pointillé puis la dalle qui s’emplit de lumière (6) ; ligne 2 : extinction jusqu’au contour (4) ; les deux lignes à la même taille. Même découpe que P04, W02-07, W04-07, W05-07 et W06-07.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Two rows: exactly 6 drawings in row 1 and exactly 4 drawings in row 2, the same slab at the same size and the same position in every cell, the drawings of row 2 exactly as big as those of row 1, cells well apart, nothing cut off. Plain pure black background (#000000), no gradient.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the frosty-peaks world (thick packed white snow with soft rounded edges on top, slate-blue rock with veins of pale glacier-blue ice below): copy only its materials and colours. Image 2 shows light effects from the same game on black: copy ONLY the softness of their light. Do not copy the drawings of either image.
SUBJECT: a glowing platform of the frosty peaks: a thin, long slab of slate-blue rock crossed by fine veins of pale glacier-blue ice, about six times longer than it is tall, its top perfectly flat and horizontal and dusted with a thin line of snow, each rounded end set with one small round crystal of clear ice.
LAYOUT: Row 1, the slab lights up: drawing 1, only a thin dotted outline in pale glacier blue showing the switched-off slab; drawings 2 to 6, the rock fills with a warm amber light coming from inside, until it glows fully on drawing 6. Row 2, the slab switches off: from full light down to the dotted outline alone. Soft, tight glow around the slab only.
DO NOT INCLUDE: rays, sparkles flying away, snowflakes, leaf, plant, purple, violet, pink, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in row 1, 4 in row 2, 10 in all, all the same size, on pure black.
```

### 07 · W07-18 (1) — Bloc cassable des cimes · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-18-1_bloc-cassable-cimes_9_v3.png ; 3 blocs même taille (fissures ambre au 2e), 6 débris décroissants (3 rochers, 2 éclats de glace, 1 motte) ; voile invisible)
- **Joindre, dans cet ordre :**
  1. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** 4:3
- **Au tri, vérifier :** trois blocs puis six débris ; le bloc reprend le bloc de remplissage du kit ; fissures ambre ; aucune glace lumineuse.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: 4:3. A grid of 3 columns and 3 rows, sprites well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the frosty-peaks world (thick packed white snow with soft rounded edges on top, slate-blue rock with veins of pale glacier-blue ice below): keep exactly its materials, colours and rendering.
SUBJECT: a breakable block of the frosty peaks, seen strictly from the side.
LAYOUT: Row 1, exactly 3 drawings, same size and same position in each cell: 1 a square block of slate-blue rock with veins of pale glacier-blue ice, the size of one tile of Image 1 (the same stone as the kit fill block), no snow on top; 2 the same block at the same place and size, split by cracks that glow with a soft amber light; 3 the same block collapsed into a small heap of rock chunks and snow. Rows 2 and 3, exactly 6 separate pieces of debris of decreasing size: three slate rock chunks, two small rounded shards of pale ice, one small lump of snow.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach. The ice stays pale glacier blue and the snow stays white, never glowing.
DO NOT INCLUDE: snow on top of the block, grass, leaf, crystal, sparkles, purple, violet, pink, text, letters, numbers, logo.
FINAL CHECK: 3 blocks, then 6 pieces of debris; transparent background.
```

### 08 · W07-18 (2) — Bloc du passage secret des cimes · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-18-2_bloc-secret-cimes_3_v3.png ; 3 états même taille, n° 1 identique au bloc du kit, fissures ambre fines le long des veines, passage creusé peint en profondeur avec bord de pierre et glace)
- **Joindre, dans cet ordre :**
  1. `R-BLOC-GIVRE__W07-01_bloc-de-remplissage_seul.png` — le bloc de remplissage du kit seul, à reprendre tel quel (découpé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** trois dessins peints, pas collés par programme ; le 1 identique au bloc de remplissage du kit (pas au bloc cassable) ; fissures du 2 discrètes mais lisibles ; passage du 3 peint en profondeur. Si ChatGPT annonce une « méthode hybride » ou du code, refuser et redemander.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. One single row of exactly THREE drawings, same size and same position in each cell, cells well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the exact block to draw: the square ground fill block of the world, slate-blue rock with veins of pale glacier-blue ice. Copy its shape, its size, its materials and its colours exactly. Paint all three drawings with the image generator, in one and the same soft painted 3D rendering: do not paste Image 1 and do not edit it with code.
SUBJECT: the same block in three states, seen strictly from the side. Drawing 1, normal: identical to Image 1, so that it hides among the ground blocks; nothing on it catches the eye. Drawing 2, hint: identical to drawing 1, except that thin cracks along its ice veins glow with a faint warm amber light, as if a light were shining behind them: thin painted cracks, soft and integrated in the stone, still readable when the block is shown small; the light stays inside the cracks. Drawing 3, open: the same block with a rounded passage carved through its middle, as tall as two thirds of the block: inside, a short tunnel of the same rock, painted in depth (walls lit from the top left, darker toward the back), its rim made of broken stone and ice; a few rock chunks and a little snow pushed aside on its edges. The passage is part of the painting, never a flat black shape.
STYLE AND COLOURS: exactly the rock of Image 1, soft 3D rendering, light from the top left.
DO NOT INCLUDE: snowdrift on top, grass, plants, runes, stars, gold, violet, purple, pink, glow outside the block, stone bricks, a doorway with steps, text, letters, numbers, logo.
FINAL CHECK: three drawings in one row; drawing 1 matches Image 1; transparent background.
```

### 09 · W07-12 — Portail de fin de niveau · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-12_portail-cimes_1_v3.png ; arche de roche ardoise et glace sous la neige, sapins au pied, rune-lanterne de glace éteinte, intérieur vide ; deux petits cristaux à pointes en haut (décor, sans danger))
- **Joindre, dans cet ordre :**
  1. `R-PORTAIL__O06_portail-cadre_v2.png` — forme et construction du portail seulement
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** cadre seul, intérieur vide et transparent, rune de cristal éteinte. Peut se faire avant le kit.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single object, front view, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the end-of-level portal of the forest world of the same game: keep exactly its shape, its size, its proportions and its arch construction; change only its materials.
SUBJECT: the same portal frame for the frosty-peaks world, front view: the arch is built of frosted slate rock and pale glacier-blue ice, capped with soft snow; two small snowy fir trees stand at the foot of the posts, one on each side; at the top of the arch sits a lantern rune carved in a clear ice crystal, unlit. Frame only: the inside of the arch is empty and fully transparent (no surface, no light, no mist, no snow inside it).
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach. The ice stays pale glacier blue and the snow stays white, never glowing.
DO NOT INCLUDE: glow, lit lantern, sparkles, gold, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one portal frame, its inside empty and transparent.
```

### 10 · W07-13 (1) — Parallaxe, couche 1 : ciel · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-13-1_ciel-cimes_v3.png ; ciel seul (prompt précisé : « SKY ONLY », aucune terre, bas de l'image = brume pêche), soleil crème entier à 35 %, 3 traînées ; bords G/D écart moyen 5 (max 20) ; passage bleu → pêche presque gris (222,215,224 puis 236,218,217), pas de rose saturé)
- **Joindre, dans cet ordre :**
  1. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** image opaque, soleil levant loin des bords, raccord gauche-droite (mêmes couleurs à la même hauteur), pêche pâle jamais rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the frosty-peaks world. Fully opaque.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the frosty-peaks world (thick packed white snow with soft rounded edges on top, slate-blue rock with veins of pale glacier-blue ice below): use ONLY its colours; draw none of its pieces.
SUBJECT: the sky at dawn above high mountains: a cold pale blue at the top, softening to a pale dawn peach near the horizon at the bottom; one soft rising sun, a pale cream disc without rays, in the lower half of the image at about 35 % of its width, well away from both side edges; two or three long, thin, pale streaks of high cloud drifting horizontally. The left and right edges must match seamlessly so that the image can be repeated horizontally: the same colours at the same height on both edges.
STYLE AND COLOURS: soft painted style, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach, low contrast so the action stays readable. The peach stays a pale warm beige-orange, never pink.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, ladder, lantern, floating lights, glowing amber, pink, violet, purple, ground, mountains, sun rays, stars, birds, aurora, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 11 · W07-13 (2) — Parallaxe, couche 2 : lointain · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-13-2_lointain-cimes_v3.png ; 3 sommets enneigés (25/55/80 %), aucun trou, transparence au-dessus ; réserve : crête aux bords à 631 px à gauche et 617 px à droite (14 px d'écart) : fondre le raccord sur quelques dizaines de px au découpage)
- **Joindre, dans cet ordre :**
  1. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** bande de sommets lointains, haut transparent, seuls les contreforts touchent les deux bords à 60 % de la hauteur, aucun sommet coupé par un bord.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the frosty-peaks world. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the frosty-peaks world (thick packed white snow with soft rounded edges on top, slate-blue rock with veins of pale glacier-blue ice below): use only its colours; draw none of its pieces and ignore its background.
SUBJECT: the far distance: a band of distant snowy mountains, hazy and softened by distance, in pale blue-grey with white snowy tops, running across the whole width of the image. Three peaks rise higher, up to about 25 % of the image height from the top: the tallest at about 55 % of the width, the two others at about 25 % and 80 % of the width, none of them touching or cut by the left or right edge. Between and around the peaks, low foothills meet the left and right edges at exactly the same height, 60 % from the top, with the same colours on both sides. The band fills everything below it down to the bottom edge. Draw no sky, no sun and no clouds: everything above the mountains is fully transparent.
STYLE AND COLOURS: soft painted style, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach, low contrast so the action stays readable.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, ladder, lantern, floating lights, glowing amber, pink, violet, purple, sky, sun, clouds, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 12 · W07-13 (3) — Parallaxe, couche 3 : intermédiaire · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-13-3_intermediaire-cimes_v3.png ; pentes enneigées, 3 groupes de sapins non coupés, langue de glacier au milieu ; crête aux deux bords à 655 px (70 %), aucun trou dans les pentes (les vides sont entre les branches) ; → R-GIVRE-FOND)
- **Joindre, dans cet ordre :**
  1. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** forêt de sapins blancs et glacier, sapins jamais coupés par les bords, haut transparent, la bande descend jusqu’en bas ; raccord à 65 %. Au tri : la couche validée (voile coupé) devient **R-GIVRE-FOND**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the frosty-peaks world. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the frosty-peaks world (thick packed white snow with soft rounded edges on top, slate-blue rock with veins of pale glacier-blue ice below): use only its colours; draw none of its pieces and ignore its background.
SUBJECT: mid-distance: a continuous band of snowy slopes whose top stays between 55 % and 70 % of the image height from the top, with three groups of snow-covered fir trees and, in the middle, the tongue of a glacier, smooth pale glacier-blue ice flowing down between two slopes. The firs rise higher, up to about 30 % from the top, and none of them is cut by the left or right edge. Only the snowy slopes meet the left and right edges, at the same height (65 % from the top) and with the same colours on both sides, so that the layer can be repeated horizontally without a seam. The slopes fill everything below their top line down to the bottom edge of the image, with no gap and no straight cut. Draw no sky, no sun and no clouds: everything above the slopes and the firs is fully transparent.
STYLE AND COLOURS: soft painted style, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach, low contrast so the action stays readable.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, ladder, lantern, floating lights, glowing amber, pink, violet, purple, sky, sun, clouds, mountain peaks, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 13 · W07-13 (4) — Parallaxe, couche 4 : proche · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-13-4_proche-cimes_v3.png ; deux troncs de sapin entiers (haut au bas), marges vides de 145 px à gauche et à droite, rocher enneigé + congère au pied ; écorce gris-bleu (95,94,110), pas de rose)
- **Joindre, dans cet ordre :**
  1. `R-COUCHE-PROCHE__W03-16_couche4-mid-near_deux-troncs_v2.png` — composition d’une couche proche seulement
  2. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** deux troncs de sapin entiers à un quart de chaque bord, bords gauche et droit vides, rien de suspendu.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the frosty-peaks world. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is a validated near layer of another world of the same game: copy ONLY its composition (two complete trunks, each about a quarter of the image width from its side edge, rising from the bottom edge and leaving through the top edge, a wide fully transparent margin on the left and on the right), not its trees, not its rope bands and not its colours. Image 2 is the validated terrain kit of the frosty-peaks world: take its colours and materials.
SUBJECT: near the action: exactly two tall fir trunks, straight, with dark grey-brown bark dusted with snow on their left side, each about a quarter of the image width from its side edge, rising from the bottom edge and leaving through the top edge (only a few short snowy branch stubs along the trunks and a few branch tips at the very top); at the foot of each trunk, one rounded snow-capped rock and a small snowdrift. Nothing between the trunks. The left and right edges stay empty: no trunk, branch, rock or snow touches or is cut by the left or right edge; a wide fully transparent margin on each side. Everything around the trunks is fully transparent.
STYLE AND COLOURS: soft painted style, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach, low contrast so the action stays readable.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, ladder, lantern, floating lights, glowing amber, pink, violet, purple, sky, sun, rope bands, horizontal rope, falling snow, hanging icicles reaching the ground, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 14 · W07-14 — Avant-plan · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-14_avant-plan-cimes_5_v3.png ; 5 éléments sombres séparés (branche de sapin depuis le haut, glaçons arrondis, rocher, 2 congères), 10 % du bas vide, luminance max 181 (3 % au-dessus du mi-gris : reflets des glaçons) ; 5 glaçons au lieu de 4)
- **Joindre, dans cet ordre :**
  1. `R-AVANT-PLAN__W04-14_avant-plan-silhouettes_5_v2.png` — composition d’un avant-plan seulement
  2. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** cinq éléments sombres (branche de sapin, grappe de glaçons, rocher, deux congères), séparés, seule la branche touche un bord, rien le long du bas, tous plus sombres que le kit.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly FIVE separate foreground elements, side view, each one whole, each surrounded by empty transparent space. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated foreground sheet of another world of the same game: copy ONLY its composition (five separate dark elements, almost silhouettes, floating on a fully transparent background, far apart, one branch coming down from the top edge, nothing standing on a ground and nothing along the bottom edge); do not copy its clouds, its branch, its sail, its rock or its lilac colours. Image 2 is the validated terrain kit of the frosty-peaks world: take only its materials (rock, snow, ice).
SUBJECT: the foreground elements of the frosty-peaks world, the things that pass between the camera and the hero.
LAYOUT: 1 top left: one snowy fir branch coming down from the top edge, cut flat by the top edge (the only element that touches an edge); 2 top right: a small cluster of four icicles with rounded tips under a little lump of ice, floating on its own, well below the top edge; 3 middle: a dark frosted rock floating on its own; 4 lower left: a soft rounded snowdrift floating, its base well above the bottom edge; 5 lower right: a second, longer snowdrift floating, its base well above the bottom edge.
STYLE AND COLOURS: all five in dark slate blue and dark grey-blue, nearly flat, very soft, like shapes seen against the light; the brightest part of any element, snow included, is darker than mid-grey. The bottom tenth of the image is completely empty and transparent.
DO NOT INCLUDE: ground strip, snow bank along the bottom, stones along the bottom, white snow, flowers, snowflakes, specks of light, lantern, flag, glow, light yellow, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: five separate elements, none standing on the bottom edge; transparent background.
```

### 15 · EN25-A — Pingouin-luge, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN25-A_pingouin-luge_concept_10_v3.png ; 10 dessins (2, 4, 4) en feutre, ventre crème, bec et pattes pêche pâle, sans vêtement ; apaisement sourcils doux, couché sur le ventre au 4e ; → R-PINGOUIN (profil, ligne 1 dessin 2))
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; ventre crème, bec et pattes pêche pâle (jamais orange vif), aucun vêtement. Au tri, découper la vue de profil seule : elle devient **R-PINGOUIN**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (snow white, glacier blue, slate grey, pale dawn peach); draw none of its pieces.
CHARACTER: the Sled Penguin: a small, plump penguin made of matte felted wool (not glossy, not plastic): a slate-blue back and head, a round cream-white belly, two short rounded flippers; two big round dark-brown eyes with white highlights; a small rounded beak and two short round feet in pale dawn peach. It has no teeth, no claws and no clothes. Its look is cheeky and playful, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, standing upright: 1 flippers down; 2 flippers lifted a little; 3 flippers down; 4 head tilted, a slow blink. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open; 2 eyes half closed, flippers lowered; 3 sitting down, eyes closed; 4 lying on its belly, eyes closed, a small smile. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: falling snow, snow piles, ice shards, glow, motion lines, symbols, sharp points, glowing amber, pink, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 16 · EN25-B — Pingouin-luge, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN25-B_pingouin-luge_elan-glissade_6_v3.png ; 6 profils vers la droite : élan, dandinement, plongeon, glissade à plat ventre aux 4 à 6, même personnage, yeux ouverts)
- **Joindre, dans cet ordre :**
  1. `R-PINGOUIN__EN25-A_pingouin-luge_profil-seul.png` — vue de profil seule de EN25-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, même personnage que la planche A ; glissade à plat ventre aux 4 à 6.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Sled Penguin: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Sled Penguin: a small, plump penguin made of matte felted wool (not glossy, not plastic): a slate-blue back and head, a round cream-white belly, two short rounded flippers; two big round dark-brown eyes with white highlights; a small rounded beak and two short round feet in pale dawn peach. It has no teeth, no claws and no clothes.
LAYOUT: all six in strict side view facing right, a run-up, then a belly slide to the right, all six drawn at the same height in their cells (the game moves it): 1 standing, leaning forward; 2 waddling forward, one foot up; 3 leaning far forward, flippers back, about to dive; 4 diving onto its belly, body horizontal; 5 sliding on its belly, flippers stretched back along its sides, head up; 6 the same slide, feet together behind. Eyes open in all six, never frowning.
DO NOT INCLUDE: falling snow, snow piles, ice shards, glow, motion lines, symbols, sharp points, glowing amber, pink, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 17 · EN26-A — Boule de neige vivante, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN26-A_boule-neige_concept_10_v3.png ; 10 dessins, brin de sapin sur la tête, bras en brindilles à doigts ronds, ni nez ni chapeau ; apaisement : paupière mi-close au 2e (air endormi), visage tourné vers nous au 4e (sourire visible) ; → R-BOULE-NEIGE)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; petit brin de sapin sur la tête (repère de la roulade), bras en brindilles à doigts arrondis, ni nez ni chapeau. Au tri, découper la vue de profil seule : elle devient **R-BOULE-NEIGE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (snow white, glacier blue, slate grey, pale dawn peach); draw none of its pieces.
CHARACTER: the Living Snowball: a round snowball made of matte felted white wool (not glossy, not plastic) with soft pale-blue shading on its lower side; on top of its head, one small sprig of green fir needles stuck in the snow; two big round soft-charcoal eyes with white highlights and a small closed smile; two thin twig arms of brown wood, each ending in three short rounded twig fingers; no legs. It has no teeth, no nose and no hat. Its look is mischievous, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, resting on the ground: 1 arms down; 2 arms raised a little; 3 arms down; 4 a slow blink. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open; 2 eyes half closed, arms lowered; 3 eyes closed, arms folded against its body; 4 eyes closed with a small smile, slightly squashed and settled. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: falling snow, snow piles, ice shards, glow, motion lines, symbols, sharp points, glowing amber, pink, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 18 · EN26-B — Boule de neige vivante, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN26-B_boule-neige_roulade_8_v3.png ; prompt précisé (« LIGHT AND SHADING NEVER TURN ») : ombre bleue en bas à droite sur les 8, brin, visage et bras tournent ensemble d'environ 45° par dessin (brin à 11 h au 1er, décalage régulier d'environ 30°, boucle continue), à l'envers au 5)
- **Joindre, dans cet ordre :**
  1. `R-BOULE-NEIGE__EN26-A_boule-neige_profil-seul.png` — vue de profil seule de EN26-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** 8 dessins de profil ; la boule entière tourne (visage et bras avec le brin), à l’envers au 5.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly EIGHT drawings on two rows of four, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Living Snowball: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Living Snowball: a round snowball made of matte felted white wool (not glossy, not plastic) with soft pale-blue shading on its lower side; on top of its head, one small sprig of green fir needles stuck in the snow; two big round soft-charcoal eyes with white highlights and a small closed smile; two thin twig arms of brown wood, each ending in three short rounded twig fingers; no legs. It has no teeth, no nose and no hat.
LAYOUT: all eight in strict side view facing right, it rolls to the right like a ball, its twig arms tucked against its body, eyes squeezed shut; the fir sprig is the marker of the rotation: eight drawings on two rows of four, the snowball turning clockwise: the sprig at 12 o’clock on drawing 1, then 1:30, 3, 4:30, 6, 7:30, 9 and 10:30 on drawing 8. The WHOLE snowball turns as one solid ball, like a wheel: its face and its tucked twig arms turn with the sprig, by 45 degrees from one drawing to the next, while the light stays from the top left; on drawing 5 the snowball is completely upside down: the sprig at the bottom and its face upside down on its left side. Same size and same centre in every cell.
DO NOT INCLUDE: falling snow, snow piles, ice shards, glow, motion lines, symbols, sharp points, glowing amber, pink, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: eight drawings on two rows of four, all facing right, the same character as Image 1; transparent background.
```

### 19 · EN27-A — Hermine des congères, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN27-A_hermine-congeres_concept_10_v3.png ; prompt précisé (vraie transparence exigée pour un personnage blanc, ombre bleu pâle dessous, oreilles crème jamais roses, apaisement content et visage tourné vers nous au 4e) : 10 dessins, sentinelle debout, endormie en boule souriante ; → R-HERMINE)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; blanche au bout de queue noir, sentinelle debout en attente. Au tri, découper la vue de profil seule : elle devient **R-HERMINE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (snow white, glacier blue, slate grey, pale dawn peach); draw none of its pieces.
CHARACTER: the Snowdrift Stoat: a small, slender stoat made of matte felted wool (not glossy, not plastic): pure white fur with a cream belly, a long body, short legs, small round ears, a long tail ending in a soft black tip; two big round dark eyes with white highlights, a tiny pale-peach nose and a small closed mouth. It has no teeth showing, no claws and no clothes. Its look is quick and curious, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, standing up on its hind legs like a sentinel: 1 upright; 2 head turned a little forward, sniffing; 3 upright; 4 a slow blink, tail curling. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open; 2 eyes half closed, back down on its four legs; 3 lying down, eyes closed; 4 curled up in a ball, its black-tipped tail around it, eyes closed, a small smile. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: falling snow, snow piles, ice shards, glow, motion lines, symbols, sharp points, glowing amber, pink, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 20 · EN27-B — Hermine des congères, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN27-B_hermine-congeres_plongeon-bond_6_v3.png ; marges de 5 % exigées : 6 profils entiers (47 px du bord gauche, 46 px du bord droit), plongeon tête en bas au 3, sortie tête en haut au 4)
- **Joindre, dans cet ordre :**
  1. `R-HERMINE__EN27-A_hermine-congeres_profil-seul.png` — vue de profil seule de EN27-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, hermine entière, sans neige ; plongeon tête en bas au 3, sortie tête en haut au 4.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Snowdrift Stoat: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Snowdrift Stoat: a small, slender stoat made of matte felted wool (not glossy, not plastic): pure white fur with a cream belly, a long body, short legs, small round ears, a long tail ending in a soft black tip; two big round dark eyes with white highlights, a tiny pale-peach nose and a small closed mouth. It has no teeth showing, no claws and no clothes.
LAYOUT: all six in strict side view facing right, it dives into the snow, then bursts out in a leap, all six drawn at the same height in their cells (the snow and the height are added by the game: draw the whole stoat, no snow): 1 crouched, ready; 2 jumping up, head turning down; 3 diving head first, body vertical, head at the bottom; 4 bursting up head first, body vertical, head at the top, front paws up; 5 top of the leap, body stretched forward; 6 landing on its four legs. Eyes open in all six, never frowning.
DO NOT INCLUDE: falling snow, snow piles, ice shards, glow, motion lines, symbols, sharp points, glowing amber, pink, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 21 · EN28-A — Glaçon ailé, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN28-A_glacon-aile_concept_10_v3.png ; œil somnolent décrit en trait courbe doux (jamais de paupière plate) : apaisement souriant, visage tourné vers nous au 4e ; voile alpha 8 à 39 sur ~15 % de l'image à couper au seuil 40 au découpage ; → R-GLACON (voile coupé))
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; pointe du bas arrondie comme une perle, jamais pointue ; ailes de givre arrondies. Au tri, découper la vue de profil seule : elle devient **R-GLACON**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (snow white, glacier blue, slate grey, pale dawn peach); draw none of its pieces.
CHARACTER: the Winged Icicle: a small living icicle made of matte felted wool (not glossy, not plastic, not glass) in pale glacier blue, shaped like a long rounded drop hanging point down, its bottom tip blunt and rounded like a bead, never sharp; two small rounded wings of white frost on its sides, like frosted leaves; two big round dark-blue eyes with white highlights in its upper part and a small closed mouth. It has no teeth, no spikes and no sharp point. Its look is shy and nervous, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, hovering in the air, its body upright and its rounded tip at the bottom: 1 wings up; 2 wings level; 3 wings down; 4 wings level, a slow blink. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open, hovering; 2 eyes half closed, wings slowing; 3 eyes closed, wings folded against its body; 4 eyes closed with a small smile, resting upright. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: falling snow, snow piles, ice shards, glow, motion lines, symbols, sharp points, glowing amber, pink, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 22 · EN28-B — Glaçon ailé, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN28-B_glacon-aile_alerte-pique_6_v3.png ; « 100 % transparent, pas de bande ni de halo » exigé : 6 profils séparés, tremblement aux 2-3, ailes hautes yeux plissés au 4, piqué ailes repliées aux 5-6, pointe ronde ; voile négligeable)
- **Joindre, dans cet ordre :**
  1. `R-GLACON__EN28-A_glacon-aile_profil-seul.png` — vue de profil seule de EN28-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; tremblement (2-3), piqué ailes repliées (5-6), pointe toujours arrondie.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Winged Icicle: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Winged Icicle: a small living icicle made of matte felted wool (not glossy, not plastic, not glass) in pale glacier blue, shaped like a long rounded drop hanging point down, its bottom tip blunt and rounded like a bead, never sharp; two small rounded wings of white frost on its sides, like frosted leaves; two big round dark-blue eyes with white highlights in its upper part and a small closed mouth. It has no teeth, no spikes and no sharp point.
LAYOUT: all six in strict side view facing right, a warning, then a dive straight down, all six drawn at the same height in their cells (the game moves it): 1 hovering upright, wings up; 2 shivering, body tilted a little to the left, eyes wide; 3 shivering, body tilted a little to the right; 4 wings raised high, eyes squeezed shut, gathering itself; 5 diving straight down, wings folded flat against its body; 6 the same dive, body stretched a little longer. Its tip stays blunt and rounded in all six. Never frowning.
DO NOT INCLUDE: falling snow, snow piles, ice shards, glow, motion lines, symbols, sharp points, glowing amber, pink, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 23 · FX32 — Chaleur de lanterne · ✅ FAIT ET VALIDÉ (11 déc. 2026, FX32_chaleur-lanterne_12_v3_fond-noir.png ; fond noir ; 6 anneaux ambrés qui s'élargissent puis s'éteignent, centre toujours sombre (2e anneau intérieur du 3 à peine visible) ; glaçon qui fond en gouttes, flaque et vapeur blanche)
- **Joindre, dans cet ordre :**
  1. `R-FX__FX01-FX10_collecte-luciole-balise_12_v2_fond-noir.png` — douceur de la lumière seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** fond noir pur ; ligne 1 : vagues de chaleur ambrées au centre toujours sombre, aucun disque plein ; ligne 2 : glace qui fond en gouttes puis en vapeur blanche. Le panda reprend son animation de lanterne PL12 : rien d’autre à générer pour ce pouvoir.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Two rows of exactly SIX cells each, same size, well apart, the effect centred at the same place in each cell. Plain pure black background (#000000), no gradient.
ATTACHED IMAGES: Image 1 shows light effects from the same game on black: copy ONLY the softness of their light; do not copy its drawings.
SUBJECT: the warmth of the lantern. Row 1, a wave of warmth: 1 a small soft ring of warm amber-orange light, about a sixth of the cell width; 2 the ring wider; 3 wider, with a second, fainter ring inside it; 4 almost the full width of the cell, at its brightest; 5 full width, thinner and fainter; 6 almost faded. The centre of the rings stays dark in every drawing. Row 2, a small block of pale glacier-blue ice melting: 7 a small square block of clear ice; 8 its corners rounding, two drops of water forming under it; 9 smaller, a few drops falling; 10 a small lump of ice in a little puddle, a thin wisp of white vapour rising; 11 only the puddle, the white vapour rising higher; 12 the vapour almost faded, a few last drops.
DO NOT INCLUDE: filled disc, flash, rays, stars, sparkles, fire, flames, character, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 rings in row 1, 6 melting drawings in row 2, on pure black.
```

### 24 · O28 — Nid gelé · ✅ FAIT ET VALIDÉ (11 déc. 2026, O28_nid-gele_3_v3.png ; même rocher enneigé aux 3 états ; les œufs se voient déjà à travers la glace (cohérent : ils étaient dans le nid quand il a gelé) ; aucune lueur ; transparence propre)
- **Joindre, dans cet ordre :**
  1. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois états du même nid au même endroit ; œufs bleu pâle seulement dans le dernier ; aucune lueur.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly THREE drawings of the same object, same size and same place in each cell, well apart, strict side view. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the frosty-peaks world (thick packed white snow with soft rounded edges on top, slate-blue rock with veins of pale glacier-blue ice below): copy ONLY its materials, its colours and its scale; draw none of its pieces.
SUBJECT: a round nest of woven brown twigs, about one tile wide, sitting on a flat snow-capped rock. 1 frozen: the whole nest trapped inside a rounded block of clear pale-blue ice, only its shape visible through the ice; 2 half thawed: the ice block smaller and melting, dripping, the rim of the nest free; 3 free: the nest alone on its rock, dry and soft, holding three small pale-blue eggs, a small puddle beside the rock.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach. The ice stays pale glacier blue and the snow stays white, never glowing.
DO NOT INCLUDE: bird, chick, broken eggs, glow, rays, sparkles, character, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three drawings in one row of the same nest; transparent background.
```

### 25 · P24 + P26 — Glace glissante et pics de glace · ✅ FAIT ET VALIDÉ (11 déc. 2026, P24-P26_glace-glissante-pics-glace_6_v3.png ; 3 morceaux de glace de même hauteur (211–373), trait pourpre aligné aux raccords ; réserve : biseau clair de quelques px sur les côtés coupés du milieu, à rogner au découpage ; pics à bouts ronds pourpres, debout et pendants)
- **Joindre, dans cet ordre :**
  1. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** ligne 1 : trois morceaux de glace glissante (bord gauche, milieu répétable, bord droit), dessus plat, liseré pourpre ; ligne 2 : trois bandes de pics de glace à bouts arrondis teintés pourpre (le violet-pourpre signale un danger dans tout le jeu, guide § 1).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Two rows of exactly THREE drawings each, well apart, nothing cut off, strictly from the side. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the frosty-peaks world (thick packed white snow with soft rounded edges on top, slate-blue rock with veins of pale glacier-blue ice below): copy ONLY its materials, its colours and its scale; draw none of its pieces.
SUBJECT: two dangers of the frosty peaks; in this game, a dusky purple touch marks a danger.
LAYOUT: Row 1, a strip of slippery ice laid on the ground, one tile tall, its top perfectly flat, glossy and smooth, with one thin dusky purple streak running inside the ice just under its surface: 1 its left end, rounded and finished on its left side; 2 the repeatable middle, its left and right sides cut straight so that they join seamlessly when repeated; 3 its right end, the mirror of piece 1. Row 2, three strips of ice spikes, cones of pale glacier ice whose tips are tinted a clear dusky purple; every spike is a short cone with a blunt, rounded tip like a felt bead, never a sharp point: 4 one tile wide, three spikes standing up on a thin base of ice; 5 two tiles wide, six spikes standing up on a thin base of ice; 6 two tiles wide, six spikes hanging down from a thin strip of ice, tips pointing down.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach. The ice stays pale glacier blue and the snow stays white, never glowing. The dusky purple only on the dangerous parts.
DO NOT INCLUDE: ground, snow piles, character, face, eyes, glow, sparkles, pink, glowing amber, purple anywhere else, text, letters, numbers, logo.
FINAL CHECK: 3 slippery-ice pieces in row 1, 3 spike strips in row 2; transparent background.
```

### 26 · P25 — Avalanche · ✅ FAIT ET VALIDÉ (11 déc. 2026, P25_avalanche_7_v3.png ; « neige seulement, aucune roche » exigé : tas identique au même endroit (bas 387-388), fissures pourpres, coulée vers la droite sur une même ligne de sol (787), pourpre au plus épais ; les petits blocs détachés du 3 sont à garder avec leur dessin)
- **Joindre, dans cet ordre :**
  1. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** ligne 1 : le même tas de neige au même endroit (repos, tremblement, premiers blocs) ; ligne 2 : quatre dessins de la coulée qui dévale vers la droite, pourpre au plus épais.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Two rows: exactly 3 drawings in row 1 and exactly 4 drawings in row 2, well apart, nothing cut off, strictly from the side. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the frosty-peaks world (thick packed white snow with soft rounded edges on top, slate-blue rock with veins of pale glacier-blue ice below): copy ONLY its materials, its colours and its scale; draw none of its pieces.
SUBJECT: an avalanche announced; in this game, a dusky purple touch marks a danger.
LAYOUT: Row 1, a heap of snow about two tiles wide and one tile tall, the same heap at the same place and size in all three: 1 at rest, smooth and rounded; 2 trembling: a few thin dusky purple cracks across it, a few small lumps of snow slipping down its right side; 3 breaking: its right side crumbling into rounded chunks of snow. Row 2, the avalanche rushing to the right, a rolling mass of white snow and rounded chunks, its front on the right: 4 small, about two tiles wide; 5 bigger, about three tiles wide, a few dusky purple streaks in its thickest part; 6 at its biggest, about four tiles wide and two tiles tall, purple streaks in its thickest part; 7 thinning out, a low trail of snow settling down. The same ground line under all four.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach. The ice stays pale glacier blue and the snow stays white, never glowing. The dusky purple only on the dangerous parts.
DO NOT INCLUDE: ground, rocks, trees, character, face, eyes, motion lines, glow, sparkles, pink, glowing amber, purple anywhere else, text, letters, numbers, logo.
FINAL CHECK: 3 heap drawings in row 1, 4 avalanche drawings in row 2; transparent background.
```

### 27 · W07-15 — Arène de Givrelune (fond) · ✅ FAIT ET VALIDÉ (11 déc. 2026, W07-15_arene-givrelune_v3.png ; opaque ; trois nids pris dans la glace (centre plus haut), sapins givrés, sommets ; tiers bas uni et calme ; aucun personnage)
- **Joindre, dans cet ordre :**
  1. `R-GIVRE-FOND__W07-13-3_intermediaire-cimes_v3.png` — la couche 3 de W07-13 validée : style peint et couleurs du fond (créée au tri de la demande 12)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** image opaque, exactement trois nids pris dans la glace, tiers bas calme et uni, aucun personnage, aucun oiseau.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9, fully opaque, painted background of a guardian arena.
ATTACHED IMAGES: Image 1 is a background layer of the same world: copy ONLY its soft painted style and its colours; do not copy its shapes.
SUBJECT: a high snowy mountain pass at dawn, under a pale sky of cold blue and pale peach. Exactly THREE large round nests of woven twigs, each trapped in a block of clear pale-blue ice and resting on a snowy rock: one on the left, one in the centre slightly higher, one on the right. Frosted fir trees around them and snowy peaks far behind. The bottom third of the image is a calm, even area of shaded snow, slightly darker and bluer than the rest, with no detail.
STYLE AND COLOURS: a cold, quiet mountain painted only in snow white, glacier blue, slate grey and pale dawn peach, low contrast so the action stays readable.
DO NOT INCLUDE: eggs, birds, owl, lantern, floating lights, sun rays, falling snow, character, guardian, rocks or trees in the bottom third, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three nests trapped in ice, not two, not four; the bottom third calm and even.
```

### 28 · G07-A — Givrelune, concept · ✅ FAIT ET VALIDÉ (11 déc. 2026, G07-A_givrelune_concept_3_v3.png ; harfang de feutre blanc à motifs de givre bleu pâle, collerette de glaçons à bouts en perle, cœur de glace en forme de cœur terne, pattes à doigts ronds ; visage triste, sourcils relevés vers le milieu ; → R-GIVRELUNE (entier) + R-GIVRELUNE-PROFIL (voile coupé au seuil 40))
- **Joindre, dans cet ordre :**
  1. `R-PANDA__REF01_M09_profils_droite_gauche.png` — échelle et rendu peluche seulement
  2. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois vues ; collerette de glaçons à bouts arrondis, cœur de glace éteint au milieu de la poitrine, ni serres ni bec crochu ; sourcils tristes vers le haut. Peut se faire avant le kit. Au tri : le concept entier devient **R-GIVRELUNE**, la vue de profil seule **R-GIVRELUNE-PROFIL**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly THREE views of the same character side by side, same scale, standing on the same invisible ground line, well apart. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the hero of the game, a small red panda plush: use it ONLY for scale; do not draw it. Image 2 is an enemy from the same game: copy ONLY its soft felted 3D rendering and its light from the top left; do not draw it.
CHARACTER: the guardian of the frosty-peaks world, Givrelune, a large, majestic and gentle snowy owl made of matte felted wool (not glossy, not plastic, not ice shine): soft white plumage with pale glacier-blue frost patterns on its wings and back; a ruff of short icicles around its neck, each with a blunt rounded tip like a bead of ice; a small rounded beak of pale grey; short feathered legs with rounded toes, no talons; big round pale-blue eyes with dark pupils and white highlights, tired, under heavy eyelids; in the middle of its chest, one round heart of clear ice, dull and unlit. It has no teeth, no sharp talons, no crown and no armour. About three times taller than the red panda. Lost and tired rather than mean: a sad, weary face, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
LAYOUT: 1 front view, wings folded; 2 strict side view facing right, wings folded, the ice heart on its chest clearly visible; 3 three-quarter view.
DO NOT INCLUDE: glow or effect outside its body, snow around it, ground, resemblance to any Nintendo, Pokémon or Sega character, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three views of the same character; transparent background.
```

### 29 · G07-B — Givrelune, attente · ✅ FAIT ET VALIDÉ (11 déc. 2026, G07-B_givrelune_attente_6_v3.png ; « écart d'au moins 3 % entre deux dessins » exigé : 6 profils espacés (écarts 45 à 66 px), même sol (582-583), respiration, clignement au 4, tête penchée au 6 ; → R-GIVRELUNE-ATTENTE (voile coupé au seuil 40))
- **Joindre, dans cet ordre :**
  1. `R-GIVRELUNE-PROFIL__G07-A_givrelune_profil-seul.png` — vue de profil seule du concept validé
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; collerette de glaçons arrondis, cœur de glace, pattes sans serres, sourcils jamais froncés, rien dessiné hors du corps. Au tri : la planche validée devient **R-GIVRELUNE-ATTENTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: Givrelune, a large, majestic and gentle snowy owl made of matte felted wool (not glossy, not plastic, not ice shine): soft white plumage with pale glacier-blue frost patterns on its wings and back; a ruff of short icicles around its neck, each with a blunt rounded tip like a bead of ice; a small rounded beak of pale grey; short feathered legs with rounded toes, no talons; big round pale-blue eyes with dark pupils and white highlights, tired, under heavy eyelids; in the middle of its chest, one round heart of clear ice, dull and unlit. It has no teeth, no sharp talons, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, idle, standing and breathing slowly in place, wings folded: 1 at rest; 2 its chest rises a little as it breathes in; 3 chest at its highest, feathers fluffed; 4 chest coming down, a slow blink; 5 at rest; 6 head tilted a little, eyes open. Tired and a little sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning. The ice heart stays dull.
DO NOT INCLUDE: snow gust, falling ice, icicles flying, snowflakes, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 30 · G07-C — Givrelune, vol · ✅ FAIT ET VALIDÉ (11 déc. 2026, G07-C_givrelune_vol_8_v3.png ; 8 profils espacés, ailes haut/niveau/bas/plané ×2, pattes repliées, cœur visible ; réserve : dessinés à ~60 % de l'échelle de l'attente (corps ~170 px contre ~300) → agrandir au découpage pour garder la même taille en jeu)
- **Joindre, dans cet ordre :**
  1. `R-GIVRELUNE-PROFIL__G07-A_givrelune_profil-seul.png` — vue de profil seule du concept validé
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 8 dessins de profil ; collerette de glaçons arrondis, cœur de glace, pattes sans serres, sourcils jamais froncés, rien dessiné hors du corps.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 8 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: Givrelune, a large, majestic and gentle snowy owl made of matte felted wool (not glossy, not plastic, not ice shine): soft white plumage with pale glacier-blue frost patterns on its wings and back; a ruff of short icicles around its neck, each with a blunt rounded tip like a bead of ice; a small rounded beak of pale grey; short feathered legs with rounded toes, no talons; big round pale-blue eyes with dark pupils and white highlights, tired, under heavy eyelids; in the middle of its chest, one round heart of clear ice, dull and unlit. It has no teeth, no sharp talons, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 8 in strict side view facing right, a slow flight toward the right, its body horizontal, all eight at the same height in their cells (the game moves it), its legs tucked under its body: 1 wings raised high above its back; 2 wings level, spread wide; 3 wings down below its body; 4 wings swept back, gliding; 5 wings raised high again; 6 wings level; 7 wings down; 8 wings swept back, gliding. The wings stay soft and rounded, their feather tips rounded. eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: snow gust, falling ice, icicles flying, snowflakes, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 8 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 31 · G07-D — Givrelune, avertissement · ✅ FAIT ET VALIDÉ (11 déc. 2026, G07-D_givrelune_avertissement_4_v3.png ; 4 profils : se fige, se gonfle, ailes à demi, ailes grandes ouvertes ; inquiet, sourcils relevés vers le milieu ; même sol 597 ; écarts ≥ 30 px)
- **Joindre, dans cet ordre :**
  1. `R-GIVRELUNE-PROFIL__G07-A_givrelune_profil-seul.png` — vue de profil seule du concept validé
  2. `R-GIVRELUNE-ATTENTE__G07-B_givrelune_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; collerette de glaçons arrondis, cœur de glace, pattes sans serres, sourcils jamais froncés, rien dessiné hors du corps.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Givrelune, a large, majestic and gentle snowy owl made of matte felted wool (not glossy, not plastic, not ice shine): soft white plumage with pale glacier-blue frost patterns on its wings and back; a ruff of short icicles around its neck, each with a blunt rounded tip like a bead of ice; a small rounded beak of pale grey; short feathered legs with rounded toes, no talons; big round pale-blue eyes with dark pupils and white highlights, tired, under heavy eyelids; in the middle of its chest, one round heart of clear ice, dull and unlit. It has no teeth, no sharp talons, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, a warning before an attack: 1 it freezes, worried, eyes wide open; 2 it puffs up its feathers, its icicle ruff rising; 3 it half opens its wings; 4 wings spread wide on both sides, feathers puffed up, worried eyes. Worried, eyebrows slanting up toward the middle, never down toward the nose, never frowning; never angry.
DO NOT INCLUDE: snow gust, falling ice, icicles flying, snowflakes, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 32 · G07-E — Givrelune, attaque 1, rafale · ✅ FAIT ET VALIDÉ (11 déc. 2026, G07-E_givrelune_attaque1-rafale_6_v3.png ; battement : ailes hautes, balayées en avant ×2, yeux plissés au 5, bec fermé, inquiet ; même sol 550 ; dessins 3 et 4 très proches mais 6 composantes séparées au seuil 40 du découpeur)
- **Joindre, dans cet ordre :**
  1. `R-GIVRELUNE-PROFIL__G07-A_givrelune_profil-seul.png` — vue de profil seule du concept validé
  2. `R-GIVRELUNE-ATTENTE__G07-B_givrelune_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; collerette de glaçons arrondis, cœur de glace, pattes sans serres, sourcils jamais froncés, rien dessiné hors du corps.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Givrelune, a large, majestic and gentle snowy owl made of matte felted wool (not glossy, not plastic, not ice shine): soft white plumage with pale glacier-blue frost patterns on its wings and back; a ruff of short icicles around its neck, each with a blunt rounded tip like a bead of ice; a small rounded beak of pale grey; short feathered legs with rounded toes, no talons; big round pale-blue eyes with dark pupils and white highlights, tired, under heavy eyelids; in the middle of its chest, one round heart of clear ice, dull and unlit. It has no teeth, no sharp talons, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, phase 1 attack, a wing beat: 1 standing, wings folded; 2 wings raised high; 3 wings swept forward hard, body leaning back; 4 wings raised high again; 5 wings swept forward again, eyes squeezed shut; 6 wings folding back. The gust of snow is added by the game. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, beak closed.
DO NOT INCLUDE: snow gust, falling ice, icicles flying, snowflakes, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 33 · G07-F — Givrelune, attaque 2, blocs de glace · ✅ FAIT ET VALIDÉ (11 déc. 2026, G07-F_givrelune_attaque2-blocs_6_v3.png ; vol sur place corps droit, ailes haut/bas, pattes ouvertes vers le bas aux 3 et 5, rien qui tombe ; 6 composantes au seuil 40)
- **Joindre, dans cet ordre :**
  1. `R-GIVRELUNE-PROFIL__G07-A_givrelune_profil-seul.png` — vue de profil seule du concept validé
  2. `R-GIVRELUNE-ATTENTE__G07-B_givrelune_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; collerette de glaçons arrondis, cœur de glace, pattes sans serres, sourcils jamais froncés, rien dessiné hors du corps.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, the same height in every cell, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Givrelune, a large, majestic and gentle snowy owl made of matte felted wool (not glossy, not plastic, not ice shine): soft white plumage with pale glacier-blue frost patterns on its wings and back; a ruff of short icicles around its neck, each with a blunt rounded tip like a bead of ice; a small rounded beak of pale grey; short feathered legs with rounded toes, no talons; big round pale-blue eyes with dark pupils and white highlights, tired, under heavy eyelids; in the middle of its chest, one round heart of clear ice, dull and unlit. It has no teeth, no sharp talons, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, phase 2 attack, hovering in place in the air, its body upright, all six at the same height in their cells (the game moves it): 1 wings up; 2 wings down, its feet tucked; 3 wings up, its feet opened downward as if letting something go; 4 wings down, feet tucked again; 5 wings up, feet opened downward again; 6 wings level, feet tucked. The ice blocks are added by the game: draw nothing falling. Worried, eyebrows slanting up toward the middle, never down toward the nose, never frowning, beak closed.
DO NOT INCLUDE: snow gust, falling ice, icicles flying, snowflakes, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 34 · G07-G — Givrelune, attaque 3, pluie de glaçons · ✅ FAIT ET VALIDÉ (11 déc. 2026, G07-G_givrelune_attaque3-bond_6_v3.png ; debout, accroupi, saut ailes levées, sommet yeux plissés, bascule, atterrissage ; sol 533-534 aux 1, 2 et 6 ; rien qui tombe ; 6 composantes au seuil 40)
- **Joindre, dans cet ordre :**
  1. `R-GIVRELUNE-PROFIL__G07-A_givrelune_profil-seul.png` — vue de profil seule du concept validé
  2. `R-GIVRELUNE-ATTENTE__G07-B_givrelune_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; collerette de glaçons arrondis, cœur de glace, pattes sans serres, sourcils jamais froncés, rien dessiné hors du corps.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Givrelune, a large, majestic and gentle snowy owl made of matte felted wool (not glossy, not plastic, not ice shine): soft white plumage with pale glacier-blue frost patterns on its wings and back; a ruff of short icicles around its neck, each with a blunt rounded tip like a bead of ice; a small rounded beak of pale grey; short feathered legs with rounded toes, no talons; big round pale-blue eyes with dark pupils and white highlights, tired, under heavy eyelids; in the middle of its chest, one round heart of clear ice, dull and unlit. It has no teeth, no sharp talons, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, phase 3 attack, a leap with wings spread: 1 standing, wings folded; 2 crouched, wings half open; 3 jumping up, wings spread wide and raised; 4 at the top, wings spread wide, body tilted forward, eyes squeezed shut; 5 body tilted back, wings spread wide; 6 landing, wings folding. The rain of icicles is added by the game: draw nothing falling. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, beak closed.
DO NOT INCLUDE: snow gust, falling ice, icicles flying, snowflakes, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 35 · G07-H — Givrelune, récupération · ✅ FAIT ET VALIDÉ (11 déc. 2026, G07-H_givrelune_recuperation_4_v3.png ; « bec à peine entrouvert, intérieur ardoise, jamais rose » exigé : 0 pixel rose ; assis bas, ailes tombantes, souffle ; triste, sourcils relevés ; même sol 585)
- **Joindre, dans cet ordre :**
  1. `R-GIVRELUNE-PROFIL__G07-A_givrelune_profil-seul.png` — vue de profil seule du concept validé
  2. `R-GIVRELUNE-ATTENTE__G07-B_givrelune_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; collerette de glaçons arrondis, cœur de glace, pattes sans serres, sourcils jamais froncés, rien dessiné hors du corps.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Givrelune, a large, majestic and gentle snowy owl made of matte felted wool (not glossy, not plastic, not ice shine): soft white plumage with pale glacier-blue frost patterns on its wings and back; a ruff of short icicles around its neck, each with a blunt rounded tip like a bead of ice; a small rounded beak of pale grey; short feathered legs with rounded toes, no talons; big round pale-blue eyes with dark pupils and white highlights, tired, under heavy eyelids; in the middle of its chest, one round heart of clear ice, dull and unlit. It has no teeth, no sharp talons, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, recovery, out of breath, sitting low on the ground, feathers ruffled, wings drooping open on the ground, eyes half closed, beak slightly open: 1 chest low; 2 chest rising as it breathes in; 3 chest at its highest; 4 chest coming down. Tired and sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: snow gust, falling ice, icicles flying, snowflakes, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 36 · G07-I — Givrelune, apaisement · ✅ FAIT ET VALIDÉ (11 déc. 2026, G07-I_givrelune_apaisement_6_v3.png ; « guéri, plus fatigué » + « sourire toujours fermé, trait courbe sous le bec fermé » exigés : yeux en arcs souriants 1-4, cœur qui s'allume 2-3, tête tournée vers nous aux 5-6 avec grands yeux et sourire net ; 0 pixel rose ; même sol 611)
- **Joindre, dans cet ordre :**
  1. `R-GIVRELUNE-PROFIL__G07-A_givrelune_profil-seul.png` — vue de profil seule du concept validé
  2. `R-GIVRELUNE-ATTENTE__G07-B_givrelune_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; collerette de glaçons arrondis, cœur de glace, pattes sans serres, sourcils jamais froncés, rien dessiné hors du corps.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Givrelune, a large, majestic and gentle snowy owl made of matte felted wool (not glossy, not plastic, not ice shine): soft white plumage with pale glacier-blue frost patterns on its wings and back; a ruff of short icicles around its neck, each with a blunt rounded tip like a bead of ice; a small rounded beak of pale grey; short feathered legs with rounded toes, no talons; big round pale-blue eyes with dark pupils and white highlights, tired, under heavy eyelids; in the middle of its chest, one round heart of clear ice, dull and unlit. It has no teeth, no sharp talons, no crown and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 standing, its body in strict side view facing right, appeasement: 1 eyes closed, face calm, heart dull; 2 the ice heart on its chest begins to light up softly, the light staying inside the ice; 3 the heart fully lit with a soft pale warm light; 4 its feathers smooth down and its icicle ruff settles, eyes still closed like two happy little arches; 5 its head turned slightly toward the viewer so that both eyes and the smile at the corners of its beak are clearly visible: eyes open and soft, a small relieved smile; 6 head still turned slightly toward the viewer, eyes open and bright, a warm smile, heart lit. Relieved and happy, never bored, never sad, never frowning.
DO NOT INCLUDE: snow gust, falling ice, icicles flying, snowflakes, glow outside its body, motion lines, exclamation mark, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 37 · G07-J — Givrelune, portrait · ✅ FAIT ET VALIDÉ (11 déc. 2026, G07-J_givrelune_portrait_1_v3.png ; trois quarts, guéri : grands yeux, sourire fermé net, cœur allumé dedans, collerette posée ; 0 pixel rose ; marge de 6-8 px en haut et en bas seulement (ne touche pas))
- **Joindre, dans cet ordre :**
  1. `R-GIVRELUNE__G07-A_givrelune_concept_3_v3.png` — concept entier validé
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** portrait de trois quarts, souriant, yeux grands ouverts, cœur de glace allumé dedans seulement, plumes lisses.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single large portrait. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated concept of this exact character: keep its shape, colours and matte felted rendering.
CHARACTER: Givrelune, a large, majestic and gentle snowy owl made of matte felted wool (not glossy, not plastic, not ice shine): soft white plumage with pale glacier-blue frost patterns on its wings and back; a ruff of short icicles around its neck, each with a blunt rounded tip like a bead of ice; a small rounded beak of pale grey; short feathered legs with rounded toes, no talons; big round pale-blue eyes wide open and bright, with dark pupils and white highlights; a small warm smile at the corners of its beak; in the middle of its chest, one round heart of clear ice, softly lit from inside with a pale warm light. It has no teeth, no sharp talons, no crown and no armour.
LAYOUT: a friendly portrait in three-quarter view, head and chest, its feathers smooth and its icicle ruff settled; calm and smiling, eyes wide open, eyebrows relaxed and slanting gently up toward the middle; the ice heart on its chest softly lit, the light staying inside the ice.
DO NOT INCLUDE: glow outside its body, snow, sky, sparkles, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one three-quarter portrait, smiling, eyes open, lit heart; transparent background.
```

## Chapitre 2 (W07-11 à W07-20)

Le décor du chapitre 2 est une teinte de crépuscule faite par le jeu : rien à générer pour lui.

### 38 · EN53-A — Phoque de givre, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN53-A_phoque-givre_concept_10_v3.png ; bébé phoque de feutre blanc ombré bleu, truffe ardoise (0 pixel rose), moustaches ; apaisement souriant, yeux en arcs, dernier tourné vers nous ; → R-PHOQUE (profil, voile coupé au seuil 40))
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; bébé phoque blanc, moustaches à bouts arrondis givrés, ni dents ni défenses. Au tri, découper la vue de profil seule : elle devient **R-PHOQUE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (snow white, glacier blue, slate grey, pale dawn peach); draw none of its pieces.
CHARACTER: the Frost Seal: a small baby seal made of matte felted wool (not glossy, not plastic): fluffy white fur with soft pale-blue shading, a round body, two short flippers in front and a small tail flipper behind; a few short soft whiskers frosted at their rounded tips; two big round dark eyes with white highlights, a small dark nose and a small closed smile. It has no teeth, no claws and no tusks. Its look is sleepy and gentle, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, lying on its belly with its head raised: 1 head up; 2 front flippers lifted a little; 3 head up; 4 head tilted, a slow blink. Row 3 (4 drawings), strict side view facing right, it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open; 2 eyes half closed, head lowering; 3 head resting on the ground, eyes closed; 4 curled up on its side, eyes closed, a small smile. Rows 2 and 3 show only strict side views facing right.
DO NOT INCLUDE: falling snow, snow piles, ice shards, glow, motion lines, symbols, sharp points, glowing amber, pink, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; rows 2 and 3 all facing right; transparent background.
```

### 39 · EN53-B — Phoque de givre, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN53-B_phoque-givre_reptation_6_v3.png ; reptation : à plat, avant levé, dos bombé, bosse au plus haut, s'étire, à plat ; même sol 450-453 ; yeux ouverts)
- **Joindre, dans cet ordre :**
  1. `R-PHOQUE__EN53-A_phoque-givre_profil-seul.png` — vue de profil seule de EN53-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, reptation (corps qui se bombe puis s’étire), même personnage.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of the Frost Seal: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Frost Seal: a small baby seal made of matte felted wool (not glossy, not plastic): fluffy white fur with soft pale-blue shading, a round body, two short flippers in front and a small tail flipper behind; a few short soft whiskers frosted at their rounded tips; two big round dark eyes with white highlights, a small dark nose and a small closed smile. It has no teeth, no claws and no tusks.
LAYOUT: all six in strict side view facing right, it crawls forward to the right on its belly, all six on the same invisible ground line: 1 lying flat, stretched out; 2 the front of its body raised, pushing on its front flippers; 3 its back humping up as it pulls its tail forward; 4 its body bunched up, the hump at its highest; 5 the front of its body stretching forward and down; 6 lying flat, stretched out again, a little further. Eyes open in all six, never frowning.
DO NOT INCLUDE: falling snow, snow piles, ice shards, glow, motion lines, symbols, sharp points, glowing amber, pink, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 40 · EN54-A — Flocon tournoyant, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN54-A_flocon-tournoyant_concept_10_v3.png ; toujours de face, 6 branches arrondies à bourgeons, perle bleue en haut (repère), visage doux ; apaisement souriant (2e : paupières en arc, pas plates) ; → R-FLOCON (face, yeux vers la droite, voile coupé au seuil 40))
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit W07-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; toujours vu de face (jamais par la tranche), yeux tournés vers la droite aux lignes 2 et 3, bouts arrondis, une perle bleue au bout d’une branche (repère de la rotation). Au tri, découper la vue de face aux yeux tournés vers la droite seule : elle devient **R-FLOCON**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, centred at the same height, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (snow white, glacier blue, slate grey, pale dawn peach); draw none of its pieces.
CHARACTER: the Whirling Snowflake: a big living snowflake made of matte felted wool (not glossy, not plastic, not glass) in white and pale glacier blue, flat like a star cookie and always seen face-on, never edge-on; six short, thick, rounded branches, each with two little rounded side buds, all the tips blunt and rounded; one of the six branches ends in a small round pale-blue bead; in its round centre, a gentle face with two big round dark-blue eyes with white highlights and a small closed smile. It has no teeth and no sharp points. Its look is dreamy and playful, never scary.
LAYOUT: Row 1 (2 drawings): face-on, looking at the viewer; face-on, its eyes looking to the right. Row 2 (4 drawings), idle loop, floating in the air, face-on, its eyes looking to the right: 1 at rest; 2 tilted a little to the left; 3 at rest; 4 tilted a little to the right, a slow blink. Row 3 (4 drawings), it calms down, eyebrows slanting up toward the middle, never down toward the nose, never frowning: 1 eyes open, looking to the right; 2 eyes half closed; 3 eyes closed; 4 eyes closed with a small smile, floating still. Every drawing shows the snowflake flat and face-on.
DO NOT INCLUDE: falling snow, snow piles, ice shards, glow, motion lines, symbols, sharp points, glowing amber, pink, violet, purple, ground, edge-on view, side view, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character; all face-on; transparent background.
```

### 41 · EN54-B — Flocon tournoyant, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN54-B_flocon-tournoyant_rotation_8_v3.png ; rotation entière (visage compris) : perle 12 h, 1 h 30, 3 h, 4 h 30, 6 h, 7 h 30, 9 h, 10 h 30 ; visage à l'envers au 5 ; yeux fermés en arcs ; lumière haut-gauche gardée)
- **Joindre, dans cet ordre :**
  1. `R-FLOCON__EN54-A_flocon-tournoyant_face-yeux-droite.png` — vue de face (yeux vers la droite) seule de EN54-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** 8 dessins vus de face ; le flocon entier tourne (visage compris), perle à 12 h, 1 h 30… 10 h 30, visage à l’envers au 5.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly EIGHT drawings on two rows of four, same size, well apart, nothing cut off. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated face-on view of the Whirling Snowflake: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Whirling Snowflake: a big living snowflake made of matte felted wool (not glossy, not plastic, not glass) in white and pale glacier blue, flat like a star cookie and always seen face-on, never edge-on; six short, thick, rounded branches, each with two little rounded side buds, all the tips blunt and rounded; one of the six branches ends in a small round pale-blue bead; in its round centre, a gentle face with two big round dark-blue eyes with white highlights and a small closed smile. It has no teeth and no sharp points.
LAYOUT: all eight face-on (never edge-on), it spins clockwise in place like a wheel, eyes squeezed shut; the blue bead is the marker of the rotation: eight drawings on two rows of four, the bead at 12 o’clock on drawing 1, then 1:30, 3, 4:30, 6, 7:30, 9 and 10:30 on drawing 8. The WHOLE snowflake turns as one solid piece, like a wheel: its face, its six branches and the bead all turn together, by 45 degrees from one drawing to the next, while the light stays from the top left; on drawing 5 its face is upside down. Same size and same centre in every cell.
DO NOT INCLUDE: falling snow, snow piles, ice shards, glow, motion lines, symbols, sharp points, glowing amber, pink, violet, purple, edge-on view, side view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: eight drawings on two rows of four, all face-on, the same character as Image 1; transparent background.
```

### 42 · MG19-A — Bouquetin de glace, concept · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG19-A_bouquetin-glace_concept_3_v3.png ; cornes en glace translucide (matière de la collerette de Givrelune jointe en Image 3), deux cornes de profil, visage triste sans froncer, motifs bleus sur les flancs ; → R-MG19 (entier) + R-MG19-PROFIL (seuil 40))
- **Joindre, dans cet ordre :**
  1. `R-PANDA__REF01_M09_profils_droite_gauche.png` — échelle et rendu peluche seulement
  2. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois vues ; cornes de glace en spirale à bouts arrondis, sabots ronds ; sourcils tristes vers le haut. Au tri : le concept entier devient **R-MG19**, la vue de profil seule **R-MG19-PROFIL**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly THREE views of the same character side by side, same scale, standing on the same invisible ground line, well apart. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the hero of the game, a small red panda plush: use it ONLY for scale; do not draw it. Image 2 is an enemy from the same game: copy ONLY its soft felted 3D rendering and its light from the top left; do not draw it.
CHARACTER: a mini-guardian of the frosty-peaks world, the Ice Ibex, a sturdy ibex made of matte felted wool (not glossy, not plastic, not ice shine): thick soft fur of snow white with pale grey-blue shading, a short soft beard; two big ridged horns of clear pale glacier-blue ice curling back in a spiral, their tips blunt and rounded; big round dark eyes with white highlights; four sturdy legs with rounded dark-grey hooves; a short tail. It has no teeth, no sharp points and no armour. The ibex is about twice as tall as the red panda. Lost and sad rather than mean: a sad, worried face, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
LAYOUT: 1 front view; 2 strict side view facing right, both horns and all four legs clearly visible; 3 three-quarter view.
DO NOT INCLUDE: glow or effect outside its body, ground, snow around it, resemblance to any Nintendo, Pokémon or Sega character, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three views of the same character; transparent background.
```

### 43 · MG19-B — Bouquetin de glace, attente · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG19-B_bouquetin-glace_attente_4_v3.png ; 4 profils, cornes de glace, sol 651 commun, clignement en arc ; écart 1-2 de 29 px mais dessins séparés ; → R-MG19-ATTENTE (seuil 40))
- **Joindre, dans cet ordre :**
  1. `R-MG19-PROFIL__MG19-A_bouquetin-glace_profil-seul.png` — vue de profil seule du concept validé
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; cornes de glace à bouts arrondis, quatre pattes, sourcils jamais froncés. Au tri : la planche validée devient **R-MG19-ATTENTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Ice Ibex, a sturdy ibex made of matte felted wool (not glossy, not plastic, not ice shine): thick soft fur of snow white with pale grey-blue shading, a short soft beard; two big ridged horns of clear pale glacier-blue ice curling back in a spiral, their tips blunt and rounded; big round dark eyes with white highlights; four sturdy legs with rounded dark-grey hooves; a short tail. It has no teeth, no sharp points and no armour. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, idle loop, standing on its four legs: 1 at rest; 2 ears flicking, head lifting a little; 3 at rest; 4 a slow blink. Calm and a little sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: snow spray, ice shards, dust, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 44 · MG19-D — Bouquetin de glace, avertissement · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG19-D_bouquetin-glace_avertissement_4_v3.png ; se fige, tête basse, pattes écartées, accroupi prêt à bondir ; inquiet, jamais fâché ; réserve : dessiné à ~90 % de l'attente (hauteur 519 contre 576), agrandir au découpage)
- **Joindre, dans cet ordre :**
  1. `R-MG19-PROFIL__MG19-A_bouquetin-glace_profil-seul.png` — vue de profil seule du concept validé
  2. `R-MG19-ATTENTE__MG19-B_bouquetin-glace_attente_4_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; cornes de glace à bouts arrondis, quatre pattes, sourcils jamais froncés.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: the Ice Ibex, a sturdy ibex made of matte felted wool (not glossy, not plastic, not ice shine): thick soft fur of snow white with pale grey-blue shading, a short soft beard; two big ridged horns of clear pale glacier-blue ice curling back in a spiral, their tips blunt and rounded; big round dark eyes with white highlights; four sturdy legs with rounded dark-grey hooves; a short tail. It has no teeth, no sharp points and no armour. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, a clear warning before its charge: 1 it freezes, ears up, eyes wide; 2 it lowers its head, horns pointing forward; 3 head low, front legs braced apart; 4 head low, back legs bent, ready to spring. Worried rather than angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: snow spray, ice shards, dust, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 45 · MG19-E — Bouquetin de glace, action · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG19-E_bouquetin-glace_charge_6_v3.png ; tête basse, sabot levé, grattage, penché, charge pattes tendues, pattes groupées ; sol 528 commun ; réserves : ~57 % de l'attente (hauteur 330 contre 576, agrandir au découpage comme G07-C) ; voile très léger (alpha 8-39) et 13 poussières (172 px) loin des dessins, retirés par le découpeur)
- **Joindre, dans cet ordre :**
  1. `R-MG19-PROFIL__MG19-A_bouquetin-glace_profil-seul.png` — vue de profil seule du concept validé
  2. `R-MG19-ATTENTE__MG19-B_bouquetin-glace_attente_4_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; grattage puis charge tête baissée ; cornes de glace à bouts arrondis, quatre pattes, sourcils jamais froncés.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: the Ice Ibex, a sturdy ibex made of matte felted wool (not glossy, not plastic, not ice shine): thick soft fur of snow white with pale grey-blue shading, a short soft beard; two big ridged horns of clear pale glacier-blue ice curling back in a spiral, their tips blunt and rounded; big round dark eyes with white highlights; four sturdy legs with rounded dark-grey hooves; a short tail. It has no teeth, no sharp points and no armour. Lost and sad rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, it paws the snow, then charges head down to the right: 1 standing, head low; 2 its near front hoof raised; 3 the hoof scraping back along the ground; 4 head lowered, horns forward, body leaning forward; 5 charging, front legs stretched forward, back legs pushing; 6 charging, legs gathered under its body. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: snow spray, ice shards, dust, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 46 · MG19-I — Bouquetin de glace, apaisement · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG19-I_bouquetin-glace_apaisement_4_v3.png ; corps de profil, tête tournée vers nous, sourire fermé net, yeux en arcs heureux (2, 3), 0 pixel rose ; réserve : sol du 1er (debout) à 654, couchés à 634, recaler au découpage)
- **Joindre, dans cet ordre :**
  1. `R-MG19-PROFIL__MG19-A_bouquetin-glace_profil-seul.png` — vue de profil seule du concept validé
  2. `R-MG19-ATTENTE__MG19-B_bouquetin-glace_attente_4_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins, corps de profil, tête un peu tournée vers nous ; sourires visibles ; cornes de glace à bouts arrondis, quatre pattes, sourcils jamais froncés.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line, well apart, drawn as big as on the reference. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: use it only to check its look and its size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: the Ice Ibex, a sturdy ibex made of matte felted wool (not glossy, not plastic, not ice shine): thick soft fur of snow white with pale grey-blue shading, a short soft beard; two big ridged horns of clear pale glacier-blue ice curling back in a spiral, their tips blunt and rounded; big round dark eyes with white highlights; four sturdy legs with rounded dark-grey hooves; a short tail. It has no teeth, no sharp points and no armour. Lost and sad rather than mean, readable.
LAYOUT: all 4 standing, its body in strict side view facing right, it calms down: its body stays in side view but its head is turned slightly toward the viewer so that both eyes and its mouth are clearly visible in all four; 1 head raised, eyes open and soft, eyebrows raised gently, a small relieved smile; 2 it lies down, legs folded under it, eyes closed like two happy little arches, a small smile; 3 lying down, eyes closed like two happy little arches, a wider gentle smile; 4 lying peacefully, eyes open and bright, a warm smile. Relieved and happy, never bored, never sad, never frowning.
DO NOT INCLUDE: snow spray, ice shards, dust, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; transparent background.
```

### 47 · MG19-J — Bouquetin de glace, portrait · ✅ FAIT ET VALIDÉ (11 déc. 2026, MG19-J_bouquetin-glace_portrait_1_v3.png ; de face, sourire fermé net, grands yeux, deux cornes de glace entières, 0 pixel rose)
- **Joindre, dans cet ordre :**
  1. `R-MG19__MG19-A_bouquetin-glace_concept_3_v3.png` — concept entier validé
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** portrait de face, souriant, cornes entières dans l’image.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single large portrait. True transparent background (real alpha channel), never a drawn checkerboard, no haze, no shadow.
ATTACHED IMAGES: Image 1 is the validated concept of this exact character: keep its shape, colours and matte felted rendering.
CHARACTER: the Ice Ibex, a sturdy ibex made of matte felted wool (not glossy, not plastic, not ice shine): thick soft fur of snow white with pale grey-blue shading, a short soft beard; two big ridged horns of clear pale glacier-blue ice curling back in a spiral, their tips blunt and rounded; big round dark eyes with white highlights; four sturdy legs with rounded dark-grey hooves; a short tail. It has no teeth, no sharp points and no armour.
LAYOUT: a friendly portrait, front view, head and shoulders, both spiral horns whole inside the image; calm and smiling, eyes open and bright, eyebrows relaxed and slanting gently up toward the middle.
DO NOT INCLUDE: glow outside its body, snow, hearts, sparkles, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one front portrait, smiling, both horns whole; transparent background.
```
