# Monde 8 — Lagune des coraux : toutes les demandes, dans l'ordre

**Version 3 des prompts — 11 décembre 2026** · Fichier de travail compagnon de `prompts-chatgpt.md` (v2.36) et du guide (§ 12.44). Il remplace, pour le monde 8, les prompts en français de `prompts-chatgpt.md` : chaque prompt ci-dessous est **en anglais, complet, préambule compris**, à coller tel quel. Même méthode que `prompts-W07.md`, avec les leçons du monde 7 (guide § 12.44) écrites d'avance dans chaque prompt : écart d'au moins 3 % entre deux dessins, marge de 5 % sur les quatre côtés, transparence vraie sans voile, sourire toujours fermé, œil somnolent en trait courbe, personnage guéri décrit guéri, lumière qui ne tourne jamais avec un objet qui roule. Monde validé pour la génération le 11 décembre 2026 (l'utilisateur a demandé de passer au monde 8 après le monde 7).

**Monde 8 entièrement généré (12 déc. 2026, guide § 12.46) : les 46 demandes sont faites et validées, ne rien redemander.** Déjà fait avant : la carte du monde C14. Le décor du chapitre 2 est une teinte de crépuscule faite par le jeu : rien à générer pour lui.

**Nouveau par rapport aux fiches :** W08-07 (plateformes lumineuses de la lagune) et W08-18 (blocs cassable et secret de la lagune), comme aux mondes 4 à 7, pour que le monde 8 n'emprunte rien à la forêt. 46 demandes en tout.

**Écarts voulus par rapport aux fiches :**
- **Palette** : corail orangé doux, turquoise de lagune, sable crème, bleu ciel pâle. Le « sable rose » du guide (§ 8.1) devient **crème** et le corail reste **orangé, jamais rose ni saumon** : le rose est exclu de tout le jeu. Au tri, le contrôle du rose distingue l'orangé (vert au-dessus du bleu) du rose (bleu proche du vert ou au-dessus).
- **Mécanismes (W08-06)** : quatre lignes de quatre ; le coquillage-souffleur et le poteau de marée ont 4 états au lieu de 3, pour garder une grille régulière.
- **Ciel (W08-13, couche 1)** : ciel et mer plate seulement ; les îles et les récifs vont sur la couche 2.
- **Oursin roulant EN30** : pourpre, la couleur des dangers du jeu ; un piquant plus long à perle crème sert de repère à la roulade ; sa planche B tourne l'oursin entier, l'ombre reste en bas à droite.
- **Poisson-globe EN31** : gonflé, il porte des picots en perles arrondies, jamais d'épines.
- **Anémone EN32** : tentacules turquoise à bouts crème (une anémone sort souvent rose chez ChatGPT).
- **Corallène** : hippocampe qui flotte debout (aucune ligne de sol, même hauteur dans chaque case), museau court et arrondi, cœur de **nacre** crème à reflets turquoise, jamais rose ; l'attaque 3 (courant tournant) est un enroulement puis un élan, le jeu fait tourner le courant.
- **Crabe-ermite géant MG22** : la coquille est la coque arrondie d'une petite épave de bois, ouverture vers l'arrière.
- **Pièges** : courant, rochers aux oursins et marée montante en une seule demande (trois lignes), comme sur la fiche.
- **Style des ennemis et des gardiens** pris sur R-ENNEMI-2, comme au monde 7.

## Marche à suivre

1. **Une nouvelle conversation par demande**, dans l'ordre des numéros. Une image ratée se redemande dans une nouvelle conversation, jamais en discutant dans la même.
2. **Choisir le format** indiqué **avant** d'envoyer : un format différent change le nombre de dessins.
3. **Joindre seulement les images listées, dans l'ordre** : le prompt les appelle « Image 1 », « Image 2 » et dit à quoi sert chacune. Elles sont toutes dans `prompts-reference/` (et dans `prompts-reference.zip`).
4. **Coller le bloc entier**, préambule compris, sans le résumer ni le traduire.
5. **Une image presque bonne** (un seul détail faux) : outil de sélection de ChatGPT, entourer la zone, écrire « Change only this area: … ». Pour tout le reste, nouvelle conversation.
6. **Ne pas demander d'autres versions** dans la conversation d'une image réussie : elles reviennent hors fiche.
7. **Refuser une image « assemblée par programme »** : si ChatGPT annonce une « méthode hybride », du code ou une image « vérifiée pixel par pixel », nouvelle conversation, même prompt.
8. Déposer les résultats dans `assets-10-12/W08/`. Une demande dont la colonne « Joindre » cite une référence marquée *n'existe pas encore* attend le tri de la demande qui la produit :
   - **01, le kit** → **R-CORAIL** (le kit entier) et **R-BLOC-CORAIL** (son bloc de remplissage seul) : presque tout le monde en dépend, c'est la première demande ;
   - **12, la couche 3 de la parallaxe** → **R-CORAIL-FOND**, pour l’arène (26) ;
   - **la planche A de chaque ennemi** → sa vue de profil seule, pour sa planche B ;
   - **le concept et l'attente de Corallène et du crabe-ermite géant** → leurs vues de profil et d'attente, pour leurs autres planches.
   Le portail (09) et le concept de Corallène (27) ne dépendent pas du kit : ils peuvent se faire à tout moment.

## Comment ces prompts sont écrits (et pourquoi)

- **Préambule court en tête** : il annonce une planche de production, pas une illustration.
- **Format, nombre et disposition dans la première ligne**, redits dans « FINAL CHECK » à la fin : le milieu d'un long prompt compte moins.
- **Le rôle de chaque image jointe** (« copy ONLY its colour palette ») : sans cela, il mélange tout ce qu'on lui joint.
- **Le sujet décrit en positif**, puis une seule ligne « DO NOT INCLUDE ».
- **Palette de la lagune** : corail orangé doux, turquoise, sable crème, bleu ciel pâle ; jamais de rose ni de saumon. L'ambre est la lumière de la lanterne : seuls les plateformes lumineuses, les fissures du bloc cassable et le cœur de nacre allumé l'emploient. Le **violet-pourpre** n'apparaît que sur les dangers (oursins, marée montante), comme dans tout le jeu (guide § 1).
- **Ce qui roule** (oursin EN30) : « the WHOLE … turns as one solid ball, like a wheel », « LIGHT AND SHADING NEVER TURN ».
- **Apaisement et portrait** : le corps reste de profil mais la tête se tourne un peu vers nous pour que le sourire se voie ; sourire toujours fermé ; le personnage guéri n'est plus décrit triste.
- **Ennemis inoffensifs** : ni dents, ni griffes, ni pointes ; tous les bouts sont arrondis.
- **Fond** : vraie transparence pour les objets et les personnages ; noir pur pour la lumière (W08-07, FX33).

## Chapitre 1 (W08-01 à W08-10)

### 01 · W08-01 — Kit de terrain · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-01_terrain-lagune-corail_6_v3.png ; 6 pièces, dessus de bande ±2 px, 178 px teinte 11-12° (orange profond des trous, pas rose))
- **Joindre, dans cet ordre :**
  1. `R-SOL__TL01_terrain-W01_6_v2_voile-coupe.png` — principe du kit seulement (bandes de sol, échelle d’une tuile, rendu)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** six morceaux (3 + 3 : extrémité gauche, bande répétable, extrémité droite ; bloc de remplissage, dessous de bloc suspendu, coin intérieur), dessus de la bande parfaitement plat, raccords gauche-droite sans couture, corail orangé doux (jamais rose ni saumon). Au tri : le kit validé devient **R-CORAIL** ; son bloc de remplissage (morceau 4) découpé seul devient **R-BLOC-CORAIL**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly SIX pieces on two rows of three, all strictly from the side, in cross-section. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the terrain kit of the forest world of the same game: use it ONLY for its principle (strips of ground, proportions, the scale of one tile, soft 3D rendering, light from the top left); do not copy its colours, its materials, its leaves or its layout.
SUBJECT: the terrain kit of the coral-lagoon world. Materials: on top, a layer of damp cream sand with soft rounded edges, dotted with a few small shells (a tiny scallop, a tiny spiral shell) lying flat in the sand; below it, porous rock of soft coral orange, full of small round holes like a sponge, in soft horizontal layers, with a few small patches of turquoise moss.
LAYOUT: Row 1 (3 pieces): 1 the left end of a ground strip, rounded and finished on its left side; 2 the repeatable ground strip, its top perfectly flat and horizontal, its left and right sides cut straight so that they join seamlessly when the strip is repeated; 3 the right end, rounded and finished on its right side (the mirror of piece 1). Row 2 (3 pieces): 4 a square fill block of the same porous coral rock, no sand on top, repeatable in both directions (all four sides join seamlessly); 5 the underside of a floating block: the rock tapering downward, with a few short branches of coral and two strands of soft brown seaweed hanging under it, their ends rounded; 6 an inner corner: an L-shaped piece where the sand-topped ground strip meets a wall of the same rock rising on its right, its bottom and its left side cut straight.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: forest leaves, grass, flowers, mushrooms, brown forest earth, water, lantern, glow, sparkles, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 3 + 3 = 6 pieces; the strip top perfectly flat; no pink anywhere; transparent background.
```

### 02 · W08-02 + W08-11 — Plateformes et architecture · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-02_plateformes-architecture-lagune_12_v3.png ; 12 pièces, réserves : moignon de branche sur le bois flotté (4), récif long 1,8× la roche courte (au lieu de 2,5×), arche à 32 px du bord)
- **Joindre, dans cet ordre :**
  1. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** douze pièces (6 + 6), dessus plats, rien de suspendu (ni corde ni échelle), phare éteint, aucune fenêtre éclairée.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly TWELVE separate pieces on two rows of six, all strictly from the side, each one whole and finished on every side. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the coral-lagoon world (damp cream sand dotted with small shells on top, porous soft coral-orange rock below): keep exactly its materials, colours, rendering and scale (one tile = the height of its ground strip); do not copy its pieces.
SUBJECT: platforms and architecture of the coral-lagoon world.
LAYOUT: Row 1, six platforms, each with a perfectly flat, horizontal top: 1 a flat coral rock two tiles wide; 2 a slab of hard-packed cream sand three tiles wide; 3 a long flat reef five tiles wide, with a rounded finished end on each side and a regular middle (so that it can be cut into a left end, a repeatable middle and a right end); 4 a log of driftwood from a wreck lying flat, bleached pale; 5 a big shell lying upside down, its top flat; 6 a small jetty of wooden planks three tiles wide, flat on top, standing on two short wooden stilts. Row 2, six architecture pieces: 7 an arch of coral rock; 8 a tall branching coral pillar, its branch tips rounded; 9 the bow of a small wooden shipwreck, overgrown with turquoise seaweed and small coral; 10 a small stone lighthouse, its lamp room dark and unlit; 11 a column of stacked shells; 12 the mouth of a sea cave, an empty dark opening framed by coral rock.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: rope ladder, rope, pulley, chain, lit window, lit lamp, lantern, glow, sparkles, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 + 6 = 12 pieces; every platform top flat; transparent background.
```

### 03 · W08-03 — Grands éléments de décor · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-03_grands-elements-decor-lagune_6_v3.png ; 6 éléments)
- **Joindre, dans cet ordre :**
  1. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** six éléments entiers, inoffensifs ; anémones fermées en boutons arrondis, aucun visage, corail jamais rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly SIX large scenery elements, side view, standing side by side on the same invisible ground line, each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the coral-lagoon world (damp cream sand dotted with small shells on top, porous soft coral-orange rock below): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 a leaning palm tree with a curved trunk and a crown of green fronds; 2 a large fan coral in soft orange, flat and lacy, its edges rounded; 3 a round brain coral in pale cream-orange, its grooves soft; 4 the wreck of a small wooden rowing boat lying on its side, half buried in sand; 5 a rock covered with closed sea anemones, each one a small rounded turquoise bud; 6 a clump of tall swaying seaweed in turquoise green. Each one is two to six times as tall as a small red panda (do not draw the panda). Scenery only, harmless.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: sharp points, face, eyes, water, rope, lantern, glow, sparkles, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: six elements on one ground line; no pink anywhere; transparent background.
```

### 04 · W08-04 — Petits éléments de décor · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-04_petits-elements-decor-lagune_10_v3.png ; 10 éléments)
- **Joindre, dans cet ordre :**
  1. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** dix éléments (5 + 5), inoffensifs, aucune pointe ; le petit crabe est un décor sans visage menaçant.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly TEN small scenery elements, side view, on two rows of five, each row standing on its own invisible ground line, each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the coral-lagoon world (damp cream sand dotted with small shells on top, porous soft coral-orange rock below): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: Row 1 (5 elements): 1 a scallop shell in cream and soft orange; 2 a spiral sea shell in cream and turquoise; 3 a tuft of turquoise seaweed; 4 a tuft of soft brown seaweed; 5 a small branching coral in soft orange, its tips rounded. Row 2 (5 elements): 6 a second small coral, round and bushy, in pale turquoise; 7 a heap of old fishing net, folded on the sand; 8 a small rusty anchor lying on its side; 9 a small wooden bucket; 10 a tiny decorative crab in soft orange, sitting still, with round eyes. Harmless, no sharp points.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: sharp points, spines, rope hanging, lantern, glow, sparkles, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 5 + 5 = 10 elements; transparent background.
```

### 05 · W08-06 — Mécanismes du monde · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-06_mecanismes-lagune_16_v3.png ; 16 dessins seuls (bulle, coquillage sur sable, bande d’eau, poteau de marée))
- **Joindre, dans cet ordre :**
  1. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** seize dessins (4 lignes de 4) ; dans chaque ligne le même objet au même endroit et à la même taille ; la bande d’eau se raccorde à gauche et à droite ; aucun personnage. Le coquillage-souffleur et le poteau de marée ont 4 états au lieu de 3 (grille régulière).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. Exactly SIXTEEN drawings on four rows of four, strictly from the side; in each row, the same object at the same place and the same size in its four states. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the coral-lagoon world (damp cream sand dotted with small shells on top, porous soft coral-orange rock below): use ONLY its colours, its soft 3D rendering and its scale (one tile = the height of its ground strip); draw none of its pieces: no rock, no sand block.
SUBJECT: four mechanisms of the coral-lagoon world.
Draw ONLY the four objects described: no rock, no platform, no block and no ground under the bubble, the shell, the water or the post; each object stands alone in empty transparent space.
LAYOUT: Row 1, a carrying bubble floating alone in empty space, a clear transparent soap-like bubble with a soft turquoise rim and one small white highlight at its top left (its middle stays see-through, no glow around it): 1 a tiny bubble being born; 2 the bubble grown to half a tile wide; 3 the bubble at its full size, one and a half tiles wide, floating; 4 the bubble bursting into a ring of small round droplets. Row 2, a big blowing shell, a scallop shell one tile wide resting on a thin flat patch of cream sand only (no rock under it): 5 closed; 6 opening a little; 7 wide open; 8 wide open, three small round bubbles rising from it. Row 3, a strip of turquoise water surface two tiles wide and half a tile tall, its top a gentle wave, its left and right sides cut straight so that they join seamlessly when repeated: 9 to 12 four steps of the same small wave moving to the right, so that 12 loops back to 9. Row 4, a wooden tide post one tile wide and three tiles tall, wrapped with three rope rings at regular heights (no numbers): 13 dry, no water; 14 turquoise water up to its first ring; 15 water up to its second ring; 16 water up to its third ring.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: rock, coral block, platform, terrain piece, character, fish, rays, halo, glow, sparkles, lantern, numbers on the post, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 + 4 + 4 + 4 = 16 drawings; transparent background.
```

### 06 · W08-07 — Plateformes lumineuses de la lagune · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-07_plateforme-lumineuse-lagune_10_v3_fond-noir.png ; 6 + 4)
- **Joindre, dans cet ordre :**
  1. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
  2. `R-FX__FX01-FX10_collecte-luciole-balise_12_v2_fond-noir.png` — douceur de la lumière seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** fond noir pur ; ligne 1 : contour pointillé puis la dalle qui s’emplit de lumière (6) ; ligne 2 : extinction jusqu’au contour (4) ; les deux lignes à la même taille. Même découpe que P04, W02-07 et W04-07 à W07-07.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Two rows: exactly 6 drawings in row 1 and exactly 4 drawings in row 2, the same slab at the same size and the same position in every cell, the drawings of row 2 exactly as big as those of row 1. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. Plain pure black background (#000000), no gradient.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the coral-lagoon world (damp cream sand dotted with small shells on top, porous soft coral-orange rock below): copy only its materials and colours. Image 2 shows light effects from the same game on black: copy ONLY the softness of their light. Do not copy the drawings of either image.
SUBJECT: a glowing platform of the lagoon: a thin, long slab of porous coral rock, about six times longer than it is tall, its top perfectly flat and horizontal, each rounded end set with one small round pearl of cream nacre.
LAYOUT: Row 1, the slab lights up: drawing 1, only a thin dotted outline in pale turquoise showing the switched-off slab; drawings 2 to 6, the rock fills with a warm amber light coming from inside, until it glows fully on drawing 6. Row 2, the slab switches off: from full light down to the dotted outline alone. Soft, tight glow around the slab only.
DO NOT INCLUDE: rays, sparkles flying away, bubbles, leaf, plant, purple, violet, pink, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in row 1, 4 in row 2, 10 in all, all the same size, on pure black.
```

### 07 · W08-18 (1) — Bloc cassable de la lagune · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-18_bloc-cassable-lagune_9_v3.png ; 3 blocs + 6 débris, bloc identique au bloc de remplissage, fissures ambre)
- **Joindre, dans cet ordre :**
  1. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** 4:3
- **Au tri, vérifier :** trois blocs puis six débris ; le bloc reprend le bloc de remplissage du kit ; fissures ambre ; corail jamais rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: 4:3. A grid of 3 columns and 3 rows. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the coral-lagoon world (damp cream sand dotted with small shells on top, porous soft coral-orange rock below): keep exactly its materials, colours and rendering.
SUBJECT: a breakable block of the lagoon, seen strictly from the side.
LAYOUT: Row 1, exactly 3 drawings, same size and same position in each cell: 1 a square block of porous coral-orange rock, the size of one tile of Image 1 (the same stone as the kit fill block), no sand on top; 2 the same block at the same place and size, split by cracks that glow with a soft amber light; 3 the same block collapsed into a small heap of coral chunks and sand. Rows 2 and 3, exactly 6 separate pieces of debris of decreasing size: three porous coral chunks, two small broken shell fragments, one small lump of sand.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: sand on top of the block, grass, leaf, crystal, sparkles, purple, violet, pink, salmon, text, letters, numbers, logo.
FINAL CHECK: 3 blocks, then 6 pieces of debris; transparent background.
```

### 08 · W08-18 (2) — Bloc du passage secret de la lagune · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-18_bloc-secret-lagune_3_v3.png ; 3 blocs peints, 1 = bloc du kit, fissures fines au 2, passage peint en profondeur au 3 (un peu décalé à droite))
- **Joindre, dans cet ordre :**
  1. `R-BLOC-CORAIL__W08-01_bloc-remplissage_v3.png` — le bloc de remplissage du kit seul, à reprendre tel quel (découpé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** trois dessins peints, pas collés par programme ; le 1 identique au bloc de remplissage du kit (pas au bloc cassable) ; fissures du 2 discrètes mais lisibles ; passage du 3 peint en profondeur. Si ChatGPT annonce une « méthode hybride » ou du code, refuser et redemander.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. One single row of exactly THREE drawings, same size and same position in each cell. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the exact block to draw: the square ground fill block of the world, porous coral-orange rock. Copy its shape, its size, its materials and its colours exactly. Paint all three drawings with the image generator, in one and the same soft painted 3D rendering: do not paste Image 1 and do not edit it with code.
SUBJECT: the same block in three states, seen strictly from the side. Drawing 1, normal: identical to Image 1, so that it hides among the ground blocks; nothing on it catches the eye. Drawing 2, hint: identical to drawing 1, except that thin cracks running between its holes glow with a faint warm amber light, as if a light were shining behind them: thin painted cracks, soft and integrated in the stone, still readable when the block is shown small; the light stays inside the cracks. Drawing 3, open: the same block with a rounded passage carved through its middle, as tall as two thirds of the block: inside, a short tunnel of the same rock, painted in depth (walls lit from the top left, darker toward the back), its rim made of broken coral; a few coral chunks and a little sand pushed aside on its edges. The passage is part of the painting, never a flat black shape.
STYLE AND COLOURS: exactly the rock of Image 1, soft 3D rendering, light from the top left. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: sand on top, grass, plants, runes, stars, gold, violet, purple, pink, glow outside the block, stone bricks, a doorway with steps, text, letters, numbers, logo.
FINAL CHECK: three drawings in one row; drawing 1 matches Image 1; transparent background.
```

### 09 · W08-12 — Portail de fin de niveau · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-12_portail-lagune_v3.png ; portail corail, intérieur vide, rune lanterne de nacre éteinte)
- **Joindre, dans cet ordre :**
  1. `R-PORTAIL__O06_portail-cadre_v2.png` — forme et construction du portail seulement
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** cadre seul, intérieur vide et transparent, rune de nacre éteinte. Peut se faire avant le kit.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single object, front view, with an empty margin of at least 5 % all around it; nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the end-of-level portal of the forest world of the same game: keep exactly its shape, its size, its proportions and its arch construction; change only its materials.
SUBJECT: the same portal frame for the coral-lagoon world, front view: the arch is built of porous soft coral-orange rock, set with cream nacre shells, with strands of turquoise seaweed hanging softly along the posts; at the top of the arch sits a lantern rune carved in turquoise mother-of-pearl, unlit. Frame only: the inside of the arch is empty and fully transparent (no surface, no water, no light, no mist inside it).
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: glow, lit lantern, sparkles, gold, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one portal frame, its inside empty and transparent; no pink anywhere.
```

### 10 · W08-13 (1) — Parallaxe, couche 1 : ciel et horizon · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-13_parallaxe-couche1-ciel-mer_v3.png ; ciel + mer plate, nuages entiers loin des bords, écart des bords moyen 2/255 (max 32), horizon à 768 px (82 %))
- **Joindre, dans cet ordre :**
  1. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** image opaque : ciel seul et mer plate au bas ; aucune île, aucun récif (ils sont sur la couche 2) ; raccord gauche-droite (mêmes couleurs à la même hauteur).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the coral-lagoon world. Fully opaque.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the coral-lagoon world (damp cream sand dotted with small shells on top, porous soft coral-orange rock below): use ONLY its colours; draw none of its pieces.
SUBJECT: SKY AND OPEN SEA ONLY: a pale tropical sky, light turquoise-blue at the top, softening to a warm pale cream near the horizon; four or five soft rounded white clouds, each one whole, all of them in the middle 80 % of the width: no cloud touches or is cut by the left or right edge, so that the left and right edges show only plain sky; across the bottom fifth of the image, the open sea as a flat, calm band of deeper turquoise with a straight horizon line, perfectly level. No land of any kind. The left and right edges must match seamlessly so that the image can be repeated horizontally: the same colours at the same height on both edges, the horizon at the same height.
STYLE AND COLOURS: soft painted style, a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue, low contrast so the action stays readable. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, boat, rope, ladder, lantern, floating lights, glowing amber, pink, salmon, violet, purple, island, reef, rocks, palm trees, sun disc, sun rays, birds, waves breaking, text, letters, numbers, logo.
FINAL CHECK: one single layer: sky and flat sea only; its left and right edges match seamlessly.
```

### 11 · W08-13 (2) — Parallaxe, couche 2 : lointain · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-13_parallaxe-couche2-lointain_v3.png ; trois îles entières, mer aux bords à 720/721 px (77 % au lieu de 70 %), haut transparent, écart couleurs des bords 6,7)
- **Joindre, dans cet ordre :**
  1. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** îles lointaines et récifs bleutés, haut transparent, seule la mer touche les deux bords à 70 % de la hauteur, aucune île coupée par un bord.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the coral-lagoon world. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the coral-lagoon world (damp cream sand dotted with small shells on top, porous soft coral-orange rock below): use only its colours; draw none of its pieces and ignore its background.
SUBJECT: the far distance: three small distant islands, hazy and softened by distance, in pale blue-green with a few tiny palm silhouettes, rising up to about 45 % of the image height from the top: the biggest at about 55 % of the width, the two others at about 25 % and 80 % of the width, none of them touching or cut by the left or right edge; low bluish reefs just under the water line between them. Below the islands, a band of calm turquoise sea meets the left and right edges at exactly the same height, 70 % from the top, with the same colours on both sides, and fills everything below down to the bottom edge. Draw no sky, no sun and no clouds: everything above the islands and the sea is fully transparent.
STYLE AND COLOURS: soft painted style, a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue, low contrast so the action stays readable. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, boat, rope, ladder, lantern, floating lights, glowing amber, pink, salmon, violet, purple, sky, sun, clouds, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 12 · W08-13 (3) — Parallaxe, couche 3 : intermédiaire · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-13_parallaxe-couche3-intermediaire_v3.png ; plage peinte pâle et voilée, palmiers entiers, bords à 680/681 px, écart couleurs 3,3)
- **Joindre, dans cet ordre :**
  1. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** plage, palmiers et rochers de corail, palmiers jamais coupés par les bords, haut transparent, la bande descend jusqu’en bas ; raccord à 70 %. Au tri : la couche validée (voile coupé) devient **R-CORAIL-FOND**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the coral-lagoon world. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the coral-lagoon world (damp cream sand dotted with small shells on top, porous soft coral-orange rock below): use only its colours; draw none of its pieces and ignore its background.
This layer is far behind the action: it must NEVER look like the playable ground of Image 1. Paint it softly and flatly, paler and hazier than the ground, its colours mixed with pale sky blue (a light atmospheric haze), with little detail and low contrast: no porous holes, no layered rock, no 3D shine.
SUBJECT: mid-distance: a continuous band of beach and low coral rocks whose top stays between 60 % and 75 % of the image height from the top, with three groups of palm trees and a few rounded coral rocks. The palms rise higher, up to about 25 % from the top, and none of them is cut by the left or right edge. Only the beach band meets the left and right edges, at the same height (70 % from the top) and with the same colours on both sides, so that the layer can be repeated horizontally without a seam. The band fills everything below its top line down to the bottom edge of the image, with no gap and no straight cut. Draw no sky, no sun, no clouds and no sea: everything above the beach and the palms is fully transparent.
STYLE AND COLOURS: soft painted style, a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue, low contrast so the action stays readable. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, boat, rope, ladder, lantern, floating lights, glowing amber, pink, salmon, violet, purple, sky, sun, clouds, sea, islands, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 13 · W08-13 (4) — Parallaxe, couche 4 : proche · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-13_parallaxe-couche4-proche_v3.png ; deux troncs de palmier entiers (x 199-643 et 1041-1472), bords gauche et droit vides, rocher + sable au pied)
- **Joindre, dans cet ordre :**
  1. `R-COUCHE-PROCHE__W03-16_couche4-mid-near_deux-troncs_v2.png` — composition d’une couche proche seulement
  2. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** deux troncs de palmier entiers à un quart de chaque bord, bords gauche et droit vides, rien de suspendu.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the coral-lagoon world. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is a validated near layer of another world of the same game: copy ONLY its composition (two complete trunks, each about a quarter of the image width from its side edge, rising from the bottom edge and leaving through the top edge, a wide fully transparent margin on the left and on the right), not its trees, not its rope bands and not its colours. Image 2 is the validated terrain kit of the coral-lagoon world: take its colours and materials.
SUBJECT: near the action: exactly two tall palm trunks, gently curved, ringed with soft grey-brown bark, each about a quarter of the image width from its side edge, rising from the bottom edge and leaving through the top edge (only the base of a few green fronds at the very top); at the foot of each trunk, one rounded coral rock and a small heap of cream sand. Nothing between the trunks. The left and right edges stay empty: no trunk, frond, rock or sand touches or is cut by the left or right edge; a wide fully transparent margin on each side. Everything around the trunks is fully transparent.
STYLE AND COLOURS: soft painted style, a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue, low contrast so the action stays readable. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, boat, rope, ladder, lantern, floating lights, glowing amber, pink, salmon, violet, purple, sky, sun, sea, rope bands, horizontal rope, hammock, coconuts falling, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 14 · W08-14 — Avant-plan · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-14_avant-plan-lagune_5_v3.png ; 5 éléments sombres séparés (luminance moyenne 53, max 127), palme du haut seule au bord, rien en bas)
- **Joindre, dans cet ordre :**
  1. `R-AVANT-PLAN__W04-14_avant-plan-silhouettes_5_v2.png` — composition d’un avant-plan seulement
  2. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** cinq éléments sombres (palme, morceau de filet, rocher de corail, deux touffes d’algues), séparés, seule la palme touche un bord, rien le long du bas, tous plus sombres que le kit.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly FIVE separate foreground elements, side view, each one whole, each surrounded by empty transparent space. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated foreground sheet of another world of the same game: copy ONLY its composition (five separate dark elements, almost silhouettes, floating on a fully transparent background, far apart, one branch coming down from the top edge, nothing standing on a ground and nothing along the bottom edge); do not copy its clouds, its branch, its sail, its rock or its lilac colours. Image 2 is the validated terrain kit of the coral-lagoon world: take only its materials (coral rock, sand, seaweed).
SUBJECT: the foreground elements of the coral-lagoon world, the things that pass between the camera and the hero.
LAYOUT: 1 top left: one palm frond coming down from the top edge, cut flat by the top edge (the only element that touches an edge); 2 top right: a scrap of old fishing net hanging from a short piece of driftwood, floating on its own, well below the top edge; 3 middle: a dark porous coral rock floating on its own; 4 lower left: a tall tuft of seaweed floating, its base well above the bottom edge; 5 lower right: a second tuft of seaweed, shorter and wider, floating, its base well above the bottom edge.
STYLE AND COLOURS: all five in dark teal and dark brown-orange, nearly flat, very soft, like shapes seen against the light; the brightest part of any element is darker than mid-grey. The bottom tenth of the image is completely empty and transparent.
DO NOT INCLUDE: ground strip, sand bank along the bottom, stones along the bottom, bright colours, flowers, bubbles, specks of light, lantern, flag, glow, light yellow, glowing amber, pink, violet, purple, text, letters, numbers, logo.
FINAL CHECK: five separate elements, none standing on the bottom edge; transparent background.
```

### 15 · EN29-A — Bernard-l’ermite, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN29-A_bernard-ermite_concept_10_v3.png ; 10 dessins, coquille corail orangé, sourires fermés, px « rouges » = iris bruns)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; coquille de corail orangé (jamais rose), pinces en moufles arrondies, yeux sur pédoncules ; sourires fermés. Au tri, découper la vue de profil seule : elle devient **R-BERNARD**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (soft coral orange, lagoon turquoise, cream sand, pale sky blue); draw none of its pieces.
CHARACTER: the Hermit Crab: a small hermit crab living in a round spiral shell of soft coral-orange coral with a few cream bands; its soft body and legs in pale cream-orange felt; two soft rounded pincers like little mittens, never sharp; two big round dark eyes with white highlights on two short stalks; a small closed smile drawn as a thin dark line. It has no teeth and no sharp points. Its look is shy and grumpy-cute, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, standing on its legs, its shell on its back: 1 pincers down; 2 pincers lifted a little; 3 pincers down; 4 eye stalks tilted, a slow blink. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 tucked half into its shell, only its eyes and smile showing, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 tucked into its shell up to its eyes, resting, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: bubbles, water, sand piles, glow, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; no pink anywhere; transparent background.
```

### 16 · EN29-B — Bernard-l’ermite, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN29-B_bernard-ermite_marche-cachette_6_v3.png ; 6 dessins de profil, marche (1-3, pattes peu différentes), arrêt, yeux seuls, coquille vide ouverture à droite)
- **Joindre, dans cet ordre :**
  1. `R-BERNARD__EN29-A_bernard-ermite_profil-seul.png` — vue de profil seule de EN29-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, marche puis rentre dans sa coquille (coquille seule au 6), même sol.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Hermit Crab: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Hermit Crab: a small hermit crab living in a round spiral shell of soft coral-orange coral with a few cream bands; its soft body and legs in pale cream-orange felt; two soft rounded pincers like little mittens, never sharp; two big round dark eyes with white highlights on two short stalks; a small closed smile drawn as a thin dark line. It has no teeth and no sharp points.
LAYOUT: all six in strict side view facing right, it walks to the right, then hides in its shell, all six on the same invisible ground line: 1 walking, legs forward; 2 walking, legs back; 3 walking, legs forward; 4 it stops, eyes wide; 5 it pulls its legs and pincers into the shell, only its eyes showing; 6 fully hidden: only the shell on the ground, still in side view, its opening on the right side dark and empty. Never frowning.
DO NOT INCLUDE: bubbles, water, sand piles, glow, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 17 · EN30-A — Oursin roulant, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN30-A_oursin-roulant_concept_10_v3.png ; 10 dessins, corps prune (teinte ≈322°, couleur danger comme les ronces W06 340-356°), piquants en perles colorées, piquant-repère à perle crème)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; pourpre (couleur des dangers), piquants en perles arrondies, un piquant plus long à perle crème sur le dessus (repère de la roulade). Au tri, découper la vue de profil seule : elle devient **R-OURSIN**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (soft coral orange, lagoon turquoise, cream sand, pale sky blue); draw none of its pieces.
CHARACTER: the Rolling Urchin: a round sea urchin made of matte felted wool, its body a dusky purple (the danger colour of the game), covered with many short, soft spines, each spine a short rounded nub with a blunt tip like a felt bead (the beads in soft coral orange, turquoise and cream), never a sharp point; the eye seen in side view is one big round cream-white eye near its front; one single spine, on top of its head, is longer and tipped with a cream bead; two big round cream-white eyes with dark pupils and a small closed smile drawn as a thin dark line. It has no teeth and no legs. Its look is clumsy and sleepy, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, resting on the ground: 1 at rest; 2 its spines puffed up a little; 3 at rest; 4 a slow blink. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 settled a little flatter, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 slightly squashed and settled, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: bubbles, water, sand piles, glow, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, salmon, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; no pink anywhere; transparent background.
```

### 18 · EN30-B — Oursin roulant, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN30-B_oursin-roulant_roulade_8_v3.png ; 8 dessins, perle et œil tournent ensemble (œil un quart de tour en avance), perle du 5 vers 7 h au lieu de 6 h)
- **Joindre, dans cet ordre :**
  1. `R-OURSIN__EN30-A_oursin-roulant_profil-seul.png` — vue de profil seule de EN30-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** 8 dessins ; l’oursin entier tourne (visage avec la perle), à l’envers au 5, ombre toujours en bas à droite.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly EIGHT drawings on two rows of four, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Rolling Urchin: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Rolling Urchin: a round sea urchin made of matte felted wool, its body a dusky purple (the danger colour of the game), covered with many short, soft spines, each spine a short rounded nub with a blunt tip like a felt bead (the beads in soft coral orange, turquoise and cream), never a sharp point; the eye seen in side view is one big round cream-white eye near its front; one single spine, on top of its head, is longer and tipped with a cream bead; two big round cream-white eyes with dark pupils and a small closed smile drawn as a thin dark line. It has no teeth and no legs.
LAYOUT: it rolls to the right like a ball, the WHOLE urchin turning clockwise as one solid ball, like a wheel, by 45 degrees from one drawing to the next. On Image 1 the long spine with the cream bead points up (12 o’clock) and the big eye looks right (3 o’clock): the eye always stays a quarter turn ahead of the bead, and the small smile always stays just below the eye, turning with it. Drawing 1: bead at 12 o’clock, eye at 3 o’clock (exactly like Image 1). Drawing 2: bead at 1:30, eye at 4:30. Drawing 3: bead at 3, eye at 6 (the eye at the bottom, looking down). Drawing 4: bead at 4:30, eye at 7:30. Drawing 5: bead at 6 (pointing down), eye at 9 (on the left side, the face upside down). Drawing 6: bead at 7:30, eye at 10:30. Drawing 7: bead at 9 (pointing left), eye at 12 (the eye on top, looking up). Drawing 8: bead at 10:30, eye at 1:30. The eye stays open in all eight drawings. Eight drawings on two rows of four (drawings 1 to 4 in row 1, 5 to 8 in row 2). LIGHT AND SHADING NEVER TURN: in all eight drawings the light comes from the top left and the shadow stays at the bottom right. Same size and same centre in every cell.
DO NOT INCLUDE: bubbles, water, sand piles, glow, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, salmon, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: eight drawings on two rows of four, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 19 · EN31-A — Poisson-globe, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN31-A_poisson-globe_concept_10_v3.png ; 10 dessins, turquoise à taches crème, ventre crème, nageoires orangé, sourires fermés, 0 px rose)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; turquoise à taches crème, ventre crème, bouche ronde fermée, aucune épine pointue. Au tri, découper la vue de profil seule : elle devient **R-GLOBE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, all centred at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (soft coral orange, lagoon turquoise, cream sand, pale sky blue); draw none of its pieces.
CHARACTER: the Puffer Fish: a small round puffer fish made of matte felted wool (not glossy, not plastic): a soft turquoise back with a few cream spots, a pale cream belly, small rounded fins, a short rounded tail; when it puffs up, its skin shows short soft nubs, each one a blunt rounded bead, never a sharp spine; two big round dark eyes with white highlights and a small round closed mouth. It has no teeth. Its look is startled and silly, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, floating in the air as if in water, all four at the same height: 1 fins down; 2 fins up; 3 fins down; 4 a slow blink. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 floating lower, fins still, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 resting on its belly, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: bubbles, water, sand piles, glow, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; no pink anywhere; transparent background.
```

### 20 · EN31-B — Poisson-globe, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN31-B_poisson-globe_gonflement_6_v3.png ; 6 dessins de profil, gonfle (4 ≈ 1,2× la largeur du 1) puis dégonfle, même hauteur)
- **Joindre, dans cet ordre :**
  1. `R-GLOBE__EN31-A_poisson-globe_profil-seul.png` — vue de profil seule de EN31-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, se gonfle en boule (au 4, picots arrondis) puis se dégonfle ; même hauteur.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Puffer Fish: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Puffer Fish: a small round puffer fish made of matte felted wool (not glossy, not plastic): a soft turquoise back with a few cream spots, a pale cream belly, small rounded fins, a short rounded tail; when it puffs up, its skin shows short soft nubs, each one a blunt rounded bead, never a sharp spine; two big round dark eyes with white highlights and a small round closed mouth. It has no teeth.
LAYOUT: all six in strict side view facing right, all six centred at the same height in their cells (the game moves it): 1 normal, exactly as on Image 1; 2 starting to puff up, a little bigger, eyes wide; 3 half puffed, bigger and rounder, its nubs standing up; 4 fully puffed into a big round ball about one and a half times as wide as drawing 1, covered with short rounded nubs standing out, fins tiny, eyes wide; 5 deflating, as big as drawing 3; 6 back to its normal size as on Image 1, a little dizzy, eyes open, a small closed smile. Never frowning.
DO NOT INCLUDE: bubbles, water, sand piles, glow, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 21 · EN32-A — Anémone claqueuse, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN32-A_anemone-claquante_concept_10_v3.png ; 10 dessins, pied orange corail, tentacules turquoise à bouts crème, même ligne de sol par rangée, 60 px orangés foncés seulement)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; pied corail orangé, tentacules turquoise à bouts crème (jamais roses), sans dents ni bouche ouverte. Au tri, découper la vue de profil seule : elle devient **R-ANEMONE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (soft coral orange, lagoon turquoise, cream sand, pale sky blue); draw none of its pieces.
CHARACTER: the Snapping Anemone: a sea anemone made of matte felted wool (not glossy, not plastic): a short round stalk of soft coral orange standing on the ground, crowned with a ring of soft, thick, rounded tentacles in lagoon turquoise with cream tips, never pink; in the middle of its stalk, two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line. When it closes, its tentacles fold together into a tight rounded bud. It has no teeth, no mouth opening and no sharp points. Its look is ticklish and jumpy, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, tentacles open and swaying: 1 tentacles open; 2 tentacles swaying to the left; 3 tentacles open; 4 tentacles swaying to the right, a slow blink. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 its tentacles folding softly, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 its tentacles folded into a soft rounded bud above its face, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: bubbles, water, sand piles, glow, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; no pink anywhere; transparent background.
```

### 22 · EN32-B — Anémone claqueuse, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN32-B_anemone-claquante_alerte-claque_6_v3.png ; 6 dessins, tremble puis se ferme en bouton (yeux plissés >), se rouvre)
- **Joindre, dans cet ordre :**
  1. `R-ANEMONE__EN32-A_anemone-claquante_profil-seul.png` — vue de profil seule de EN32-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil : ouverte, tremble (2-3), se referme d’un coup en bouton (4-5), se rouvre (6).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Snapping Anemone: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Snapping Anemone: a sea anemone made of matte felted wool (not glossy, not plastic): a short round stalk of soft coral orange standing on the ground, crowned with a ring of soft, thick, rounded tentacles in lagoon turquoise with cream tips, never pink; in the middle of its stalk, two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line. When it closes, its tentacles fold together into a tight rounded bud. It has no teeth, no mouth opening and no sharp points.
LAYOUT: all six in strict side view facing right, a warning, then a snap, all six on the same invisible ground line: 1 tentacles wide open; 2 trembling, tentacles shaking, eyes wide; 3 trembling more, tentacles stretched up; 4 snapping shut: tentacles folded into a tight rounded bud, eyes squeezed shut; 5 closed bud, still; 6 tentacles opening again a little. Worried rather than angry, never frowning.
DO NOT INCLUDE: bubbles, water, sand piles, glow, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 23 · FX33 — Bulle d’air · ✅ FAIT ET VALIDÉ (11 déc. 2026, FX33_bulle-air_12_v3_fond-noir.png ; 12 dessins sur noir pur, bulle transparente (contour turquoise, reflets blancs), forme / flotte / éclate en gouttes)
- **Joindre, dans cet ordre :**
  1. `R-FX__FX01-FX10_collecte-luciole-balise_12_v2_fond-noir.png` — douceur de la lumière seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** fond noir pur ; trois lignes de quatre : la bulle se forme, flotte avec ses reflets, éclate en gouttes ; bulle transparente (contour turquoise, reflet blanc), jamais un disque plein. Le panda reprend son animation de lanterne PL12 : rien d’autre à générer pour ce pouvoir.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Three rows of exactly FOUR cells each, same size, the effect centred at the same place in each cell. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. Plain pure black background (#000000), no gradient.
ATTACHED IMAGES: Image 1 shows light effects from the same game on black: copy ONLY the softness of their light; do not copy its drawings.
SUBJECT: the air bubble that carries the hero; it must be big enough to hold a small character, about two thirds of the cell height. The bubble is clear and see-through: only a thin soft turquoise rim, a pale turquoise sheen near its edge, one curved white highlight at its top left and a small one at its bottom right; its middle stays black. Row 1, it forms: 1 a small bubble; 2 bigger; 3 almost full size, wobbling; 4 full size and round. Row 2, it floats, a gentle loop: 5 round; 6 slightly squashed wide; 7 round; 8 slightly stretched tall, the highlights moving a little. Row 3, it bursts: 9 the rim breaking at the top; 10 the bubble splitting into a ring of round droplets; 11 the droplets spreading; 12 a few last tiny droplets fading.
DO NOT INCLUDE: filled disc, flash, rays, stars, sparkles, character, fish, pink, violet, purple, rainbow colours, text, letters, numbers, logo.
FINAL CHECK: 4 + 4 + 4 = 12 drawings, the bubble see-through, on pure black.
```

### 24 · O29 — Corail à rallumer · ✅ FAIT ET VALIDÉ (11 déc. 2026, O29_corail-a-rallumer_3_v3.png ; 3 états au même endroit (cadres identiques au pixel), gris → reprend par la base → orangé à bouts turquoise)
- **Joindre, dans cet ordre :**
  1. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois états du même massif au même endroit : terne et gris, qui reprend ses couleurs, éclatant orangé et turquoise (jamais rose) ; aucune lueur.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly THREE drawings of the same object, same size and same place in each cell, strict side view. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the coral-lagoon world (damp cream sand dotted with small shells on top, porous soft coral-orange rock below): copy ONLY its materials, its colours and its scale; draw none of its pieces.
SUBJECT: a clump of branching coral about one and a half tiles wide and one tile tall, its branch tips rounded, growing on a flat porous rock. 1 faded: the whole coral dull grey, lifeless; 2 reviving: its colours coming back from the base upward, the lower half soft orange and turquoise, the tips still grey; 3 bright: the whole coral vivid soft orange with turquoise tips, healthy and full.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: fish, character, face, eyes, glow, rays, sparkles, water, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three drawings in one row of the same coral; no pink anywhere; transparent background.
```

### 25 · P27 + P28 + P29 — Courant marin, oursins et marée montante · ✅ FAIT ET VALIDÉ (11 déc. 2026, P27-P29_courant-oursins-maree_11_v3.png ; courant 4 bandes (flèches à droite), rochers à 2/4/6 oursins prune en perles, marée 4 bandes à crête prune)
- **Joindre, dans cet ordre :**
  1. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** ligne 1 : courant en bande répétable (4 images) ; ligne 2 : trois rochers aux oursins pourpres (danger, piquants en perles) ; ligne 3 : eau de marée, dessus répétable (4 images) ; bords gauche et droit des bandes raccordables.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Three rows: exactly 4 drawings in row 1, 3 drawings in row 2 and 4 drawings in row 3, strictly from the side. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the coral-lagoon world (damp cream sand dotted with small shells on top, porous soft coral-orange rock below): copy ONLY its materials, its colours and its scale; draw none of its pieces.
SUBJECT: three dangers of the lagoon; in this game, a dusky purple touch marks a danger.
LAYOUT: Row 1, a sea current, a horizontal band of water two tiles wide and half a tile tall, in clear turquoise with soft white streaks shaped like long rounded arrows all pointing to the right, its left and right sides cut straight so that they join seamlessly when repeated: 1 to 4 four steps of the streaks moving to the right, so that 4 loops back to 1. Row 2, three rocks covered with dangerous sea urchins: 5 a small rock with two urchins; 6 a medium rock with four urchins; 7 a wide rock with six urchins; every urchin is a dusky purple ball covered with short spines whose tips are blunt and rounded like felt beads, never sharp points; the urchins have no faces. Row 3, rising tide water, a band two tiles wide and one tile tall of deeper turquoise water with a slightly dusky purple tint along its wavy top edge, its left and right sides cut straight so that they join seamlessly when repeated: 8 to 11 four steps of the same small wave moving to the right, so that 11 loops back to 8.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue. The coral stays a soft warm orange: never pink, never salmon, never red. The dusky purple only on the dangerous parts.
DO NOT INCLUDE: fish, character, face, eyes, glow, sparkles, sharp points, pink, salmon, glowing amber, purple anywhere else, text, letters, numbers, logo.
FINAL CHECK: 4 current drawings, 3 urchin rocks, 4 tide drawings; transparent background.
```

### 26 · W08-15 — Arène de Corallène (fond) · ✅ FAIT ET VALIDÉ (11 déc. 2026, W08-15_arene-corallene_fond_v3.png ; opaque 1672×941, trois coraux gris (centre plus grand), îlots à palmiers, tiers bas turquoise uni, 0 px rose)
- **Joindre, dans cet ordre :**
  1. `R-CORAIL-FOND__W08-13_couche3-intermediaire_v3.png` — la couche 3 de W08-13 validée : style peint et couleurs du fond (créée au tri de la demande 12)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** image opaque, exactement trois massifs de corail ternis et gris, tiers bas calme et uni, aucun personnage, aucun hippocampe.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9, fully opaque, painted background of a guardian arena.
ATTACHED IMAGES: Image 1 is a background layer of the same world: copy ONLY its soft painted style and its colours; do not copy its shapes.
SUBJECT: a shallow lagoon ringed by reefs under a pale tropical sky. Exactly THREE large clumps of branching coral, faded and dull grey, standing in the calm turquoise water: one on the left, one in the centre slightly bigger, one on the right. Low reefs and a few palm trees on small islets far behind. The bottom third of the image is a calm, even area of shaded turquoise water, slightly darker than the rest, with no detail.
STYLE AND COLOURS: a warm, sunny lagoon painted only in soft coral orange, lagoon turquoise, cream sand and pale sky blue, low contrast so the action stays readable. The coral stays a soft warm orange: never pink, never salmon, never red.
DO NOT INCLUDE: seahorse, fish, lantern, floating lights, sun rays, bubbles, boat, character, guardian, rocks or coral in the bottom third, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three faded grey corals, not two, not four; the bottom third calm and even.
```

### 27 · G08-A — Corallène, concept · ✅ FAIT ET VALIDÉ (11 déc. 2026, G08-A_corallene_concept_3_v3.png ; 3 vues, couronne grise à bouts ronds, cœur de nacre terne, sourcils tristes + petit sourire fermé, 0 px rose)
- **Joindre, dans cet ordre :**
  1. `R-PANDA__REF01_M09_profils_droite_gauche.png` — échelle et rendu peluche seulement
  2. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois vues ; couronne de coraux ternis à bouts arrondis, cœur de nacre éteint au milieu de la poitrine, queue en spirale, flotte debout ; sourcils tristes vers le haut ; nacre jamais rose. Peut se faire avant le kit. Au tri : le concept entier devient **R-CORALLENE**, la vue de profil seule **R-CORALLENE-PROFIL**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly THREE views of the same character side by side, same scale, all floating at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the hero of the game, a small red panda plush: use it ONLY for scale; do not draw it. Image 2 is an enemy from the same game: copy ONLY its soft felted 3D rendering and its light from the top left; do not draw it.
CHARACTER: the guardian of the coral-lagoon world, Corallène, a large, majestic and gentle seahorse made of matte felted wool (not glossy, not plastic): a soft cream-and-turquoise body with gentle ridges, a short rounded snout (no beak, no teeth), a tail curled into a spiral, small round translucent fins of pale turquoise along its back and beside its head; on its head, a crown of short branching corals in soft orange and turquoise, every branch tip blunt and rounded; it floats upright in the air, it has no legs; its crown corals faded and greyish; big round dark eyes with white highlights; in the middle of its chest, one small heart-shaped jewel of cream nacre (mother-of-pearl), dull and unlit; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws and no armour. Shaded with soft turquoise shadows so that its outline reads clearly. About three times taller than the red panda. Lost and sad rather than mean: a sad, worried face, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
LAYOUT: 1 front view; 2 strict side view facing right, its curled tail, its fins and the nacre heart on its chest clearly visible; 3 three-quarter view.
DO NOT INCLUDE: water, bubbles, glow or effect outside its body, ground, resemblance to any Nintendo, Pokémon or Sega character, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three views of the same character, well apart; no pink anywhere; transparent background.
```

### 28 · G08-B — Corallène, attente · ✅ FAIT ET VALIDÉ (11 déc. 2026, G08-B_corallene_attente_6_v3.png ; 6 profils à la même hauteur (43-632), sourcils inquiets comme le concept, sourire fermé, clignement en trait courbe au 4)
- **Joindre, dans cet ordre :**
  1. `R-CORALLENE-PROFIL__G08-A_corallene_profil-seul.png` — vue de profil seule du concept validé
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; couronne de coraux à bouts arrondis, cœur de nacre, queue en spirale, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose. Au tri : la planche validée devient **R-CORALLENE-ATTENTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, all floating at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: Corallène, a large, majestic and gentle seahorse made of matte felted wool (not glossy, not plastic): a soft cream-and-turquoise body with gentle ridges, a short rounded snout (no beak, no teeth), a tail curled into a spiral, small round translucent fins of pale turquoise along its back and beside its head; on its head, a crown of short branching corals in soft orange and turquoise, every branch tip blunt and rounded; it floats upright in the air, it has no legs; its crown corals faded and greyish; big round dark eyes with white highlights; in the middle of its chest, one small heart-shaped jewel of cream nacre (mother-of-pearl), dull and unlit; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, idle, floating upright in place and breathing slowly: 1 at rest; 2 its chest rises a little, its back fin waving; 3 chest at its highest; 4 chest coming down, a slow blink, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye); 5 at rest; 6 head tilted a little, eyes open. Tired and a little sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning. The nacre heart stays dull.
DO NOT INCLUDE: water, waves, bubbles, current, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 29 · G08-C — Corallène, nage · ✅ FAIT ET VALIDÉ (11 déc. 2026, G08-C_corallene_nage_8_v3.png ; 8 profils même hauteur, queue qui s'ouvre et se recourbe)
- **Joindre, dans cet ordre :**
  1. `R-CORALLENE-PROFIL__G08-A_corallene_profil-seul.png` — vue de profil seule du concept validé
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 8 dessins de profil ; couronne de coraux à bouts arrondis, cœur de nacre, queue en spirale, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 8 drawings, same size, all floating at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: Corallène, a large, majestic and gentle seahorse made of matte felted wool (not glossy, not plastic): a soft cream-and-turquoise body with gentle ridges, a short rounded snout (no beak, no teeth), a tail curled into a spiral, small round translucent fins of pale turquoise along its back and beside its head; on its head, a crown of short branching corals in soft orange and turquoise, every branch tip blunt and rounded; it floats upright in the air, it has no legs; its crown corals faded and greyish; big round dark eyes with white highlights; in the middle of its chest, one small heart-shaped jewel of cream nacre (mother-of-pearl), dull and unlit; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 8 in strict side view facing right, a slow swim toward the right, its body leaning forward, all eight floating at the same height (the game moves it): its back fin and its tail move in a gentle wave from one drawing to the next, its tail curling and uncurling a little: 1 tail curled tight; 2 tail opening; 3 tail half open, body leaning forward; 4 tail curling back; 5 to 8 the same cycle again with small differences. eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: water, waves, bubbles, current, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 8 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 30 · G08-D — Corallène, avertissement · ✅ FAIT ET VALIDÉ (11 déc. 2026, G08-D_corallene_avertissement_4_v3.png ; 4 profils, se fige, couronne hérissée au 3 et 4, recule au 4)
- **Joindre, dans cet ordre :**
  1. `R-CORALLENE-PROFIL__G08-A_corallene_profil-seul.png` — vue de profil seule du concept validé
  2. `R-CORALLENE-ATTENTE__G08-B_corallene_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; couronne de coraux à bouts arrondis, cœur de nacre, queue en spirale, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, all floating at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Corallène, a large, majestic and gentle seahorse made of matte felted wool (not glossy, not plastic): a soft cream-and-turquoise body with gentle ridges, a short rounded snout (no beak, no teeth), a tail curled into a spiral, small round translucent fins of pale turquoise along its back and beside its head; on its head, a crown of short branching corals in soft orange and turquoise, every branch tip blunt and rounded; it floats upright in the air, it has no legs; its crown corals faded and greyish; big round dark eyes with white highlights; in the middle of its chest, one small heart-shaped jewel of cream nacre (mother-of-pearl), dull and unlit; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, a clear warning before an attack: 1 it freezes, worried, eyes wide open; 2 it curls its tail tight; 3 its crown corals bristle up, standing straight; 4 tail curled tight, crown bristling, body leaning back, worried eyes. Worried, eyebrows slanting up toward the middle, never down toward the nose, never frowning; never angry, mouth closed.
DO NOT INCLUDE: water, waves, bubbles, current, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 31 · G08-E — Corallène, attaque 1, jet de bulles · ✅ FAIT ET VALIDÉ (11 déc. 2026, G08-E_corallene_attaque1-bulles_6_v3.png ; 6 profils même hauteur (29-641), joues gonflées au 2-3 (yeux fermés au 3), museau tendu au 4-5, bouche fermée, aucune bulle)
- **Joindre, dans cet ordre :**
  1. `R-CORALLENE-PROFIL__G08-A_corallene_profil-seul.png` — vue de profil seule du concept validé
  2. `R-CORALLENE-ATTENTE__G08-B_corallene_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; couronne de coraux à bouts arrondis, cœur de nacre, queue en spirale, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, all floating at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Corallène, a large, majestic and gentle seahorse made of matte felted wool (not glossy, not plastic): a soft cream-and-turquoise body with gentle ridges, a short rounded snout (no beak, no teeth), a tail curled into a spiral, small round translucent fins of pale turquoise along its back and beside its head; on its head, a crown of short branching corals in soft orange and turquoise, every branch tip blunt and rounded; it floats upright in the air, it has no legs; its crown corals faded and greyish; big round dark eyes with white highlights; in the middle of its chest, one small heart-shaped jewel of cream nacre (mother-of-pearl), dull and unlit; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, phase 1 attack: 1 floating upright; 2 it breathes in, its chest and cheeks puffing up; 3 cheeks fully puffed, eyes squeezed shut; 4 its snout pointing forward, cheeks emptying, as if blowing; 5 snout forward, cheeks almost empty; 6 back to upright. The jet of bubbles is added by the game: draw no bubble. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning; the end of its snout stays closed.
DO NOT INCLUDE: water, waves, bubbles, current, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 32 · G08-F — Corallène, attaque 2, vague de marée · ✅ FAIT ET VALIDÉ (11 déc. 2026, G08-F_corallene_attaque2-maree_6_v3.png ; 6 profils, s'enfonce (2), monte (3-4, queue tendue, yeux fermés au 4), redescend)
- **Joindre, dans cet ordre :**
  1. `R-CORALLENE-PROFIL__G08-A_corallene_profil-seul.png` — vue de profil seule du concept validé
  2. `R-CORALLENE-ATTENTE__G08-B_corallene_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; couronne de coraux à bouts arrondis, cœur de nacre, queue en spirale, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, all floating at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Corallène, a large, majestic and gentle seahorse made of matte felted wool (not glossy, not plastic): a soft cream-and-turquoise body with gentle ridges, a short rounded snout (no beak, no teeth), a tail curled into a spiral, small round translucent fins of pale turquoise along its back and beside its head; on its head, a crown of short branching corals in soft orange and turquoise, every branch tip blunt and rounded; it floats upright in the air, it has no legs; its crown corals faded and greyish; big round dark eyes with white highlights; in the middle of its chest, one small heart-shaped jewel of cream nacre (mother-of-pearl), dull and unlit; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, phase 2 attack, it raises the tide: 1 floating upright; 2 it sinks a little, fins spread; 3 it rises high, fins raised, tail stretched down; 4 at its highest, fins wide, eyes squeezed shut; 5 coming down; 6 back to upright. The wave is added by the game: draw no water. Worried, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: water, waves, bubbles, current, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 33 · G08-G — Corallène, attaque 3, courant tournant · ✅ FAIT ET VALIDÉ (11 déc. 2026, G08-G_corallene_attaque3-courant_6_v3.png ; 6 profils, s'enroule (2-3, yeux fermés), se déroule, fonce presque à l'horizontale (5), se redresse)
- **Joindre, dans cet ordre :**
  1. `R-CORALLENE-PROFIL__G08-A_corallene_profil-seul.png` — vue de profil seule du concept validé
  2. `R-CORALLENE-ATTENTE__G08-B_corallene_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; couronne de coraux à bouts arrondis, cœur de nacre, queue en spirale, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, all floating at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Corallène, a large, majestic and gentle seahorse made of matte felted wool (not glossy, not plastic): a soft cream-and-turquoise body with gentle ridges, a short rounded snout (no beak, no teeth), a tail curled into a spiral, small round translucent fins of pale turquoise along its back and beside its head; on its head, a crown of short branching corals in soft orange and turquoise, every branch tip blunt and rounded; it floats upright in the air, it has no legs; its crown corals faded and greyish; big round dark eyes with white highlights; in the middle of its chest, one small heart-shaped jewel of cream nacre (mother-of-pearl), dull and unlit; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, phase 3 attack, a coil and a dash: 1 floating upright; 2 its whole body curling into a round coil, tail wrapped around; 3 tightly coiled, eyes squeezed shut; 4 uncoiling, body stretching forward; 5 dashing forward, body stretched almost horizontal, tail straight behind; 6 slowing down, upright again. The circular current is added by the game: draw nothing around it. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: water, waves, bubbles, current, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 34 · G08-H — Corallène, récupération · ✅ FAIT ET VALIDÉ (11 déc. 2026, G08-H_corallene_recuperation_4_v3.png ; 4 profils penchés de la même façon, couronne tombante, yeux fermés en courbes douces, petit sourire fermé)
- **Joindre, dans cet ordre :**
  1. `R-CORALLENE-PROFIL__G08-A_corallene_profil-seul.png` — vue de profil seule du concept validé
  2. `R-CORALLENE-ATTENTE__G08-B_corallene_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; couronne de coraux à bouts arrondis, cœur de nacre, queue en spirale, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, all floating at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Corallène, a large, majestic and gentle seahorse made of matte felted wool (not glossy, not plastic): a soft cream-and-turquoise body with gentle ridges, a short rounded snout (no beak, no teeth), a tail curled into a spiral, small round translucent fins of pale turquoise along its back and beside its head; on its head, a crown of short branching corals in soft orange and turquoise, every branch tip blunt and rounded; it floats upright in the air, it has no legs; its crown corals faded and greyish; big round dark eyes with white highlights; in the middle of its chest, one small heart-shaped jewel of cream nacre (mother-of-pearl), dull and unlit; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, recovery, out of breath: in ALL FOUR drawings exactly the same pose: its whole body tilted forward and down by about 20 degrees, its head hanging low, its crown corals drooping, its fins limp, its eyes closed and drawn as soft curved lines bowed downward like gentle smiles (the curve hanging down like a U, never an arch, never squeezed or strained), its brows relaxed, a small closed smile. Only its chest moves as it breathes: 1 chest low; 2 chest rising; 3 chest at its highest; 4 chest coming down. Never upright, never straight. Tired and calm, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: water, waves, bubbles, current, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 35 · G08-I — Corallène, apaisement · ✅ FAIT ET VALIDÉ (11 déc. 2026, G08-I_corallene_apaisement_6_v3.png ; 6 profils même hauteur, sourcils en arcs détendus, couronne qui s'allume orange depuis la base, cœur de nacre allumé dedans seulement, yeux ouverts heureux au 5-6 tête tournée, 0 px rose)
- **Joindre, dans cet ordre :**
  1. `R-CORALLENE-PROFIL__G08-A_corallene_profil-seul.png` — vue de profil seule du concept validé
  2. `R-CORALLENE-ATTENTE__G08-B_corallene_attente_6_v3.png` — planche B validée : allure et taille seulement
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; couronne de coraux à bouts arrondis, cœur de nacre, queue en spirale, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, all floating at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size; do not copy its poses or its layout. Make a NEW image; do not edit the attached images. Do not copy its sad expression.
CHARACTER: Corallène, a large, majestic and gentle seahorse made of matte felted wool (not glossy, not plastic): a soft cream-and-turquoise body with gentle ridges, a short rounded snout (no beak, no teeth), a tail curled into a spiral, small round translucent fins of pale turquoise along its back and beside its head; on its head, a crown of short branching corals in soft orange and turquoise, every branch tip blunt and rounded; it floats upright in the air, it has no legs; big round dark eyes with white highlights; in the middle of its chest, one small heart-shaped jewel of cream nacre (mother-of-pearl); its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws and no armour. Majestic, lost rather than mean, readable.
LAYOUT: all 6 floating, its body in strict side view facing right, appeasement: 1 eyes closed, drawn as two soft curved lines bowed upward like happy little arches, face calm, crown grey, heart dull; 2 the nacre heart on its chest begins to light up softly, the light staying inside the nacre, its crown corals turning orange at their base; 3 the heart fully lit with a soft pale warm light, the crown half coloured; 4 the whole crown vivid soft orange and turquoise, fins smooth, eyes closed, drawn as two soft curved lines bowed upward like happy little arches; 5 its head turned slightly toward the viewer so that both eyes and its smile are clearly visible: eyes open, round and bright, a small relieved smile; 6 head still turned slightly toward the viewer, eyes open and bright, a warm smile, cheeks lifted, heart lit. Relieved and happy, its eyebrows relaxed, high and smoothly rounded like little happy arches, both ends at the same height: never slanted, never worried, never frowning (unlike the sad brows of the attached images) in all six drawings, never bored, never sad, never heavy eyelids; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink.
DO NOT INCLUDE: water, waves, bubbles, current, glow outside its body, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 36 · G08-J — Corallène, portrait · ✅ FAIT ET VALIDÉ (11 déc. 2026, G08-J_corallene_portrait_v3.png ; portrait 1254², guéri, couronne vive orange et turquoise, sourcils en arcs, sourire fermé, cœur de nacre irisé)
- **Joindre, dans cet ordre :**
  1. `R-CORALLENE__G08-A_corallene_concept_3_v3.png` — concept entier validé
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** portrait de trois quarts, guéri : couronne vive, yeux grands ouverts, sourire fermé net, cœur de nacre allumé dedans seulement ; aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single large portrait, with an empty margin of at least 5 % all around it; nothing touches any edge, the crown included. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated concept of this exact character: keep its shape, colours and matte felted rendering; do not copy its sad expression or its faded crown.
CHARACTER: Corallène, a large, majestic and gentle seahorse made of matte felted wool (not glossy, not plastic): a soft cream-and-turquoise body with gentle ridges, a short rounded snout (no beak, no teeth), a tail curled into a spiral, small round translucent fins of pale turquoise along its back and beside its head; on its head, a crown of short branching corals in soft orange and turquoise, every branch tip blunt and rounded; it floats upright in the air, it has no legs; its crown corals vivid soft orange and turquoise; big round dark eyes wide open and bright (eyelids fully raised, never heavy), with white highlights; in the middle of its chest, one small heart-shaped jewel of cream nacre (mother-of-pearl), softly lit from inside with a pale warm light, its sheen turquoise and cream, never pink; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. It has no teeth, no claws and no armour. It is HEALED and HAPPY, no longer lost or sad.
LAYOUT: a friendly portrait in three-quarter view, head and chest, its crown corals vivid; calm and happy, eyes wide open, eyebrows relaxed, high and smoothly rounded like little happy arches, never slanted, never worried, a clearly visible closed smile drawn as a thin dark curved line at the base of its snout, cheeks lifted; the nacre heart on its chest softly lit, the light staying inside the nacre.
DO NOT INCLUDE: open mouth, tongue, pink mouth, heavy eyelids, glow outside its body, water, bubbles, sky, sparkles, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one three-quarter portrait, smiling with a closed smile, eyes open, crown vivid, lit heart; no pink anywhere; transparent background.
```

## Chapitre 2 (W08-11 à W08-20)

Le décor du chapitre 2 est une teinte de crépuscule faite par le jeu : rien à générer pour lui.

### 37 · EN55-A — Mouette de corail, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN55-A_mouette-corail_concept_10_v3.png ; 10 dessins, blanche ombrée bleu-gris, bec et pattes orangé corail, bec fermé, endormie le visage tourné)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; blanche ombrée bleu-gris, bec et pattes corail orangé (jamais roses), bec fermé. Au tri, découper la vue de profil seule : elle devient **R-MOUETTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (soft coral orange, lagoon turquoise, cream sand, pale sky blue); draw none of its pieces.
CHARACTER: the Coral Gull: a small, round seagull made of matte felted wool (not glossy, not plastic): white plumage shaded with soft pale blue-grey shadows under its body, wings and head so that its outline reads clearly, pale grey wings with darker grey tips; a small rounded beak and two short round feet in soft coral orange, never pink; two big round dark eyes with white highlights. Its beak stays closed. It has no teeth, no talons and no clothes. Its look is cheeky and greedy-cute, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, standing on its feet: 1 wings folded; 2 head lifted, wings opening a little; 3 wings folded; 4 a slow blink, head tilted. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 sitting down on its belly, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 tucked into its feathers, sitting, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: bubbles, water, sand piles, glow, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; no pink anywhere; transparent background.
```

### 38 · EN55-B — Mouette de corail, planche B · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN55-B_mouette-corail_plane-pique_6_v3.png ; 6 dessins séparés (écarts ≥ 35 px), ailes ouvertes au plané (1-3), piqué ailes repliées (4-6), bec fermé)
- **Joindre, dans cet ordre :**
  1. `R-MOUETTE__EN55-A_mouette-corail_profil-seul.png` — vue de profil seule de EN55-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil : vol plané (1-3), piqué ailes repliées (4-6), bec fermé.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Coral Gull: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Coral Gull: a small, round seagull made of matte felted wool (not glossy, not plastic): white plumage shaded with soft pale blue-grey shadows under its body, wings and head so that its outline reads clearly, pale grey wings with darker grey tips; a small rounded beak and two short round feet in soft coral orange, never pink; two big round dark eyes with white highlights. Its beak stays closed. It has no teeth, no talons and no clothes.
LAYOUT: all six in strict side view facing right, a glide, then a dive, all six drawn at the same height in their cells (the game moves it). Each bird, its open wings included, stays inside its own sixth of the width with a clear empty gap on both sides: draw the birds small enough that no wing ever reaches or overlaps the next drawing. 1 gliding, wings spread wide open like a glider, the near wing raised above its back and the far wing visible below it; 2 gliding, wings slightly raised; 3 gliding, wings slightly lowered; 4 tilting forward, head down, wings half folded; 5 diving down steeply, wings folded back along its body; 6 the same dive, body stretched, beak pointing down and closed. Eyes open, never frowning.
DO NOT INCLUDE: bubbles, water, sand piles, glow, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 39 · EN56-A — Crevette sauteuse, planche A · ✅ FAIT ET VALIDÉ (11 déc. 2026, EN56-A_crevette-sauteuse_concept_10_v3.png ; 10 dessins, turquoise à bandes crème, queue en éventail bleu pâle, antennes à boules crème, sourire fermé, endormie le visage tourné)
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit W08-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; turquoise à bandes crème (jamais rose ni rouge de crevette cuite), queue en éventail, antennes à bouts arrondis. Au tri, découper la vue de profil seule : elle devient **R-CREVETTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (soft coral orange, lagoon turquoise, cream sand, pale sky blue); draw none of its pieces.
CHARACTER: the Hopping Shrimp: a small shrimp made of matte felted wool (not glossy, not plastic, not glass), in soft translucent-looking turquoise with cream bands across its curved back, a fan-shaped tail, small rounded legs under its body and two long soft feelers with rounded tips; two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line. It has no teeth, no claws and no sharp points; never pink, never orange-red like a cooked shrimp. Its look is bouncy and nervous, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, standing on its little legs, its body curved: 1 at rest; 2 feelers raised; 3 at rest; 4 a slow blink, tail flicking. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 lying down on its side, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 curled up, tail tucked under it, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: bubbles, water, sand piles, glow, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; no pink anywhere; transparent background.
```

### 40 · EN56-B — Crevette sauteuse, planche B · ✅ FAIT ET VALIDÉ (12 déc. 2026, EN56-B_crevette-sauteuse_saut_6_v3.png ; 2e essai (X116 écarté) : 6 formes nettes (C serré, poussée, droite, cambrée, queue sous le ventre, réception), même ligne, 0 px rose)
- **Joindre, dans cet ordre :**
  1. `R-CREVETTE__EN56-A_crevette-sauteuse_profil-seul.png` — vue de profil seule de EN56-A validée, créée au tri
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil : saut en arc, accroupie, poussée de la queue, sommet, réception.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Hopping Shrimp: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Hopping Shrimp: a small shrimp made of matte felted wool (not glossy, not plastic, not glass), in soft translucent-looking turquoise with cream bands across its curved back, a fan-shaped tail, small rounded legs under its body and two long soft feelers with rounded tips; two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line. It has no teeth, no claws and no sharp points; never pink, never orange-red like a cooked shrimp.
LAYOUT: all six in strict side view facing right, a hop to the right. All six drawn side by side on ONE straight line, all centred at the same height (never placed along an arc: the game moves it); each drawing has a clearly different body shape: 1 crouched, its body curled into a tight C, tail folded under its belly, feelers lowered; 2 pushing off, its tail snapping down and back, its body half uncurled; 3 its whole body stretched long and perfectly straight, tail fan spread wide behind it, feelers swept back along its back; 4 its back arched upward like a rainbow, head and tail both lower than its middle, feelers swept back; 5 its tail curling down under its belly, head tilted down, legs reaching forward; 6 landed, body curled into a soft C again, legs touching down, feelers raised. The six shapes must be easy to tell apart at a glance. Eyes open, never frowning.
DO NOT INCLUDE: bubbles, water, sand piles, glow, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 41 · MG22-A — Crabe-ermite géant, concept · ✅ FAIT ET VALIDÉ (12 déc. 2026, MG22-A_crabe-ermite-geant_concept_3_v3.png ; 3 vues, coque d’épave ouverte vers l’arrière, pinces en moufles, sourcils tristes ; petit fanion déchiré au mât (non demandé, gardé) ; → R-MG22, R-MG22-PROFIL)
- **Joindre, dans cet ordre :**
  1. `R-PANDA__REF01_M09_profils_droite_gauche.png` — échelle et rendu peluche seulement
  2. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois vues ; coque d’épave sur le dos, pinces en moufles arrondies, yeux sur pédoncules ; sourcils tristes vers le haut ; corail orangé jamais rose. Au tri : le concept entier devient **R-MG22**, la vue de profil seule **R-MG22-PROFIL**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly THREE views of the same character side by side, same scale, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the hero of the game, a small red panda plush: use it ONLY for scale; do not draw it. Image 2 is an enemy from the same game: copy ONLY its soft felted 3D rendering and its light from the top left; do not draw it.
CHARACTER: a mini-guardian of the coral-lagoon world, the Giant Hermit Crab, a big, sturdy hermit crab. Its body, legs and two big pincers are matte felted wool (not glossy, not plastic) in soft coral orange with cream undersides, never pink, never red; its two big pincers are round and soft like mittens, never sharp; two big round dark eyes with white highlights on short thick stalks; a small dark nose-less face with a mouth that stays closed. On its back it carries, instead of a shell, the rounded hull of a small old wooden shipwreck, weathered grey-brown planks overgrown with turquoise seaweed and small barnacles, with a tiny broken mast; the opening of the hull faces backward. It has no teeth, no sharp points and no armour. About twice as tall as the red panda. Lost and sad rather than mean: a sad, worried face, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
LAYOUT: 1 front view; 2 strict side view facing right, the shipwreck hull on its back, both pincers and its legs clearly visible; 3 three-quarter view.
DO NOT INCLUDE: water, ground, sand around it, glow or effect outside its body, resemblance to any Nintendo, Pokémon or Sega character, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three views of the same character, well apart; no pink anywhere; transparent background.
```

### 42 · MG22-B — Crabe-ermite géant, attente · ✅ FAIT ET VALIDÉ (12 déc. 2026, MG22-B_crabe-ermite-geant_attente_4_v3.png ; 2e essai (X117 écarté : œil fermé en arc ∩ qui faisait froncer) ; œil fermé en U au 4 ; → R-MG22-ATTENTE)
- **Joindre, dans cet ordre :**
  1. `R-MG22-PROFIL__…png` — vue de profil seule du concept validé *(n'existe pas encore : créée au tri de la demande qui la produit)*
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; coque d’épave, pinces en moufles, bouche fermée, sourcils jamais froncés, aucun rose. Au tri : la planche validée devient **R-MG22-ATTENTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Giant Hermit Crab, a big, sturdy hermit crab. Its body, legs and two big pincers are matte felted wool (not glossy, not plastic) in soft coral orange with cream undersides, never pink, never red; its two big pincers are round and soft like mittens, never sharp; two big round dark eyes with white highlights on short thick stalks; a small dark nose-less face with a mouth that stays closed. On its back it carries, instead of a shell, the rounded hull of a small old wooden shipwreck, weathered grey-brown planks overgrown with turquoise seaweed and small barnacles, with a tiny broken mast; the opening of the hull faces backward. It has no teeth, no sharp points and no armour. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, idle loop, standing on its legs: 1 at rest, pincers down; 2 pincers lifted a little, eye stalks rising; 3 at rest; 4 a slow blink: the eye on its stalk is closed, drawn as ONE soft curved line shaped like a U, its two ends higher than its middle, like a gentle smile (never an upside-down U, never an arch that looks like a frown; no flat heavy eyelid lying across an open eye). Calm and a little sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: water, sand spray, dust, debris, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, open mouth, tongue, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, the same character as Image 1; the closed eye of drawing 4 is a U-shaped smile line; no pink anywhere; transparent background.
```

### 43 · MG22-D — Crabe-ermite géant, avertissement · ✅ FAIT ET VALIDÉ (12 déc. 2026, MG22-D_crabe-ermite-geant_avertissement_4_v3.png ; se fige, lève les pinces, s’arc-boute ; taille de l’attente)
- **Joindre, dans cet ordre :**
  1. `R-MG22-PROFIL__…png` — vue de profil seule du concept validé *(n'existe pas encore : créée au tri de la demande qui la produit)*
  2. `R-MG22-ATTENTE__…png` — planche B validée : allure et taille seulement *(n'existe pas encore : créée au tri de la demande qui la produit)*
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil, aussi grands que l’attente ; coque d’épave, pinces en moufles, bouche fermée, sourcils jamais froncés, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: the Giant Hermit Crab, a big, sturdy hermit crab. Its body, legs and two big pincers are matte felted wool (not glossy, not plastic) in soft coral orange with cream undersides, never pink, never red; its two big pincers are round and soft like mittens, never sharp; two big round dark eyes with white highlights on short thick stalks; a small dark nose-less face with a mouth that stays closed. On its back it carries, instead of a shell, the rounded hull of a small old wooden shipwreck, weathered grey-brown planks overgrown with turquoise seaweed and small barnacles, with a tiny broken mast; the opening of the hull faces backward. It has no teeth, no sharp points and no armour. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, drawn as big as on the idle sheet, a clear warning before its action: 1 it freezes, eye stalks up, eyes wide; 2 it raises both pincers high; 3 pincers high, its legs bracing apart, body lowered; 4 pincers raised as high as they go, ready to slam down. Worried rather than angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: water, sand spray, dust, debris, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, open mouth, tongue, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, the same character as Image 1; no pink anywhere; transparent background.
```

### 44 · MG22-E — Crabe-ermite géant, action · ✅ FAIT ET VALIDÉ (12 déc. 2026, MG22-E_crabe-ermite-geant_frappe-marche_6_v3.png ; réserves : dessins plus petits que l’attente (395 px contre 570, ×1,45 au découpage), pinces à mi-hauteur au 1 (enchaîner depuis le 4 de l’avertissement))
- **Joindre, dans cet ordre :**
  1. `R-MG22-PROFIL__…png` — vue de profil seule du concept validé *(n'existe pas encore : créée au tri de la demande qui la produit)*
  2. `R-MG22-ATTENTE__…png` — planche B validée : allure et taille seulement *(n'existe pas encore : créée au tri de la demande qui la produit)*
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, aussi grands que l’attente ; frappe le sol puis avance ; coque d’épave, pinces en moufles, bouche fermée, sourcils jamais froncés, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: the Giant Hermit Crab, a big, sturdy hermit crab. Its body, legs and two big pincers are matte felted wool (not glossy, not plastic) in soft coral orange with cream undersides, never pink, never red; its two big pincers are round and soft like mittens, never sharp; two big round dark eyes with white highlights on short thick stalks; a small dark nose-less face with a mouth that stays closed. On its back it carries, instead of a shell, the rounded hull of a small old wooden shipwreck, weathered grey-brown planks overgrown with turquoise seaweed and small barnacles, with a tiny broken mast; the opening of the hull faces backward. It has no teeth, no sharp points and no armour. Lost and sad rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, drawn as big as on the idle sheet, it slams the ground with its pincers, then walks forward: 1 pincers raised high; 2 pincers slamming down onto the ground in front of it, eyes squeezed shut; 3 pincers pressed on the ground; 4 walking forward, legs forward; 5 walking, legs back; 6 walking, legs forward. The shock on the ground is added by the game: draw nothing around it. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: water, sand spray, dust, debris, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, open mouth, tongue, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, the same character as Image 1; no pink anywhere; transparent background.
```

### 45 · MG22-I — Crabe-ermite géant, apaisement · ✅ FAIT ET VALIDÉ (12 déc. 2026, MG22-I_crabe-ermite-geant_apaisement_4_v3.png ; Version 2 (X118 écarté : yeux peints à plat sur une tête ronde, sans pédoncules), portrait validé joint en Image 3 : yeux sur leurs pédoncules dans les 4, sourcils en arcs, sourires fermés, arcs heureux au 2-3)
- **Joindre, dans cet ordre :**
  1. `R-MG22-PROFIL__MG22-A_crabe-ermite-geant_profil-seul.png` — vue de profil seule du concept validé
  2. `R-MG22-ATTENTE__MG22-B_crabe-ermite-geant_attente_4_v3.png` — planche B validée : allure et taille seulement
  3. `R-MG22-HEUREUX__MG22-J_crabe-ermite-geant_portrait_v3.png` — portrait validé : visage heureux, yeux sur leurs pédoncules
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins, corps de profil, tête un peu tournée vers nous ; **yeux en boules sur leurs pédoncules, au-dessus du visage, comme au portrait (jamais peints à plat sur une tête ronde)** ; sourires fermés visibles ; coque d’épave, pinces en moufles, sourcils jamais froncés, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Image 3 is its validated happy portrait: copy ONLY its happy face: the two round eyes sitting on their short thick stalks above the face, the relaxed arched eyebrows and the thin closed smile. Make a NEW image; do not edit the attached images. Do not copy the sad expression of Images 1 and 2.
CHARACTER: the Giant Hermit Crab, a big, sturdy hermit crab. Its body, legs and two big pincers are matte felted wool (not glossy, not plastic) in soft coral orange with cream undersides, never pink, never red; its two big pincers are round and soft like mittens, never sharp; two big round dark eyes with white highlights on short thick stalks; a small dark nose-less face with a mouth that stays closed. On its back it carries, instead of a shell, the rounded hull of a small old wooden shipwreck, weathered grey-brown planks overgrown with turquoise seaweed and small barnacles, with a tiny broken mast; the opening of the hull faces backward. It has no teeth, no sharp points and no armour. It is HEALED and HAPPY now, no longer lost or sad.
LAYOUT: all 4, its body in strict side view facing right, it calms down: its body stays in side view but its face is turned slightly toward the viewer so that both eyes and its smile are clearly visible in all four; its eyes ALWAYS stay two separate round balls on their short thick stalks, standing above its face exactly as in Images 1 and 3 (never eyes painted flat on a round head, never a head like a caterpillar or a worm), and its small mouth is on the front of its body under the stalks; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. 1 standing, pincers lowered, eyes open, round and bright, a small relieved smile; 2 it settles down, legs folded under it, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 3 resting, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a wider gentle closed smile; 4 resting peacefully, eyes open and bright, a warm closed smile, cheeks lifted. Relieved and happy, its eyebrows relaxed, high and smoothly rounded like little happy arches, both ends at the same height: never slanted, never worried, never frowning (unlike the sad brows of Images 1 and 2) in all four drawings, never bored, never sad, never heavy eyelids.
DO NOT INCLUDE: water, sand spray, dust, debris, glow outside its body, motion lines, exclamation mark, hearts, sparkles, symbols, open mouth, tongue, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, the same character as Images 1 and 3, eyes on their stalks in all four; no pink anywhere; transparent background.
```

### 46 · MG22-J — Crabe-ermite géant, portrait · ✅ FAIT ET VALIDÉ (12 déc. 2026, MG22-J_crabe-ermite-geant_portrait_v3.png ; 1254², de face, guéri, sourire fermé, coque d’épave derrière, mât à 14 px du haut sans toucher, 0 px rose)
- **Joindre, dans cet ordre :**
  1. `R-MG22__…png` — concept entier validé *(n'existe pas encore : créée au tri de la demande qui la produit)*
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** portrait de face, souriant (sourire fermé), yeux grands ouverts, coque d’épave visible derrière ; aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single large portrait, with an empty margin of at least 5 % all around it; nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated concept of this exact character: keep its shape, colours and matte felted rendering; do not copy its sad expression.
CHARACTER: the Giant Hermit Crab, a big, sturdy hermit crab. Its body, legs and two big pincers are matte felted wool (not glossy, not plastic) in soft coral orange with cream undersides, never pink, never red; its two big pincers are round and soft like mittens, never sharp; two big round dark eyes with white highlights on short thick stalks; a small dark nose-less face with a mouth that stays closed. On its back it carries, instead of a shell, the rounded hull of a small old wooden shipwreck, weathered grey-brown planks overgrown with turquoise seaweed and small barnacles, with a tiny broken mast; the opening of the hull faces backward. It has no teeth, no sharp points and no armour. It is HEALED and HAPPY now, no longer lost or sad.
LAYOUT: a friendly portrait, front view, head, pincers and the top of the shipwreck hull behind it; calm and happy, eyes wide open and bright on their stalks (eyelids fully raised, never heavy), eyebrows relaxed, high and smoothly rounded like little happy arches, never slanted, never worried, a clearly visible closed smile drawn as a thin dark curved line, cheeks lifted; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink.
DO NOT INCLUDE: open mouth, tongue, pink mouth, heavy eyelids, glow outside its body, water, sand, hearts, sparkles, glowing amber, pink, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one front portrait, smiling with a closed smile; no pink anywhere; transparent background.
```
