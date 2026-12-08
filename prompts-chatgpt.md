# Panda aventurier — Prompts de génération d'images (phases 2 à 5)

**Version 1.8 — 8 décembre 2026** · Compagnon du `GUIDE-COMPLET-panda-aventurier.md` (v2.38). v1.8 : deuxième tri de la phase 3 (§ 12.10 du guide, 31 images) : décor des grottes complet, décor du village perché complet, Éclatillon validé ; trois nouvelles références (R-VILLAGE, R-VILLAGE-FOND, R-CARTE) ; nouveaux prompts § 3.6 (cartes des mondes 2 et 3, voile de portail) ; trois leçons ajoutées · v1.7 : nouveau prompt O26, herse du rempart, pour remplacer la porte O14 du niveau 2 (§ 2.4) · v1.6 : icône d'application A03 validée, avec sa silhouette blanche pour les notifications (§ 12.9 du guide) · v1.5 : premier tri de la phase 3 (§ 12.8 du guide, 11 images des grottes de cristal) : terrain, plateformes, cristaux, portail et trois couches de parallaxe validés ; deux nouvelles références R-GROTTE et R-GROTTE-FOND ; prompts restants des grottes renforcés · v1.4 : § 2.11, treize prompts pour habiller toute l'interface (fenêtres, boutons, curseurs, barres, logo-titre) · v1.3 : la phase 2 est entièrement générée (tri du § 12.7 du guide : I02, I04, I06, I07, I08, A04, A19 image 2) · v1.2 : dossier `prompts-reference/` avec les 17 images à joindre, A12 + A14 validés, A19 corrigé (le panda ne porte la lanterne qu'à la dernière image), carte C06 retenue · v1.1 : statuts de la phase 2 mis à jour après le tri de 95 images (détail au § 12.6 du guide). Ce fichier ne contient que ce qu'il faut pour générer les images : les règles, puis un prompt complet par planche.

---

## 1. Consignes pour le générateur (ChatGPT ou autre)

> Tu génères les images d'un jeu de plateforme 2D original, « Panda aventurier » : un petit panda roux en peluche explore des mondes féeriques pour rallumer des lanternes.
> 1. **Une seule image par demande.** Suis le prompt demandé mot pour mot, sans le mélanger avec un autre.
> 2. Les **images de référence** jointes servent au style (matières, couleurs, rendu, échelle) : ne recopie ni leur contenu, ni leur composition, ni leur fond. Si une référence annoncée n'est pas jointe, demande-la avant de générer.
> 3. **Fond** : vraie transparence (canal alpha). Ne dessine jamais un damier gris et blanc pour imiter la transparence. Exception : les effets lumineux sont demandés sur fond noir uni.
> 4. **Jamais** de texte, de chiffres, de logo, de filigrane, d'ombre portée, de traits de vitesse, ni d'élément rappelant Mario, Sonic ou un autre jeu existant (champignon rouge à pois blancs, bloc « ? », tuyau vert, pièce dorée, anneau, étoile d'invincibilité, gant blanc).
> 5. Pour une planche d'animation : même taille, même ligne de sol invisible et même position dans chaque case, cases bien séparées, rien de coupé.

## 2. Mode d'emploi

- Joindre les images listées sous **Joindre**, dans l'ordre indiqué : les prompts parlent de « la première » et de « la seconde » image jointe. Toutes ces images sont dans le dossier `prompts-reference/`, nommées par leur code (§ 3).
- Déposer les résultats dans `last-assets/` (ou `new-planches/`) ; ils sont vérifiés, renommés et rangés dans `references/`, puis le statut est coché ici et dans le guide.
- **Statuts** : ☐ à faire · ◐ généré, en attente de tri · ☑ validé.
- Sur un site autre que ChatGPT (OpenArt, Lumina…), traduire le prompt en anglais : ces sites le suivent mieux.

### Leçons apprises (ne pas répéter les erreurs)

- **Effets lumineux** (étincelles, lueurs, ondes) : fond **noir uni** ; la conversion en transparence se fait au tri.
- **Faux damier** : si un site en dessine un malgré tout, garder l'image si le sujet est opaque (détourable) ; la régénérer si c'est un effet semi-transparent.
- **Rotation** (boule qui roule, roue, toupie) : décrire la position d'un repère sur un cadran d'horloge à chaque image (« image 1 : à 3 heures, image 2 : à 4 h 30… »).
- **Pentes et raccords de terrain** : ne pas les générer, ils sont fabriqués à partir du kit TL01.
- **Morceaux répétables** (haie, liane, rail) : demander un seul long élément régulier, que l'on découpe ensuite, plutôt que des morceaux séparés.
- **Décors de grotte** : sans consigne, le générateur ajoute des lanternes allumées, des champignons dorés et des lianes vertes. Écrire « aucune lanterne, aucune lueur ambre, aucune plante verte » dans chaque prompt de décor des grottes.
- **Kit validé = nouvelle référence** : dès que le terrain d'un monde est validé, le joindre à toutes les planches suivantes de ce monde (R-GROTTE pour les grottes) ; le style tient beaucoup mieux qu'avec une description.
- **Village perché** : sans consigne, le générateur peint des toits bleus et des bannières violettes (neuf images écartées au tri du § 12.10). Écrire « toits de bardeaux cuivre, fanions pêche unis, aucun violet, aucun bleu vif » dans chaque prompt du village, et joindre R-VILLAGE.
- **Parallaxe** : une couche par image, rien d'autre. Un panorama complet (ciel, arbres et sol fondus) ou une couche percée de trous transparents ne se découpe pas : la refuser et redemander la couche seule.
- **Kit de terrain** : demander aussi les **deux extrémités** et le **dessous** ; sans eux, les blocs finissent en coupe nette dans le jeu.
- **Couleurs réservées** : le **rose** est la vigueur (lotus) ; le **violet-pourpre** signale un danger ; l'**ambre** est la lumière (lucioles, lanterne). Ne pas les utiliser ailleurs.

## 3. Références communes

**Toutes les images à joindre sont réunies dans le dossier `prompts-reference/`** (22 fichiers, à côté de ce document). Chaque fichier commence par son code : il suffit de chercher le code indiqué sous **Joindre**. Ce sont des copies ; les originaux restent dans `references/`.

| Code | Fichier dans `prompts-reference/` | À joindre pour | Original (dans `references/`) |
|---|---|---|---|
| R-PANDA | `R-PANDA__REF01_M09_profils_droite_gauche.png` | Tout ce qui montre le panda | `00-reference-officielle/REF01_M09_profils_droite_gauche.png` |
| R-PROFIL | `R-PROFIL__REF06_profil-strict_course.png` | Animations du panda (profil strict) | `00-reference-officielle/REF06_profil-strict_course.png` |
| R-SOL | `R-SOL__TL01_terrain-W01_6_v2_voile-faible.png` | Terrain de la forêt, échelle d'une tuile | `02-objets-decors-ui/TL01_terrain-W01_6_v2_voile-faible.png` |
| R-FINE | `R-FINE__TL02_plateformes-fines_6_v2.png` | Plateformes de bois | `02-objets-decors-ui/TL02_plateformes-fines_6_v2.png` |
| R-BOIS | `R-BOIS__O05_balise-checkpoint_9_v2.png` | Objets en bois sculpté et bronze | `02-objets-decors-ui/O05_balise-checkpoint_9_v2.png` |
| R-DECOR | `R-DECOR__DEC-W01_elements-feeriques_21_v2_a.png` | Décors de la forêt | `02-objets-decors-ui/DEC-W01_elements-feeriques_21_v2_a.png` |
| R-TRONCS | `R-TRONCS__W01-13_couche4-mid-near_v2.png` | Arbres, fonds de la forêt | `02-objets-decors-ui/W01-13_couche4-mid-near_v2.png` |
| R-UI | `R-UI__UI01-UI02_boutons-menu_12_v2.png` | Interface | `02-objets-decors-ui/UI01-UI02_boutons-menu_12_v2.png` |
| R-ICONE | `R-ICONE__UI17_controles-tactiles_21_v2.png` | Icônes et symboles | `02-objets-decors-ui/UI17_controles-tactiles_21_v2.png` |
| R-FX | `R-FX__FX01-FX10_collecte-luciole-balise_12_v2_fond-noir.png` | Effets lumineux | `02-objets-decors-ui/FX01-FX10_collecte-luciole-balise_12_v2_fond-noir.png` |
| R-ENNEMI-1 | `R-ENNEMI-1__EN02_escargot-mousse_8_v2_signes-a-retirer.png` | Ennemis (première image de R-ENNEMI) ; concept de Sylvandre | `06-ennemis/EN02_escargot-mousse_8_v2_signes-a-retirer.png` |
| R-ENNEMI-2 | `R-ENNEMI-2__EN03_papillon-crepusculaire_10_v2.png` | Ennemis (seconde image de R-ENNEMI) | `06-ennemis/EN03_papillon-crepusculaire_10_v2.png` |
| R-ILLU | `R-ILLU__A05_chargement_16x9_v2.png` | Illustrations plein écran | `05-illustrations/A05_chargement_16x9_v2.png` |
| R-SYLVANDRE | `R-SYLVANDRE__G01_sylvandre_concept_v2.png` | Planches G01-B à G01-J, et modèle pour les concepts des autres gardiens | `06-ennemis/G01_sylvandre_concept_v2.png` |
| R-POSES-PL13 | `R-POSES-PL13__PL13_interaction_6_src.png` | PL13 seulement (ordre des poses) | `01-animations-panda/PL13_interaction_6_src.png` |
| R-CRISTAL | `R-CRISTAL__O06-W02_portails-decors-cristal_v2_vue-plongeante.png` | Couleurs des grottes de cristal (phase 3) | `02-objets-decors-ui/O06-W02_portails-decors-cristal_v2_vue-plongeante.png` |
| R-PORTAIL | `R-PORTAIL__O06_portail-cadre_v2.png` | Portails des mondes W02 et W03 (phase 3) | `02-objets-decors-ui/O06_portail-cadre_v2.png` |
| R-GROTTE | `R-GROTTE__W02-01_terrain-grottes_6_v2.png` | Tout ce qui reste à générer pour les grottes de cristal : matières, couleurs, échelle | `02-objets-decors-ui/W02-01_terrain-grottes_6_v2.png` |
| R-GROTTE-FOND | `R-GROTTE-FOND__W02-13_couche2-far_v2.png` | Fonds des grottes : couche 3 de la parallaxe, arène de Prismal | `02-objets-decors-ui/W02-13_couche2-far_v2.png` |
| R-VILLAGE | `R-VILLAGE__W03-01-02_terrain-passerelles_12_v2.png` | Tout ce qui reste à générer pour le village perché : bois miel, laiton, cordages, échelle | `02-objets-decors-ui/W03-01-02_terrain-passerelles_12_v2.png` |
| R-VILLAGE-FOND | `R-VILLAGE-FOND__W03-13_couche3-mid-far_v2.png` | Ambiance et couleurs du village : carte du monde 3 | `02-objets-decors-ui/W03-13_couche3-mid-far_v2.png` |
| R-CARTE | `R-CARTE__C06_carte-foret_16x9_v2.png` | Cartes des mondes 2 et 3 : même vue, même sentier à dix emplacements | `02-objets-decors-ui/C06_carte-foret_16x9_v2.png` |

**R-ENNEMI** désigne les deux images R-ENNEMI-1 puis R-ENNEMI-2, dans cet ordre.

---

# Phase 2 — Campagne de la forêt des lucioles (W01)

> **État au 8 décembre 2026 :** toute la phase 2 est validée (guide § 12.6 et § 12.7). Seule réserve : l'icône « classement » d'I06 et le trophée « réussites » portent une étoile, interdite ; à refaire seulement si on les utilise, en demandant « un trophée à feuille, sans étoile ».

Ordre conseillé : Sylvandre (concept) → arbres et plateformes → coffre et caisse → Branchotin → plateformes mobiles → reste du décor → objets et mécanismes → panda → effets → interface et carte → Sylvandre (planches B à J).

## 2.1 Gardien Sylvandre

### G01-A — Sylvandre, concept · ☑
**Résultat (tri du 8 déc. 2026) :** `06-ennemis/G01_sylvandre_concept_v2.png`
**Joindre :** R-PANDA, puis R-ENNEMI-1
```text
La première image jointe montre le héros de mon jeu de plateforme 2D, un petit panda roux en peluche ; la seconde montre un ennemi escargot de mousse. Sers-t'en uniquement comme références d'échelle et de rendu 3D doux, peluche et feutré, avec une lumière venant du haut à gauche ; ne dessine ni le panda ni l'escargot, et ignore leur fond. Crée le gardien de la forêt des lucioles, Sylvandre : un grand esprit de la forêt majestueux, environ trois fois plus haut que le panda roux, fait de bois vivant, de fougères et de mousse, avec des bois de cerf en branches feuillues, un cœur d'ambre terne et éteint au milieu de la poitrine, et deux petits yeux lumineux comme des lucioles. Désorienté et triste plutôt que méchant, doux et lisible. Montre trois vues côte à côte à la même échelle, posées sur la même ligne de sol invisible : de face, de profil strict tourné vers la droite, et de trois quarts. Aucune lueur ni effet lumineux dessiné hors de son corps. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### G01-B à G01-J — Sylvandre, animations · ☑
**Résultat (tri du 8 déc. 2026) :** `06-ennemis/G01-B_… à G01-J_…` — la planche de concept à joindre est `06-ennemis/G01_sylvandre_concept_v2.png`
**Joindre :** R-SYLVANDRE (la planche de concept validée). Une planche par ligne : remplacer `[PLANCHE]` par le texte de la ligne.

| Planche | `[PLANCHE]` | Statut |
|---|---|---|
| B | 6 images d'attente qui respire, debout, les fougères qui ondulent doucement | ☑ |
| C | 8 images de marche lente et lourde vers la droite | ☑ |
| D | 4 images d'avertissement clair avant une attaque : il se cabre, lève ses bois-branches, ses racines se tendent | ☑ |
| E | 6 images d'attaque de phase 1 : il frappe le sol devant lui avec une racine | ☑ |
| F | 6 images d'attaque de phase 2 : il balaie l'air horizontalement avec un long bras-branche | ☑ |
| G | 6 images d'attaque de phase 3 : il secoue ses bois et des feuilles et des graines tombent autour | ☑ |
| H | 4 images de récupération : à genoux, essoufflé, vulnérable | ☑ |
| I | 6 images d'apaisement : son cœur d'ambre se rallume lentement et il se redresse paisiblement | ☑ |
| J | 1 grand portrait amical et souriant, tête et épaules, son cœur d'ambre brillant chaleureusement (remplacer « Vu strictement de profil… grille régulière » par « Vue de face ») | ☑ |

```text
L'image jointe est le concept de Sylvandre, le gardien de mon jeu de plateforme 2D. Garde exactement ce personnage, ses proportions, ses couleurs et son rendu peluche feutré. Vu strictement de profil, tourné vers la droite, même taille et même ligne de sol invisible dans chaque case, grille régulière : [PLANCHE]. Majestueux, désorienté plutôt que méchant, lisible. Aucune lueur ni effet dessiné hors de son corps. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

## 2.2 Décor de la forêt

### W01-03 — Arbres · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/W01-03_arbres_6_v2.png`
**Joindre :** R-TRONCS
```text
L'image jointe montre une couche de décor de la forêt des lucioles de mon jeu de plateforme 2D, avec de grands troncs moussus. Sers-t'en uniquement comme référence de style pour l'écorce, la mousse, les couleurs et le rendu 3D doux et peint ; ne recopie ni sa composition ni son fond. Crée six arbres de décor isolés, vus strictement de profil, tous posés sur la même ligne de sol invisible : un chêne large à couronne ronde, un arbre haut et élancé, un arbre aux feuilles ambre doré, un vieil arbre noueux aux racines tordues, et deux grands troncs nus sans couronne (à placer comme des colonnes). Chaque arbre est entier avec ses racines, et mesure trois à six fois la hauteur d'un petit panda roux. Pas de lucioles, pas de lanternes, pas de lueur. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W01-02 — Plateformes de terre et branches · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/W01-02_plateformes-terre-branches_6_v2.png`
**Joindre :** R-SOL
```text
L'image jointe est le kit de terrain de mon jeu de plateforme 2D, vu strictement de profil : une herbe feuillue vert vif sur une terre brun-rouge avec des cailloux et des racines. Garde exactement cette matière et ces couleurs ; ne recopie ni sa composition ni le léger voile de son fond. Crée six plateformes flottantes vues strictement de profil, chacune avec un dessus herbeux parfaitement plat et des racines qui pendent en dessous : une petite (deux tuiles de large), une moyenne (trois tuiles), une grande (cinq tuiles), une grosse branche d'arbre horizontale couverte de mousse, une souche au dessus plat, et un morceau d'écorce posé sur deux racines. Toutes à la même échelle que le terrain joint. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W01-04 — Végétation basse · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/W01-04_vegetation-basse_10_v2.png`
**Joindre :** R-DECOR
```text
L'image jointe montre des décors de la forêt des lucioles de mon jeu de plateforme 2D. Sers-t'en uniquement comme référence de style (rendu 3D doux, couleurs, matières) ; ne recopie pas ses éléments et ignore son fond. Crée dix éléments de végétation basse décorative, vus de profil, tous posés sur la même ligne de sol invisible : deux buissons ronds, deux fougères, deux touffes d'herbe haute, deux massifs de petites fleurs dorées, une fleur bleue isolée, une touffe de trèfles. Inoffensifs : aucune épine, aucune couleur violette ni rose. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W01-05 — Champignons décoratifs · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/W01-05_champignons_5_v2.png`
**Joindre :** R-DECOR
```text
L'image jointe montre des décors de la forêt des lucioles de mon jeu de plateforme 2D. Sers-t'en uniquement comme référence de style ; ne recopie pas ses éléments et ignore son fond. Crée cinq groupes de champignons décoratifs, vus de profil, posés sur la même ligne de sol invisible, de tailles différentes (de très petits à hauts comme un genou de panda). Chapeaux lisses crème, beige et ambre pâle, sans aucun point ni tache, pieds courts. Ils ne doivent ressembler ni à des champignons de pouvoir ni à des plateformes. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W01-09 — Ruisseau et passerelles · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/W01-09_ruisseau-passerelles_8_v2.png`
**Joindre :** R-SOL, puis R-FINE
```text
La première image jointe montre le terrain de mon jeu de plateforme 2D, la seconde ses plateformes de bois fines, vus strictement de profil. Sers-t'en comme références de style et d'échelle ; ne recopie ni leur composition ni leur fond. Crée huit éléments pour traverser un ruisseau, vus strictement de profil, à la même échelle : une pierre plate de gué, trois pierres alignées, un rondin couché, une passerelle de planches en trois morceaux (bord gauche, milieu répétable dont les bords se raccordent, bord droit), une berge gauche et une berge droite en terre herbeuse qui descendent vers l'eau. Dessus plats pour marcher. Pas d'eau dessinée. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W01-11 — Ruines · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/W01-11_ruines_6_v2.png`
**Joindre :** R-DECOR
```text
L'image jointe montre des décors de la forêt des lucioles de mon jeu de plateforme 2D. Sers-t'en uniquement comme référence de style ; ne recopie pas ses éléments et ignore son fond. Crée six éléments de ruines anciennes, vus strictement de profil, posés sur la même ligne de sol invisible : un pilier gravé d'une feuille, un pilier brisé, une arche partielle, un bloc gravé de spirales, une stèle avec une rune en forme de lanterne, un muret moussu. Pierre grise chaude, mousse verte, runes ambre éteintes (non lumineuses). Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W01-15 — Arène de Sylvandre (fond) · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/W01-15_arene-sylvandre_fond_16x9_v2.png`
**Joindre :** R-ILLU
```text
L'image jointe est une illustration de la forêt des lucioles de mon jeu de plateforme 2D. Sers-t'en comme référence de style et de couleurs (rendu peint doux, lumière dorée), sans recopier sa composition ni le personnage. Crée le décor de fond de l'arène du sanctuaire de Sylvandre, au format paysage 16:9 : une clairière circulaire entourée de racines géantes et d'arbres anciens, trois emplacements de balises visibles au loin, lumière dorée filtrée entre les feuilles. Aucun sol jouable au premier plan, aucun personnage, aucun gardien. Contraste et saturation un peu réduits pour que les plateformes posées devant restent lisibles. Pas de texte, pas de logo.
```

## 2.3 Terrain

### TL04 — Bords de vide · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/TL04_bords-de-vide_6_v2.png`
**Joindre :** R-SOL
```text
L'image jointe est le kit de terrain de mon jeu de plateforme 2D, vu strictement de profil. Garde exactement cette matière (herbe feuillue, terre brun-rouge, racines) ; ne recopie ni sa composition ni son fond. Crée six éléments à poser au bord d'un précipice pour signaler clairement la fin du sol, vus strictement de profil, à la même échelle : herbe qui pend dans le vide, racines qui dépassent du bord, pierres de bord, petites fleurs de rebord, et deux versions (gauche et droite) d'une corniche de terre qui s'arrête net. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### TL05 — Eau · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/TL05_eau_8_v2.png`
**Joindre :** R-SOL
```text
L'image jointe est le terrain de mon jeu de plateforme 2D, vu strictement de profil. Sers-t'en comme référence de style et d'échelle (une tuile). Crée des éléments d'eau de ruisseau vus strictement de profil : une surface d'eau en bande horizontale dont les bords gauche et droit se raccordent sans couture, en 4 images de petites vagues qui ondulent en boucle ; une bande d'eau profonde répétable, bleu-vert translucide ; une petite cascade en trois morceaux (haut, milieu répétable en hauteur, bas avec un peu d'écume). Eau douce et claire, reflets discrets. Vrai fond transparent (canal alpha), pas de damier dessiné, pas de texte, pas de logo.
```

### TL07 — Dalles lumineuses · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/TL07_dalles-lumineuses_3_v2.png`
**Joindre :** R-BOIS
```text
L'image jointe montre un objet de mon jeu de plateforme 2D ; reprends uniquement la couleur ambre de sa flamme et le rendu 3D doux. Ne recopie pas l'objet et ignore son fond. Crée une dalle de pierre grise de la taille d'une tuile, gravée d'une feuille, vue strictement de profil avec son dessus plat, en trois états sur une ligne, au même endroit dans chaque case : éteinte (gravure grise), allumée (la gravure brille d'une lumière ambre dans la pierre), en train de s'éteindre (lueur faible). La lumière reste dans la gravure, sans halo autour. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### TL08 — Brume des précipices · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/TL08_brume_3-calques_v2.png`
**Joindre :** R-TRONCS
```text
L'image jointe montre un fond de la forêt de mon jeu de plateforme 2D ; reprends uniquement ses couleurs et son ambiance. Crée trois couches de brume au format paysage très allongé, pour le fond des précipices : une brume bleu-vert sombre qui s'épaissit vers le bas et devient transparente vers le haut, des volutes douces, de la plus claire à la plus dense. Les bords gauche et droit de chaque couche se raccordent sans couture pour être répétés horizontalement. Rien de solide, aucun objet. Vrai fond transparent (canal alpha), pas de damier dessiné, pas de texte, pas de logo.
```

### TL09 — Passage secret · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/TL09_passage-secret_3_v2.png`
**Joindre :** R-SOL
```text
L'image jointe est le kit de terrain de mon jeu de plateforme 2D, vu strictement de profil. Garde exactement cette matière. Crée un mur de terre et de racines de deux tuiles de haut, vu strictement de profil, en trois états sur une ligne, au même endroit : normal (il doit paraître identique au terrain joint) ; indice (les mêmes racines légèrement brillantes d'une lueur ambre très discrète) ; ouvert (un passage sombre et arrondi s'est creusé au milieu, les racines écartées). Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

## 2.4 Objets et mécanismes

### O07 — Coffre · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/O07_coffre_9_v2.png`
**Joindre :** R-BOIS
```text
L'image jointe montre la balise de checkpoint de mon jeu de plateforme 2D, en bois sculpté et bronze. Sers-t'en uniquement comme référence de style pour le bois, le bronze, les touches dorées et le rendu 3D doux ; ne dessine ni le poteau ni la lanterne, et ignore son fond. Crée un coffre au trésor en bois sculpté, aux coins de bronze, avec un emblème de feuille en bronze sur la face avant, vu de profil avec un léger aperçu de la face, à la même taille dans chaque case. Ligne 1 : le coffre fermé, puis 6 images du couvercle qui s'ouvre, de fermé à grand ouvert. Ligne 2 : le coffre ouvert rempli d'une douce lumière dorée avec de petits fragments lumineux, puis le même coffre ouvert et vide. Grille régulière, le coffre au même endroit dans chaque case. Pas de rayons ni de lueur hors du coffre, pas de pièces. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### O25 — Caisse runique · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/O25_caisse-runique_3_v2.png`
**Joindre :** R-BOIS, puis R-SOL
```text
La première image jointe montre un objet en bois sculpté et bronze de mon jeu de plateforme 2D ; la seconde montre ses tuiles de sol. Sers-toi de la première uniquement comme référence de style pour le bois, le bronze et le rendu 3D doux, et de la seconde uniquement pour l'échelle : la caisse doit être exactement aussi haute que l'épaisseur d'une tuile de sol. Ne recopie ni leur contenu ni leur fond. Crée une caisse en bois carrée que l'on peut pousser, avec des plaques de bronze aux coins et une rune violette lumineuse en forme de losange sur sa face, vue strictement de profil. Trois versions sur une ligne, la caisse à la même taille et au même endroit : normale (rune doucement allumée), en train d'être poussée (caisse très légèrement penchée vers l'avant), posée sur une plaque de pression (rune vivement allumée). Pas de lueur hors de la rune, pas de traits de mouvement. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### O08 — Sceau de lumière · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/O08_sceau-lumiere_3_v2.png`
**Joindre :** R-BOIS
```text
L'image jointe montre un objet en bois sculpté et bronze de mon jeu de plateforme 2D ; sers-t'en uniquement comme référence de style et pour la couleur ambre de sa lumière. Ignore son fond. Crée un disque de pierre gravé d'une spirale et d'une feuille, posé verticalement sur un petit socle, vu de face, en trois états sur une ligne, à la même taille : inactif (pierre grise, gravure éteinte), actif (la gravure brille d'ambre dans la pierre), verrouillé (le disque gris entouré d'une chaîne de lianes vertes nouées). Pas de halo autour. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### O09 — Relais de lanterne · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/O09_relais-lanterne_3-mondes_9_v2.png` — les versions W02 et W03 sont déjà sur la planche
**Joindre :** R-BOIS
```text
L'image jointe montre la balise de mon jeu de plateforme 2D, en bois sculpté et bronze ; sers-t'en comme référence de style et pour la couleur ambre de sa lumière, sans recopier l'objet, et ignore son fond. Crée un petit pilier relais, à peu près de la hauteur d'un panda, vu strictement de profil, avec un symbole de lanterne gravé dans sa partie haute. Ligne 1, version forêt (bois et mousse) en trois états : éteint, en charge (le symbole s'allume à moitié), actif (le symbole brille). Ligne 2 : la même chose en version cristal (pierre indigo et cristal turquoise). Ligne 3 : la même chose en version bois et laiton (bois miel, engrenages de laiton). Lumière contenue dans le symbole, sans halo. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### O10 — Prisme résonant · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/O10_prisme-resonant_6_v2.png`
**Joindre :** R-BOIS
```text
L'image jointe montre un objet de mon jeu de plateforme 2D ; sers-t'en uniquement comme référence de rendu 3D doux et de matière pour le socle, et ignore son fond. Crée un prisme de cristal turquoise et lilas posé sur un socle de pierre sculptée, vu strictement de profil, au même endroit dans chaque case, sur une ligne de 6 images : éteint (cristal terne), 4 images d'activation (une lumière turquoise monte du socle et remplit le cristal), actif (cristal lumineux de l'intérieur). Lumière contenue dans le cristal, sans rayons ni halo. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### O11 + O12 — Levier et plaque de pression · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/O11-O12_levier-plaque_5_v2.png`
**Joindre :** R-BOIS
```text
L'image jointe montre un objet en bois sculpté et bronze de mon jeu de plateforme 2D ; sers-t'en uniquement comme référence de style, et ignore son fond. Crée, vus strictement de profil, à la même échelle : ligne 1, un levier de bois à pommeau de bronze sur un socle de pierre, en trois états au même endroit (penché à gauche, à la verticale, penché à droite) ; ligne 2, une plaque de pression en pierre gravée d'une feuille, encastrée au ras du sol, en deux états (au repos, légèrement dépassante ; enfoncée, au ras du sol avec la feuille qui brille d'ambre). Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### O13 — Poulie et corde · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/O13_poulie-corde_5_v2.png`
**Joindre :** R-BOIS
```text
L'image jointe montre un objet en bois et bronze de mon jeu de plateforme 2D ; sers-t'en uniquement comme référence de style, et ignore son fond. Crée une poulie de bois cerclée de bronze vue de face, en 4 images de rotation sur une ligne : une encoche marquée sur la roue se trouve à midi, 3 heures, 6 heures puis 9 heures. Ajoute séparément un long segment de corde vertical, régulier, dont le haut et le bas se raccordent pour être répété en hauteur. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### O14 — Porte enchantée · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/O14_porte-enchantee_8_v2.png`
**Joindre :** R-BOIS
```text
L'image jointe montre un objet en bois sculpté et bronze de mon jeu de plateforme 2D ; sers-t'en uniquement comme référence de style, et ignore son fond. Crée une porte de bois cintrée à ferrures de bronze, avec une feuille gravée au centre, encastrée dans un cadre de pierre moussue, environ deux fois la hauteur d'un panda, vue de face. Une ligne de 8 images au même endroit : fermée, 6 images d'ouverture (les deux battants s'ouvrent vers l'intérieur), ouverte sur un passage sombre. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### O26 — Herse du rempart · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/O26_herse-rempart_2_v2.png` — conforme du premier coup, dans le jeu depuis la 0.8.0.
**Pourquoi :** la porte O14, dessinée de face, se lisait comme une entrée où l'on s'enfonce, alors qu'elle barre un passage que le panda traverse de gauche à droite. Une herse se lit tout de suite comme « passage barré », et le jeu la fait monter dans le plafond quand on actionne le levier.
**Joindre :** R-BOIS
```text
L'image jointe montre un objet en bois sculpté et bronze de mon jeu de plateforme 2D ; sers-t'en uniquement comme référence de style (matières, couleurs, rendu), et ignore son fond. Crée une herse qui barre un passage : une grille étroite et haute, vue de face, deux fois plus haute que large, environ deux fois la hauteur d'un panda. Elle est faite de quatre gros barreaux verticaux en bois sombre, aux extrémités basses taillées en pointe et coiffées de bronze, tenus par deux traverses horizontales en bois à ferrures de bronze rivetées. Du lierre et un peu de mousse s'enroulent sur les traverses. Au centre, à la croisée des barreaux, un médaillon rond de pierre gravé d'une feuille. Entre les barreaux, on voit à travers : ces espaces sont entièrement transparents. Aucun cadre, aucun mur, aucune arche, aucun sol autour : seulement la grille, le haut coupé net et droit comme si elle sortait du plafond. Dessine deux exemplaires côte à côte, rigoureusement identiques et de même taille, bien séparés : à gauche, la feuille du médaillon est éteinte, gris pierre ; à droite, la feuille du médaillon brille d'une lumière ambre chaude avec un léger halo. Image au format paysage. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo, pas d'étoile.
```
**À vérifier au retour :** les deux herses ont la même taille et la même forme (seul le médaillon change) ; les vides entre les barreaux sont vraiment transparents ; rien autour (ni arche ni mur) ; le haut est droit ; pas de violet (réservé au danger).

### O17 + O18 — Panneaux et indices de secret · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/O17-O18_panneaux-indices-secret_10_v2.png`
**Joindre :** R-BOIS
```text
L'image jointe montre un objet en bois sculpté et bronze de mon jeu de plateforme 2D ; sers-t'en uniquement comme référence de style, et ignore son fond. Ligne 1 : un panneau de bois en forme de flèche planté sur un piquet, sans aucun texte, en quatre orientations (vers la droite, la gauche, le haut, le bas). Ligne 2 : trois petits symboles gravés dans la pierre, discrets et gris (une spirale, une feuille, un œil), puis les mêmes trois symboles révélés, brillant d'une lumière ambre dans la pierre. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

## 2.5 Plateformes mobiles et pièges

### P01 + P02 — Plateformes mobiles · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/P01-P02_plateformes-mobiles_7_v2.png`
**Joindre :** R-FINE
```text
L'image jointe montre les plateformes fines en bois de mon jeu de plateforme 2D, faites de bois moussu et de branches tressées, vues strictement de profil. Garde exactement cette matière, cette épaisseur et ce rendu ; ne recopie ni sa composition ni son fond. Crée les pièces de plateformes mobiles, toutes vues strictement de profil à la même échelle. Ligne 1, plateforme mobile horizontale : une extrémité gauche, un morceau du milieu dont les bords gauche et droit se raccordent sans couture pour être répété, une extrémité droite, et un rail de guidage fin en bois à ferrures de bronze, séparé. Ligne 2, plateforme mobile verticale : une courte plateforme suspendue du même bois tenue par deux cordes, un poteau de guidage vertical en bois séparé, et une poulie en bronze séparée. Chaque pièce isolée et entière. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### P03 — Plateforme fragile · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/P03_plateforme-fragile_6_v2.png`
**Joindre :** R-FINE
```text
L'image jointe montre les plateformes fines en bois de mon jeu de plateforme 2D, vues strictement de profil. Sers-t'en comme référence de style pour le bois, la mousse et le rendu 3D doux ; ne recopie ni sa composition ni son fond. Crée une plateforme fragile faite d'une épaisse plaque de vieille écorce avec un peu de mousse dessus, vue strictement de profil, à la même taille et au même endroit dans chaque case, sur une ligne de 6 images : intacte ; nettement fissurée avec des fentes visibles ; puis 4 images où elle se brise en quelques morceaux d'écorce qui tombent et s'écartent vers le bas. Pas de nuages de poussière, pas de traits de mouvement. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### P04 — Plateforme lumineuse · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/P04_plateforme-lumineuse_10_v2_transparent.png`
**Joindre :** R-BOIS, puis R-FINE
```text
La première image jointe montre la lanterne de checkpoint de mon jeu de plateforme 2D : reprends uniquement la couleur ambre de sa flamme. La seconde montre ses plateformes fines : reprends uniquement leur taille et leur épaisseur. Ne recopie ni leur contenu ni leur fond. Crée une plateforme faite de lumière ambre solide, une dalle plate aux extrémités doucement arrondies avec un léger motif de feuille à l'intérieur, vue strictement de profil, à la même taille et au même endroit dans chaque case. Ligne 1 : inactive (seulement un fin contour ambre en pointillés, vide à l'intérieur), puis 4 images où elle se matérialise (le contour se remplit de lumière depuis le centre vers les bords), puis complètement active (dalle ambre pleine et lumineuse). Ligne 2 : 4 images où elle s'éteint jusqu'à revenir au contour en pointillés. Sur un fond noir uni parfait, sans aucun dégradé. Pas de lueur qui s'étale loin autour de la dalle, pas de texte, pas de logo.
```

### P06 — Tronc oscillant · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/P06_tronc-oscillant_6_v2.png`
**Joindre :** R-FINE
```text
L'image jointe montre les plateformes en bois de mon jeu de plateforme 2D, vues strictement de profil ; sers-t'en comme référence de matière et de rendu, sans recopier sa composition, et ignore son fond. Crée, en éléments séparés et vus strictement de profil : un gros rondin horizontal moussu au dessus plat (plateforme suspendue, environ trois tuiles de long), deux cordes verticales régulières qui se répètent en hauteur, deux attaches de corde en bronze à fixer sur le rondin, et une branche-support horizontale où les cordes sont accrochées. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

## 2.6 Ennemi

### EN04 — Branchotin · ☑
**Résultat (tri du 8 déc. 2026) :** `06-ennemis/EN04_branchotin_avertissement-marche_10_v2.png`
**Joindre :** R-ENNEMI (les deux images, dans l'ordre)
```text
Les deux images jointes montrent des ennemis de mon jeu de plateforme 2D : un escargot de mousse et un papillon crépusculaire. Sers-t'en uniquement comme référence de style : même rendu feutré et peluche, mêmes grands yeux expressifs, même lumière venant du haut à gauche, même allure mignonne mais à éviter. Ne dessine ni l'escargot ni le papillon, et ignore leur fond. Crée un nouvel ennemi, le Branchotin : un petit esprit de la forêt fait de brindilles et de feuilles mortes, un corps rond de brindilles tressées, de fines pattes en brindilles, une petite couronne de feuilles sèches, et deux yeux d'un vert doux et lumineux. Vu strictement de profil, tourné vers la droite, même taille et même ligne de sol invisible dans chaque case. Ligne 1 : 4 images de l'avertissement, un frémissement de feuilles : les feuilles bruissent et se soulèvent, le corps tremble, les yeux se plissent. Ligne 2 : 6 images de marche rapide vers la droite sur ses pattes de brindilles. Grille régulière de 6 colonnes sur 2 lignes, la ligne 1 utilisant les 4 premières cases. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de traits de mouvement, pas de symboles, pas de texte, pas de logo.
```

### ENV — Animaux décoratifs de la forêt · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/ENV_animaux-decoratifs_12_v2.png`
**Joindre :** R-DECOR
```text
L'image jointe montre des décors de la forêt de mon jeu de plateforme 2D ; sers-t'en uniquement comme référence de style, et ignore son fond. Crée de petits animaux décoratifs et inoffensifs, vus de profil, qui ne doivent jamais ressembler à des ennemis : ligne 1, 4 images de vol d'un petit oiseau brun et crème ; ligne 2, 4 images de vol d'un papillon blanc et jaune pâle (sans violet ni orange) ; ligne 3, 4 images d'un écureuil roux assis qui grignote. Petits yeux simples et paisibles, couleurs douces. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

## 2.7 Panda

> Pour tous les prompts du panda, joindre **R-PANDA puis R-PROFIL**.

### PL19 — Ouverture de coffre · ☑
**Résultat (tri du 8 déc. 2026) :** `01-animations-panda/PL19_ouverture-coffre_6_v2_src.png`
```text
Les deux images jointes montrent le héros de mon jeu de plateforme 2D, un petit panda roux en peluche. Reprends STRICTEMENT ce personnage : mêmes couleurs (pelage orange cuivré doux, pas fluo), mêmes proportions, lunettes d'aviateur relevées sur le front, foulard vert mousse, tunique crème, ceinture et sacoche de cuir brun avec UNE SEULE petite lanterne dorée accrochée à la sacoche, grande queue annelée rouille et crème ; même rendu 3D peluche doux. Vue de profil strict tournée vers la droite, même échelle, pieds sur la même ligne de sol invisible. Grille de 3 colonnes sur 2 lignes, 6 poses : il s'accroupit devant un objet invisible, ses mains soulèvent un couvercle invisible, il s'émerveille, ses mains prennent un objet invisible, il le lève au-dessus de sa tête, il sourit. Ne dessine pas de coffre ni d'objet. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas d'effet, pas de texte, pas de logo.
```

### PL23 — Célébration exceptionnelle · ☑
**Résultat (tri du 8 déc. 2026) :** `01-animations-panda/PL23_celebration_8_v2_src.png` — lanterne non visible sur les poses 2, 3 et 5 ; à régénérer seulement si cela gêne en jeu
```text
Les deux images jointes montrent le héros de mon jeu de plateforme 2D, un petit panda roux en peluche. Reprends STRICTEMENT ce personnage : mêmes couleurs, mêmes proportions, mêmes accessoires, UNE SEULE lanterne dorée accrochée à la sacoche, même rendu 3D peluche doux. Vue de profil strict tournée vers la droite, même échelle, ligne de sol invisible commune. Grille de 4 colonnes sur 2 lignes, 8 poses : élan, saut vrillé de joie dans les airs, atterrissage, petite danse sur place (deux poses), il décroche la lanterne et la lève à bout de bras, il la raccroche, clin d'œil final. Sans confettis, sans étincelles, sans texte. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de logo.
```

### PL13 — Interaction (version v2) · ☑
**Résultat (tri du 8 déc. 2026) :** `01-animations-panda/PL13_interaction_4_v2_src.png`
**Joindre en plus :** R-POSES-PL13 (troisième image, pour l'ordre des poses)
```text
Les deux premières images jointes montrent le héros de mon jeu de plateforme 2D, un petit panda roux en peluche ; reprends STRICTEMENT ce personnage, ses couleurs exactes (pelage orange cuivré doux, pas fluo), ses proportions, ses accessoires (UNE SEULE lanterne à la sacoche) et son rendu 3D peluche doux. De la troisième image, reprends uniquement l'ordre et les attitudes des poses ; ses couleurs sont trop vives. Vue de profil strict tournée vers la droite, même échelle, pieds sur la même ligne. Grille de 2 colonnes sur 2 lignes, 4 poses : regard vers l'avant, patte tendue vers l'avant à hauteur de poitrine, patte qui actionne quelque chose d'invisible, retour au repos. Pas de levier ni d'objet dessiné, pas de marque ni de symbole. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

## 2.8 Effets visuels

> Pour tous les effets, joindre **R-FX** et garder le **fond noir uni** : la conversion en transparence se fait au tri.

### FX05 + FX08 — Plané et glissade · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/FX05-FX08_plane-glissade_8_v2_transparent.png`
```text
L'image jointe montre des effets lumineux de mon jeu de plateforme 2D sur fond noir. Sers-t'en comme référence de style (rendu doux, petites feuilles), sans recopier ses images. Sur un fond noir uni parfait, sans aucun dégradé. Ligne 1 : 4 images d'une brise de plané, de petites feuilles vertes et des filets d'air clairs et courbes qui filent vers la gauche, comme laissés derrière un personnage qui plane vers la droite. Ligne 2 : 4 images de poussière rasante beige qui jaillit au ras du sol vers l'arrière, comme sous un personnage qui glisse vers la droite. Grille régulière de 4 colonnes sur 2 lignes, effet au même endroit dans chaque case. Aucun personnage, aucun sol dessiné, pas de texte, pas de logo.
```

### FX11 + FX12 — Portail et secret révélé · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/FX11-FX12_portail-secret_14_v2_transparent.png`
```text
L'image jointe montre des effets lumineux de mon jeu de plateforme 2D sur fond noir. Sers-t'en comme référence de style et de couleurs (or, ambre, crème), sans recopier ses images. Sur un fond noir uni parfait, sans aucun dégradé. Ligne 1 : 8 images d'une transition de portail, une spirale de lumière ambre qui tourne en s'élargissant jusqu'à remplir la case, puis se dissipe en petites étincelles. Ligne 2 : 6 images d'une révélation de secret, une petite spirale de poussière dorée qui monte et s'ouvre, puis s'éteint. Effet centré au même endroit dans chaque case. Pas de flash, pas de cercle plein, pas de texte, pas de logo.
```

### FX13 — Débris · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/FX13_debris_18_v2_transparent.png`
```text
Sur un fond noir uni parfait, sans aucun dégradé, pour un jeu de plateforme 2D au rendu 3D doux et peint. Trois lignes de six petits fragments isolés, bien séparés : ligne 1, éclats de bois et d'écorce ; ligne 2, éclats de pierre grise ; ligne 3, éclats de cristal turquoise et lilas. Formes et tailles variées, chacun entier et net. Pas de poussière, pas d'effet, pas de texte, pas de logo.
```

### FX14 + FX15 — Apaisement et restauration du gardien · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/FX14-FX15_apaisement-restauration_14_v2_transparent.png`
```text
L'image jointe montre des effets lumineux de mon jeu de plateforme 2D sur fond noir. Sers-t'en comme référence de style et de couleurs, sans recopier ses images. Sur un fond noir uni parfait, sans aucun dégradé. Ligne 1 : 6 images d'apaisement, de petites feuilles vertes et de petits cœurs de lumière crème qui montent doucement et s'effacent. Ligne 2 : 8 images de restauration, une lumière ambre douce qui remonte en spirale du bas vers le haut, s'intensifie un peu puis se dissipe, sans éblouir. Effet centré au même endroit dans chaque case. Pas de flash, pas de rayons, pas de texte, pas de logo.
```

### FX16 + FX17 + FX29 — Victoire, coffre, ennemi à l'abri · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/FX16-FX17-FX29_victoire-coffre-abri_16_v2_transparent.png`
```text
L'image jointe montre des effets lumineux de mon jeu de plateforme 2D sur fond noir. Sers-t'en comme référence de style, sans recopier ses images. Sur un fond noir uni parfait, sans aucun dégradé. Ligne 1 : six formes de confettis de victoire, isolées, en feuilles et pétales de couleurs douces (vert, or, crème, bleu pâle), sans rose ni violet. Ligne 2 : 6 images d'éclats dorés qui s'échappent vers le haut d'un point au bas de la case, comme d'un coffre qu'on ouvre. Ligne 3 : 4 images d'un petit nuage de feuilles vertes avec une goutte de surprise bleu pâle, qui apparaît puis se dissipe. Pas d'étoiles, pas de symbole de choc, pas de texte, pas de logo.
```

## 2.9 Interface, icônes et carte

> Pour l'interface, joindre **R-UI** (et **R-ICONE** pour les icônes).

### UI11 + UI20 — Pouvoirs et distinctions · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/UI11-UI20_pouvoir-distinctions_9_v2.png`
```text
L'image jointe montre les boutons de mon jeu de plateforme 2D mobile : bois miel cerclé de bronze, touches dorées, rendu 3D doux. Sers-t'en comme référence de style, sans recopier son contenu, et ignore son fond. Ligne 1 : un indicateur de pouvoir rond avec une lanterne dorée en relief, en trois états (verrouillé : grisé avec un petit cadenas de bronze ; prêt : lumineux ; en recharge : à moitié grisé). Ligne 2 : trois distinctions de niveau, chacune en version pleine (dorée) et vide (contour gris) : un petit drapeau de fin de niveau, trois fragments de lumière groupés, une médaille de défi à feuille. Vu de face. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de chiffres, pas de logo.
```

### I01 à I12 — Icônes · ☑ (12 familles ; une planche par famille)
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/I01_…`, `I03_…`, `I05_…`, `I09_…_detoure`, `I10_…`, `I11_…`, `I12_…`. Tri du § 12.7 : `I02_modes_5_v2.png`, `I04_progression_missions-carte_2_v2.png`, `I06_social_5_v2_etoile-du-classement-a-retirer.png`, `I07_pouvoirs_6_v2.png`, `I08_reglages-son_2_v2.png`, `I08_theme-accessibilite-reglages_3_v2_illustre.png`.
**Joindre :** R-ICONE. Remplacer `[ICÔNES]` par la liste de la ligne.

| Famille | `[ICÔNES]` | Statut |
|---|---|---|
| I01 Navigation | accueil, aventure, retour, pause, jouer, reprendre, quitter | ☑ |
| I02 Modes | rejeu, défi quotidien, ami, mode zen, chronomètre | ☑ |
| I03 Boutique | boutique, garde-robe, inventaire, traînées | ☑ |
| I04 Progression | missions, réussites, récompenses, collection, carte | ☑ (missions et carte ajoutées ; trophée « réussites » à refaire sans étoile si on l'utilise) |
| I05 Statistiques | distance, durée, fragments, lucioles, niveaux | ☑ |
| I06 Social | classement, partage, code, copie, défi entre amis | ☑ sauf « classement » (étoile sur le podium) |
| I07 Pouvoirs | lanterne, plané, résonance de cristal, lien, aurore, lune | ☑ |
| I08 Réglages | son, musique, langue, thème, graphisme, accessibilité, manette | ☑ (thème et accessibilité en style illustré) |
| I09 Données | sauvegarde, export, import, cloud, hors ligne | ☑ |
| I10 Contrôles | directions, saut, interaction, lumière | ☑ |
| I11 Biomes | feuille de forêt, cristal, maison perchée, nuage, croissant de lune | ☑ |
| I12 Aide | aide, information, installation, notification, téléchargement | ☑ |

```text
L'image jointe montre les boutons tactiles de mon jeu de plateforme 2D mobile, avec des symboles dorés en relief. Sers-t'en comme référence de style pour les symboles (simples, arrondis, dorés en relief), sans recopier les boutons, et ignore son fond. Crée une planche d'icônes, chacune sur une petite pastille ronde en bois miel cerclée de bronze, avec un symbole simple ambre doré en relief, toutes à la même taille, alignées en grille régulière : [ICÔNES]. Symboles très lisibles même à 48 pixels, sans aucun texte, lettre ni chiffre. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de logo.
```

### C01 + C03 — Emblèmes et pastilles de niveau · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/C01-C03_emblemes-pastilles_10_v2.png`
```text
L'image jointe montre les boutons de mon jeu de plateforme 2D mobile ; sers-t'en comme référence de style (bois miel, bronze, or, rendu 3D doux), sans recopier son contenu, et ignore son fond. Ligne 1 : cinq emblèmes de mondes sur blason de bois et bronze : une feuille de forêt, un cristal, une maison perchée, un nuage, un croissant de lune. Ligne 2 : une pastille de niveau ronde pour la carte, en cinq états : verrouillée (grise avec un petit cadenas), disponible (bois clair), terminée (bois avec une feuille dorée), sélectionnée (liseré ambre lumineux), niveau de gardien (plus grande, couronnée de feuilles). Vu de face. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de chiffres, pas de logo.
```

### C06 — Carte de la forêt · ☑
**Résultat (tri du 8 déc. 2026) :** `02-objets-decors-ui/C06_carte-foret_16x9_v2.png` (version retenue)
**Joindre :** R-ILLU
```text
L'image jointe est une illustration de la forêt des lucioles de mon jeu de plateforme 2D ; sers-t'en comme référence de style et de couleurs, sans recopier sa composition ni le personnage. Crée une carte illustrée de la forêt des lucioles vue de haut, en style peint doux, format paysage 16:9 : un sentier sinueux qui traverse la forêt de gauche à droite, dix clairières vides le long du sentier pour y poser les niveaux, le dixième emplacement étant un sanctuaire de racines géantes. Aucun numéro, aucun texte, aucun personnage. Pas de logo.
```

## 2.10 Illustrations

> Joindre **R-PANDA puis R-ILLU**. La vue trois quarts est autorisée pour les illustrations.

### A04 — Écran d'accueil · ☑
**Résultat (tri du 8 déc. 2026, § 12.7) :** `05-illustrations/A04_accueil_16x9_v2.png` (dans le jeu, sur l'écran de chargement) et `A04_accueil_9x16_v2.png`
```text
La première image jointe montre le héros de mon jeu, un petit panda roux en peluche : reprends STRICTEMENT ce personnage (couleurs, proportions, accessoires, UNE SEULE lanterne). La seconde est une illustration du jeu : reprends son style peint et ses couleurs. Crée l'illustration de l'écran d'accueil, format paysage 16:9 : le panda debout sur une grosse racine au bord de la forêt des lucioles au crépuscule, sa lanterne levée à bout de bras, des lucioles autour de lui ; un grand espace de ciel libre en haut pour poser le logo. Vue trois quarts autorisée. Pas de texte, pas de logo.
```

### A12 + A14 — Réussite et reprise · ☑
**Résultat (tri du 8 déc. 2026) :** `05-illustrations/A12-A14_reussite-reprise_2_v2.png`
```text
La première image jointe montre le héros de mon jeu, un petit panda roux en peluche : reprends STRICTEMENT ce personnage (couleurs, proportions, accessoires, UNE SEULE lanterne). La seconde est une illustration du jeu : reprends son rendu. Crée deux illustrations séparées du panda seul, en pied, vue trois quarts face : à gauche, victorieux, un bras levé, grand sourire ; à droite, en train de se relever d'une chute avec un sourire encourageant. Vrai fond transparent (canal alpha), pas de damier dessiné, pas de décor, pas d'ombre, pas de texte, pas de logo.
```

### A19 — Introduction narrative (4 images) · ☑ (une image par demande)
**Résultat (tri du 8 déc. 2026) :** `05-illustrations/A19-1_…`, `A19-3_…`, `A19-4_…`. L'image 2 générée (`A19-2_…_lanterne-deja-a-la-sacoche.png`) montre le panda avec une lanterne à la sacoche, alors qu'il ne la trouve qu'à l'image 3 : le prompt est corrigé ci-dessous.

**Règle de l'histoire :** le panda n'a **pas de lanterne** avant l'image 3 ; il ne la porte à la sacoche qu'à l'image 4.

Remplacer `[SCÈNE]` successivement par :
1. ☑ le monde illuminé : la forêt pleine de grandes lanternes allumées et de lucioles, paisible, sans aucun personnage ;
2. ☑ (`A19-2_…_v3.png`) les lanternes suspendues aux arbres s'éteignent une à une, les lucioles s'enfuient au loin en traînées dorées, la forêt devient bleue et sombre ; **aucun personnage dans l'image** ;
3. ☑ le panda, **sans lanterne à sa sacoche**, découvre dans le creux d'une racine une petite lanterne encore allumée ;
4. ☑ le panda, la lanterne allumée accrochée à la sacoche, part sur le sentier vers une lumière lointaine, vu de dos trois quarts.

```text
La première image jointe montre le héros de mon jeu, un petit panda roux en peluche : reprends STRICTEMENT ce personnage s'il apparaît dans la scène (pelage orange cuivré doux, pas rouge vif), mais ne dessine sa lanterne que si la scène le dit. La seconde est une illustration du jeu : reprends son style peint et ses couleurs. Crée une illustration d'introduction au format paysage 16:9 : [SCÈNE]. Ambiance de conte doux, lumière chaude. Pas de texte, pas de logo.
```

---

## 2.11 Habillage complet de l'interface

> **But :** que chaque écran (accueil, carte, pause, résultats, réglages, introduction) soit habillé d'images, et plus de simples rectangles dessinés par le code.
> **Joindre R-UI à chaque demande** (et **R-ICONE** en seconde image quand c'est indiqué). Une planche par demande.
> **Règles propres à l'interface :** matières bois miel, bronze et or ; lumière ambre ; fonds de fenêtre vert sapin sombre. Pas de rose (vigueur), pas de violet (danger), pas de bleu. Aucune étoile, aucun cœur, aucune pièce. Aucun texte : le jeu écrit lui-même les mots (16 langues).
> **Pièces étirables (« 9-slice ») :** les ornements ne sont que dans les coins ; entre les coins, les bords sont droits et unis ; le centre est uni, sans dégradé ni motif. C'est ce qui permet d'étirer la pièce à toutes les tailles.

**Déjà validé, à ne pas refaire :** boutons bois UI01 et UI02, cadres parchemin UI03, bandeaux verts UI04, lotus UI07, compteurs UI08, anneau UI10, pouvoir UI11, contrôles tactiles UI17, distinctions UI20, icônes I01 à I12, pastilles de carte C01 et C03.

| Code | Contenu | Où dans le jeu | Statut |
|---|---|---|---|
| UI21 | Fenêtres sombres étirables | pause, résultats, réglages, carte | ☐ |
| UI22 | Frontons et plaques de titre | haut des fenêtres, titre du monde sur la carte | ☐ |
| UI23 | Bouton vedette « Jouer » | accueil, carte, « Niveau suivant » | ☐ |
| UI24 | Curseurs, interrupteurs, cases | réglages | ☐ |
| UI25 | Barre de progression | chargement | ☐ |
| UI26 | Touches de clavier et bulle d'action | aide en jeu, tableau des touches | ☐ |
| UI27 | Bandeau de récit et bulle de dialogue | introduction, panneaux, pierres-indices | ☐ |
| UI28 | Jauge du gardien | combat de Sylvandre | ☐ |
| UI29 | Ornements et séparateurs | toutes les fenêtres | ☐ |
| UI30 | Emblème de réussite et rosette de record | résultats | ☐ |
| UI31 | Luciole d'attente (animation) | chargements courts | ☐ |
| I13 | Icônes de fenêtre | fermer, valider, précédent, suivant, plus, moins, tourner l'écran | ☐ |
| A02 | Logo-titre « Red Panda & the Lost Lanterns » | accueil, chargement | ☐ |

### UI21 — Fenêtres sombres étirables · ☐
```text
L'image jointe montre les boutons de mon jeu de plateforme 2D mobile : bois miel cerclé de bronze, touches dorées, rendu 3D doux et lumineux. Reprends exactement ces matières et ce rendu, sans recopier son contenu, et ignore son fond. Crée trois cadres de fenêtre de jeu, du plus petit au plus grand (carré, rectangle moyen, grand rectangle paysage) : bordure épaisse en bois miel sculpté, doublée d'un fin liseré de bronze doré, coins arrondis ornés chacun d'une petite feuille dorée en relief ; intérieur rempli d'un vert sapin sombre parfaitement uni, mat, sans dégradé, sans motif et sans reflet. Les ornements sont uniquement dans les quatre coins : entre les coins, les bords sont parfaitement droits et unis, pour que le cadre puisse être étiré. Vu de face. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre portée, pas de texte, pas de chiffres, pas de logo.
```

### UI22 — Frontons et plaques de titre · ☐
```text
L'image jointe montre les boutons de mon jeu de plateforme 2D mobile : bois miel cerclé de bronze, touches dorées, rendu 3D doux et lumineux. Reprends exactement ces matières et ce rendu, sans recopier son contenu, et ignore son fond. Ligne 1 : trois frontons décoratifs à poser au sommet d'une fenêtre, symétriques : une petite lanterne dorée allumée entourée de deux rameaux de feuilles ; une feuille dorée seule entre deux volutes de bois ; un rameau de feuilles avec deux lucioles ambre. Ligne 2 : trois plaques de titre vides en bois miel cerclé de bronze, de largeurs croissantes, suspendues par deux petites lianes, bords droits et centre uni pour pouvoir y écrire un titre. Vu de face. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre portée, pas de texte, pas de chiffres, pas de logo.
```

### UI23 — Bouton vedette · ☐
```text
L'image jointe montre les boutons de mon jeu de plateforme 2D mobile : bois miel cerclé de bronze, touches dorées, rendu 3D doux et lumineux. Reprends exactement ces matières et ce rendu, sans recopier son contenu, et ignore son fond. Crée un grand bouton vedette, plus précieux que les boutons de l'image jointe : forme de pilule large, surface or ambré lumineuse légèrement bombée, cerclage de bronze sculpté, une petite feuille dorée à chaque extrémité, centre uni et vide pour y écrire un mot. Quatre états alignés sur une ligne, même taille : normal ; pressé (enfoncé, plus sombre) ; sélectionné (halo ambre lumineux tout autour) ; désactivé (gris pierre, sans éclat). Les ornements sont aux extrémités seulement : le milieu du bouton est droit et uni, pour pouvoir l'étirer. Vu de face. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre portée, pas de texte, pas de chiffres, pas de logo.
```

### UI24 — Curseurs, interrupteurs et cases · ☐
```text
L'image jointe montre les boutons de mon jeu de plateforme 2D mobile : bois miel cerclé de bronze, touches dorées, rendu 3D doux et lumineux. Reprends exactement ces matières et ce rendu, sans recopier son contenu, et ignore son fond. Crée les pièces de réglage d'un menu, bien séparées. Ligne 1 : une longue rainure de curseur vide en bois sombre cerclée de bronze, extrémités arrondies, milieu droit et uni ; dessous, la même rainure remplie de lumière ambre. Ligne 2 : une poignée de curseur ronde en bronze doré avec une petite feuille en relief, en deux états (normal, pressée). Ligne 3 : un interrupteur à glissière en bois et bronze, en deux états (éteint : pastille à gauche, fond sombre ; allumé : pastille à droite, fond ambre lumineux). Ligne 4 : une case à cocher carrée arrondie vide, la même cochée d'une feuille dorée ; un bouton d'option rond vide, le même avec un point ambre lumineux. Vu de face. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre portée, pas de texte, pas de chiffres, pas de logo.
```

### UI25 — Barre de progression · ☐
```text
L'image jointe montre les boutons de mon jeu de plateforme 2D mobile : bois miel cerclé de bronze, touches dorées, rendu 3D doux et lumineux. Reprends exactement ces matières et ce rendu, sans recopier son contenu, et ignore son fond. Crée une barre de progression de chargement en trois pièces séparées, l'une sous l'autre : 1) une longue rainure vide en bois sombre cerclée de bronze, extrémités arrondies, milieu droit et uni ; 2) son remplissage seul, un long ruban de lumière ambre dorée aux extrémités arrondies, de la même longueur ; 3) deux petites lanternes de bronze à poser au bout de la barre, de même taille : l'une éteinte, l'autre allumée d'une lumière ambre. Vu de face. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre portée, pas de texte, pas de chiffres, pas de logo.
```

### UI26 — Touches de clavier et bulle d'action · ☐
```text
L'image jointe montre les boutons de mon jeu de plateforme 2D mobile : bois miel cerclé de bronze, touches dorées, rendu 3D doux et lumineux. Reprends exactement ces matières et ce rendu, sans recopier son contenu, et ignore son fond. Ligne 1 : trois touches de clavier vides en bois clair cerclé de bronze, légèrement bombées, vues de face : une touche carrée, une touche large (deux fois plus large), une touche très longue (barre d'espace) ; centre uni pour y écrire une lettre. Ligne 2 : les trois mêmes touches enfoncées, plus sombres. Ligne 3 : une bulle d'action vide en bois miel cerclée de bronze, forme de pilule avec une petite pointe vers le bas au milieu, bords droits et centre uni ; et la même bulle avec un liseré ambre lumineux. Vu de face. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre portée, pas de texte, pas de chiffres, pas de logo.
```

### UI27 — Bandeau de récit et bulle de dialogue · ☐
```text
L'image jointe montre les boutons de mon jeu de plateforme 2D mobile : bois miel cerclé de bronze, touches dorées, rendu 3D doux et lumineux. Reprends exactement ces matières et ce rendu, sans recopier son contenu, et ignore son fond. Ligne 1 : un long bandeau de récit vide pour raconter une histoire : parchemin crème déroulé à l'horizontale, enroulé sur deux baguettes de bois miel à embouts de bronze à gauche et à droite, bord haut et bord bas droits, centre uni. Ligne 2 : deux bulles de dialogue vides en parchemin crème bordé d'un fin liseré de bronze, coins arrondis : l'une avec une petite pointe en bas à gauche, l'autre avec une petite pointe en bas à droite ; bords droits et centre uni. Aucune écriture, aucun symbole sur le parchemin. Vu de face. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre portée, pas de texte, pas de chiffres, pas de logo.
```

### UI28 — Jauge du gardien · ☐
```text
L'image jointe montre les boutons de mon jeu de plateforme 2D mobile : bois miel cerclé de bronze, touches dorées, rendu 3D doux et lumineux. Reprends exactement ces matières et ce rendu, sans recopier son contenu, et ignore son fond. Crée la jauge d'un gardien à apaiser, en pièces séparées. Ligne 1 : une plaque horizontale en bois miel sculpté cerclée de bronze, ornée d'un rameau de feuilles à chaque extrémité, avec à gauche un espace uni pour écrire un nom et à droite trois alvéoles rondes vides alignées. Ligne 2 : deux petits relais de lumière ronds à poser dans les alvéoles, de même taille : l'un éteint (verre sombre, bronze terni), l'autre allumé (cœur de lumière ambre dorée, petit halo). Vu de face. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre portée, pas de texte, pas de chiffres, pas de logo.
```

### UI29 — Ornements et séparateurs · ☐
```text
L'image jointe montre les boutons de mon jeu de plateforme 2D mobile : bois miel cerclé de bronze, touches dorées, rendu 3D doux et lumineux. Reprends exactement ces matières et ce rendu, sans recopier son contenu, et ignore son fond. Crée une planche de petits ornements de menu, bien séparés, tous en bronze doré et feuilles : 1) un long séparateur horizontal très fin, avec une petite feuille dorée au centre et des extrémités qui s'affinent ; 2) le même avec une petite lanterne au centre ; 3) deux ornements d'angle en rameau de feuilles, l'un pour le coin haut gauche, l'autre pour le coin haut droit ; 4) trois puces de liste : une petite feuille dorée, une petite luciole ambre, un petit point de bronze ; 5) une guirlande horizontale de petites lanternes suspendues à une liane, régulière et répétable de gauche à droite. Vu de face. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre portée, pas de texte, pas de chiffres, pas de logo.
```

### UI30 — Emblème de réussite et rosette de record · ☐
```text
L'image jointe montre les boutons de mon jeu de plateforme 2D mobile : bois miel cerclé de bronze, touches dorées, rendu 3D doux et lumineux. Reprends exactement ces matières et ce rendu, sans recopier son contenu, et ignore son fond. Crée trois emblèmes de fin de niveau, de même taille, sans aucune étoile ni trophée : 1) une couronne de feuilles dorées ouverte en haut, avec une petite lanterne allumée au centre ; 2) une rosette de ruban vert mousse à cœur de bronze orné d'une feuille dorée, avec deux pans de ruban qui pendent (« nouveau record ») ; 3) un médaillon de bronze entouré de trois lucioles ambre (« sans dégât »). Vu de face. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre portée, pas de texte, pas de chiffres, pas de logo.
```

### UI31 — Luciole d'attente · ☐
**Joindre :** R-FX (à la place de R-UI). Effet lumineux : fond noir.
```text
L'image jointe montre les effets lumineux de mon jeu de plateforme 2D ; reprends leur rendu (lumière ambre dorée, douce). Crée une planche d'animation de huit images, alignées sur une ligne, cases de même taille : une petite luciole ambre qui tourne en rond en laissant une courte traînée de lumière, comme l'aiguille d'une horloge. Image 1 : la luciole à 12 heures ; image 2 : à 1 h 30 ; image 3 : à 3 heures ; image 4 : à 4 h 30 ; image 5 : à 6 heures ; image 6 : à 7 h 30 ; image 7 : à 9 heures ; image 8 : à 10 h 30. Même cercle, même centre dans chaque case. Fond noir uni, pas de texte, pas de logo.
```

### I13 — Icônes de fenêtre · ☐
**Joindre :** R-ICONE
```text
L'image jointe montre les boutons tactiles de mon jeu de plateforme 2D mobile, avec des symboles dorés en relief. Sers-t'en comme référence de style pour les symboles (simples, arrondis, dorés en relief), sans recopier les boutons, et ignore son fond. Crée une planche d'icônes, chacune sur une petite pastille ronde en bois miel cerclée de bronze, avec un symbole simple ambre doré en relief, toutes à la même taille, alignées en grille régulière : une croix de fermeture, une coche de validation, une flèche vers la gauche, une flèche vers la droite, un signe plus, un signe moins, un téléphone avec une flèche courbe qui indique de le tourner à l'horizontale. Symboles très lisibles même à 48 pixels, sans aucun texte, lettre ni chiffre. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de logo.
```

### A02 — Logo-titre · ☐
**Joindre :** R-UI puis R-ILLU. **Seule exception à la règle « pas de texte » :** le titre doit être écrit, lettre pour lettre. Vérifier l'orthographe à la réception ; régénérer à la moindre lettre fausse.
```text
La première image jointe montre les matières de l'interface de mon jeu de plateforme 2D (bois miel, bronze, or) ; la seconde est une illustration du jeu. Reprends ces matières et cette lumière. Crée le logo-titre du jeu, sur deux lignes centrées. Ligne 1, en très grandes lettres : « Red Panda ». Ligne 2, en lettres deux fois plus petites : « & the Lost Lanterns ». Écris ces mots exactement, lettre pour lettre, sans rien ajouter. Lettres rondes et épaisses, très lisibles, en or ambré bombé avec un contour de bois brun foncé ; une petite lanterne dorée allumée suspendue au bout de la dernière lettre de « Panda », et deux petites feuilles dorées de part et d'autre de la seconde ligne. Aucun personnage, aucun décor, aucun cadre. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre portée.
```

**Dans la phase 4 (plus bas), deux prompts touchent aussi l'interface :** A01 (emblème sans texte) et A03 (icône d'application).

---

# Phase 3 — Grottes de cristal (W02) et Village perché (W03)

## 3.1 Grottes de cristal (W02)

> **État au 8 décembre 2026 (tris des § 12.8 et § 12.10 du guide) :** tout le décor des grottes est validé et en jeu depuis la 0.9.0 (niveau W02-01) : terrain, plateformes, géodes, cristaux, pointes, éboulis, eau, portail, quatre couches de parallaxe, avant-plan et arène de Prismal. **Il ne reste rien à générer dans cette section.** Les manques des grottes sont ailleurs : ennemis EN06 à EN08 (§ 3.3), Prismal (§ 3.4), pièges P09 + P10 (§ 3.5), carte et voile de portail (§ 3.6).
>
> Si une planche est à refaire, joindre **R-GROTTE** (le kit de terrain validé) : il remplace R-SOL et R-CRISTAL. Les images des grottes reviennent volontiers avec des lanternes allumées, des champignons dorés et des lianes : les prompts ci-dessous les interdisent, car l'ambre est réservé aux lucioles, à la lanterne du panda et aux relais.

### W02-01 — Kit de terrain · ☑
**Résultat (tri du 8 déc. 2026, § 12.8) :** `02-objets-decors-ui/W02-01_terrain-grottes_6_v2.png` (retenu : bande de sol à liseré turquoise, bloc de remplissage veiné, trois coins, dessous à stalactites). Variante gardée : `W02-01_terrain-grottes_6_v2_variante-a_dessus-lilas.png` (dessus lilas plus lisible, mais bande de sol en îlot, moins facile à répéter). Écartée : `99-ecartes-ne-pas-utiliser/X10_terrain-W02_voile_ambre-fleurs-rune.png` (aucun pixel transparent, cristaux ambre, fleurs, rune en spirale sur le bloc). À savoir pour le découpage : les extrémités sont des coins arrondis ; le morceau répétable sera pris au milieu de la bande de sol, comme pour TL01.
**Joindre (si on le régénère) :** R-SOL puis R-CRISTAL
```text
La première image jointe est le kit de terrain de la forêt de mon jeu de plateforme 2D, vu strictement de profil : reprends exactement son principe (bandes de sol, mêmes proportions, même échelle). La seconde montre les couleurs du monde des grottes de cristal : reprends seulement ses couleurs et ses matières, pas sa vue plongeante. Crée le kit de terrain des grottes, vu strictement de profil en coupe : un bord supérieur de roche violette avec un liseré de cristaux turquoise, un bloc de remplissage de roche indigo veinée, une extrémité gauche, une extrémité droite, un dessous avec de petites stalactites, un coin intérieur. Les bords gauche et droit des morceaux répétables se raccordent sans couture. Dessus parfaitement plat. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W02-02 + W02-11 — Plateformes et voûtes · ☑
**Résultat (tri du 8 déc. 2026, § 12.8) :** `02-objets-decors-ui/W02-02-11_plateformes-voutes_12_v2.png` (douze pièces conformes : petite, moyenne et grande plateformes, dalle de quartz, pilier tronqué, pont de cristal ; arche, voûte, pilier, pan de mur veiné, colonne de cristal, passage bas). Un halo très faible entoure les pièces ; il est retiré au découpage. Reçue en plus, hors commande, et gardée en réserve : `W02-11_architecture-ornee_10_v2_variante-violet-or_lanternes-a-retirer.png` (dix ruines ornées de bronze, dans le style du portail ; l'arche à lanterne et le dôme à lampions ne sont pas utilisables tels quels).
**Joindre (si on la régénère) :** R-GROTTE
```text
Mêmes références et même style que le kit de terrain des grottes de cristal de mon jeu de plateforme 2D, vu strictement de profil. Ligne 1 : six plateformes de cristal et de pierre au dessus plat (petite, moyenne, grande, dalle de quartz, pilier tronqué, pont de cristal fin). Ligne 2 : six éléments d'architecture de grotte (arche de roche, voûte, pilier, pan de mur veiné, colonne de cristal, passage bas). Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W02-03 + W02-04 + W02-05 — Géodes, cristaux, stalactites · ☑
**Résultat (tri du 8 déc. 2026, § 12.8) :** `02-objets-decors-ui/W02-03-04-05_geodes-cristaux-stalactites_18_v2.png` (quatre géodes, huit cristaux arrondis, trois stalactites sous leur morceau de plafond et trois stalagmites). Les pointes dangereuses sont framboise : bien distinctes du turquoise et du lilas, et loin du rose pâle du lotus. Si elles se confondent avec la vigueur une fois en jeu, la teinte sera tirée vers le pourpre au découpage, sans régénérer.
**Joindre (si on la régénère) :** R-GROTTE
```text
Pour les grottes de cristal de mon jeu de plateforme 2D, même style que les images jointes, vu de profil. Ligne 1 : quatre géodes ouvertes décoratives, intérieur de cristaux violets et turquoise. Ligne 2 : huit cristaux décoratifs inoffensifs, aux formes arrondies, turquoise et lilas doux. Ligne 3 : six stalactites et stalagmites dangereuses, aux pointes nettes, d'une teinte rouge-violet bien distincte des cristaux décoratifs. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W02-08 + W02-09 — Éboulis et eau souterraine · ☑
**Résultat (tri du 8 déc. 2026, § 12.10) :** `02-objets-decors-ui/W02-08-09_eboulis-eau_16_v2.png` (bloc de roche en trois états, six débris, bassin, cascade en trois morceaux, surface et corps d'eau). En jeu : débris, surface et corps d'eau ; le bloc qui s'effondre et la cascade attendent un niveau qui s'en sert. Reçues en plus, hors commande, gardées en réserve : `W02-02_plateformes-flottantes-ponts_19_v2_hors-commande.png`, `W02_charpentes-passerelles-bois_12_v2_hors-commande.png`, `W02_objets-decor-cristal_15_v2_hors-commande_lierre.png` (lierre vert à retirer avant usage).
**Joindre (si on la régénère) :** R-GROTTE
```text
L'image jointe est le kit de terrain des grottes de cristal de mon jeu de plateforme 2D, vu strictement de profil : reprends exactement sa roche violette, ses veines turquoise, son rendu et son échelle, sans recopier ses pièces. Ligne 1 : un bloc de roche de la taille du bloc carré de l'image jointe, en trois états au même endroit (intact, fissuré, effondré en tas), puis six débris de roche séparés. Ligne 2 : huit éléments d'eau souterraine : un bassin, une cascade en trois morceaux (haut, milieu répétable en hauteur, bas), deux rochers de gué au dessus parfaitement plat, une bande de surface d'eau sombre et luminescente turquoise dont les bords gauche et droit se raccordent sans couture. Aucune lanterne, aucune lueur ambre, aucune plante verte, aucun champignon. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W02-12 — Portail cristallin · ☑
**Résultat (tri du 8 déc. 2026, § 12.8) :** `02-objets-decors-ui/W02-12_portail-cristallin_cadre_v2.png` (cadre seul, intérieur vide, rune de lanterne en cristal au sommet). À hauteur égale, son ouverture a la même largeur que celle du portail de la forêt ; seuls les montants sont plus fins (largeur ÷ hauteur : 0,97 contre 1,15). L'effet d'ouverture FX11 se pose donc sans retouche.
**Joindre (si on le régénère) :** R-PORTAIL
```text
La première image jointe est le portail de fin de niveau de la forêt de mon jeu de plateforme 2D. Reprends exactement sa forme, sa taille et sa construction en arche, mais transforme-le pour le monde des grottes : pierres indigo, cristaux turquoise et lilas à la place des branches, et une rune de lanterne en cristal au sommet. Vu de face, cadre seul, intérieur de l'arche vide. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W02-13 — Parallaxe (4 images séparées) · ☑
**Résultat (tri du 8 déc. 2026, § 12.8) :**
1. ☑ ciel : `02-objets-decors-ui/W02-13_couche1-sky_v2.png` (opaque, raccord gauche-droite presque invisible) ;
2. ☑ lointain : `W02-13_couche2-far_v2.png` (transparent au-dessus ; léger écart au raccord, à fondre au découpage) ;
3. ☑ intermédiaire : `W02-13_couche3-mid-far_v2.png` (tri du § 12.10 : crête de roche à veines turquoise, transparente au-dessus) ;
4. ☑ proche : `W02-13_couche4-mid-near_piliers_3_v2.png` (deux colonnes et une stalagmite bien séparées : elles seront posées une à une dans le niveau plutôt que répétées en bande).

Les couches sont arrivées en 1672 × 941 au lieu de 2048 × 1152 : accepté pour un fond doux.

**Couche 3 — joindre (si on la régénère) :** R-GROTTE-FOND
```text
L'image jointe est une couche de fond déjà validée du monde des grottes de cristal de mon jeu de plateforme 2D : reprends son style peint doux, ses couleurs et son format, sans recopier ses formes. Crée UNE seule couche de décor à placer juste devant elle, format paysage très large (au moins 2048 × 1152) : des masses de roche violet sombre traversées de veines de cristal turquoise lumineuses, qui occupent le bas de l'image sur un tiers de la hauteur environ, avec quelques pointes plus hautes ; tout le reste de l'image est transparent. Un peu plus sombre et plus nette que l'image jointe, sans détail fin. Les bords gauche et droit se raccordent sans couture pour être répétés horizontalement. Aucune arche construite, aucun sol jouable, aucune lanterne, aucune lueur ambre, aucune plante, aucun personnage. Vrai fond transparent (canal alpha), pas de damier dessiné, pas de texte, pas de logo.
```

Prompt général, conservé pour régénérer une autre couche ; remplacer `[COUCHE]` par : 1. *ciel : cavité sombre indigo avec des lueurs lointaines, opaque* ; 2. *lointain : masses rocheuses lointaines bleutées, fond transparent au-dessus* ; 4. *proche : colonnes de roche et cristaux espacés, fond transparent entre eux*.
```text
Pour mon jeu de plateforme 2D, crée UNE seule couche de décor de fond pour le défilement en parallaxe du monde des grottes de cristal, format paysage très large (au moins 2048 × 1152) : [COUCHE]. Les bords gauche et droit se raccordent sans couture pour être répétés horizontalement. Style peint doux, couleurs indigo, violet et turquoise, contraste réduit pour que l'action reste lisible. Aucun sol jouable, aucun personnage, aucun texte, aucun logo.
```

### W02-14 + W02-15 — Avant-plan et arène de Prismal · ☑ (deux demandes)
**Résultat (tri du 8 déc. 2026, § 12.10) :** `02-objets-decors-ui/W02-14_avant-plan_5_v2.png` (cinq silhouettes indigo, en jeu au premier plan de W02-01) et `02-objets-decors-ui/W02-15_arene-prismal_fond_16x9_v2.png` (intérieur de géode, trois socles éteints ; sert aussi de fond provisoire à la carte du monde 2, en attendant C07).
L'image « Grotte de cristaux enchantée » reçue le 8 décembre n'est ni l'une ni l'autre : c'est une maquette d'ambiance complète (sol jouable, arches, lanterne allumée, champignons dorés), semi-transparente sur toute sa surface. Elle est gardée comme référence d'atmosphère (`02-objets-decors-ui/W02_maquette-ambiance_16x9_v2_voile_non-decoupable.png`), sans être utilisée dans le jeu.

**Avant-plan — joindre (si on le régénère) :** R-GROTTE
```text
L'image jointe est le kit de terrain des grottes de cristal de mon jeu de plateforme 2D : reprends sa roche, ses cristaux et son rendu, sans recopier ses pièces. Crée cinq éléments d'avant-plan à placer devant l'action, vus de profil : deux amas de roche bas, un gros cristal incliné, une stalagmite large, un surplomb rocheux qui descend du haut. Tous nettement plus sombres et désaturés que l'image jointe (presque en silhouette indigo), chacun séparé et entier. Aucune lanterne, aucune lueur ambre, aucune plante verte, aucun champignon. Vrai fond transparent (canal alpha), aucune brume ni lueur autour, pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```
**Arène — joindre (si on la régénère) :** R-GROTTE-FOND
```text
L'image jointe est une couche de fond du monde des grottes de cristal de mon jeu de plateforme 2D : reprends son style peint doux et ses couleurs, sans recopier ses formes. Crée le décor de fond de l'arène du gardien Prismal, format paysage 16:9, image opaque : l'intérieur d'une immense géode, aux parois tapissées de grands cristaux violets et turquoise, avec trois socles de pierre vides et éteints visibles au loin (un à gauche, un au centre, un à droite), lumière turquoise douce venue du fond. Le tiers inférieur de l'image reste sombre et uni : aucun sol dessiné, aucune plate-forme, aucun rocher au premier plan. Contraste réduit pour que l'action reste lisible. Aucune lanterne, aucune lueur ambre, aucune plante, aucun champignon, aucun personnage. Pas de texte, pas de logo.
```

## 3.2 Village perché (W03)

> **État au 8 décembre 2026 (tri du § 12.10 du guide) :** tout le décor du village est validé ; le terrain, les passerelles, les maisons, les ornements, l'avant-plan, le portail et les quatre couches de parallaxe sont en jeu depuis la 0.9.0 (niveau W03-01). **Il ne reste rien à générer dans cette section.** Les manques du village sont ailleurs : ennemis EN09 à EN12 (§ 3.3), Brindacier (§ 3.4), pièges P11 à P13 (§ 3.5), carte et voile de portail (§ 3.6).
>
> Si une planche est à refaire, joindre **R-VILLAGE** (le kit validé) à la place de R-SOL et R-FINE, et ajouter « toits de bardeaux cuivre, fanions pêche unis, aucun violet, aucun bleu vif ». Neuf images ont été écartées pour ces couleurs ou pour un fond inutilisable (`99-ecartes-ne-pas-utiliser/X11` à `X19`).

### W03-01 + W03-02 — Kit de terrain et passerelles · ☑
**Résultat (tri du 8 déc. 2026, § 12.10) :** `02-objets-decors-ui/W03-01-02_terrain-passerelles_12_v2.png` (plancher sur poutres, bloc de pierre et de bois, deux extrémités à poteau et jambe de force, dessous à cordages, coin ; passerelles de corde, pont court, garde-corps, deux moitiés de pont rompu). En jeu : bande de plancher, pierre, embouts gauche et droit, poutre de dessous, planche fine.
```text
La première image jointe est le kit de terrain de la forêt de mon jeu de plateforme 2D, vu strictement de profil : reprends son principe et son échelle. La seconde montre ses plateformes de bois : reprends le rendu du bois. Crée, vus strictement de profil, pour le village perché dans les arbres. Ligne 1, kit de terrain : plancher de bois miel sur poutres, bloc de remplissage de pierre et de planches, extrémité gauche, extrémité droite, dessous avec poutres et cordages, coin. Ligne 2, passerelle fine en planches et cordes : bord gauche, milieu répétable, bord droit, module court, module avec rambarde, module cassé. Les morceaux répétables se raccordent sans couture. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W03-03 + W03-04 + W03-05 — Maisons, ateliers, ornements · ☑
**Résultat (tri du 8 déc. 2026, § 12.10) :** `02-objets-decors-ui/W03-03-04-05_maisons-ateliers-ornements_21_v2.png` (cinq maisons sur pilotis, huit éléments d'atelier, huit ornements). Reçue en plus, hors commande, gardée en réserve : `W03_objets-decor-foret-mecanique_30_v2_hors-commande.png`.
```text
Pour le village perché de mon jeu de plateforme 2D, même style doux que les images jointes, vus de profil. Ligne 1 : cinq petites maisons perchées sur pilotis et branches, toits de bardeaux cuivre, fenêtres rondes éclairées d'une lumière chaude. Ligne 2 : huit éléments d'atelier (bout de toit, fenêtre, volets, cheminée, enseigne vierge sans texte, girouette, établi, tonneau). Ligne 3 : huit ornements (fanions unis sans motif, pots de fleurs, lanternes en papier, guirlandes). Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W03-06 + W03-07 + W03-08 + W03-11 — Mécanismes du village · ☑
**Résultat (tri du 8 déc. 2026, § 12.10) :** `02-objets-decors-ui/W03-06-07-08-11_mecanismes_24_v2.png` (poulie et roue dentée en quatre images, pont en trois états, corde et échelle en trois morceaux, plateforme suspendue). Images prêtes, **pas encore en jeu** : la corde, l'échelle et le pont qui rompt demandent du code (grimpe). Reçue en plus, hors commande, gardée en réserve : `W03_mecanismes-pieges_20_v2_hors-commande.png`.
```text
Pour le village perché de mon jeu de plateforme 2D, même style que les images jointes, vu strictement de profil. Ligne 1 : une poulie de bois et une roue dentée de laiton, chacune en 4 images de rotation (une encoche repère à midi, 3 heures, 6 heures, 9 heures). Ligne 2 : un pont de planches en trois états (intact, qui craque avec planches fendues, rompu au milieu). Ligne 3 : une corde grimpable et une échelle de bois, chacune en trois morceaux (haut, milieu répétable, bas). Ligne 4 : une plateforme suspendue à deux cordes, un rail aérien, un crochet, un contrepoids, une nacelle, une poulie fixe. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W03-12 — Portail en bois · ☑
**Résultat (tri du 8 déc. 2026, § 12.10) :** `02-objets-decors-ui/W03-12_portail-bois_cadre_v2.png` (cadre seul, intérieur vide). En jeu avec une lueur provisoire, en attendant le voile FX30 (§ 3.6).
**Joindre (si on le régénère) :** R-PORTAIL
```text
La première image jointe est le portail de fin de niveau de la forêt de mon jeu de plateforme 2D. Reprends exactement sa forme, sa taille et sa construction en arche, mais transforme-le pour le village perché : bois miel sculpté, ferrures et engrenages de laiton, cordages, et une rune de lanterne en laiton au sommet. Vu de face, cadre seul, intérieur vide. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### W03-13 — Parallaxe (4 images séparées) · ☑
**Résultat (tri du 8 déc. 2026, § 12.10) :** `02-objets-decors-ui/W03-13_couche1-sky_v2.png`, `W03-13_couche2-far_v2.png`, `W03-13_couche3-mid-far_v2.png`, `W03-13_couche4-mid-near_v2.png`. Les couches 3 et 4 se raccordent presque d'un bord à l'autre (un tronc à cheval sur le bord) : le découpage ne fond que 1,2 % de la largeur.
Remplacer `[COUCHE]` par : 1. *ciel pêche, opaque* ; 2. *montagnes bleutées lointaines* ; 3. *village lointain bâti sur des arbres géants* ; 4. *troncs et ponts intermédiaires espacés*.
```text
Pour mon jeu de plateforme 2D, crée UNE seule couche de décor de fond pour le défilement en parallaxe du monde du village perché, format paysage très large (au moins 2048 × 1152) : [COUCHE]. Fond transparent au-dessus des éléments (sauf pour le ciel). Les bords gauche et droit se raccordent sans couture. Style peint doux, couleurs pêche, miel et bleu, contraste réduit. Aucun sol jouable, aucun personnage, aucun texte, aucun logo.
```

### W03-14 + W03-15 — Avant-plan et nid de Brindacier · ☑ (deux demandes)
**Résultat (tri du 8 déc. 2026, § 12.10) :** `02-objets-decors-ui/W03-14_avant-plan_5_v2.png` (cordes, feuillages et fanions qui pendent, en jeu au premier plan de W03-01) et `02-objets-decors-ui/W03-15_nid-brindacier_fond_16x9_v2.png` (atelier circulaire ; sert aussi de fond provisoire à la carte du monde 3, en attendant C08).
```text
Pour le village perché de mon jeu de plateforme 2D : cinq éléments d'avant-plan à placer devant l'action (cordes qui pendent, feuillages, fanions unis), légèrement plus sombres et désaturés, chacun séparé et entier. Vrai fond transparent (canal alpha), aucune brume ni lueur autour, pas de damier dessiné, pas de texte, pas de logo.
```
```text
Pour mon jeu de plateforme 2D, décor de fond de l'arène de Brindacier, format paysage 16:9 : un grand atelier circulaire au sommet d'un arbre géant, des engrenages arrêtés, des poutres et des cordages, le ciel ouvert au-dessus. Aucun sol jouable au premier plan, aucun personnage, contraste réduit. Pas de texte, pas de logo.
```

## 3.3 Ennemis des grottes et du village

> **État au 8 décembre 2026 :** l'Éclatillon (EN05) est validé et en jeu dans W02-01. Restent sept ennemis : EN06 à EN08 pour les grottes, EN09 à EN12 pour le village (le Branchotin de la forêt tient leur place dans W03-01 en attendant).
>
> Joindre **R-ENNEMI** (les deux images). Deux planches par ennemi : remplacer `[NOM]` et `[DESCRIPTION]` par une ligne du tableau, et `[ACTIONS]` d'abord par la ligne A, puis par la ligne B.

| Ennemi | `[NOM]` — `[DESCRIPTION]` | B (action propre) | Statut |
|---|---|---|---|
| EN05 | Éclatillon — insecte minéral aux élytres de quartz | 4 images : ses élytres s'illuminent, puis il bondit en arc vers la droite | ☑ A et B |
| EN06 | Crabe-géode — crabe dont la carapace est une géode ouverte, pinces de pierre | 6 images de marche latérale vers la droite | ☐ |
| EN07 | Luciole d'ombre — orbe sombre aux petites ailes translucides, regard doux et triste | 6 images de vol en boucle qui ondule | ☐ |
| EN08 | Toupie de quartz — toupie de cristal vivante à visage simple, pointe de rotation | 8 images de rotation : une facette repère à midi, 1 h 30, 3 h… jusqu'à 10 h 30 | ☐ |
| EN09 | Poupon-poulie — petit automate de bois suspendu à une corde, bras articulés | 6 images de balancement au bout de sa corde, bras qui gigotent | ☐ |
| EN10 | Scarabée de cuivre — scarabée mécanique de cuivre poli, rivets, pattes fines | 6 images de marche rapide vers la droite | ☐ |
| EN11 | Oiseau de papier — oiseau origami mécanique, ailes en papier plié, bec en laiton | 6 images de vol en boucle | ☐ |
| EN12 | Ballotin de vent — petit sac de toile vivant gonflé d'air, coutures en sourire | 6 images : il se gonfle puis souffle de l'air en se dégonflant | ☐ |

**EN05, résultat (tri du 8 déc. 2026, § 12.10) :** `06-ennemis/EN05_eclatillon_A_face-profil-attente-abri_10_v2.png` et `06-ennemis/EN05_eclatillon_B_elytres-bond_4_v2.png`. Reçue en plus, hors commande : `EN05_eclatillon_reactions_12_v2_hors-commande_signes-a-retirer.png` (réactions avec étoiles et signes au-dessus de la tête : à retirer avant tout usage).

Ligne A, pour tous : *ligne 1 : vue de face et vue de profil strict tournée vers la droite ; ligne 2 : 4 images d'attente en boucle ; ligne 3 : 4 images où il se met à l'abri ou se calme et ferme les yeux*.

```text
Les deux images jointes montrent des ennemis de mon jeu de plateforme 2D. Sers-t'en uniquement comme référence de style : rendu 3D doux et feutré, grands yeux expressifs, lumière du haut à gauche, allure mignonne mais à éviter. Ne les dessine pas et ignore leur fond. Crée un nouvel ennemi, [NOM] : [DESCRIPTION]. Même taille et même ligne de sol invisible dans chaque case, grille régulière : [ACTIONS]. Aucune ressemblance avec un ennemi de Nintendo ou de Sega. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de traits de mouvement, pas de symboles, pas de texte, pas de logo.
```

## 3.4 Gardiens Prismal (G02) et Brindacier (G03)

Les deux arènes sont prêtes (W02-15 et W03-15, § 3.1 et § 3.2) ; il manque les gardiens eux-mêmes. Pour Brindacier, joindre en plus **R-VILLAGE** (bois miel et laiton).

Même méthode que Sylvandre : d'abord le concept (prompt G01-A en remplaçant la description), puis les planches B à J avec le concept validé joint.

| Gardien | Description à mettre à la place de celle de Sylvandre | Statut |
|---|---|---|
| G02 Prismal | un grand lézard-géode aux plaques minérales violettes et turquoise, une queue de cristaux, des yeux prismatiques, un cœur de cristal éteint dans la poitrine | ☐ concept · ☐ B–J |
| G03 Brindacier | un automate de bois et de laiton aux ailes de toile tendue, aux engrenages visibles, à tête de chouette mécanique, avec un cœur-lanterne éteint dans la poitrine | ☐ concept · ☐ B–J |

## 3.5 Pièges et mécanismes des grottes et du village

### P09 + P10 — Stalactite tombante et cristal mobile · ☐
**Joindre :** R-GROTTE (matières et échelle) ; la stalactite doit reprendre la teinte framboise de `W02-03-04-05_geodes-cristaux-stalactites_18_v2.png`
```text
Pour les grottes de cristal de mon jeu de plateforme 2D, rendu 3D doux, vu strictement de profil. Ligne 1 : une stalactite dangereuse rouge-violet en 3 états au même endroit (au repos accrochée au plafond, qui tremble avant de tomber, en chute), puis séparément 4 images de son impact au sol (éclats de roche). Ligne 2 : trois cristaux mobiles turquoise, chacun avec une version normale et une version d'anticipation où il s'illumine de l'intérieur avant de bouger. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de traits de mouvement, pas de texte, pas de logo.
```

### P11 + P12 + P13 — Chariot, dalle basculante, roue · ☐
**Joindre :** R-BOIS
```text
L'image jointe montre un objet en bois et bronze de mon jeu de plateforme 2D ; sers-t'en comme référence de style, et ignore son fond. Vus strictement de profil. Ligne 1 : un chariot de bois sur rails, la caisse du chariot seule, puis une roue de chariot en 4 images de rotation (un rayon repère à midi, 3 heures, 6 heures, 9 heures). Ligne 2 : une dalle de pierre basculante et son pivot de bronze, en éléments séparés. Ligne 3 : une grande roue dentée de laiton en 4 images de rotation (une dent repère à midi, 3 heures, 6 heures, 9 heures). Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### P14 + P15 — Mur cassable et trappe · ☐
**Joindre :** R-SOL
```text
L'image jointe est le terrain de mon jeu de plateforme 2D, vu strictement de profil ; reprends sa matière et son échelle. Ligne 1 : un mur de terre et de pierre de la hauteur d'un panda (environ une tuile de large) en trois états au même endroit : intact, fissuré avec des fissures ambre bien visibles, et six débris séparés. Ligne 2 : une trappe de bois horizontale à ferrures de bronze, encastrée dans le sol, en 6 images : fermée, 4 images d'ouverture vers le bas, ouverte. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### FX03 + FX04 — Résonance cristalline et lien des sentiers · ☐
**Joindre :** R-FX
```text
L'image jointe montre des effets lumineux de mon jeu de plateforme 2D sur fond noir ; sers-t'en comme référence de style, sans recopier ses images. Sur un fond noir uni parfait, sans aucun dégradé. Ligne 1 : 6 images d'une onde turquoise qui s'élargit depuis le centre avec de petits éclats de cristal qui s'en détachent, puis s'efface. Ligne 2 : 6 images d'une ligne d'énergie ambre qui se tend de la gauche vers la droite de la case, ondule, brille puis s'efface. Pas de flash, pas de cercle plein, pas de texte, pas de logo.
```

## 3.6 Cartes et portails des mondes 2 et 3

> Trois images demandées par la 0.9.0 du jeu, où elles sont remplacées par du provisoire : la carte de chaque monde (aujourd'hui le fond de l'arène, avec un sentier en vague) et l'animation du portail de fin de niveau (aujourd'hui une simple lueur dans le cadre).

### C07 — Carte des grottes de cristal · ☐
**Joindre :** R-CARTE, puis R-GROTTE-FOND
```text
La première image jointe est la carte du premier monde de mon jeu de plateforme 2D : reprends exactement son principe (vue de haut légèrement inclinée, un sentier sinueux de gauche à droite, dix emplacements ronds et vides le long du sentier, format paysage 16:9, style peint doux), sans recopier sa forêt. La seconde image donne les couleurs et les matières du deuxième monde, les grottes de cristal : roche violette et indigo, cristaux turquoise et lilas. Crée la carte illustrée des grottes de cristal : une immense caverne vue de haut, un sentier de pierre claire qui serpente entre des amas de cristaux et des bassins d'eau turquoise, dix emplacements ronds et vides en pierre le long du sentier, bien espacés et bien lisibles, le dixième étant l'intérieur d'une grande géode ouverte. Laisse le quart bas de l'image plus calme et plus sombre, sans emplacement. Aucune lanterne allumée, aucune lueur ambre, aucune plante verte. Aucun numéro, aucun texte, aucun personnage, aucun logo.
```

### C08 — Carte du village perché · ☐
**Joindre :** R-CARTE, puis R-VILLAGE-FOND
```text
La première image jointe est la carte du premier monde de mon jeu de plateforme 2D : reprends exactement son principe (vue de haut légèrement inclinée, un chemin sinueux de gauche à droite, dix emplacements ronds et vides le long du chemin, format paysage 16:9, style peint doux), sans recopier sa forêt. La seconde image donne les couleurs et l'ambiance du troisième monde, le village perché : arbres géants, maisons de bois miel aux toits de bardeaux cuivre, ciel pêche. Crée la carte illustrée du village perché : la cime d'arbres géants vue de haut, des passerelles de planches et de cordes qui relient dix plateformes rondes de bois, vides, bien espacées et bien lisibles, la dixième étant un grand atelier circulaire à engrenages de laiton au sommet du plus grand arbre. Laisse le quart bas de l'image plus calme, sans plateforme. Toits cuivre, fanions pêche unis, aucun violet, aucun bleu vif. Aucun numéro, aucun texte, aucun personnage, aucun logo.
```

### FX30 — Voile de portail, ouverture et boucle · ☐
Une seule planche pour les deux mondes : le voile est blanc doré, le jeu le teinte (turquoise dans les grottes, ambre au village) et le pose dans le cadre W02-12 ou W03-12.
**Joindre :** R-FX
```text
L'image jointe montre des effets lumineux de mon jeu de plateforme 2D sur fond noir ; sers-t'en comme référence de style, sans recopier ses images. Sur un fond noir uni parfait, sans aucun dégradé, crée une planche de 12 images en grille de 4 colonnes sur 3 lignes : un voile de lumière en forme d'arche (bas plat, haut arrondi, un peu plus haut que large), identique en taille et en position dans chaque case, sans aucun cadre autour. Images 1 à 3 : le voile s'allume, d'un point au centre jusqu'à remplir l'arche. Images 4 à 12 : le voile ondule doucement en boucle, avec de fines volutes qui montent ; la dernière image s'enchaîne avec la quatrième. Lumière blanc doré très pâle, presque blanche, pour pouvoir être teintée ensuite. Pas de flash, pas de cercle plein, pas de cadre, pas de texte, pas de logo.
```

---

# Phase 4 — Publication

> Joindre **R-PANDA** (et **R-ILLU** pour le style).

### A01 — Logo · ☐
```text
Pour mon jeu de plateforme 2D « Panda aventurier », crée un emblème de logo sans aucun texte : une petite lanterne dorée et une feuille jaune entrelacées, silhouette simple, originale et lisible même en petit, rendu 3D doux et chaleureux. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de lettres.
```

### A03 — Icône d'application · ☑
**Résultat (tri du 8 déc. 2026, § 12.9) :** `05-illustrations/A03_icone-application_v2.png` (icône du jeu depuis la 0.6.0) et `A03_icone-notification_silhouette-blanche_v2.png` (silhouette blanche pour la barre d'état des notifications).
```text
L'image jointe montre le héros de mon jeu, un petit panda roux en peluche : reprends STRICTEMENT son visage, ses couleurs et ses lunettes d'aviateur relevées sur le front. Crée une icône d'application carrée : la tête du panda souriant, de face, sur un fond vert forêt avec une lueur dorée douce, lisible à 48 pixels, avec une marge de sécurité tout autour pour un masque rond. Pas de texte, pas de logo.
```

### A23 — Image de partage · ☐
```text
La première image jointe montre le héros de mon jeu, un petit panda roux en peluche : reprends STRICTEMENT ce personnage. La seconde est une illustration du jeu : reprends son style peint. Crée une image de partage au format 1200 × 630 : le panda en vol plané, bras ouverts et queue déployée, au-dessus de la forêt des lucioles au crépuscule ; un grand espace libre à droite pour un titre. Pas de texte, pas de logo.
```

### M08 — Poses promotionnelles · ☐
```text
L'image jointe montre le héros de mon jeu, un petit panda roux en peluche : reprends STRICTEMENT ce personnage (couleurs, proportions, accessoires, UNE SEULE lanterne). Crée deux illustrations séparées du panda en pied, vue trois quarts face : 1) il salue de la main avec un grand sourire ; 2) en explorateur, il tient sa lanterne en l'air et regarde au loin. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### C12 — Carte des cinq contrées · ☐
**Joindre :** R-ILLU
```text
L'image jointe est une illustration de mon jeu de plateforme 2D ; reprends son style peint et ses couleurs, sans recopier sa composition. Crée une carte globale illustrée vue de haut, format paysage 16:9, de cinq contrées reliées par un sentier : la forêt des lucioles, les grottes de cristal, le village perché dans les arbres, les îles-nuages, le marais lunaire. Aucun texte, aucun personnage, pas de logo.
```

---

# Phase 5 — Îles-nuages (W04), Marais lunaire (W05) et extensions

## 5.1 Décors W04 et W05

Reprendre les prompts de la forêt (W01-02 à W01-15 et parallaxe) en remplaçant l'univers :
- **W04 Îles-nuages** : terre pastel et roche légère, îlots flottants, nuages solides crème, moulins, arches de ciel, courants ascendants en spirales lilas, nuages d'orage annoncés ; ciel bleu pastel.
- **W05 Marais lunaire** : terre humide, racines, pierre de nacre, nénuphars, saules, fleurs bioluminescentes, ombres qui bloquent le passage, eaux à reflets ; nuit bleue et argent.

Pour chaque monde, dans l'ordre : kit de terrain (modèle : W02-01) ☐ · plateformes et architecture (W02-02) ☐ · décors (W01-03, W01-04) ☐ · portail (W02-12) ☐ · parallaxe 4 couches (W02-13) ☐ · avant-plan et arène (W02-14) ☐.

## 5.2 Ennemis EN13 à EN20

Même prompt et même tableau que la § 3.3.

| Ennemi | `[NOM]` — `[DESCRIPTION]` | B (action propre) | Statut |
|---|---|---|---|
| EN13 | Méduse de nuage — méduse faite de nuage crème, filaments de pluie fine | 6 images de flottement qui pulse | ☐ |
| EN14 | Plumette d'orage — boule de plumes grises chargée, joues gonflées | 4 images : elle se gonfle et envoie un souffle annoncé | ☐ |
| EN15 | Poisson-volant céleste — poisson aux nageoires en voiles translucides, bleu pastel | 6 images de nage dans l'air | ☐ |
| EN16 | Tourbillon de coton — petit tourbillon de coton vivant avec deux yeux | 8 images de rotation (une mèche repère à midi, 1 h 30, 3 h… 10 h 30) | ☐ |
| EN17 | Grenouille de nacre — grenouille à peau irisée de nacre, yeux de lune | 6 images de saut vers la droite | ☐ |
| EN18 | Mite lunaire — mite argentée aux ailes en croissant de lune | 6 images de vol en boucle | ☐ |
| EN19 | Roseau marcheur — créature faite de roseaux et de jonc, longues jambes | 6 images de marche vers la droite | ☐ |
| EN20 | Lueur des profondeurs — créature aquatique timide avec une lueur sur la tête | 6 images de nage, la lueur qui oscille | ☐ |

## 5.3 Gardiens Nimbélis (G04) et Sélunacre (G05)

| Gardien | Description (dans le prompt G01-A) | Statut |
|---|---|---|
| G04 Nimbélis | une raie céleste immense aux nageoires de nuages, au ventre nacré, aux motifs d'aurore | ☐ concept · ☐ B–J |
| G05 Sélunacre | un grand amphibien lunaire à carapace de nacre, un croissant de lune sur le front, des reflets argentés | ☐ concept · ☐ B–J |

## 5.4 Objets, pièges et panda

### O15 + O16 — Emblèmes et souvenirs · ☐
**Joindre :** R-BOIS
```text
L'image jointe montre un objet en bois et bronze de mon jeu de plateforme 2D ; sers-t'en comme référence de style, et ignore son fond. Ligne 1 : cinq emblèmes de clé originaux sur des médaillons de bronze, sans aucune forme de clé connue : une feuille, un cristal, un engrenage, un nuage, un croissant de lune. Ligne 2 : cinq petites reliques posées : un gland doré, une géode miniature, un rouage gravé, une plume de nuage, une perle de lune. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### O19 à O22 — Bonus · ☐
**Joindre :** R-BOIS
```text
L'image jointe montre un objet de mon jeu de plateforme 2D ; sers-t'en comme référence de style, et ignore son fond. Ligne 1 : quatre objets à ramasser qui flottent, à la même taille : un aimant en fer à cheval en cuivre décoré de fleurs, une bulle de feuille translucide, une paire d'ailes faites de feuilles, deux lucioles enlacées. Ligne 2 : les mêmes quatre objets en version icône, chacun sur une pastille ronde de bois cerclée de bronze. Pas d'étoile, pas de champignon, pas de cœur. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### O23 + O24 — Courant ascendant et miroir lunaire · ☐
```text
Pour mon jeu de plateforme 2D au rendu 3D doux, vus de profil. Ligne 1 : 4 images en boucle d'une colonne de vent ascendant faite de spirales de petites feuilles et de traits clairs lilas, plus un socle émetteur de pierre séparé. Ligne 2 : un miroir rond sur un pied d'argent ciselé, en trois états (éteint et terne, avec un reflet, actif avec une lumière argentée douce dans la surface). Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### P16 à P20 — Pièges des îles et du marais · ☐
```text
Pour mon jeu de plateforme 2D au rendu 3D doux, vus strictement de profil. Ligne 1 : un panneau de zone venteuse fait de feuilles en forme de flèches, en 4 images qui frémissent. Ligne 2 : un nuage solide crème en trois densités (dense, à moitié, presque dissipé). Ligne 3 : un nénuphar mobile en 4 images qui flotte. Ligne 4 : une ombre bloquante en trois états (fermée, révélée, dissipée). Ligne 5 : une liane élastique en 4 phases de flexion. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre portée, pas de texte, pas de logo.
```

### PL21 + PL22 — Courant ascendant et activation lunaire · ☐ (deux demandes)
**Joindre :** R-PANDA puis R-PROFIL
```text
Les deux images jointes montrent le héros de mon jeu de plateforme 2D, un petit panda roux en peluche. Reprends STRICTEMENT ce personnage (couleurs, proportions, accessoires, UNE SEULE lanterne à la sacoche, rendu 3D peluche doux). Vue de profil strict tournée vers la droite, même échelle. Grille de 3 colonnes sur 2 lignes, 6 poses en boucle : il est porté vers le haut par un vent invisible, bras ouverts, queue et foulard soulevés vers le haut, jambes pendantes qui se balancent. Aucun vent ni effet dessiné. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```
```text
Les deux images jointes montrent le héros de mon jeu de plateforme 2D, un petit panda roux en peluche. Reprends STRICTEMENT ce personnage (couleurs, proportions, accessoires, rendu 3D peluche doux). Vue de profil strict tournée vers la droite, même échelle, pieds sur la même ligne. Grille de 3 colonnes sur 2 lignes, 6 poses : il décroche sa lanterne et la lève à deux mains au-dessus de sa tête, yeux fermés et concentré, la maintient, puis la redescend et la raccroche. Une seule lanterne, aucun effet dessiné. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### FX18 à FX27 — Effets des bonus, pouvoirs et ambiances · ☐
**Joindre :** R-FX. Une planche par ligne : remplacer `[EFFET]`.

| Effets | `[EFFET]` | Statut |
|---|---|---|
| FX18 + FX19 | ligne 1 : 6 images d'arcs fins dorés d'un aimant qui attirent de petites lumières ; ligne 2 : 6 images d'apparition d'une bulle de feuille translucide, puis 4 images où elle éclate en petites feuilles | ☐ |
| FX20 + FX21 | ligne 1 : 6 images d'une brise de feuilles qui tourbillonne ; ligne 2 : 6 images de deux petites lucioles qui tournent l'une autour de l'autre | ☐ |
| FX22 + FX23 | ligne 1 : 6 images d'un souffle d'aurore, rubans de lumière lilas et verte qui ondulent vers le haut ; ligne 2 : 6 images d'une lumière lunaire argentée qui s'étend en cercle doux | ☐ |
| FX24 | quatre lignes de six sprites de météo isolés : gouttes de pluie, flocons de neige, pétales, feuilles | ☐ |
| FX26 + FX27 | ligne 1 : 6 images d'une éclaboussure d'eau et de gouttes ; ligne 2 : six petites poussières et graines flottantes isolées | ☐ |

```text
L'image jointe montre des effets lumineux de mon jeu de plateforme 2D sur fond noir ; sers-t'en comme référence de style, sans recopier ses images. Sur un fond noir uni parfait, sans aucun dégradé, grille régulière, effet centré au même endroit dans chaque case : [EFFET]. Pas de flash, pas de cercle plein, pas de texte, pas de logo.
```

## 5.5 Tenues, saisons et accessoires

> Joindre **R-PANDA**.

### T01 — Variantes de couleur · ☐
```text
L'image jointe montre le héros de mon jeu, un petit panda roux en peluche : reprends STRICTEMENT ce personnage, ses proportions et son rendu. Crée trois versions côte à côte de la même pose debout de profil tournée vers la droite, identiques sauf la couleur du foulard : bleu, rouge, violet. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### T05 — Tenues thématiques · ☐ (une par demande)
Remplacer `[TENUE]` par : botaniste · minéralogiste · artisan · navigateur du ciel · veilleur lunaire.
```text
L'image jointe montre le héros de mon jeu, un petit panda roux en peluche : reprends STRICTEMENT ce personnage, sa silhouette, ses proportions et son rendu. Habille-le en [TENUE] en ajoutant quelques accessoires adaptés, sans changer sa forme, et garde UNE SEULE lanterne à la sacoche. Pose debout de profil strict tournée vers la droite. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### S01 à S09 — Événements saisonniers · ☐ (un par événement)
```text
Pour l'événement saisonnier [NOM DE L'ÉVÉNEMENT] de mon jeu de plateforme 2D au rendu 3D doux, crée une planche avec : six accessoires de décor isolés sur le thème, trois icônes rondes, un bandeau vierge sans texte, et un portrait du panda roux de l'image jointe (reprends STRICTEMENT le personnage) costumé pour l'occasion. Motifs originaux. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

### M06 — Accessoires séparés · ☐
```text
L'image jointe montre le héros de mon jeu, un petit panda roux en peluche. Crée une planche de huit accessoires de ce personnage, SANS le personnage, vus de face, grille de 4 colonnes sur 2 lignes, mêmes couleurs et matières que sur l'image : lunettes d'aviateur bronze à verres turquoise avec leur sangle, foulard vert mousse à petite feuille jaune brodée, tunique crème courte, ceinture de cuir brun à boucle dorée, sacoche de cuir brun, petite lanterne dorée allumée, paire de gants brun chocolat, paire de pieds brun chocolat. Vrai fond transparent (canal alpha), pas de damier dessiné, pas d'ombre, pas de texte, pas de logo.
```

---

*Fin du fichier — version 1.8. Mettre à jour les statuts ☐ / ◐ / ☑ à chaque tri, en même temps que le guide.*
