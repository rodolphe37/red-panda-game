# Monde 10 — Sanctuaire des lanternes perdues : toutes les demandes, dans l'ordre

**Version 3 des prompts — 12 décembre 2026** · Fichier de travail compagnon de `prompts-chatgpt.md` (v2.41) et du guide (§ 12.51). Il remplace, pour le monde 10, les prompts en français de `prompts-chatgpt.md` : chaque prompt ci-dessous est **en anglais, complet, préambule compris**, à coller tel quel. Même méthode que `prompts-W09.md`, avec les leçons des mondes 8 et 9 (guide § 12.46 et § 12.50) écrites d'avance dans chaque prompt : écart d'au moins 3 % entre deux dessins, marge de 5 % sur les quatre côtés, transparence vraie sans voile, sourire toujours fermé, œil fermé d'un clignement en **U sous un sourcil détendu** (jamais en arc qui fait froncer), une forme de corps bien distincte par dessin, dessins sur une seule ligne droite (le jeu fait l'arc), bords des couches lointaines plats sur 5 % à 70 % de la hauteur, **portrait (J) avant l'apaisement (I)**, le portrait validé joint à l'apaisement. Monde validé pour la génération le 12 décembre 2026 (l'utilisateur a demandé d'enchaîner sur le monde 10 après le monde 9).

Déjà fait avant : la carte du monde C16. Le décor du chapitre 2 est une teinte de crépuscule faite par le jeu : rien à générer pour lui. Les chapitres 3 à 5 restent en réserve.

**Nouveau par rapport aux fiches :** W10-07 (plateformes lumineuses du sanctuaire) et W10-18 (blocs cassable et secret du sanctuaire), comme aux mondes 4 à 9, pour que le monde 10 n'emprunte rien à la forêt. 46 demandes en tout.

**Écarts voulus par rapport aux fiches :**
- **Palette** : pierre ivoire polie, or pâle et bleu nuit, un peu de bois sombre et de bronze. **Toutes les lanternes du décor sont éteintes** (verre sombre) ; l'ambre reste la lumière de la lanterne (plateformes lumineuses, fissures des blocs, lanterne-souvenir et lanterne ancestrale qui se rallument, flamme de Lumaëlle guérie). Aucune étoile. Le rose, le magenta et le violet sont exclus ; le **pourpre** n'apparaît que sur les dangers (pics, pendule, dalle), comme dans tout le jeu.
- **Rien ne pend dans le décor** : les petites chaînes sous le bloc suspendu (W10-01) deviennent des pendentifs sculptés dans la pierre, les chaînes de la couche proche (W10-13, couche 4) sont retirées ; la cloche est posée dans un cadre, le rideau tenu par deux montants. Seule la chaîne d'or de l'avant-plan descend du bord du haut (comme aux mondes 8 et 9).
- **Lueurs « de toutes les couleurs »** du ciel : vert d'eau, turquoise, bleu pâle et or pâle seulement (jamais de rose ni de violet).
- **Mécanismes (W10-06)** : quatre lignes de quatre. Le pont de lumière a ses trois morceaux allumés et un milieu éteint (le jeu passe de l'un à l'autre en fondu) ; le socle de lanterne-souvenir a 4 états (vide, lanterne éteinte, faible, pleine) ; la dalle de mémoire se défait en poussière d'or qui reste à sa place ; la porte ronde a 4 états (fermée, tourne, entrouverte, ouverte).
- **Lueurs des contrées (O31)** : le corail est orangé, la braise rouge-orangé, pour qu'aucune ne soit rose.
- **Pics de cristal (P33)** : les seules pointes du monde, parce que c'est un danger ; les pendules restent attachés à leur pivot.
- **Lumaëlle** : esprit-lanterne de tissu ivoire et or, tête-lanterne éteinte avec un visage doux sur la vitre avant (pour lire ses expressions), trois rubans toujours attachés ; guérie, une petite flamme chaude se rallume **dans** sa lanterne. Ses attaques sont faites par le jeu (lanternes qui tombent, dalles qui ondulent) : on ne dessine que ses gestes.
- **Écho des bois MG28** : cerf feutré menthe pâle et or pâle « comme fait de lumière » mais opaque (un corps transparent ne se découpe pas), bois en crosses de fougère aux bouts enroulés.
- **Miroir errant EN59** : face argent-bleu mate qui ne reflète rien (un vrai reflet changerait à chaque dessin).
- **Style des ennemis et des gardiens** pris sur R-ENNEMI-2, comme aux mondes 7 à 9.

## Marche à suivre

1. **Une nouvelle conversation par demande**, dans l'ordre des numéros. Une image ratée se redemande dans une nouvelle conversation, jamais en discutant dans la même.
2. **Choisir le format** indiqué **avant** d'envoyer : un format différent change le nombre de dessins.
3. **Joindre seulement les images listées, dans l'ordre** : le prompt les appelle « Image 1 », « Image 2 » et dit à quoi sert chacune. Elles sont toutes dans `prompts-reference/` (et dans `prompts-reference.zip`).
4. **Coller le bloc entier**, préambule compris, sans le résumer ni le traduire.
5. **Une image presque bonne** (un seul détail faux) : outil de sélection de ChatGPT, entourer la zone, écrire « Change only this area: … ». Pour tout le reste, nouvelle conversation.
6. **Ne pas demander d'autres versions** dans la conversation d'une image réussie : elles reviennent hors fiche.
7. **Refuser une image « assemblée par programme »** : si ChatGPT annonce une « méthode hybride », du code ou une image « vérifiée pixel par pixel », nouvelle conversation, même prompt.
8. Déposer les résultats dans `assets-10-12/W10/`. Une référence marquée « créée au tri de la demande … » attend le tri de cette demande :
   - **01, le kit** → **R-SANCTUAIRE** (le kit entier) et **R-BLOC-SANCTUAIRE** (son bloc de remplissage seul) : presque tout le monde en dépend, c'est la première demande ;
   - **12, la couche 3 de la parallaxe** → **R-SANCTUAIRE-FOND**, pour l’arène (26) ;
   - **la planche A de chaque ennemi** → sa vue de profil seule, pour sa planche B ;
   - **le concept, l'attente et le portrait de Lumaëlle et de l'Écho des bois** → leurs vues de profil, d'attente et leur visage heureux, pour leurs autres planches.
   Le portail (09), FX35 (23) et les concepts de Lumaëlle (27) et de l'Écho des bois (41) ne dépendent pas du kit : ils peuvent se faire à tout moment.

## Comment ces prompts sont écrits (et pourquoi)

- **Préambule court en tête** : il annonce une planche de production, pas une illustration.
- **Format, nombre et disposition dans la première ligne**, redits dans « FINAL CHECK » à la fin : le milieu d'un long prompt compte moins.
- **Le rôle de chaque image jointe** (« copy ONLY its colour palette ») : sans cela, il mélange tout ce qu'on lui joint.
- **Le sujet décrit en positif**, puis une seule ligne « DO NOT INCLUDE ».
- **Palette du sanctuaire** : ivoire, or pâle, bleu nuit ; lanternes éteintes ; ni rose, ni violet, ni étoiles. Le **pourpre** seulement sur les dangers (guide § 1).
- **Ce qui tourne** (porte W10-06) : « only the mechanism turns: its light always comes from the top left ».
- **Personnages sombres** (voile d'oubli) : « shaded with soft pale highlights » pour que leur contour se lise sur le fond sombre ; **personnages pâles** (Écho des bois) : ombres gris-vert doux pour que leur contour se lise sur l'ivoire.
- **Apaisement et portrait** : le corps reste de profil mais la tête se tourne un peu vers nous pour que le sourire se voie ; sourire toujours fermé ; le personnage guéri n'est plus décrit triste ; le portrait se fait avant et se joint à l'apaisement.
- **Ennemis inoffensifs** : ni dents, ni griffes, ni pointes ; tous les bouts sont arrondis.
- **Fond** : vraie transparence pour les objets et les personnages ; noir pur pour la lumière (W10-07, FX35).

## Chapitre 1 (W10-01 à W10-10)

### 01 · W10-01 — Kit de terrain · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SOL__TL01_terrain-W01_6_v2_voile-coupe.png` — principe du kit seulement (bandes de sol, échelle d’une tuile, rendu)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** six morceaux (3 + 3 : extrémité gauche, bande répétable, extrémité droite ; bloc de remplissage, dessous de bloc suspendu, coin intérieur), dessus de la bande parfaitement plat, raccords gauche-droite sans couture, ivoire, or pâle et bleu nuit seulement, niches vides, rien de suspendu, aucune lanterne allumée, aucun rose ni violet. Au tri : le kit validé devient **R-SANCTUAIRE** ; son bloc de remplissage (morceau 4) découpé seul devient **R-BLOC-SANCTUAIRE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly SIX pieces on two rows of three, all strictly from the side, in cross-section. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the terrain kit of the forest world of the same game: use it ONLY for its principle (strips of ground, proportions, the scale of one tile, soft 3D rendering, light from the top left); do not copy its colours, its materials, its leaves or its layout.
SUBJECT: the terrain kit of the sanctuary of lost lanterns, an ancient temple of ivory stone. Materials: on top, smooth polished ivory stone slabs edged with a thin rim of pale gold; below them, ivory masonry of large rounded blocks with soft joints, with a few small empty rounded niches (dark inside, no lantern in them), and a thin band of deep night-blue stone near the bottom.
LAYOUT: Row 1 (3 pieces): 1 the left end of a ground strip, rounded and finished on its left side; 2 the repeatable ground strip, its top perfectly flat and horizontal, its left and right sides cut straight so that they join seamlessly when the strip is repeated; 3 the right end, rounded and finished on its right side (the mirror of piece 1). Row 2 (3 pieces): 4 a square fill block of the same ivory masonry with one small empty niche, no slab and no gold rim on top, repeatable in both directions (all four sides join seamlessly); 5 the underside of a floating block: a shallow rounded ivory vault, with two small rounded ivory pendants carved in the stone under it (part of the stone, not hanging on anything); 6 an inner corner: an L-shaped piece where the slab-topped ground strip meets a wall of the same masonry rising on its right, its bottom and its left side cut straight.
STYLE AND COLOURS: soft 3D rendering, light from the top left, an ancient sanctuary world painted only in polished ivory stone, pale gold and deep night blue, with a little dark wood and soft bronze. Every lantern of the scenery is unlit: its glass is dark and empty. No amber glow, never pink, never violet, never purple, no stars.
DO NOT INCLUDE: forest leaves, grass, flowers, mushrooms, brown forest earth, chains, ropes, anything hanging, lanterns, glow, sparkles, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 3 + 3 = 6 pieces; the strip top perfectly flat; no pink, no violet and no glow anywhere; transparent background.
```

### 02 · W10-02 + W10-11 — Plateformes et architecture · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** douze pièces (6 + 6), dessus plats, rien de suspendu (ni chaîne ni corde), niche vide, porte ronde sans battant, aucune lanterne allumée.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly TWELVE separate pieces on two rows of six, all strictly from the side, each one whole and finished on every side. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sanctuary world (polished ivory stone slabs with a thin pale-gold rim on top, ivory masonry below with small empty rounded niches): keep exactly its materials, colours, rendering and scale (one tile = the height of its ground strip); do not copy its pieces.
SUBJECT: platforms and architecture of the sanctuary world.
LAYOUT: Row 1, six platforms, each with a perfectly flat, horizontal top: 1 a flat ivory slab two tiles wide, edged with pale gold; 2 a floating ivory step three tiles wide, its underside a shallow rounded vault; 3 a long flat landing five tiles wide, with a rounded finished end on each side and a regular middle (so that it can be cut into a left end, a repeatable middle and a right end); 4 a thin bridge of pale gold three tiles wide, flat on top, with a soft rounded rim; 5 a round ivory pedestal, its top flat; 6 a beam of dark polished wood three tiles wide, with pale-gold fittings at both ends. Row 2, six architecture pieces: 7 an ivory arch with small empty niches; 8 a tall fluted ivory column with a pale-gold capital; 9 a short flight of ivory stairs seen from the side; 10 a small balcony with round ivory balusters; 11 an empty lantern niche carved in an ivory wall, dark inside; 12 a round doorway framed with pale gold, an empty dark opening with no door.
STYLE AND COLOURS: soft 3D rendering, light from the top left, an ancient sanctuary world painted only in polished ivory stone, pale gold and deep night blue, with a little dark wood and soft bronze. Every lantern of the scenery is unlit: its glass is dark and empty. No amber glow, never pink, never violet, never purple, no stars.
DO NOT INCLUDE: rope, chain, ladder, anything hanging, lantern inside the niche, glow, sparkles, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 + 6 = 12 pieces; every platform top flat; transparent background.
```

### 03 · W10-03 — Grands éléments de décor · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** six éléments entiers, inoffensifs ; toutes les lanternes éteintes (verre sombre), cloche posée dans son cadre, rideau tenu par deux montants, fontaine sèche ; aucun visage.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly SIX large scenery elements, side view, standing side by side on the same invisible ground line, each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sanctuary world (polished ivory stone slabs with a thin pale-gold rim on top, ivory masonry below with small empty rounded niches): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 a tree carved in ivory stone, its round leaves of pale gold, its branch ends rounded; 2 a tall ivory column crowned with a large unlit lantern of pale gold, its glass dark; 3 a tall dark-wood shelf holding six unlit lanterns of different shapes, their glass dark; 4 a big bronze bell resting in a low frame of dark wood, standing on the ground; 5 a curtain of deep night-blue fabric hanging from a rod held by two ivory posts, its folds soft, its hem just above the ground; 6 a dry ivory fountain, a round basin on a carved foot, empty, no water. Each one is two to six times as tall as a small red panda (do not draw the panda). Scenery only, harmless.
STYLE AND COLOURS: soft 3D rendering, light from the top left, an ancient sanctuary world painted only in polished ivory stone, pale gold and deep night blue, with a little dark wood and soft bronze. Every lantern of the scenery is unlit: its glass is dark and empty. No amber glow, never pink, never violet, never purple, no stars.
DO NOT INCLUDE: sharp points, face, eyes, water, rope, chain, glow, sparkles, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: six elements on one ground line; every lantern unlit; no pink anywhere; transparent background.
```

### 04 · W10-04 — Petits éléments de décor · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** dix éléments (5 + 5), inoffensifs, aucune pointe, rien de suspendu, lanternes et chandelier éteints (ni flamme ni bougie allumée).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly TEN small scenery elements, side view, on two rows of five, each row standing on its own invisible ground line, each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sanctuary world (polished ivory stone slabs with a thin pale-gold rim on top, ivory masonry below with small empty rounded niches): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: Row 1 (5 elements): 1 a small round unlit lantern of pale gold standing on the ground, its glass dark; 2 a tall slender unlit lantern of ivory and dark wood, its glass dark; 3 an ivory plant pot with a small plant of round pale-gold leaves; 4 a wider ivory pot with a low bush of round pale sage-green leaves; 5 a pile of four closed old books with night-blue and ivory covers. Row 2 (5 elements): 6 a rolled night-blue rug with a pale-gold border, lying on its side; 7 an unlit bronze candlestick with a short white candle, no flame; 8 a round night-blue cushion with a pale-gold button in its middle; 9 a small bronze bell standing on the ground; 10 a small empty pale-gold bowl on a short foot. Harmless, no sharp points.
STYLE AND COLOURS: soft 3D rendering, light from the top left, an ancient sanctuary world painted only in polished ivory stone, pale gold and deep night blue, with a little dark wood and soft bronze. Every lantern of the scenery is unlit: its glass is dark and empty. No amber glow, never pink, never violet, never purple, no stars.
DO NOT INCLUDE: sharp points, flame, lit candle, anything hanging, glow, sparkles, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 5 + 5 = 10 elements; every lantern unlit; transparent background.
```

### 05 · W10-06 — Mécanismes du monde · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** seize dessins (4 lignes de 4) ; dans chaque ligne le même objet au même endroit et à la même taille ; pont de lumière éteint (contour) puis solide en trois morceaux ; la lanterne-souvenir brille dans son verre seulement ; la dalle se défait en poussière dorée qui reste à sa place ; la lumière de la porte ne tourne pas ; aucun personnage. Écarts voulus : le pont a ses trois morceaux allumés et un milieu éteint (le jeu passe de l’un à l’autre en fondu), le socle, la dalle et la porte ont 4 dessins au lieu de 3 ou 4 (grille régulière).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. Exactly SIXTEEN drawings on four rows of four, strictly from the side; in each row, the same object at the same place and the same size in its four states. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sanctuary world (polished ivory stone slabs with a thin pale-gold rim on top, ivory masonry below with small empty rounded niches): use ONLY its colours, its soft 3D rendering and its scale (one tile = the height of its ground strip); draw none of its pieces: no ground strip, no fill block.
SUBJECT: four mechanisms of the sanctuary world.
Draw ONLY the four objects described; each object stands alone in empty transparent space.
LAYOUT: Row 1, a bridge of light, one tile tall, a thin flat band of soft white-gold light with a perfectly flat top and a soft, tight glow that stays close to its edges: 1 its left end, rounded and finished; 2 its repeatable middle, two tiles wide, its left and right sides cut straight so that they join seamlessly; 3 its right end, rounded and finished (the mirror of 1); 4 the same middle switched off: only a thin dotted outline of pale gold, empty inside. Row 2, a memory-lantern pedestal: a low round ivory pedestal one tile wide with a pale-gold rim: 5 the pedestal empty; 6 a small pale-gold lantern set on it, unlit, its glass dark; 7 the same lantern glowing faintly, a warm amber light inside its glass only; 8 the lantern glowing fully, the warm amber light still inside its glass only. Row 3, a memory slab, two tiles wide and half a tile tall, of polished ivory with a pale-gold rim, its top flat: 9 whole and solid; 10 its edges breaking into tiny round flakes of pale-gold light dust that stay close around it; 11 almost gone, faint and see-through, a few flakes around it; 12 only a few last tiny pale-gold flakes where it was. Row 4, a round ivory door one tile and a half wide, front view, with a pale-gold mechanism of four rounded spokes in its middle and ONE spoke marked with a small round night-blue stone: 13 closed, the marked spoke at 12 o'clock; 14 turning, the marked spoke at 3 o'clock; 15 half open, the marked spoke at 6 o'clock, the two halves of the door slid apart a little; 16 open: only its round frame remains, empty inside. Only the mechanism turns: its light always comes from the top left and its shadow stays at the bottom right.
STYLE AND COLOURS: soft 3D rendering, light from the top left, an ancient sanctuary world painted only in polished ivory stone, pale gold and deep night blue, with a little dark wood and soft bronze. Apart from the memory lantern of drawings 7 and 8, every lantern is unlit. never pink, never violet, never purple, no stars.
DO NOT INCLUDE: ground, platform, terrain piece, character, rays, halo, glow outside the bridge, sparkles flying away, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 + 4 + 4 + 4 = 16 drawings; transparent background.
```

### 06 · W10-07 — Plateformes lumineuses du sanctuaire · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
  2. `R-FX__FX01-FX10_collecte-luciole-balise_12_v2_fond-noir.png` — douceur de la lumière seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** fond noir pur ; ligne 1 : contour pointillé puis la dalle qui s’emplit de lumière (6) ; ligne 2 : extinction jusqu’au contour (4) ; les deux lignes à la même taille. Même découpe que P04, W02-07 et W04-07 à W09-07.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. A grid of six equal columns and two rows: exactly 6 drawings in row 1 and exactly 4 drawings in row 2, the 4 drawings of row 2 sitting exactly under drawings 1 to 4 of row 1, in the same columns. The same slab at the same size and the same position in every cell: every slab, in both rows, has exactly the same length (about 13 % of the image width) and the same thickness; row 2 is never bigger, never longer and never more spread out than row 1. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. Plain pure black background (#000000), no gradient.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sanctuary world (polished ivory stone slabs with a thin pale-gold rim on top, ivory masonry below with small empty rounded niches): copy only its materials and colours. Image 2 shows light effects from the same game on black: copy ONLY the softness of their light. Do not copy the drawings of either image.
SUBJECT: a glowing platform of the sanctuary: a thin, long slab of polished ivory, about six times longer than it is tall, its top perfectly flat and horizontal, each rounded end capped with one small round pale-gold stud.
LAYOUT: Row 1, the slab lights up: drawing 1, only a thin dotted outline in pale gold showing the switched-off slab; drawings 2 to 6, the stone fills with a warm amber light coming from inside, until it glows fully on drawing 6. Row 2, the slab switches off: from full light down to the dotted outline alone. Soft, tight glow around the slab only.
DO NOT INCLUDE: rays, sparkles flying away, stars, flames, leaf, plant, purple, violet, pink, magenta, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in row 1, 4 in row 2 under the first four columns, 10 in all, all exactly the same length, on pure black.
```

### 07 · W10-18 (1) — Bloc cassable du sanctuaire · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** 4:3
- **Au tri, vérifier :** trois blocs puis six débris ; le bloc reprend le bloc de remplissage du kit ; fissures ambre (lumière de la lanterne).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: 4:3. A grid of 3 columns and 3 rows. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sanctuary world (polished ivory stone slabs with a thin pale-gold rim on top, ivory masonry below with small empty rounded niches): keep exactly its materials, colours and rendering.
SUBJECT: a breakable block of the sanctuary, seen strictly from the side.
LAYOUT: Row 1, exactly 3 drawings, same size and same position in each cell: 1 a square block of ivory masonry with one small empty niche, the size of one tile of Image 1 (the same stone as the kit fill block), no slab and no gold rim on top; 2 the same block at the same place and size, split by cracks that glow with a soft amber light; 3 the same block collapsed into a small heap of rounded ivory chunks and pale dust. Rows 2 and 3, exactly 6 separate pieces of debris of decreasing size: four rounded ivory chunks, one small piece of pale-gold rim, one small lump of pale stone dust.
STYLE AND COLOURS: soft 3D rendering, light from the top left, an ancient sanctuary world painted only in polished ivory stone, pale gold and deep night blue, with a little dark wood and soft bronze. Every lantern of the scenery is unlit: its glass is dark and empty. No amber glow except inside the cracks of drawing 2, never pink, never violet, never purple, no stars.
DO NOT INCLUDE: slab on top of the block, grass, leaf, crystal, sparkles, stars, fire, purple, violet, pink, magenta, salmon, text, letters, numbers, logo.
FINAL CHECK: 3 blocks, then 6 pieces of debris; transparent background.
```

### 08 · W10-18 (2) — Bloc du passage secret du sanctuaire · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-BLOC-SANCTUAIRE__W10-01_bloc-remplissage_v3.png` — le bloc de remplissage du kit seul, à reprendre tel quel (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** trois dessins peints, pas collés par programme ; le 1 identique au bloc de remplissage du kit (pas au bloc cassable) ; fissures du 2 discrètes mais lisibles ; passage du 3 peint en profondeur. Si ChatGPT annonce une « méthode hybride » ou du code, refuser et redemander.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. One single row of exactly THREE drawings, same size and same position in each cell. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the exact block to draw: the square ground fill block of the world, ivory masonry with one small empty niche. Copy its shape, its size, its materials and its colours exactly. Paint all three drawings with the image generator, in one and the same soft painted 3D rendering: do not paste Image 1 and do not edit it with code.
SUBJECT: the same block in three states, seen strictly from the side. Drawing 1, normal: identical to Image 1, so that it hides among the ground blocks; nothing on it catches the eye. Drawing 2, hint: identical to drawing 1, except that thin cracks running along its joints glow with a faint warm amber light, as if a light were shining behind them: thin painted cracks, soft and integrated in the stone, still readable when the block is shown small; the light stays inside the cracks. Drawing 3, open: the same block with a rounded passage carved through its middle, as tall as two thirds of the block: inside, a short tunnel of the same ivory stone, painted in depth (walls lit from the top left, darker toward the back), its rim made of broken ivory stone; a few ivory chunks and a little pale dust pushed aside on its edges. The passage is part of the painting, never a flat black shape.
STYLE AND COLOURS: exactly the stone of Image 1, soft 3D rendering, light from the top left.
DO NOT INCLUDE: slab on top, grass, plants, runes, stars, lantern, violet, purple, pink, magenta, glow outside the block, stone bricks, a doorway with steps, text, letters, numbers, logo.
FINAL CHECK: three drawings in one row; drawing 1 matches Image 1; transparent background.
```

### 09 · W10-12 — Portail de fin de niveau · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-PORTAIL__O06_portail-cadre_v2.png` — forme et construction du portail seulement
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** cadre seul, intérieur vide et transparent, petites lanternes éteintes posées sur les montants, rune d’or pâle éteinte. Peut se faire avant le kit.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single object, front view, with an empty margin of at least 5 % all around it; nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the end-of-level portal of the forest world of the same game: keep exactly its shape, its size, its proportions and its arch construction; change only its materials.
SUBJECT: the same portal frame for the sanctuary world, front view: the arch is built of polished ivory stone carved with soft pale-gold arabesques; two small unlit pale-gold lanterns sit on top of the two posts, their glass dark; at the top of the arch sits a large lantern rune cut in pale gold, unlit. Frame only: the inside of the arch is empty and fully transparent (no surface, no light, no mist inside it).
STYLE AND COLOURS: soft 3D rendering, light from the top left, an ancient sanctuary world painted only in polished ivory stone, pale gold and deep night blue, with a little dark wood and soft bronze. Every lantern of the scenery is unlit: its glass is dark and empty. No amber glow, never pink, never violet, never purple, no stars.
DO NOT INCLUDE: glow, sparkles, anything hanging, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one portal frame, its inside empty and transparent; every lantern unlit; no pink anywhere.
```

### 10 · W10-13 (1) — Parallaxe, couche 1 : ciel de nuit · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** image opaque : ciel bleu nuit seul, quelques rubans de lueurs pâles (vert d’eau, turquoise, bleu pâle, or pâle), entiers et loin des bords ; aucune étoile, aucun rose, aucun violet ; raccord gauche-droite (mêmes couleurs à la même hauteur).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the sanctuary world. Fully opaque.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sanctuary world (polished ivory stone slabs with a thin pale-gold rim on top, ivory masonry below with small empty rounded niches): use ONLY its colours; draw none of its pieces.
SUBJECT: SKY ONLY: a deep night-blue sky, a little lighter toward the bottom, crossed by three or four slow, soft ribbons of pale light like a distant aurora, in pale sea green, pale turquoise, pale blue and pale gold only, each ribbon whole, all of them in the middle 80 % of the width: no ribbon touches or is cut by the left or right edge, so that the left and right edges show only plain night-blue sky. No land of any kind. The left and right edges must match seamlessly so that the image can be repeated horizontally: the same colours at the same height on both edges.
STYLE AND COLOURS: soft painted style, an ancient sanctuary world painted only in pale ivory, pale gold and deep night blue, low contrast so the action stays readable. Every lantern is unlit. No amber glow, never pink, never violet, never purple, no stars.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, chain, ladder, lanterns, floating lights, stars, moon, sun, planets, buildings, mountains, clouds, birds, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one single layer: sky only, no stars; its left and right edges match seamlessly.
```

### 11 · W10-13 (2) — Parallaxe, couche 2 : lointain · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** toits et coupoles lointains du sanctuaire, haut transparent, seule la bande de toits bas touche les deux bords à 70 % de la hauteur (bords plats sur 5 %), rien coupé par un bord.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the sanctuary world. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sanctuary world (polished ivory stone slabs with a thin pale-gold rim on top, ivory masonry below with small empty rounded niches): use only its colours; draw none of its pieces and ignore its background.
SUBJECT: the far distance: the roofs and domes of the sanctuary, hazy and softened by distance, in pale ivory and dusky night blue: a large round dome with a pale-gold tip at about 50 % of the width, its top about 20 % from the top; two groups of slender towers with small domes at about 22 % and 78 % of the width, rising up to about 35 % from the top, none of them touching or cut by the left or right edge. Below them, a band of low hazy roofs meets the left and right edges at exactly the same height, 70 % from the top, with the same colours on both sides, and fills everything below down to the bottom edge. The top line of this band is perfectly level for the first and the last 5 % of the width, at exactly 70 % from the top on both edges, so that the left edge and the right edge join without any step. Draw no sky and no clouds: everything above the domes, the towers and the roofs is fully transparent.
STYLE AND COLOURS: soft painted style, an ancient sanctuary world painted only in pale ivory, pale gold and deep night blue, low contrast so the action stays readable. Every lantern is unlit. No amber glow, never pink, never violet, never purple, no stars.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, chain, ladder, lanterns, floating lights, sky, clouds, lit windows, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly, the band of roofs at the same height on both edges.
```

### 12 · W10-13 (3) — Parallaxe, couche 3 : intermédiaire · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** galeries à colonnes et escaliers peints pâles et voilés (jamais le sol jouable recopié), colonnes jamais coupées par les bords, haut transparent, la bande descend jusqu’en bas ; raccord à 70 %. Au tri : la couche validée (voile coupé) devient **R-SANCTUAIRE-FOND**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the sanctuary world. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sanctuary world (polished ivory stone slabs with a thin pale-gold rim on top, ivory masonry below with small empty rounded niches): use only its colours; draw none of its pieces and ignore its background.
This layer is far behind the action: it must NEVER look like the playable ground of Image 1. Paint it softly and flatly, paler and hazier than the ground, its colours mixed with a soft night-blue haze, with little detail and low contrast: no sharp edges, no gold shine, no 3D shine.
SUBJECT: mid-distance: a continuous band of long ivory galleries with rows of slender columns and wide flights of stairs, their rooftops staying between 60 % and 75 % of the image height from the top, with three taller pavilions with small domes. The pavilions rise higher, up to about 30 % from the top, and none of them is cut by the left or right edge. Only the band of galleries meets the left and right edges, at the same height (70 % from the top) and with the same colours on both sides, so that the layer can be repeated horizontally without a seam. The band fills everything below its top line down to the bottom edge of the image, with no gap and no straight cut. Draw no sky and no clouds: everything above the galleries and the pavilions is fully transparent.
STYLE AND COLOURS: soft painted style, an ancient sanctuary world painted only in pale ivory, pale gold and deep night blue, low contrast so the action stays readable. Every lantern is unlit. No amber glow, never pink, never violet, never purple, no stars.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, chain, ladder, lanterns, floating lights, lit windows, sky, clouds, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 13 · W10-13 (4) — Parallaxe, couche 4 : proche · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-COUCHE-PROCHE__W03-16_couche4-mid-near_deux-troncs_v2.png` — composition d’une couche proche seulement
  2. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** deux grandes colonnes ivoire entières à un quart de chaque bord, bords gauche et droit vides, rien de suspendu entre elles (les chaînes de la fiche sont retirées : rien ne pend dans le décor).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: wide landscape 16:9 (at least 2048 × 1152). ONE single background layer for the parallax scrolling of the sanctuary world. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is a validated near layer of another world of the same game: copy ONLY its composition (two complete trunks, each about a quarter of the image width from its side edge, rising from the bottom edge and leaving through the top edge, a wide fully transparent margin on the left and on the right), not its trees, not its rope bands and not its colours. Image 2 is the validated terrain kit of the sanctuary world: take its colours and materials.
SUBJECT: near the action: exactly two tall fluted ivory columns with pale-gold rings, each about a quarter of the image width from its side edge, rising from the bottom edge and leaving through the top edge; at the foot of each column, a square ivory plinth and one unlit pale-gold lantern standing on the ground, its glass dark. Nothing between the columns. The left and right edges stay empty: no column, plinth or lantern touches or is cut by the left or right edge; a wide fully transparent margin on each side. Everything around the columns is fully transparent.
STYLE AND COLOURS: soft painted style, an ancient sanctuary world painted only in pale ivory, pale gold and deep night blue, low contrast so the action stays readable. Every lantern is unlit. No amber glow, never pink, never violet, never purple, no stars.
DO NOT INCLUDE: full panorama, transparent holes inside the masses, playable ground, character, rope, chain, ladder, floating lights, sky, chains between the columns, rope bands, horizontal beam, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one single layer; its left and right edges match seamlessly.
```

### 14 · W10-14 — Avant-plan · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-AVANT-PLAN__W04-14_avant-plan-silhouettes_5_v2.png` — composition d’un avant-plan seulement
  2. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** cinq éléments sombres (chaîne d’or, rideau, lanterne éteinte, colonne brisée, branche de l’arbre de pierre), séparés, seule la chaîne touche un bord, rien le long du bas, tous plus sombres que le kit.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly FIVE separate foreground elements, side view, each one whole, each surrounded by empty transparent space. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated foreground sheet of another world of the same game: copy ONLY its composition (five separate dark elements, almost silhouettes, floating on a fully transparent background, far apart, one element coming down from the top edge, nothing standing on a ground and nothing along the bottom edge); do not copy its clouds, its branch, its sail, its rock or its lilac colours. Image 2 is the validated terrain kit of the sanctuary world: take only its materials (ivory stone, pale gold, fabric).
SUBJECT: the foreground elements of the sanctuary world, the things that pass between the camera and the hero.
LAYOUT: 1 top left: a heavy gold chain hanging down from the top edge, cut flat by the top edge (the only element that touches an edge), its bottom link rounded; 2 top right: a fold of night-blue curtain floating on its own, well below the top edge; 3 middle: an unlit lantern floating on its own, its glass dark; 4 lower left: a short broken ivory column floating, its base well above the bottom edge; 5 lower right: a small branch of the stone tree with round leaves, floating, well above the bottom edge.
STYLE AND COLOURS: all five in dark night blue and dark muted gold, nearly flat, very soft, like shapes seen against the light; the brightest part of any element is darker than mid-grey. The bottom tenth of the image is completely empty and transparent.
DO NOT INCLUDE: ground strip, rocks along the bottom, bright colours, specks of light, glow, light yellow, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: five separate elements, none standing on the bottom edge; transparent background.
```

### 15 · EN37-A — Lanterne errante, planche A · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; lanterne feutrée ivoire et or pâle, éteinte (aucune lumière dedans), anse en chapeau, sourcils doux, sourires fermés, clignement en U. Au tri, découper la vue de profil seule : elle devient **R-LANTERNE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, all centred at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (polished ivory, pale gold, deep night blue, soft bronze); draw none of its pieces.
CHARACTER: the Wandering Lantern: a small sad living lantern made of matte felted wool (not glossy, not glass shine): a rounded body like an old paper lantern, ivory felt panels held by a thin pale-gold frame, its inside dark and unlit; its curved pale-gold carrying handle sits on top of it like a little hat; on its front panel, two big round dark eyes with white highlights, soft pale-gold eyebrows, and a small closed smile drawn as a thin dark line; two tiny round felt tassels hang from its bottom like little feet. It has no teeth and no sharp points. It floats above the ground. Its look is lonely and gentle, never scary. No light inside it and no glow around it.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, floating in the air, all four at the same height: 1 at rest; 2 tilted a little forward; 3 at rest; 4 a slow blink, its eyes closed, each drawn as ONE soft curved line shaped like a U, its two ends higher than its middle, like a gentle smile (never an upside-down U, never an arch), its eyebrows relaxed and level. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 floating lower, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 resting on its tassels, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: stars, sparkles, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; the blink of row 2 is U-shaped (ends up, middle down); no pink anywhere; transparent background.
```

### 16 · EN37-B — Lanterne errante, planche B · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-LANTERNE__EN37-A_lanterne-errante_profil-seul.png` — vue de profil seule de EN37-A validée (créée au tri de la demande 15)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil à la même hauteur, balancement d’avant en arrière, glands qui suivent ; toujours éteinte.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Wandering Lantern: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Wandering Lantern: a small sad living lantern made of matte felted wool (not glossy, not glass shine): a rounded body like an old paper lantern, ivory felt panels held by a thin pale-gold frame, its inside dark and unlit; its curved pale-gold carrying handle sits on top of it like a little hat; on its front panel, two big round dark eyes with white highlights, soft pale-gold eyebrows, and a small closed smile drawn as a thin dark line; two tiny round felt tassels hang from its bottom like little feet. It has no teeth and no sharp points. It floats above the ground. Its look is lonely and gentle, never scary. No light inside it and no glow around it.
LAYOUT: all six in strict side view facing right, a swaying float, all six centred at the same height in their cells (never placed along a wave: the game moves it); each drawing has a clearly different tilt: 1 upright; 2 tilted forward a little, tassels swinging back; 3 tilted forward more; 4 upright again, tassels swinging forward; 5 tilted back a little; 6 tilted back more, tassels swinging forward. The handle stays on top. Eyes open, never frowning.
DO NOT INCLUDE: stars, sparkles, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 17 · EN38-A — Papillon de cendre, planche A · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; ailes de cendre pâle au bord d’or, petites écailles qui restent attachées, corps ivoire, sourires fermés, aucun rose ni violet. Au tri, découper la vue de profil seule : elle devient **R-CENDRE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, all centred at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (polished ivory, pale gold, deep night blue, soft bronze); draw none of its pieces.
CHARACTER: the Ash Butterfly: a small pale butterfly made of soft matte felted wool: a round soft body of warm ivory felt, two pairs of rounded wings of pale ash grey with soft pale-gold edges, the edges of its wings slightly crumbled into tiny round flakes that stay attached; two short antennae, each ending in a small round bead; two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line. It has no teeth, no stinger and no sharp points. Its look is fragile and dreamy, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, floating in the air, all four at the same height: 1 wings up; 2 wings level; 3 wings down; 4 wings level, a slow blink, its eyes closed, each drawn as ONE soft curved line shaped like a U, its two ends higher than its middle, like a gentle smile (never an upside-down U, never an arch), its eyebrows relaxed and level. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 floating lower, wings folded up, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 resting, wings folded, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: stars, sparkles, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; the blink of row 2 is U-shaped (ends up, middle down); no pink anywhere; transparent background.
```

### 18 · EN38-B — Papillon de cendre, planche B · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-CENDRE__EN38-A_papillon-cendre_profil-seul.png` — vue de profil seule de EN38-A validée (créée au tri de la demande 17)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil à la même hauteur, battement d’ailes complet ; écailles toujours attachées.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Ash Butterfly: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Ash Butterfly: a small pale butterfly made of soft matte felted wool: a round soft body of warm ivory felt, two pairs of rounded wings of pale ash grey with soft pale-gold edges, the edges of its wings slightly crumbled into tiny round flakes that stay attached; two short antennae, each ending in a small round bead; two big round dark eyes with white highlights and a small closed smile drawn as a thin dark line. It has no teeth, no stinger and no sharp points. Its look is fragile and dreamy, never scary.
LAYOUT: all six in strict side view facing right, a fluttering flight to the right, all six centred at the same height in their cells (never placed along a wave: the game moves it); each drawing has clearly different wings: 1 wings fully up; 2 wings half up; 3 wings level; 4 wings half down; 5 wings fully down; 6 wings half up again. Eyes open, never frowning.
DO NOT INCLUDE: stars, sparkles, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 19 · EN39-A — Statuette éveillée, planche A · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; statuette ivoire feutrée sur socle d’or pâle, visage serein, sourires fermés. Au tri, découper la vue de profil seule : elle devient **R-STATUETTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (polished ivory, pale gold, deep night blue, soft bronze); draw none of its pieces.
CHARACTER: the Awakened Statuette: a small ivory statuette that has come to life, made of soft matte felted wool coloured like polished ivory (not glossy, not marble shine): a round head with a small pale-gold circlet, a short round body in a long simple robe, two short round arms folded in front, standing on a small round pale-gold base that it slides on; a serene face: two big round dark eyes with white highlights, soft eyebrows, and a small closed smile drawn as a thin dark line. It has no teeth and no sharp points. Its look is calm and serious, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, standing on its base: 1 at rest; 2 head tilted a little; 3 at rest; 4 a slow blink, its eyes closed, each drawn as ONE soft curved line shaped like a U, its two ends higher than its middle, like a gentle smile (never an upside-down U, never an arch), its eyebrows relaxed and level. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 sitting down on its base, arms resting, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 sitting, leaning a little, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: stars, sparkles, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; the blink of row 2 is U-shaped (ends up, middle down); no pink anywhere; transparent background.
```

### 20 · EN39-B — Statuette éveillée, planche B · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-STATUETTE__EN39-A_statuette-eveillee_profil-seul.png` — vue de profil seule de EN39-A validée (créée au tri de la demande 19)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, socle sur la même ligne : figée, tremble (2-3), glisse penchée (4-5), s’arrête.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Awakened Statuette: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Awakened Statuette: a small ivory statuette that has come to life, made of soft matte felted wool coloured like polished ivory (not glossy, not marble shine): a round head with a small pale-gold circlet, a short round body in a long simple robe, two short round arms folded in front, standing on a small round pale-gold base that it slides on; a serene face: two big round dark eyes with white highlights, soft eyebrows, and a small closed smile drawn as a thin dark line. It has no teeth and no sharp points. Its look is calm and serious, never scary.
LAYOUT: all six in strict side view facing right, all six with their base on the same invisible ground line: it freezes, trembles, then slides forward on its base; each drawing has a clearly different pose: 1 frozen still, eyes wide; 2 a warning: trembling, leaning a little back, eyes wide; 3 trembling, leaning a little forward; 4 sliding forward, its whole body leaning forward, its robe flowing back; 5 sliding, leaning further forward, eyes squeezed shut; 6 stopping, upright again, a little dizzy, eyes open. Draw no lines, no dust and nothing around it: the game moves it. Never frowning.
DO NOT INCLUDE: stars, sparkles, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 21 · EN40-A — Voile d'oubli, planche A · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; voile bleu nuit feutré à ourlet d’or, yeux crème, ombré de clair pour se lire sur fond sombre, sourires fermés. Au tri, découper la vue de profil seule : elle devient **R-VOILE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, all centred at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (polished ivory, pale gold, deep night blue, soft bronze); draw none of its pieces.
CHARACTER: the Veil of Forgetting: a floating veil of soft deep night-blue fabric made of matte felted wool, shaped like a small rounded sheet whose bottom edge falls in soft rounded folds, with a thin pale-gold hem; near its top, two big soft round eyes, cream-white with dark pupils and white highlights, soft pale eyebrows, and a small closed smile drawn as a thin pale line. It has no teeth, no hands and no sharp points. Shaded with soft pale highlights on its top left so that its dark outline reads clearly against a dark background. Its look is shy and sleepy, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, floating in the air, all four at the same height: 1 at rest; 2 its folds swaying back; 3 at rest; 4 a slow blink, its eyes closed, each drawn as ONE soft curved line shaped like a U, its two ends higher than its middle, like a gentle smile (never an upside-down U, never an arch), its eyebrows relaxed and level. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 floating lower, its folds gathered, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 resting, folded softly on itself, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: stars, sparkles, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; the blink of row 2 is U-shaped (ends up, middle down); no pink anywhere; transparent background.
```

### 22 · EN40-B — Voile d'oubli, planche B · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-VOILE__EN40-A_voile-oubli_profil-seul.png` — vue de profil seule de EN40-A validée (créée au tri de la demande 21)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil : se gonfle (2-3), s’étend devant lui (4-5), revient ; rien autour.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Veil of Forgetting: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Veil of Forgetting: a floating veil of soft deep night-blue fabric made of matte felted wool, shaped like a small rounded sheet whose bottom edge falls in soft rounded folds, with a thin pale-gold hem; near its top, two big soft round eyes, cream-white with dark pupils and white highlights, soft pale eyebrows, and a small closed smile drawn as a thin pale line. It has no teeth, no hands and no sharp points. Shaded with soft pale highlights on its top left so that its dark outline reads clearly against a dark background. Its look is shy and sleepy, never scary.
LAYOUT: all six in strict side view facing right, all six centred at the same height in their cells: it puffs up, then stretches forward; each drawing has a clearly different shape: 1 at rest, its folds hanging; 2 puffing up, rounder, eyes wide; 3 fully puffed, round like a balloon; 4 stretching forward, long and flat, its front edge reaching ahead; 5 stretched at its longest, its folds rippling back; 6 back to rest. The game adds nothing in front of it: draw no mist and nothing around it. Eyes open on 1 to 4, squeezed shut on 5, never frowning.
DO NOT INCLUDE: stars, sparkles, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 23 · FX35 — Mémoire des lanternes · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-FX__FX01-FX10_collecte-luciole-balise_12_v2_fond-noir.png` — douceur de la lumière seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** fond noir pur ; ligne 1 : un pont de lumière blanc doré qui se dessine de gauche à droite (6) ; ligne 2 : petites lueurs de couleurs qui se rassemblent en une flamme ambre (6) ; jamais un disque plein, jamais de rose ni de violet. Le panda reprend son animation de lanterne PL12 : rien d’autre à générer pour ce pouvoir.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Two rows of exactly SIX cells each, same size, the effect centred at the same place in each cell. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. Plain pure black background (#000000), no gradient.
ATTACHED IMAGES: Image 1 shows light effects from the same game on black: copy ONLY the softness of their light; do not copy its drawings.
SUBJECT: the memory of the lanterns, a power of the hero. Row 1, a bridge of light draws itself from left to right, as a thin flat band of soft white-gold light with a perfectly flat top: 1 a small dot of white-gold light on the left; 2 the band one fifth long; 3 two fifths; 4 three fifths; 5 four fifths; 6 the whole band, soft and steady. Row 2, small glows gather into a flame: 7 six tiny round glows spread around the centre, one moss green, one turquoise, one honey yellow, one pale blue, one silver white, one deep red-orange; 8 the glows drifting closer; 9 the glows close together, touching; 10 the glows merging into one warm light; 11 a small rounded flame of warm amber with a soft white core, its tip rounded; 12 the flame settled, steady and calm.
DO NOT INCLUDE: filled disc, flash, rays, stars, smoke, character, pink, magenta, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 + 6 = 12 drawings on pure black; no pink and no violet.
```

### 24 · O31 — Lueurs des contrées et lanterne ancestrale · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** ligne 1 : dix petites lueurs rondes, une couleur par contrée, aucune rose ni violette (le corail est orangé, la braise rouge-orangé) ; ligne 2 : la grande lanterne ancestrale au même endroit en trois états, la lumière ambre dans son verre seulement.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Two rows: exactly TEN small drawings in row 1 and exactly THREE large drawings in row 2, strictly from the side; in row 2, the same object at the same place and the same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sanctuary world (polished ivory stone slabs with a thin pale-gold rim on top, ivory masonry below with small empty rounded niches): copy ONLY its materials, its colours and its scale; draw none of its pieces.
SUBJECT: Row 1, ten small floating glows, one for each land of the game, each a small soft round ball of light with a soft white core, the same size, the light staying close around each ball: 1 moss green; 2 crystal turquoise; 3 honey yellow; 4 pastel blue; 5 silver white; 6 oasis turquoise-green; 7 glacier blue; 8 warm coral orange (orange, never pink); 9 deep ember red-orange; 10 pale gold. Row 2, the great ancestral lantern, a tall lantern of ivory and pale gold on a round ivory foot, its glass in four tall panels: 11 unlit and dull, its glass dark and grey; 12 half relit, a soft warm amber light inside its glass, the light staying inside; 13 fully relit, a radiant warm amber light inside its glass and a soft, tight warm glow close around the glass only.
STYLE AND COLOURS: soft 3D rendering, light from the top left, polished ivory and pale gold for the lantern.
DO NOT INCLUDE: character, face, eyes, rays, stars, sparkles flying away, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: ten small glows in row 1, three lanterns in row 2; no pink and no violet; transparent background.
```

### 25 · P33 + P34 + P35 — Pics de cristal pâle, pendule et dalle qui s’effondre · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** ligne 1 : trois rangées de pics de cristal pâle aux pointes pourpres ; ligne 2 : pendule de bronze en 4 dessins, attaché à son pivot ; ligne 3 : dalle ivoire qui s’effondre en 4 dessins ; touche pourpre seulement sur les dangers.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Three rows: exactly 3 drawings in row 1, 4 drawings in row 2 and 4 drawings in row 3, strictly from the side; in rows 2 and 3, the same object at the same place and the same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sanctuary world (polished ivory stone slabs with a thin pale-gold rim on top, ivory masonry below with small empty rounded niches): copy ONLY its materials, its colours and its scale; draw none of its pieces.
SUBJECT: three dangers of the sanctuary; in this game, a dusky purple touch marks a danger.
LAYOUT: Row 1, three rows of pale crystal spikes set in a thin ivory base, each one tile tall: 1 a row of three spikes, one tile wide; 2 a row of five spikes, two tiles wide; 3 a row of eight spikes, three tiles wide; the crystal pale and milky, its tips tinted dusky purple. Row 2, a heavy bronze pendulum: a round bronze weight on a stiff bronze rod hanging from a small pale-gold pivot at the top of each cell, always attached to it, the weight painted with two dusky purple warning bands: 4 swung to the left; 5 at the centre, straight down; 6 swung to the right; 7 at the centre again. Row 3, an ivory slab two tiles wide, its top flat: 8 whole; 9 cracked, the cracks tinted dusky purple; 10 breaking into rounded chunks that fall; 11 only a few small chunks falling, the slab gone.
STYLE AND COLOURS: soft 3D rendering, light from the top left, an ancient sanctuary world painted only in polished ivory stone, pale gold and deep night blue, with a little dark wood and soft bronze. Every lantern of the scenery is unlit: its glass is dark and empty. No amber glow, never pink, no stars. The dusky purple only on the dangerous parts.
DO NOT INCLUDE: character, face, eyes, glow, sparkles, stars, chain, rope, pink, magenta, salmon, glowing amber, purple anywhere else, text, letters, numbers, logo.
FINAL CHECK: 3 spike rows, 4 pendulum drawings, 4 slab drawings; transparent background.
```

### 26 · W10-15 — Arène de Lumaëlle (fond) · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-SANCTUAIRE-FOND__W10-13_couche3-intermediaire_v3.png` — la couche 3 de W10-13 validée : style peint et couleurs du fond (créé au tri de la demande 12)
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** image opaque, une grande lanterne ancestrale éteinte au centre, exactement trois vasques vides, tiers bas calme et uni, aucun personnage, aucune étoile.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9, fully opaque, painted background of a guardian arena.
ATTACHED IMAGES: Image 1 is a background layer of the same world: copy ONLY its soft painted style and its colours; do not copy its shapes.
SUBJECT: the great hall of the sanctuary, its walls made of tall ivory columns fading into a soft night-blue haze, a high dome above. In the centre, far back, one immense ancestral lantern of ivory and pale gold, unlit, its glass dark. Exactly THREE wide empty stone basins on tall feet, unlit: one on the left, one in the centre in front of the great lantern, one on the right. The bottom third of the image is a calm, even area of dark night-blue shadow, with no detail.
STYLE AND COLOURS: soft painted style, an ancient sanctuary world painted only in pale ivory, pale gold and deep night blue, low contrast so the action stays readable. Every lantern is unlit. No amber glow, never pink, never violet, never purple, no stars.
DO NOT INCLUDE: character, guardian, spirit, floating lights, fire, flames, stars, sun rays, objects in the bottom third, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one unlit great lantern and three empty basins, not two, not four; the bottom third calm and even.
```

### 27 · G10-A — Lumaëlle, concept · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-PANDA__REF01_M09_profils_droite_gauche.png` — échelle et rendu peluche seulement
  2. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois vues ; esprit-lanterne de tissu ivoire et or pâle, tête-lanterne éteinte avec un visage doux sur la vitre avant, longues mains douces, trois rubans attachés ; sourcils tristes vers le haut ; aucun rose ni violet. Peut se faire avant le kit. Au tri : le concept entier devient **R-LUMAELLE**, la vue de profil seule **R-LUMAELLE-PROFIL**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly THREE views of the same character side by side, same scale, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the hero of the game, a small red panda plush: use it ONLY for scale; do not draw it. Image 2 is an enemy from the same game: copy ONLY its soft felted 3D rendering and its light from the top left; do not draw it.
CHARACTER: the guardian of the sanctuary world, Lumaëlle, a tall, graceful and gentle lantern spirit made of matte felted wool and soft fabric (not glossy, not plastic): a long flowing robe of ivory felt with pale-gold trim, its hem floating just above the ground; her head is an old rounded lantern of ivory and pale gold, its top a small pale-gold dome with a round handle; on the front glass of the lantern, a soft ivory face with two big round dark eyes with white highlights and soft pale-gold eyebrows; two long soft arms ending in long soft rounded hands, no claws; three long pale ribbons of ivory and pale-gold fabric flow from her shoulders behind her, always attached to her; her smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. She has no teeth, no claws, no spikes and no armour. The flame inside her lantern head is out: the inside of the lantern is dark, there is no light in it. About three times as tall as the red panda. Lost and sad rather than mean: a sad, worried face, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
LAYOUT: 1 front view; 2 strict side view facing right, her whole robe, both arms, her lantern head with its face and her ribbons clearly visible; 3 three-quarter view.
DO NOT INCLUDE: ground, light inside her lantern, glow or effect outside her body, resemblance to any Nintendo, Pokémon or Sega character, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three views of the same character, well apart; her lantern head unlit; no pink anywhere; transparent background.
```

### 28 · G10-B — Lumaëlle, attente · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-LUMAELLE-PROFIL__G10-A_lumaelle_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil ; tête-lanterne éteinte, rubans attachés, sourcils jamais froncés, bouche toujours fermée, œil fermé en U au 4 sous un sourcil détendu, rien dessiné hors du corps, aucun rose. Au tri : la planche validée devient **R-LUMAELLE-ATTENTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep her shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: Lumaëlle, a tall, graceful and gentle lantern spirit made of matte felted wool and soft fabric (not glossy, not plastic): a long flowing robe of ivory felt with pale-gold trim, its hem floating just above the ground; her head is an old rounded lantern of ivory and pale gold, its top a small pale-gold dome with a round handle; on the front glass of the lantern, a soft ivory face with two big round dark eyes with white highlights and soft pale-gold eyebrows; two long soft arms ending in long soft rounded hands, no claws; three long pale ribbons of ivory and pale-gold fabric flow from her shoulders behind her, always attached to her; her smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. She has no teeth, no claws, no spikes and no armour. The flame inside her lantern head is out: the inside of the lantern is dark, there is no light in it. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, idle, floating just above the ground and breathing slowly: 1 at rest, hands folded in front; 2 she rises a little, her ribbons lifting; 3 at her highest; 4 coming down, a slow blink: her eyes closed, each drawn as ONE soft curved line shaped like a U, its two ends higher than its middle, like a gentle smile (never an upside-down U, never an arch; no flat heavy eyelid lying across an open eye); on this blink her eyebrows are relaxed and level; 5 at rest; 6 her lantern head tilted a little, eyes open. Tired and a little sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning. Her lantern stays unlit.
DO NOT INCLUDE: light inside her lantern, glow outside her body, flames, sparkles, stars, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 29 · G10-C — Lumaëlle, déplacement · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-LUMAELLE-PROFIL__G10-A_lumaelle_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-LUMAELLE-ATTENTE__G10-B_lumaelle_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 8 dessins de profil, aussi grands que l’attente ; tête-lanterne éteinte, rubans toujours attachés, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 8 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep her shape, colours, proportions and matte felted rendering. Image 2 is her validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Lumaëlle, a tall, graceful and gentle lantern spirit made of matte felted wool and soft fabric (not glossy, not plastic): a long flowing robe of ivory felt with pale-gold trim, its hem floating just above the ground; her head is an old rounded lantern of ivory and pale gold, its top a small pale-gold dome with a round handle; on the front glass of the lantern, a soft ivory face with two big round dark eyes with white highlights and soft pale-gold eyebrows; two long soft arms ending in long soft rounded hands, no claws; three long pale ribbons of ivory and pale-gold fabric flow from her shoulders behind her, always attached to her; her smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. She has no teeth, no claws, no spikes and no armour. The flame inside her lantern head is out: the inside of the lantern is dark, there is no light in it. Majestic, lost rather than mean, readable.
LAYOUT: all 8 in strict side view facing right, drawn as big as on the idle sheet (not smaller), a slow floating glide to the right, all eight just above the same invisible ground line; each drawing has a clearly different shape: 1 upright, hands folded; 2 leaning forward a little, her ribbons trailing back; 3 leaning forward, her robe hem flowing back; 4 upright, ribbons lifting; 5 to 8 the same cycle again, her arms swaying gently. Eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: light inside her lantern, glow outside her body, flames, sparkles, stars, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 8 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 30 · G10-D — Lumaëlle, avertissement · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-LUMAELLE-PROFIL__G10-A_lumaelle_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-LUMAELLE-ATTENTE__G10-B_lumaelle_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil, aussi grands que l’attente ; tête-lanterne éteinte, rubans toujours attachés, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep her shape, colours, proportions and matte felted rendering. Image 2 is her validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Lumaëlle, a tall, graceful and gentle lantern spirit made of matte felted wool and soft fabric (not glossy, not plastic): a long flowing robe of ivory felt with pale-gold trim, its hem floating just above the ground; her head is an old rounded lantern of ivory and pale gold, its top a small pale-gold dome with a round handle; on the front glass of the lantern, a soft ivory face with two big round dark eyes with white highlights and soft pale-gold eyebrows; two long soft arms ending in long soft rounded hands, no claws; three long pale ribbons of ivory and pale-gold fabric flow from her shoulders behind her, always attached to her; her smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. She has no teeth, no claws, no spikes and no armour. The flame inside her lantern head is out: the inside of the lantern is dark, there is no light in it. Majestic, lost rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, drawn as big as on the idle sheet, a clear warning before an attack: 1 she freezes, worried, eyes wide open; 2 she raises both arms to shoulder height, her ribbons lifting; 3 arms raised above her head, her three ribbons stretched out straight behind her; 4 arms raised as high as they go, ribbons fully stretched. Worried, eyebrows slanting up toward the middle, never down toward the nose, never frowning; never angry, mouth closed.
DO NOT INCLUDE: light inside her lantern, glow outside her body, flames, sparkles, stars, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 31 · G10-E — Lumaëlle, attaque 1, ruban · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-LUMAELLE-PROFIL__G10-A_lumaelle_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-LUMAELLE-ATTENTE__G10-B_lumaelle_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, aussi grands que l’attente ; tête-lanterne éteinte, rubans toujours attachés, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep her shape, colours, proportions and matte felted rendering. Image 2 is her validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Lumaëlle, a tall, graceful and gentle lantern spirit made of matte felted wool and soft fabric (not glossy, not plastic): a long flowing robe of ivory felt with pale-gold trim, its hem floating just above the ground; her head is an old rounded lantern of ivory and pale gold, its top a small pale-gold dome with a round handle; on the front glass of the lantern, a soft ivory face with two big round dark eyes with white highlights and soft pale-gold eyebrows; two long soft arms ending in long soft rounded hands, no claws; three long pale ribbons of ivory and pale-gold fabric flow from her shoulders behind her, always attached to her; her smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. She has no teeth, no claws, no spikes and no armour. The flame inside her lantern head is out: the inside of the lantern is dark, there is no light in it. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, drawn as big as on the idle sheet, phase 1 attack: 1 floating, one long ribbon gathered in her right hand; 2 she draws her arm back, the ribbon trailing behind her; 3 she sweeps her arm forward, the ribbon swinging forward in a long soft curve in front of her, always attached to her hand; 4 the ribbon stretched straight in front of her at her own height, eyes squeezed shut; 5 the ribbon falling back softly; 6 back to rest. The ribbon is soft fabric with rounded ends, never sharp. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: light inside her lantern, glow outside her body, flames, sparkles, stars, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 32 · G10-F — Lumaëlle, attaque 2, lanternes qui tombent · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-LUMAELLE-PROFIL__G10-A_lumaelle_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-LUMAELLE-ATTENTE__G10-B_lumaelle_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, aussi grands que l’attente ; tête-lanterne éteinte, rubans toujours attachés, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep her shape, colours, proportions and matte felted rendering. Image 2 is her validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Lumaëlle, a tall, graceful and gentle lantern spirit made of matte felted wool and soft fabric (not glossy, not plastic): a long flowing robe of ivory felt with pale-gold trim, its hem floating just above the ground; her head is an old rounded lantern of ivory and pale gold, its top a small pale-gold dome with a round handle; on the front glass of the lantern, a soft ivory face with two big round dark eyes with white highlights and soft pale-gold eyebrows; two long soft arms ending in long soft rounded hands, no claws; three long pale ribbons of ivory and pale-gold fabric flow from her shoulders behind her, always attached to her; her smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. She has no teeth, no claws, no spikes and no armour. The flame inside her lantern head is out: the inside of the lantern is dark, there is no light in it. Majestic, lost rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, drawn as big as on the idle sheet, phase 2 attack: 1 floating, hands folded; 2 she raises both hands above her head, palms up; 3 hands at their highest, eyes squeezed shut; 4 she brings both hands down in front of her; 5 hands low, pointing down at the ground; 6 back to rest. The falling lanterns are added by the game: draw no lantern and nothing above or around her. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: light inside her lantern, glow outside her body, flames, sparkles, stars, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 33 · G10-G — Lumaëlle, attaque 3, tournoiement · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-LUMAELLE-PROFIL__G10-A_lumaelle_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-LUMAELLE-ATTENTE__G10-B_lumaelle_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins, tournoiement sur place (profil, trois quarts, face, trois quarts de dos, trois quarts, profil), aussi grands que l’attente ; rubans attachés, rien autour, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep her shape, colours, proportions and matte felted rendering. Image 2 is her validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Lumaëlle, a tall, graceful and gentle lantern spirit made of matte felted wool and soft fabric (not glossy, not plastic): a long flowing robe of ivory felt with pale-gold trim, its hem floating just above the ground; her head is an old rounded lantern of ivory and pale gold, its top a small pale-gold dome with a round handle; on the front glass of the lantern, a soft ivory face with two big round dark eyes with white highlights and soft pale-gold eyebrows; two long soft arms ending in long soft rounded hands, no claws; three long pale ribbons of ivory and pale-gold fabric flow from her shoulders behind her, always attached to her; her smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. She has no teeth, no claws, no spikes and no armour. The flame inside her lantern head is out: the inside of the lantern is dark, there is no light in it. Majestic, lost rather than mean, readable.
LAYOUT: all 6 drawn as big as on the idle sheet, phase 3 attack: she spins on herself in place: 1 strict side view facing right, at rest; 2 turning: three-quarter view toward the viewer, her ribbons swinging out; 3 front view, arms open wide, ribbons swirling out around her; 4 three-quarter view facing away from the viewer, her lantern seen from behind, ribbons swirling; 5 three-quarter view toward the viewer, eyes squeezed shut; 6 strict side view facing right again, back to rest. The ripples of the floor are added by the game: draw nothing around her. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: light inside her lantern, glow outside her body, flames, sparkles, stars, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, drawings 1 and 6 facing right, drawings 2 to 5 turning as described, the same character as Image 1; no pink anywhere; transparent background.
```

### 34 · G10-H — Lumaëlle, récupération · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-LUMAELLE-PROFIL__G10-A_lumaelle_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-LUMAELLE-ATTENTE__G10-B_lumaelle_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil, aussi grands que l’attente ; tête-lanterne éteinte, rubans toujours attachés, sourcils jamais froncés, bouche toujours fermée, rien dessiné hors du corps, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep her shape, colours, proportions and matte felted rendering. Image 2 is her validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Lumaëlle, a tall, graceful and gentle lantern spirit made of matte felted wool and soft fabric (not glossy, not plastic): a long flowing robe of ivory felt with pale-gold trim, its hem floating just above the ground; her head is an old rounded lantern of ivory and pale gold, its top a small pale-gold dome with a round handle; on the front glass of the lantern, a soft ivory face with two big round dark eyes with white highlights and soft pale-gold eyebrows; two long soft arms ending in long soft rounded hands, no claws; three long pale ribbons of ivory and pale-gold fabric flow from her shoulders behind her, always attached to her; her smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. She has no teeth, no claws, no spikes and no armour. The flame inside her lantern head is out: the inside of the lantern is dark, there is no light in it. Majestic, lost rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, drawn as big as on the idle sheet, recovery, out of breath: in ALL FOUR drawings exactly the same pose: kneeling on the ground, her robe spread around her, her hands resting on the ground, her lantern head bowed forward, her ribbons lying limp on the ground behind her, her eyes closed and drawn as soft curved lines bowed downward like gentle smiles (the curve hanging down like a U, never an arch, never squeezed or strained), her brows relaxed, a small closed smile. Only her shoulders move as she breathes: 1 shoulders low; 2 rising; 3 at their highest; 4 coming down. Tired and calm, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: light inside her lantern, glow outside her body, flames, sparkles, stars, motion lines, exclamation mark, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 35 · G10-J — Lumaëlle, portrait · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-LUMAELLE__G10-A_lumaelle_concept_3_v3.png` — concept entier validé (créé au tri de la demande 27)
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** portrait de trois quarts, guérie : flamme chaude rallumée dans la lanterne (dedans seulement), yeux grands ouverts, sourire fermé net ; aucun rose. Fait avant l’apaisement : au tri, le portrait validé devient **R-LUMAELLE-HEUREUX**, joint à l’apaisement (36).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single large portrait, with an empty margin of at least 5 % all around it; nothing touches any edge, her ribbons included. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated concept of this exact character: keep her shape, colours and matte felted rendering; do not copy her sad expression or her dark, unlit lantern.
CHARACTER: Lumaëlle, a tall, graceful and gentle lantern spirit made of matte felted wool and soft fabric (not glossy, not plastic): a long flowing robe of ivory felt with pale-gold trim, its hem floating just above the ground; her head is an old rounded lantern of ivory and pale gold, its top a small pale-gold dome with a round handle; on the front glass of the lantern, a soft ivory face with two big round dark eyes with white highlights and soft pale-gold eyebrows; two long soft arms ending in long soft rounded hands, no claws; three long pale ribbons of ivory and pale-gold fabric flow from her shoulders behind her, always attached to her; her smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. She has no teeth, no claws, no spikes and no armour. A small warm flame burns again inside her lantern head, behind her face, a soft warm amber light that stays inside the lantern; big round dark eyes wide open and bright (eyelids fully raised, never heavy), with white highlights. She is HEALED and HAPPY, no longer lost or sad.
LAYOUT: a friendly portrait in three-quarter view, head, shoulders, hands and the start of her ribbons; calm and happy, eyes wide open, eyebrows relaxed, high and smoothly rounded like little happy arches, never slanted, never worried, a clearly visible closed smile drawn as a thin dark curved line, cheeks lifted; the warm light stays inside her lantern head.
DO NOT INCLUDE: open mouth, tongue, pink mouth, heavy eyelids, glow outside her body, rays, sparkles, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one three-quarter portrait, smiling with a closed smile, eyes open, her lantern softly lit inside; no pink anywhere; transparent background.
```

### 36 · G10-I — Lumaëlle, apaisement · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-LUMAELLE-PROFIL__G10-A_lumaelle_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 27)
  2. `R-LUMAELLE-ATTENTE__G10-B_lumaelle_attente_6_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 28)
  3. `R-LUMAELLE-HEUREUX__G10-J_lumaelle_portrait_v3.png` — portrait validé : visage heureux et flamme seulement (créé au tri de la demande 35)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins, corps de profil, tête un peu tournée vers nous au 5-6 ; flamme qui se rallume dans la lanterne (dedans seulement), elle se redresse ; sourcils en arcs, sourires fermés ; aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep her shape, colours, proportions and matte felted rendering. Image 2 is her validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images. Image 3 is her validated happy portrait: copy ONLY her happy face, the eyes, the relaxed arched eyebrows, the thin closed smile and the warm flame inside her lantern. Do not copy the sad expression of Images 1 and 2.
CHARACTER: Lumaëlle, a tall, graceful and gentle lantern spirit made of matte felted wool and soft fabric (not glossy, not plastic): a long flowing robe of ivory felt with pale-gold trim, its hem floating just above the ground; her head is an old rounded lantern of ivory and pale gold, its top a small pale-gold dome with a round handle; on the front glass of the lantern, a soft ivory face with two big round dark eyes with white highlights and soft pale-gold eyebrows; two long soft arms ending in long soft rounded hands, no claws; three long pale ribbons of ivory and pale-gold fabric flow from her shoulders behind her, always attached to her; her smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. She has no teeth, no claws, no spikes and no armour. She is HEALED and HAPPY now, no longer lost or sad.
LAYOUT: all 6, her body in strict side view facing right, appeasement: 1 kneeling, her lantern head bowed, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, face calm, her lantern dark; 2 a tiny warm flame lights inside her lantern head, the light staying inside the lantern; 3 the flame grows, a soft warm amber light inside the lantern, she lifts her head; 4 she rises, floating just above the ground, her ribbons lifting, eyes closed, drawn as two soft curved lines bowed upward like happy little arches; 5 standing tall, her face turned slightly toward the viewer so that both eyes and her smile are clearly visible: eyes open, round and bright, a small relieved smile; 6 her face still turned slightly toward the viewer, hands open, eyes open and bright, a warm smile, cheeks lifted, her lantern warmly lit inside. Relieved and happy, her eyebrows relaxed, high and smoothly rounded like little happy arches, both ends at the same height: never slanted, never worried, never frowning (unlike the sad brows of Images 1 and 2) in all six drawings, never bored, never sad, never heavy eyelids; her smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink.
DO NOT INCLUDE: glow outside her body, rays, sparkles, stars, motion lines, symbols, open mouth, tongue, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, all facing right, the same character as Images 1 and 3; the light always inside her lantern; no pink anywhere; transparent background.
```

## Chapitre 2 (W10-11 à W10-20)

Le décor du chapitre 2 est une teinte de crépuscule faite par le jeu : rien à générer pour lui.

### 37 · EN59-A — Miroir errant, planche A · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; miroir ovale feutré au cadre d’or pâle, face argent-bleu mate qui ne reflète rien, deux pattes, sourires fermés. Au tri, découper la vue de profil seule : elle devient **R-MIROIR**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (polished ivory, pale gold, deep night blue, soft bronze); draw none of its pieces.
CHARACTER: the Wandering Mirror: a small oval hand mirror that has come to life, made of soft matte felted wool: an oval frame of pale gold, its mirror face a soft matte pale silver-blue that reflects nothing, standing on two short pale-gold legs with round feet; on its mirror face, two big round dark eyes with white highlights, soft eyebrows and a small closed smile drawn as a thin dark line; the back of the frame is plain pale gold. It has no teeth and no sharp points. Its look is curious and a little vain, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, standing on its legs: 1 at rest; 2 tilted back a little; 3 at rest; 4 a slow blink, its eyes closed, each drawn as ONE soft curved line shaped like a U, its two ends higher than its middle, like a gentle smile (never an upside-down U, never an arch), its eyebrows relaxed and level. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 sitting down, legs folded under it, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 sitting, leaning a little, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: stars, sparkles, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; the blink of row 2 is U-shaped (ends up, middle down); no pink anywhere; transparent background.
```

### 38 · EN59-B — Miroir errant, planche B · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-MIROIR__EN59-A_miroir-errant_profil-seul.png` — vue de profil seule de EN59-A validée (créée au tri de la demande 37)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins, pivote sur lui-même (profil, trois quarts, face, trois quarts, dos, profil), pieds sur la même ligne.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Wandering Mirror: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Wandering Mirror: a small oval hand mirror that has come to life, made of soft matte felted wool: an oval frame of pale gold, its mirror face a soft matte pale silver-blue that reflects nothing, standing on two short pale-gold legs with round feet; on its mirror face, two big round dark eyes with white highlights, soft eyebrows and a small closed smile drawn as a thin dark line; the back of the frame is plain pale gold. It has no teeth and no sharp points. Its look is curious and a little vain, never scary.
LAYOUT: all six on the same invisible ground line, its feet always on the ground: it spins on itself in place, around its vertical axis: 1 strict side view facing right, the frame seen edge-on; 2 three-quarter view, its mirror face turning toward the viewer, eyes visible; 3 front view, its face toward the viewer, eyes wide; 4 three-quarter view turning away; 5 back view, only the plain pale-gold back of the frame; 6 strict side view facing right again. Never frowning.
DO NOT INCLUDE: stars, sparkles, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, drawings 1 and 6 facing right, drawings 2 to 5 turning as described, the same character as Image 1; no pink anywhere; transparent background.
```

### 39 · EN60-A — Lueur égarée, planche A · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
  2. `R-SANCTUAIRE__W10-01_kit-sanctuaire_6_v3.png` — le kit W10-01 validé : couleurs, matières et échelle du monde (créé au tri de la demande 01)
- **Format à choisir avant d'envoyer :** paysage 3:2
- **Au tri, vérifier :** dix dessins (2, 4, 4) ; boule feutrée crème-or pâle, lumière dedans seulement, aucune lueur autour, sourires fermés. Au tri, découper la vue de profil seule : elle devient **R-LUEUR-EGAREE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 3:2. Exactly TEN drawings of the same character on three rows (2, 4, 4), same size, all centred at the same height. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is another enemy from the same game: copy ONLY its rendering (soft felted 3D wool, big expressive eyes, light from the top left); do not draw this creature. Image 2 is the terrain of the world: copy ONLY its colour palette (polished ivory, pale gold, deep night blue, soft bronze); draw none of its pieces.
CHARACTER: the Lost Glow: a small timid glow that has come to life, made of soft matte felted wool: a round soft ball of pale cream-gold felt with a slightly brighter cream core, its light staying inside its body; two big round dark eyes with white highlights, soft eyebrows and a small closed smile drawn as a thin dark line; two tiny round felt arms. It has no teeth and no sharp points. No glow around it. Its look is shy and lost, never scary.
LAYOUT: Row 1 (2 drawings): front view; strict side view facing right. Row 2 (4 drawings), strict side view facing right, idle loop, floating in the air, all four at the same height: 1 at rest; 2 arms raised a little; 3 at rest; 4 a slow blink, its eyes closed, each drawn as ONE soft curved line shaped like a U, its two ends higher than its middle, like a gentle smile (never an upside-down U, never an arch), its eyebrows relaxed and level. Row 3 (4 drawings), strict side view facing right, it calms down and falls asleep with a soft, happy face (eyebrows slanting up toward the middle, never down toward the nose, never frowning, never sulky, bored or smug; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink): 1 eyes open, a small smile; 2 drowsy, its eyes drawn as soft curved lines bowed downward like gentle smiles (no flat heavy eyelid lying across an open eye), a small smile; 3 floating lower, smaller and calmer, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 4 resting, a little squashed, its face turned slightly toward the viewer so that both closed eyes and its small smile are clearly visible. Rows 2 and 3 show only strict side views facing right, except the face turn of the very last drawing.
DO NOT INCLUDE: stars, sparkles, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, ground, three-quarter view, back view, resemblance to any Nintendo or Sega enemy, text, letters, numbers, logo.
FINAL CHECK: 2 + 4 + 4 = 10 drawings of the same character, well apart; rows 2 and 3 facing right; the blink of row 2 is U-shaped (ends up, middle down); no pink anywhere; transparent background.
```

### 40 · EN60-B — Lueur égarée, planche B · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-LUEUR-EGAREE__EN60-A_lueur-egaree_profil-seul.png` — vue de profil seule de EN60-A validée (créée au tri de la demande 39)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil à la même hauteur : tremble (2-3), file (4-6) ; aucune lueur autour.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly SIX drawings, same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of the Lost Glow: keep its shape, colours, proportions and rendering exactly. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: the Lost Glow: a small timid glow that has come to life, made of soft matte felted wool: a round soft ball of pale cream-gold felt with a slightly brighter cream core, its light staying inside its body; two big round dark eyes with white highlights, soft eyebrows and a small closed smile drawn as a thin dark line; two tiny round felt arms. It has no teeth and no sharp points. No glow around it. Its look is shy and lost, never scary.
LAYOUT: all six in strict side view facing right, all six centred at the same height in their cells (never placed along a zigzag: the game moves it): it trembles, then darts away; each drawing has a clearly different shape: 1 round, eyes wide; 2 trembling, squashed a little, arms up; 3 trembling, stretched a little, arms down; 4 stretched forward, darting; 5 squashed back, turning; 6 stretched forward again. Never frowning.
DO NOT INCLUDE: stars, sparkles, glow outside its body, motion lines, symbols, sharp points, teeth, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, front view, three-quarter view, back view, a second character, text, letters, numbers, logo.
FINAL CHECK: six drawings in one row, all facing right, the same character as Image 1; no pink anywhere; transparent background.
```

### 41 · MG28-A — Écho des bois, concept · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-PANDA__REF01_M09_profils_droite_gauche.png` — échelle et rendu peluche seulement
  2. `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` — style seul (laine feutrée, grands yeux, lumière en haut à gauche)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** trois vues ; grand cerf feutré menthe pâle et or pâle, bois en crosses de fougère aux bouts arrondis, opaque, aucune lueur autour ; sourcils tristes vers le haut ; aucun rose. Au tri : le concept entier devient **R-MG28**, la vue de profil seule **R-MG28-PROFIL**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. Exactly THREE views of the same character side by side, same scale, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the hero of the game, a small red panda plush: use it ONLY for scale; do not draw it. Image 2 is an enemy from the same game: copy ONLY its soft felted 3D rendering and its light from the top left; do not draw it.
CHARACTER: a mini-guardian of the sanctuary world, a memory of the forest: Echo of the Woods, a big gentle deer made of soft matte felted wool in pale mint-cream and pale gold, as if made of soft light, but solid and opaque: a rounded body, four slender legs with round soft hooves, a short round tail; its antlers are made of curled fern fronds of pale green-gold felt, every tip curled and rounded, never sharp; a soft rounded head, two big round dark eyes with white highlights and soft pale eyebrows; a mouth that stays closed. It has no teeth, no spikes and no sharp points. Its light stays inside its body: no glow around it. Shaded with soft cool grey-green shadows so that its pale outline reads clearly. About twice as tall as the red panda. Lost and sad rather than mean: a sad, worried face, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
LAYOUT: 1 front view; 2 strict side view facing right, its four legs, its antlers and its tail clearly visible; 3 three-quarter view.
DO NOT INCLUDE: ground, plants around it, glow or effect outside its body, see-through body, resemblance to any Nintendo, Pokémon or Sega character, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: three views of the same character, well apart; no pink anywhere; transparent background.
```

### 42 · MG28-B — Écho des bois, attente · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-MG28-PROFIL__MG28-A_echo-des-bois_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 41)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil ; bois de fougère arrondis, bouche fermée, œil fermé en U au 4 sous un sourcil détendu, sourcils jamais froncés, aucune lueur autour, aucun rose. Au tri : la planche validée devient **R-MG28-ATTENTE**.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Make a NEW image; do not edit Image 1 and do not reuse its layout.
CHARACTER: Echo of the Woods, a big gentle deer made of soft matte felted wool in pale mint-cream and pale gold, as if made of soft light, but solid and opaque: a rounded body, four slender legs with round soft hooves, a short round tail; its antlers are made of curled fern fronds of pale green-gold felt, every tip curled and rounded, never sharp; a soft rounded head, two big round dark eyes with white highlights and soft pale eyebrows; a mouth that stays closed. It has no teeth, no spikes and no sharp points. Its light stays inside its body: no glow around it. Shaded with soft cool grey-green shadows so that its pale outline reads clearly. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, idle loop, standing on its four legs: 1 at rest, head up; 2 head lowered a little, as if listening; 3 at rest; 4 a slow blink: its eyes closed, each drawn as ONE soft curved line shaped like a U, its two ends higher than its middle, like a gentle smile (never an upside-down U, never an arch that looks like a frown; no flat heavy eyelid lying across an open eye); on this blink its eyebrows are relaxed and level. Calm and a little sad, eyebrows slanting up toward the middle, never down toward the nose, never frowning.
DO NOT INCLUDE: glow outside its body, light rays, sparkles, stars, leaves flying, dust, motion lines, exclamation mark, hearts, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, the same character as Image 1; the closed eyes of drawing 4 are U-shaped smile lines (ends up, middle down), never arches; no pink anywhere; transparent background.
```

### 43 · MG28-D — Écho des bois, avertissement · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-MG28-PROFIL__MG28-A_echo-des-bois_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 41)
  2. `R-MG28-ATTENTE__MG28-B_echo-des-bois_attente_4_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 42)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins de profil, aussi grands que l’attente ; bois de fougère aux bouts enroulés et arrondis, bouche fermée, sourcils jamais froncés, aucune lueur autour, aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Echo of the Woods, a big gentle deer made of soft matte felted wool in pale mint-cream and pale gold, as if made of soft light, but solid and opaque: a rounded body, four slender legs with round soft hooves, a short round tail; its antlers are made of curled fern fronds of pale green-gold felt, every tip curled and rounded, never sharp; a soft rounded head, two big round dark eyes with white highlights and soft pale eyebrows; a mouth that stays closed. It has no teeth, no spikes and no sharp points. Its light stays inside its body: no glow around it. Shaded with soft cool grey-green shadows so that its pale outline reads clearly. Lost and sad rather than mean, readable.
LAYOUT: all 4 in strict side view facing right, drawn as big as on the idle sheet, a clear warning before its charge: 1 it freezes, head up, eyes wide; 2 it paws the ground with one front hoof; 3 it lowers its head, its fern antlers pointing forward; 4 head low, antlers forward, its back legs bent, ready to charge. Worried rather than angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: glow outside its body, light rays, sparkles, stars, leaves flying, dust, motion lines, exclamation mark, hearts, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, the same character as Image 1; no pink anywhere; transparent background.
```

### 44 · MG28-E — Écho des bois, action · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-MG28-PROFIL__MG28-A_echo-des-bois_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 41)
  2. `R-MG28-ATTENTE__MG28-B_echo-des-bois_attente_4_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 42)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 6 dessins de profil, aussi grands que l’attente ; bois de fougère aux bouts enroulés et arrondis, bouche fermée, sourcils jamais froncés, aucune lueur autour, aucun rose. Le 1 reprend la pose du 4 de l’avertissement (tête basse, bois en avant).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 6 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images.
CHARACTER: Echo of the Woods, a big gentle deer made of soft matte felted wool in pale mint-cream and pale gold, as if made of soft light, but solid and opaque: a rounded body, four slender legs with round soft hooves, a short round tail; its antlers are made of curled fern fronds of pale green-gold felt, every tip curled and rounded, never sharp; a soft rounded head, two big round dark eyes with white highlights and soft pale eyebrows; a mouth that stays closed. It has no teeth, no spikes and no sharp points. Its light stays inside its body: no glow around it. Shaded with soft cool grey-green shadows so that its pale outline reads clearly. Lost and sad rather than mean, readable.
LAYOUT: all 6 in strict side view facing right, drawn as big as on the idle sheet (not smaller), it lowers its antlers, then charges forward: 1 head low, antlers forward (the same pose as the end of its warning); 2 pushing off, its back legs stretched; 3 galloping, all four legs gathered under it; 4 galloping, its legs stretched out front and back, eyes squeezed shut; 5 galloping, legs gathered again; 6 slowing down, its front legs braced. Each drawing has a clearly different leg position. Draw no dust and nothing around it. Worried, never angry, eyebrows slanting up toward the middle, never down toward the nose, never frowning, mouth closed.
DO NOT INCLUDE: glow outside its body, light rays, sparkles, stars, leaves flying, dust, motion lines, exclamation mark, hearts, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 6 drawings in one row, the same character as Image 1; no pink anywhere; transparent background.
```

### 45 · MG28-J — Écho des bois, portrait · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-MG28__MG28-A_echo-des-bois_concept_3_v3.png` — concept entier validé (créé au tri de la demande 41)
- **Format à choisir avant d'envoyer :** carré 1:1
- **Au tri, vérifier :** portrait de face, guéri, sourire fermé, yeux grands ouverts, bois de fougère arrondis ; aucun rose. Fait avant l’apaisement : au tri, le portrait validé devient **R-MG28-HEUREUX**, joint à l’apaisement (46).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. One single large portrait, head and shoulders only, with an empty margin of at least 5 % all around it; nothing touches any edge, the antlers included. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated concept of this exact character: keep its shape, colours and matte felted rendering; do not copy its sad expression.
CHARACTER: Echo of the Woods, a big gentle deer made of soft matte felted wool in pale mint-cream and pale gold, as if made of soft light, but solid and opaque: a rounded body, four slender legs with round soft hooves, a short round tail; its antlers are made of curled fern fronds of pale green-gold felt, every tip curled and rounded, never sharp; a soft rounded head, two big round dark eyes with white highlights and soft pale eyebrows; a mouth that stays closed. It has no teeth, no spikes and no sharp points. Its light stays inside its body: no glow around it. Shaded with soft cool grey-green shadows so that its pale outline reads clearly. It is HEALED and HAPPY now, no longer lost or sad.
LAYOUT: a friendly portrait, front view, head, antlers, neck and shoulders only (not its whole body); calm and happy, eyes wide open and bright (eyelids fully raised, never heavy), eyebrows relaxed, high and smoothly rounded like little happy arches, never slanted, never worried, a clearly visible closed smile drawn as a thin dark curved line, cheeks lifted; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink.
DO NOT INCLUDE: open mouth, tongue, pink mouth, heavy eyelids, whole body, legs, glow outside its body, hearts, sparkles, lit lantern, glowing amber, stars, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: one front portrait of the head and shoulders, smiling with a closed smile; no pink anywhere; transparent background.
```

### 46 · MG28-I — Écho des bois, apaisement · ✅ VALIDÉ
- **Joindre, dans cet ordre :**
  1. `R-MG28-PROFIL__MG28-A_echo-des-bois_profil-seul.png` — vue de profil seule du concept validé (créée au tri de la demande 41)
  2. `R-MG28-ATTENTE__MG28-B_echo-des-bois_attente_4_v3.png` — planche B validée : allure et taille seulement (créée au tri de la demande 42)
  3. `R-MG28-HEUREUX__MG28-J_echo-des-bois_portrait_v3.png` — portrait validé : visage heureux seulement (créé au tri de la demande 45)
- **Format à choisir avant d'envoyer :** paysage très large 3:1
- **Au tri, vérifier :** 4 dessins, corps de profil, tête un peu tournée vers nous ; visage du portrait (sourcils en arcs, sourires fermés) ; aucune lueur autour ; aucun rose.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: very wide landscape 3:1. One single row of exactly 4 drawings, same size, standing on the same invisible ground line. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated side view of this exact character: keep its shape, colours, proportions and matte felted rendering. Image 2 is its validated idle sheet: keep the same size and the same ground line; do not copy its poses or its layout. Make a NEW image; do not edit the attached images. Image 3 is its validated happy portrait: copy ONLY its happy face: the eyes, the relaxed arched eyebrows and the thin closed smile. Do not copy the sad expression of Images 1 and 2.
CHARACTER: Echo of the Woods, a big gentle deer made of soft matte felted wool in pale mint-cream and pale gold, as if made of soft light, but solid and opaque: a rounded body, four slender legs with round soft hooves, a short round tail; its antlers are made of curled fern fronds of pale green-gold felt, every tip curled and rounded, never sharp; a soft rounded head, two big round dark eyes with white highlights and soft pale eyebrows; a mouth that stays closed. It has no teeth, no spikes and no sharp points. Its light stays inside its body: no glow around it. Shaded with soft cool grey-green shadows so that its pale outline reads clearly. It is HEALED and HAPPY now, no longer lost or sad.
LAYOUT: all 4, its body in strict side view facing right, it calms down: its body stays in side view but its face is turned slightly toward the viewer so that both eyes and its smile are clearly visible in all four, its head exactly as in Image 3; its smile is always a thin dark curved line with the mouth closed: never an open mouth, never a tongue, never any pink. 1 standing, head up, eyes open, round and bright, a small relieved smile; 2 it lies down softly, legs folded under it, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a small smile; 3 lying, resting, eyes closed, drawn as two soft curved lines bowed upward like happy little arches, a wider gentle closed smile; 4 lying peacefully, head up, eyes open and bright, a warm closed smile, cheeks lifted. Relieved and happy, its eyebrows relaxed, high and smoothly rounded like little happy arches, both ends at the same height: never slanted, never worried, never frowning (unlike the sad brows of Images 1 and 2) in all four drawings, never bored, never sad, never heavy eyelids.
DO NOT INCLUDE: glow outside its body, light rays, sparkles, stars, leaves flying, dust, motion lines, exclamation mark, hearts, symbols, open mouth, tongue, glowing amber, pink, magenta, salmon, violet, purple, text, letters, numbers, logo.
FINAL CHECK: 4 drawings in one row, the same character as Image 1 and Image 3; no pink anywhere; transparent background.
```
