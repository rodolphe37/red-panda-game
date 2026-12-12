# Après les mondes : salles au trésor et lapin du mode duo — toutes les demandes, dans l'ordre

**Version 3 des prompts — 12 décembre 2026** · Fichier de travail compagnon de `prompts-chatgpt.md` (v2.38) et du guide (§ 6.3 pour la difficulté, § 8.6 pour les salles au trésor, § 8.7 pour le mode duo). Chaque prompt est **en anglais, complet, préambule compris**, à coller tel quel dans une nouvelle conversation ChatGPT.

**Quand :** décidé par le joueur le 12 décembre 2026 : **juste après les images des dix mondes, dans la foulée**, d'abord la partie A (salles au trésor), puis la partie B (lapin). La mise en jeu des deux viendra une fois tous les mondes et niveaux terminés.

**Déjà fait, ne pas redemander :** la référence du lapin **REF07** (`R-LAPIN`, profils droit et gauche, 10 décembre 2026, trois essais : `prompts-chatgpt.md` § C.6).

**À regarder avant de générer, peut-être réutilisable (images validées jamais mises en jeu) :**
- `OBJ06_bonus-tresors_16_v2` : gemmes, cristal arc-en-ciel, clé, coffres, étoile ;
- `OBJ03_objets-tresors_31_v2` : coffres fermé et ouvert (O07) ;
- `I04_carte-sac-lanterne_3_v2_illustre` : une carte au trésor illustrée, pour le carnet (salle trouvée) ;
- `I07_pouvoirs_6_v2` : six icônes de pouvoir.
Si l'une d'elles convient au tri, la demande correspondante ci-dessous est sautée (la noter « remplacée par … »).

## Marche à suivre

La même que pour les mondes (`prompts-W08.md`) : une nouvelle conversation par demande, dans l'ordre ; choisir le format **avant** d'envoyer ; joindre seulement les images listées, dans l'ordre ; coller le bloc entier ; une image presque bonne se corrige avec l'outil de sélection (« Change only this area: … »), tout le reste se redemande dans une nouvelle conversation ; refuser une image « assemblée par programme ». Déposer les résultats dans `assets-AAAA/tresor/` et `assets-AAAA/lapin/`.

Les références des mondes 9 et 10, **R-FORGE** et **R-SANCTUAIRE**, n'existent pas encore : elles naissent au tri des kits W09-01 et W10-01, faits avant ce fichier.

---

# Partie A — Salles au trésor (une par monde)

**Le principe (guide § 8.6) :** dans chaque monde, un niveau, tiré au sort une fois pour toutes au moment de la mise en place (le même pour tous les joueurs, qui peuvent se le partager), cache un passage discret vers une salle au trésor : beaucoup de lucioles et un **objet de pouvoir de plus**, propre au monde. L'entrée est un bloc secret ou un mur fissuré du monde (déjà dessinés), signalé par une petite marque gravée qu'un œil attentif remarque. La salle se construit avec les tuiles du monde, sur le fond de sa parallaxe assombri ; ce qui est nouveau : les objets, les marques et le mobilier de la salle.

**Les dix objets (effets proposés, à confirmer à la mise en jeu ; aucun n'est nécessaire pour finir un niveau) :**

| Monde | Objet | Effet proposé |
|---|---|---|
| 1 Forêt des lucioles | Grelot de mousse | il tinte près d'une luciole ou d'un fragment cachés |
| 2 Grottes de cristal | Prisme de poche | la lanterne porte plus loin |
| 3 Village perché | Ressort de laiton | rebond plus haut sur les fleurs, les coquilles et les ennemis endormis |
| 4 Îles-nuages | Girouette de nuage | les rafales poussent moins fort |
| 5 Marais lunaire | Perle de lune | les dalles qu'on ne voit qu'à la lanterne restent visibles plus longtemps |
| 6 Dunes chantantes | Sablier chantant | les sols de grès qui s'écoulent tiennent plus longtemps |
| 7 Cimes de givre | Moufles de givre | on glisse moins sur la glace |
| 8 Lagune des coraux | Conque-souffle | la bulle d'air dure plus longtemps |
| 9 Forges endormies | Marteau de braise | un saut sur un bloc fissuré le casse |
| 10 Sanctuaire | Lanterne-étoile | un lotus de plus dans chaque niveau |

### 01 · ST01 — Objets des salles au trésor, mondes 1 à 5 · ☐ À FAIRE
- **Joindre, dans cet ordre :**
  1. `references/03-cosmetiques/T01_accessoires_b.png` — les objets à pouvoir déjà en jeu (plume, boussole, lanterne-lotus, lunettes, foulard) : rendu, taille et finition seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** cinq objets entiers sur une ligne, même taille d'objet, vrai fond transparent, aucun visage, aucune lueur peinte autour ; les couleurs du monde de chaque objet.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly FIVE small magical objects in one row, each one whole, all drawn at the same size, seen from the front and slightly from above. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the special objects already in the game: use only their soft 3D plush-toy rendering, their size and their finish; do not copy any of its objects.
SUBJECT: five treasures, each one hidden in a secret room of my game, each one a cute, harmless keepsake: 1 a small round wooden bell wrapped in soft green moss, with a tiny golden clapper and a little leaf tied on top with a twine bow; 2 a small pale turquoise crystal prism set in a round bronze frame with a little carrying ring, its facets soft and rounded; 3 a short coiled brass spring with a round wooden knob at each end and a little red-and-cream ribbon tied around its middle; 4 a tiny weather vane: a small fluffy white cloud shape on a thin golden stick with a round wooden base; 5 a round pearl of pale silver-blue nacre with a soft crescent-moon reflection, resting in a small open shell of pale moss-green.
STYLE AND COLOURS: soft 3D rendering like a plush toy or a small polished keepsake, light from the top left, warm and friendly colours, rounded shapes.
DO NOT INCLUDE: face, eyes, sharp points, glow, halo, sparkles, rays, pink, text, letters, numbers, logo, background, ground, shadow.
FINAL CHECK: five objects in one row, same size, transparent background.
```

### 02 · ST02 — Objets des salles au trésor, mondes 6 à 10 · ☐ À FAIRE
- **Joindre, dans cet ordre :**
  1. `references/03-cosmetiques/T01_accessoires_b.png` — les objets à pouvoir déjà en jeu (plume, boussole, lanterne-lotus, lunettes, foulard) : rendu, taille et finition seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** cinq objets entiers sur une ligne, même taille d'objet, vrai fond transparent, aucun visage, aucune lueur peinte autour ; les couleurs du monde de chaque objet.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly FIVE small magical objects in one row, each one whole, all drawn at the same size, seen from the front and slightly from above. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the special objects already in the game: use only their soft 3D plush-toy rendering, their size and their finish; do not copy any of its objects.
SUBJECT: five treasures, each one hidden in a secret room of my game, each one a cute, harmless keepsake: 1 a small hourglass of warm sandstone and brass with cream sand inside, a tiny carved musical note on its top; 2 a pair of small knitted mittens in pale ice blue with cream snowflake patterns and a little string between them; 3 a small spiral conch shell in cream and soft coral orange, with a turquoise bubble rising from its opening (the bubble is part of the drawing, a soft round outline); 4 a small round-headed hammer with a dark basalt head veined with soft ember red and a short brass-bound wooden handle; 5 a tiny ivory and pale gold lantern shaped like a five-pointed star with rounded tips, a small night-blue ribbon on its handle, unlit.
STYLE AND COLOURS: soft 3D rendering like a plush toy or a small polished keepsake, light from the top left, warm and friendly colours, rounded shapes.
DO NOT INCLUDE: face, eyes, sharp points, glow, halo, sparkles, rays, pink, text, letters, numbers, logo, background, ground, shadow.
FINAL CHECK: five objects in one row, same size, transparent background.
```

### 03 · ST03 — Marques gravées de l'entrée secrète · ☐ À FAIRE
- **Joindre, dans cet ordre :**
  1. `R-SOL__TL01_terrain-W01_6_v2_voile-coupe.png` — le rendu des tuiles seulement
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** dix petites plaques (5 + 5), la même lanterne gravée en creux sur chacune, discrète (gravure peu profonde, pas de lueur), chaque plaque dans la matière d'un monde.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly TEN small square stone or wood plaques, seen strictly from the front, on two rows of five, all the same size. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the terrain kit of my game: use only its soft 3D rendering; do not copy its pieces.
SUBJECT: on each plaque, the same small lantern symbol carved shallow into the surface, discreet, as if a secret sign only an attentive eye notices. The plaques are made of: Row 1: 1 mossy forest stone; 2 pale turquoise crystal rock; 3 honey-coloured wooden plank; 4 white cloud-stone; 5 damp blue-grey marsh stone. Row 2: 6 warm sandstone; 7 frosted pale blue ice-stone; 8 porous soft coral-orange rock; 9 dark basalt with thin ember-red veins; 10 ivory stone with a pale gold edge.
STYLE AND COLOURS: soft 3D rendering, light from the top left, the colours of each material.
DO NOT INCLUDE: glow, light, sparkles, face, letters, numbers, text, logo, pink.
FINAL CHECK: 5 + 5 = 10 plaques, the carved lantern is subtle, transparent background.
```

### 04 · ST11 — Salle au trésor du monde 1, Forêt des lucioles · ☐ À FAIRE
- **Joindre, dans cet ordre :**
  1. `R-SOL__TL01_terrain-W01_6_v2_voile-coupe.png` — le kit du monde : couleurs, matières et échelle
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** six éléments entiers sur une même ligne de sol (piédestal vide, arche, niche à bocaux, tas de gemmes, guirlande, bas-relief), dans la matière du monde ; le piédestal est vide (l'objet est posé par le jeu).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly SIX furniture and decoration elements of a small secret treasure room, side view, standing side by side on the same invisible ground line (the garland hangs from an invisible line at the top instead), each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the forest world (mossy earth, roots, warm greens and honey wood): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 an EMPTY round pedestal, about as tall as a small red panda's knee, its top flat and free (a treasure will be placed on it later); 2 a rounded entrance arch, seen from inside the room, wide enough for a small red panda; 3 a wall niche holding three glass jars full of tiny glowing fireflies (warm amber dots inside the jars only); 4 a small heap of round, smooth gems in the colours of this world, with no sharp facets; 5 a festive hanging garland of little pennants and leaves, made in the materials of this world; 6 a flat carved wall relief showing a lantern surrounded by fireflies, in the stone or wood of this world.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cosy hidden treasure room painted only in the colours of this world: warm forest greens, honey wood, moss, cream. The only warm glow is the fireflies inside the jars.
DO NOT INCLUDE: coins, gold bars, weapons, skulls, face, eyes, sharp points, a treasure on the pedestal, red panda, text, letters, numbers, logo.
FINAL CHECK: six elements, the pedestal is empty, transparent background.
```

### 05 · ST12 — Salle au trésor du monde 2, Grottes de cristal · ☐ À FAIRE
- **Joindre, dans cet ordre :**
  1. `R-GROTTE__W02-01_terrain-grottes_6_v2.png` — le kit du monde : couleurs, matières et échelle
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** six éléments entiers sur une même ligne de sol (piédestal vide, arche, niche à bocaux, tas de gemmes, guirlande, bas-relief), dans la matière du monde ; le piédestal est vide (l'objet est posé par le jeu).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly SIX furniture and decoration elements of a small secret treasure room, side view, standing side by side on the same invisible ground line (the garland hangs from an invisible line at the top instead), each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the crystal-cave world (blue-grey rock with pale turquoise crystals): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 an EMPTY round pedestal, about as tall as a small red panda's knee, its top flat and free (a treasure will be placed on it later); 2 a rounded entrance arch, seen from inside the room, wide enough for a small red panda; 3 a wall niche holding three glass jars full of tiny glowing fireflies (warm amber dots inside the jars only); 4 a small heap of round, smooth gems in the colours of this world, with no sharp facets; 5 a festive hanging garland of little pennants and leaves, made in the materials of this world; 6 a flat carved wall relief showing a lantern surrounded by fireflies, in the stone or wood of this world.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cosy hidden treasure room painted only in the colours of this world: blue-grey rock, pale turquoise crystal, soft violet shadows. The only warm glow is the fireflies inside the jars.
DO NOT INCLUDE: coins, gold bars, weapons, skulls, face, eyes, sharp points, a treasure on the pedestal, red panda, text, letters, numbers, logo.
FINAL CHECK: six elements, the pedestal is empty, transparent background.
```

### 06 · ST13 — Salle au trésor du monde 3, Village perché · ☐ À FAIRE
- **Joindre, dans cet ordre :**
  1. `R-VILLAGE__W03-01-02_terrain-passerelles_12_v2.png` — le kit du monde : couleurs, matières et échelle
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** six éléments entiers sur une même ligne de sol (piédestal vide, arche, niche à bocaux, tas de gemmes, guirlande, bas-relief), dans la matière du monde ; le piédestal est vide (l'objet est posé par le jeu).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly SIX furniture and decoration elements of a small secret treasure room, side view, standing side by side on the same invisible ground line (the garland hangs from an invisible line at the top instead), each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the perched-village world (honey wooden planks, rope bridges, red-and-cream bunting): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 an EMPTY round pedestal, about as tall as a small red panda's knee, its top flat and free (a treasure will be placed on it later); 2 a rounded entrance arch, seen from inside the room, wide enough for a small red panda; 3 a wall niche holding three glass jars full of tiny glowing fireflies (warm amber dots inside the jars only); 4 a small heap of round, smooth gems in the colours of this world, with no sharp facets; 5 a festive hanging garland of little pennants and leaves, made in the materials of this world; 6 a flat carved wall relief showing a lantern surrounded by fireflies, in the stone or wood of this world.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cosy hidden treasure room painted only in the colours of this world: honey wood, brass, red-and-cream fabric. The only warm glow is the fireflies inside the jars.
DO NOT INCLUDE: coins, gold bars, weapons, skulls, face, eyes, sharp points, a treasure on the pedestal, red panda, text, letters, numbers, logo.
FINAL CHECK: six elements, the pedestal is empty, transparent background.
```

### 07 · ST14 — Salle au trésor du monde 4, Îles-nuages · ☐ À FAIRE
- **Joindre, dans cet ordre :**
  1. `R-NUAGES__W04-01_terrain-iles-nuages_6_v2_voile-coupe.png` — le kit du monde : couleurs, matières et échelle
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** six éléments entiers sur une même ligne de sol (piédestal vide, arche, niche à bocaux, tas de gemmes, guirlande, bas-relief), dans la matière du monde ; le piédestal est vide (l'objet est posé par le jeu).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly SIX furniture and decoration elements of a small secret treasure room, side view, standing side by side on the same invisible ground line (the garland hangs from an invisible line at the top instead), each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the cloud-island world (soft white cloud-stone, pale sky colours): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 an EMPTY round pedestal, about as tall as a small red panda's knee, its top flat and free (a treasure will be placed on it later); 2 a rounded entrance arch, seen from inside the room, wide enough for a small red panda; 3 a wall niche holding three glass jars full of tiny glowing fireflies (warm amber dots inside the jars only); 4 a small heap of round, smooth gems in the colours of this world, with no sharp facets; 5 a festive hanging garland of little pennants and leaves, made in the materials of this world; 6 a flat carved wall relief showing a lantern surrounded by fireflies, in the stone or wood of this world.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cosy hidden treasure room painted only in the colours of this world: white cloud-stone, pale sky blue, soft gold. The only warm glow is the fireflies inside the jars.
DO NOT INCLUDE: coins, gold bars, weapons, skulls, face, eyes, sharp points, a treasure on the pedestal, red panda, text, letters, numbers, logo.
FINAL CHECK: six elements, the pedestal is empty, transparent background.
```

### 08 · ST15 — Salle au trésor du monde 5, Marais lunaire · ☐ À FAIRE
- **Joindre, dans cet ordre :**
  1. `R-MARAIS__W05-01_terrain-marais-lunaire_6_v2.png` — le kit du monde : couleurs, matières et échelle
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** six éléments entiers sur une même ligne de sol (piédestal vide, arche, niche à bocaux, tas de gemmes, guirlande, bas-relief), dans la matière du monde ; le piédestal est vide (l'objet est posé par le jeu).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly SIX furniture and decoration elements of a small secret treasure room, side view, standing side by side on the same invisible ground line (the garland hangs from an invisible line at the top instead), each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the moonlit-marsh world (damp moss, blue-grey stone, silver moonlight tones): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 an EMPTY round pedestal, about as tall as a small red panda's knee, its top flat and free (a treasure will be placed on it later); 2 a rounded entrance arch, seen from inside the room, wide enough for a small red panda; 3 a wall niche holding three glass jars full of tiny glowing fireflies (warm amber dots inside the jars only); 4 a small heap of round, smooth gems in the colours of this world, with no sharp facets; 5 a festive hanging garland of little pennants and leaves, made in the materials of this world; 6 a flat carved wall relief showing a lantern surrounded by fireflies, in the stone or wood of this world.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cosy hidden treasure room painted only in the colours of this world: moss green, blue-grey stone, silver, pale moon blue. The only warm glow is the fireflies inside the jars.
DO NOT INCLUDE: coins, gold bars, weapons, skulls, face, eyes, sharp points, a treasure on the pedestal, red panda, text, letters, numbers, logo.
FINAL CHECK: six elements, the pedestal is empty, transparent background.
```

### 09 · ST16 — Salle au trésor du monde 6, Dunes chantantes · ☐ À FAIRE
- **Joindre, dans cet ordre :**
  1. `R-DUNES__W06-01_terrain-dunes-chantantes_6_v3.png` — le kit du monde : couleurs, matières et échelle
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** six éléments entiers sur une même ligne de sol (piédestal vide, arche, niche à bocaux, tas de gemmes, guirlande, bas-relief), dans la matière du monde ; le piédestal est vide (l'objet est posé par le jeu).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly SIX furniture and decoration elements of a small secret treasure room, side view, standing side by side on the same invisible ground line (the garland hangs from an invisible line at the top instead), each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the singing-dunes world (warm sandstone, cream sand, turquoise tiles): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 an EMPTY round pedestal, about as tall as a small red panda's knee, its top flat and free (a treasure will be placed on it later); 2 a rounded entrance arch, seen from inside the room, wide enough for a small red panda; 3 a wall niche holding three glass jars full of tiny glowing fireflies (warm amber dots inside the jars only); 4 a small heap of round, smooth gems in the colours of this world, with no sharp facets; 5 a festive hanging garland of little pennants and leaves, made in the materials of this world; 6 a flat carved wall relief showing a lantern surrounded by fireflies, in the stone or wood of this world.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cosy hidden treasure room painted only in the colours of this world: warm sandstone, cream sand, turquoise, brass. The only warm glow is the fireflies inside the jars.
DO NOT INCLUDE: coins, gold bars, weapons, skulls, face, eyes, sharp points, a treasure on the pedestal, red panda, text, letters, numbers, logo.
FINAL CHECK: six elements, the pedestal is empty, transparent background.
```

### 10 · ST17 — Salle au trésor du monde 7, Cimes de givre · ☐ À FAIRE
- **Joindre, dans cet ordre :**
  1. `R-GIVRE__W07-01_terrain-cimes-givre_6_v3.png` — le kit du monde : couleurs, matières et échelle
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** six éléments entiers sur une même ligne de sol (piédestal vide, arche, niche à bocaux, tas de gemmes, guirlande, bas-relief), dans la matière du monde ; le piédestal est vide (l'objet est posé par le jeu).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly SIX furniture and decoration elements of a small secret treasure room, side view, standing side by side on the same invisible ground line (the garland hangs from an invisible line at the top instead), each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the frosty-peaks world (pale blue ice, snow, grey rock): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 an EMPTY round pedestal, about as tall as a small red panda's knee, its top flat and free (a treasure will be placed on it later); 2 a rounded entrance arch, seen from inside the room, wide enough for a small red panda; 3 a wall niche holding three glass jars full of tiny glowing fireflies (warm amber dots inside the jars only); 4 a small heap of round, smooth gems in the colours of this world, with no sharp facets; 5 a festive hanging garland of little pennants and leaves, made in the materials of this world; 6 a flat carved wall relief showing a lantern surrounded by fireflies, in the stone or wood of this world.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cosy hidden treasure room painted only in the colours of this world: ice blue, snow white, grey rock, pale gold. The only warm glow is the fireflies inside the jars.
DO NOT INCLUDE: coins, gold bars, weapons, skulls, face, eyes, sharp points, a treasure on the pedestal, red panda, text, letters, numbers, logo.
FINAL CHECK: six elements, the pedestal is empty, transparent background.
```

### 11 · ST18 — Salle au trésor du monde 8, Lagune des coraux · ☐ À FAIRE
- **Joindre, dans cet ordre :**
  1. `R-CORAIL__W08-01_kit-corail_6_v3.png` — le kit du monde : couleurs, matières et échelle
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** six éléments entiers sur une même ligne de sol (piédestal vide, arche, niche à bocaux, tas de gemmes, guirlande, bas-relief), dans la matière du monde ; le piédestal est vide (l'objet est posé par le jeu).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly SIX furniture and decoration elements of a small secret treasure room, side view, standing side by side on the same invisible ground line (the garland hangs from an invisible line at the top instead), each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the coral-lagoon world (cream sand, porous soft coral-orange rock): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 an EMPTY round pedestal, about as tall as a small red panda's knee, its top flat and free (a treasure will be placed on it later); 2 a rounded entrance arch, seen from inside the room, wide enough for a small red panda; 3 a wall niche holding three glass jars full of tiny glowing fireflies (warm amber dots inside the jars only); 4 a small heap of round, smooth gems in the colours of this world, with no sharp facets; 5 a festive hanging garland of little pennants and leaves, made in the materials of this world; 6 a flat carved wall relief showing a lantern surrounded by fireflies, in the stone or wood of this world.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cosy hidden treasure room painted only in the colours of this world: soft coral orange, lagoon turquoise, cream sand; never pink, never salmon. The only warm glow is the fireflies inside the jars.
DO NOT INCLUDE: coins, gold bars, weapons, skulls, face, eyes, sharp points, a treasure on the pedestal, red panda, text, letters, numbers, logo.
FINAL CHECK: six elements, the pedestal is empty, transparent background.
```

### 12 · ST19 — Salle au trésor du monde 9, Forges endormies · ☐ À FAIRE
- **Joindre, dans cet ordre :**
  1. R-FORGE (le kit W09-01 validé, *n'existe pas encore*) — le kit du monde : couleurs, matières et échelle
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** six éléments entiers sur une même ligne de sol (piédestal vide, arche, niche à bocaux, tas de gemmes, guirlande, bas-relief), dans la matière du monde ; le piédestal est vide (l'objet est posé par le jeu).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly SIX furniture and decoration elements of a small secret treasure room, side view, standing side by side on the same invisible ground line (the garland hangs from an invisible line at the top instead), each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the sleeping-forges world (basalt, dark ember red, brass): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 an EMPTY round pedestal, about as tall as a small red panda's knee, its top flat and free (a treasure will be placed on it later); 2 a rounded entrance arch, seen from inside the room, wide enough for a small red panda; 3 a wall niche holding three glass jars full of tiny glowing fireflies (warm amber dots inside the jars only); 4 a small heap of round, smooth gems in the colours of this world, with no sharp facets; 5 a festive hanging garland of little pennants and leaves, made in the materials of this world; 6 a flat carved wall relief showing a lantern surrounded by fireflies, in the stone or wood of this world.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cosy hidden treasure room painted only in the colours of this world: basalt, dark ember red, brass. The only warm glow is the fireflies inside the jars.
DO NOT INCLUDE: coins, gold bars, weapons, skulls, face, eyes, sharp points, a treasure on the pedestal, red panda, text, letters, numbers, logo.
FINAL CHECK: six elements, the pedestal is empty, transparent background.
```

### 13 · ST20 — Salle au trésor du monde 10, Sanctuaire des lanternes perdues · ☐ À FAIRE
- **Joindre, dans cet ordre :**
  1. R-SANCTUAIRE (le kit W10-01 validé, *n'existe pas encore*) — le kit du monde : couleurs, matières et échelle
- **Format à choisir avant d'envoyer :** paysage 16:9
- **Au tri, vérifier :** six éléments entiers sur une même ligne de sol (piédestal vide, arche, niche à bocaux, tas de gemmes, guirlande, bas-relief), dans la matière du monde ; le piédestal est vide (l'objet est posé par le jeu).

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: landscape 16:9. Exactly SIX furniture and decoration elements of a small secret treasure room, side view, standing side by side on the same invisible ground line (the garland hangs from an invisible line at the top instead), each one whole. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 is the validated terrain kit of the lost-lantern sanctuary world (ivory stone, pale gold, night blue): use only its soft 3D rendering, its materials and its colours; do not copy its pieces.
SUBJECT: 1 an EMPTY round pedestal, about as tall as a small red panda's knee, its top flat and free (a treasure will be placed on it later); 2 a rounded entrance arch, seen from inside the room, wide enough for a small red panda; 3 a wall niche holding three glass jars full of tiny glowing fireflies (warm amber dots inside the jars only); 4 a small heap of round, smooth gems in the colours of this world, with no sharp facets; 5 a festive hanging garland of little pennants and leaves, made in the materials of this world; 6 a flat carved wall relief showing a lantern surrounded by fireflies, in the stone or wood of this world.
STYLE AND COLOURS: soft 3D rendering, light from the top left, a cosy hidden treasure room painted only in the colours of this world: ivory, pale gold, night blue. The only warm glow is the fireflies inside the jars.
DO NOT INCLUDE: coins, gold bars, weapons, skulls, face, eyes, sharp points, a treasure on the pedestal, red panda, text, letters, numbers, logo.
FINAL CHECK: six elements, the pedestal is empty, transparent background.
```

---

# Partie B — Le lapin, second personnage du mode duo

**Le principe (guide § 8.7) :** un second joueur joue le lapin de REF07 à côté du panda. Le lapin a les mêmes gestes que le panda : chaque animation du panda en jeu (`jeu/public/assets/characters/panda/`, 21 planches) a son équivalent ci-dessous, demandé avec la planche validée du panda pour la même animation comme modèle des poses et de la disposition. Le détail du mode (même écran, commandes du second joueur, caméra) se décidera à la mise en jeu.

**Toujours joindre, dans cet ordre :** 1. `R-LAPIN__REF07_lapin_profils.png` (le personnage : à recopier fidèlement) ; 2. la planche du panda indiquée (poses, nombre d'images et disposition seulement ; ne pas recopier le panda).

**Au tri, pour chaque planche :** même nombre d'images que la planche du panda, profil strict tourné vers la droite (comme le panda), même hauteur de lapin d'une image à l'autre, mêmes vêtements que REF07 (cape verte à losanges jaunes et bord doré, fermoir doré à pierre turquoise, sangle et ceinture de cuir à boucle dorée, feuille pendue à la ceinture, bottes de cuir à feuilles jaunes), aucune facette « low-poly », bouche fermée ou petit sourire fermé.

### 14 · LA01 — Lapin, course (8 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL01_course_8_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 8 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: a full running cycle, eight phases, ears bouncing slightly.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 8 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 15 · LA02 — Lapin, attente (6 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL02_attente_6_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 6 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: standing idle and breathing calmly, one blink, ears moving gently.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 6 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 16 · LA03 — Lapin, marche (8 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL03_marche_8_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 8 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: a calm walking cycle, eight phases.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 8 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 17 · LA04 — Lapin, démarrage et freinage (6 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL04_demarrage-freinage_6_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 6 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: three images of starting to run, then three images of braking to a stop, leaning back.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 6 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 18 · LA05 — Lapin, saut (8 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL05_saut_8_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 8 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: a jump: crouch, take-off, rising, top of the jump, falling, ears trailing.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 8 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 19 · LA06 — Lapin, réception (4 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL06_reception_4_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 4 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: landing from a jump: touching down, knees bent, then standing up again.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 4 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 20 · LA07 — Lapin, accroupi (4 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL07_accroupi_4_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 4 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: crouching down low, ears folded back along the body, then holding the low pose.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 4 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 21 · LA08 — Lapin, glissade (6 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL08_glissade_6_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 6 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: a quick low slide along the ground, body stretched forward, ears flat.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 6 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 22 · LA09 — Lapin, plané (6 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL09_plane_6_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 6 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: gliding through the air, the cape spread open like small wings, ears out like a parachute.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 6 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 23 · LA10 — Lapin, grimper (6 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL10_grimper_6_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 6 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: climbing a vine, seen from behind three-quarters like the attached sheet.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 6 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 24 · LA11 — Lapin, lanterne (6 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL12_lanterne_6_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 6 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: raising a small lantern and sending a light pulse (draw the lantern unlit; the game adds the light).
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 6 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 25 · LA12 — Lapin, interaction (4 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL13_interaction_4_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 4 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: reaching forward with one paw to pull a lever or open something.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 4 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 26 · LA13 — Lapin, choc (4 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL15_choc_4_v2-profil_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 4 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: being bumped: surprised, pushed back a little, then recovering, never hurt-looking.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 4 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 27 · LA14 — Lapin, réapparition (4 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL17_reapparition_4_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 4 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: reappearing at a checkpoint: curled up small, unfolding, standing ready.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 4 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 28 · LA15 — Lapin, victoire (8 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL18_victoire_8_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 8 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: a happy victory: ready, paw raised, joyful jump, landing with a closed smile.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 8 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 29 · LA16 — Lapin, ouverture de coffre (6 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL19_ouverture-coffre_6_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 6 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: kneeling and opening a chest lid with both paws (do not draw the chest).
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 6 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 30 · LA17 — Lapin, porté par le vent (6 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL21_porte-par-le-vent_6_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 6 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: carried upward by a rising current of air, cape and ears floating up.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 6 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 31 · LA18 — Lapin, lève la lanterne (6 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL22_leve-lanterne_6_v3_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 6 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: lifting a lantern high above the head with both paws, looking up (lantern unlit).
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 6 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 32 · LA19 — Lapin, célébration (8 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL23_celebration_8_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 8 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: an exceptional celebration: spinning, jumping, ears flying, closed happy smile.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 8 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 33 · LA20 — Lapin, pousser (6 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL25_pousser_6_v2_caisse-a-separer_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 6 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: pushing something heavy forward with both paws, leaning in (do not draw the crate).
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 6 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 34 · LA21 — Lapin, roulade (6 images) · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png` ; 2. `references/01-animations-panda/PL26_roulade_6_v2_src.png`
- **Format à choisir avant d'envoyer :** le même que la planche du panda jointe

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: the same format and the same layout as Image 2: exactly 6 drawings of the same character, in the same order and the same positions. Between two neighbouring drawings there is a clear empty gap of at least 3 % of the image width, and nothing ever overlaps the next drawing: draw each drawing a little smaller if needed. Leave a margin of at least 5 % of the image size on every side (left, right, top and bottom): nothing touches any edge. REAL transparent background (real alpha channel): never a white, grey or coloured background, never a drawn checkerboard. The space between and around the drawings is 100 % transparent: no haze, no mist, no pale band, no halo, no cast shadow, no specks; each drawing has a clean, crisp outline.
ATTACHED IMAGES: Image 1 shows the character to draw, the second playable character of my game: copy EXACTLY his design, colours, outfit, proportions and soft plush rendering. Image 2 shows the red panda hero doing the same animation: use it only for the poses, the number of drawings and the layout; never draw the panda.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, in strict side view facing right, the same height in every drawing: rolling into a tight ball, ears wrapped around the body, the whole ball turning like a wheel; LIGHT AND SHADING NEVER TURN.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, rounded volumes, light from the top left. No flat planes, no facets, no low-poly look anywhere.
DO NOT INCLUDE: red panda, ground, shadow, motion lines, dust, sparkles, glow, open mouth, teeth, text, letters, numbers, logo.
FINAL CHECK: 6 drawings, the rabbit identical to Image 1 in each one, strict side view, transparent background.
```

### 35 · LA22 — Lapin, portrait · ☐ À FAIRE
- **Joindre :** 1. `R-LAPIN__REF07_lapin_profils.png`
- **Format à choisir avant d'envoyer :** carré 1:1
- **Sert à :** l'écran de choix des joueurs du mode duo et les fenêtres.

```text
STRICT GAME ASSET. This is a production sprite sheet for an original 2D platformer game, not an illustration. Follow the format, the layout, the count and the colours below exactly, and add nothing that is not listed. Each attached image has one role, stated below: use it for that role only; never copy its content, its layout or its background.

FORMAT: square 1:1. ONE portrait of the character, head and shoulders, three-quarter view, centred, with a margin of at least 5 % on every side. REAL transparent background (real alpha channel), never a drawn checkerboard.
ATTACHED IMAGES: Image 1 shows the character: copy EXACTLY his design, colours, outfit and soft plush rendering.
SUBJECT: a small anthropomorphic cream rabbit with very long ears (soft pink inside), a green cape with yellow diamond patterns and a golden edge, a golden clasp with a turquoise stone, a leather strap and belt with a golden buckle, a little leaf hanging from the belt, dark brown paws and small leather boots decorated with yellow leaves, smiling gently with a closed mouth, friendly and brave.
STYLE AND COLOURS: soft stylized 3D plush figurine with fine visible fur, light from the top left. No facets, no low-poly look.
DO NOT INCLUDE: background, frame, text, letters, numbers, logo, open mouth, teeth.
FINAL CHECK: one portrait, transparent background.
```
