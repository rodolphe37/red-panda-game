# Red Panda & the Lost Lanterns — le jeu

Nom de travail : Panda aventurier (c'est encore le nom des dossiers et du paquet).

Version 0.13.5 · React + Vite (TypeScript) + Phaser 4 · écran d'accueil, introduction, monde 1 « Forêt des lucioles » (carte, deux niveaux et le gardien), premiers niveaux des mondes 2 « Grottes de cristal » et 3 « Village perché », sons et musiques, fenêtres et boutons habillés, plein écran, fenêtre d'installation, jeu hors ligne (phases 0 à 2 du guide, en partie).

## Lancer

```bash
npm install
npm run dev
```

### Essayer sur un téléphone

Téléphone et ordinateur sur le même Wi-Fi :

```bash
npm run dev:tel
```

La commande affiche une ligne `Network: http://192.168.x.x:5184/` : ouvrir cette adresse dans le navigateur du
téléphone, tenu à l'horizontale. Elle peut tourner en même temps que `npm run dev` (port et cache séparés). Si la page
ne s'ouvre pas : vérifier le pare-feu de l'ordinateur et que le Wi-Fi n'isole pas les appareils (réseau « invité »).

Certaines fonctions n'existent que sur une adresse sûre (https), comme l'écran qui reste allumé. Pour les essayer sur
le téléphone :

```bash
npm run dev:tel:https
```

L'adresse devient `https://192.168.x.x:5186/`. Le certificat est fabriqué sur place par `vite.config.ts` (openssl), au
nom de l'adresse Wi-Fi de l'ordinateur, dans `certificat-test/` (jamais publié ; refait si l'adresse change). Port et
cache à part : la commande peut tourner à côté des deux autres. Deux façons de passer l'avertissement du téléphone :

1. **L'accepter** : Chrome, « Paramètres avancés » puis « Continuer vers le site » ; Safari, « Afficher les détails »
   puis « consulter ce site web ».
2. **Installer le certificat sur l'iPhone** (plus d'avertissement du tout) : avec `npm run dev:tel` lancé, ouvrir
   `http://192.168.x.x:5184/certificat-test.crt` dans Safari et autoriser le téléchargement du profil ; puis
   Réglages → « Profil téléchargé » → Installer ; enfin Réglages → Général → Informations → Réglages des certificats →
   activer « Red Panda - test local ». Le fichier peut aussi être envoyé par AirDrop
   (`certificat-test/red-panda-test.crt`). À retirer du téléphone quand les essais sont finis
   (Réglages → Général → VPN et gestion de l'appareil).

L'installation du jeu, elle, demande un vrai certificat : elle reste réservée à la version publiée.

En développement, `?niveau=w01-02` dans l'adresse ouvre directement un niveau (`w01-01`, `w01-02`, `w01-10`).

## Contenu

| Niveau | Nom | Ce qu'on y trouve |
|---|---|---|
| W01-01 | Sentier des lucioles | Saut, plateformes fines, Roncebulle, fleur élastique, passage secret, premier coffre |
| W01-02 | Les racines dorées | Îlot mobile et bassin, Branchotin, plateformes fragiles, plateforme suspendue, levier et porte, plateformes lumineuses, grotte secrète |
| W01-10 | Le sanctuaire de Sylvandre | Gardien à apaiser : esquiver ses gestes, puis rallumer trois relais avec la lanterne |
| W02-01 | La galerie des échos | Grottes de cristal : pointes au sol et au plafond, Éclatillon (il s'illumine puis bondit), bassin souterrain, plateformes lumineuses |
| W03-01 | Les passerelles du matin | Village perché : passerelles de bois sur le vide, planches fragiles, plateforme suspendue, décor qui pend au premier plan |

Le jeu s'ouvre sur l'écran d'accueil ; le premier « Jouer » montre l'introduction en quatre images (rejouable par « Histoire »).
La carte débloque les niveaux dans cet ordre ; ses flèches passent d'un monde à l'autre (pour l'instant, le premier niveau de chaque monde est ouvert d'emblée, le temps de construire les mondes). En développement, `?tout=1` ouvre tous les niveaux et `?niveau=w02-01` lance un niveau directement. La progression (niveaux terminés, distinctions, meilleur temps) est gardée
dans le navigateur ; « Effacer la progression de la carte » est dans le panneau de réglage (T).

## Commandes

| Action | Clavier | Tactile |
|---|---|---|
| Marcher, courir | Flèches ou Q / D | flèches gauche et droite |
| Sauter (maintenir = plus haut) | Espace | patte |
| Glissade | Bas en courant | flèche bas en courant |
| Roulade | Bas en l'air (maintenir) | flèche bas en l'air |
| Traverser une plateforme fine | Bas + Espace | flèche bas + patte |
| Lanterne | E | lanterne |
| Ouvrir un coffre, actionner un levier | F ou Haut | main |
| Pause | Échap | bouton Pause |
| Réglages (volume, crédits) | — | engrenage (accueil, carte, jeu, pause) |
| Panneau de réglage de la physique | T | Réglages → « Physique (T) » |

## Images

Les images du jeu sont découpées depuis `../references/` par `npm run assets` (`tools/slice-sprites/`), qui écrit
`public/assets/` en WebP et le manifeste `public/assets/manifest.json`. Pour ajouter une planche : une ligne dans
`tools/slice-sprites/config.mjs`, puis `npm run assets` (ou `node tools/slice-sprites/slice.mjs clé1 clé2` pour ne
redécouper que certaines planches).

Chaque image du manifeste peut porter un lot (`pack`) : sans lot, elle est chargée au démarrage ; `boss`, à l'entrée de
l'arène seulement ; `dom`, jamais par Phaser, car seule l'interface React l'utilise (carte, icônes, illustrations).

## Installation et plein écran

- **Fenêtre d'installation** (`src/ui/Install.tsx`, `src/game/install.ts`, même logique que Gemmora Blast et Lumélia Tile) :
  posée en bas de l'accueil, elle reste jusqu'à ce que le joueur installe le jeu ou la ferme (« Plus tard » est retenu sur
  l'appareil ; les réglages gardent un bouton « Installer »). Chrome et Edge : bouton « Installer » ; Safari sur iPhone et
  iPad : la consigne « Partager puis Sur l'écran d'accueil ». Pour la voir en développement sans rien installer :
  `?installer=android` ou `?installer=ios`.
- Le navigateur ne propose l'installation que sur une adresse sûre (**https** ou `localhost`) : elle n'apparaît donc pas
  sur l'adresse Wi-Fi de `npm run dev:tel`.
- **Manifeste** : `public/manifest.webmanifest` (plein écran, paysage). **Icônes** : `npm run icons` les fabrique à partir
  des deux images A03 de `../references/05-illustrations/` : l'icône du jeu (`pwa-*.png`, `apple-touch-icon.png`) et la
  silhouette blanche (`pwa-monochrome-512.png`, et `push-badge.png` pour la barre d'état des futures notifications).
- **Plein écran** (`src/game/fullscreen.ts`) : bouton rond de l'accueil, case des réglages, et tout seul au toucher de
  « Jouer » sur un écran tactile, avec blocage en paysage quand le téléphone le permet. Safari sur iPhone ne le permet pas
  pour une page : il faut installer le jeu.
- **Hors ligne** : le service worker `src/sw.ts` (vite-plugin-pwa et Workbox, comme Gemmora Blast) garde tout le jeu sur
  l'appareil (code, images, sons, musiques : environ 18 Mo) ; les musiques, lues par morceaux, sont servies depuis cette
  copie. Il n'existe que dans la version construite (`npm run build` puis `npm run preview`), jamais en développement.
  `src/game/appUpdate.ts` l'enregistre et, quand une nouvelle version est arrivée, recharge la page hors d'un niveau.
- **Téléphone debout ou fenêtre trop petite** : le panneau « Tourne ton téléphone » n'arrive qu'après le chargement.
  Pendant le chargement, l'écran de chargement couvre toute la page (illustration en hauteur sur un téléphone debout).
- **Pas de bandes noires** : l'accueil, l'introduction, la carte et le chargement occupent eux aussi toute la largeur
  (`.stage.wide` partout sauf dans l'arène du gardien), et la scène passe sous l'encoche de la caméra : seuls les
  boutons et compteurs ancrés à un bord s'en écartent (`--sl`, `--sr`, tirés de `env(safe-area-inset-*)`). Sur la
  carte, les pastilles sont posées dans un calque à la forme de l'image (`.map-board`) pour rester sur leurs
  clairières quand l'image est rognée ; le titre passe alors au centre. L'arène reste en 16:9 : son illustration
  floutée remplit les marges (`.app.arena`).
- **Petits écrans** : dans un niveau, la scène occupe toute la largeur d'un téléphone couché (jusqu'à 2,4:1, classe
  `.stage.wide`) et la caméra se rapproche (jusqu'à × 1,6) pour que le panda et le décor restent lisibles. Tout est
  réglé par `applyView` dans `LevelScene.ts`, qui change la taille du jeu Phaser et le zoom à chaque changement de
  taille de l'écran. L'arène du gardien garde le 16:9 et sa vue entière. En développement, `?zoom=1.6` force le
  rapprochement sur ordinateur.
- **Commandes tactiles** (`src/ui/TouchControls.tsx`) : chaque bouton suit ses propres doigts, on peut donc avancer
  et sauter en même temps. La zone sensible dépasse le dessin du bouton, jusqu'au bord de l'écran pour les boutons des
  coins. Un appui très bref sur le saut est tenu 130 ms (`minHold`) pour donner un vrai saut et non un sursaut.
  Les trois flèches de gauche forment une seule zone (`DirPad`) : le pouce glisse de l'une à l'autre sans rien
  lâcher, et « bas » ne se déclenche que si le doigt se pose dessus, jamais en passant. Sur écran tactile, le saut
  est mémorisé 70 ms de plus avant l'atterrissage et pardonné 50 ms de plus après le bord (`eff` dans `tuning.ts`).
  Bas + saut ne traverse que les vraies planches : sur une plateforme fragile, mobile ou lumineuse, on saute.
- **Aucun bouton ne reste enfoncé** (0.13.0) : les doigts sont suivis par `useFingers`, qui relit la liste des doigts
  réellement posés (`touches`) à chaque événement tactile de la page. Un « doigt levé » perdu par le téléphone (deux
  pouces levés presque ensemble, geste du système au bord de l'écran) ne laisse donc plus le panda avancer tout seul.
  Tout est relâché quand la page perd la main ou quand les boutons quittent l'écran. Au clavier, sur Mac, une touche
  tenue pendant un raccourci avec Cmd (capture d'écran) n'envoie pas son relâchement : dès que Cmd entre en jeu,
  `src/game/input.ts` lâche toutes les touches.
- **Écran allumé** (`src/game/wakeLock.ts`, 0.13.0) : tant que le jeu est affiché, le téléphone ne se met pas en
  veille (fonction « Screen Wake Lock » : Chrome et Edge sur Android, Safari à partir d'iOS 16.4). Le navigateur ne
  l'accorde que sur une adresse sûre (**https** ou `localhost`) : elle n'agit pas sur l'adresse Wi-Fi de
  `npm run dev:tel` ; pour l'essayer sur le téléphone, `npm run dev:tel:https` (0.13.1).
- **Planés comptés** : avant le niveau 6 de la forêt, où le plané devait se débloquer, un niveau n'en donne que
  quelques-uns (`glides` dans le registre `level/index.ts` : 2 pour W01-01 et W01-02 ; absent = illimité). Il faut alors
  rappuyer sur Saut en l'air et garder appuyé ; la charge n'est dépensée qu'après 0,2 s de plané, et toutes sont
  rendues à chaque réapparition. Le HUD montre une plume par plané (icône I07, planche `ui_power`), grisée une fois
  dépensée.
- **Plané** : ouvert dès le premier niveau (`glideUnlocked` dans `tuning.ts`). En l'air, garder Saut appuyé : le panda
  descend lentement pendant 1,5 s et va environ deux fois et demie plus loin (290 u au lieu de 117 u pour un saut bref). Après le
  premier saut d'un niveau, le jeu l'écrit à l'écran et le bouton de saut bat, jusqu'à ce que le joueur ait plané une
  fois (mémorisé dans la sauvegarde). Pas de second saut en l'air : décision du 8 décembre 2026.
- **Mondes et thèmes** : `LevelData.theme` (`forest`, `caves`, `village`, `arena`) choisit dans `THEMES`
  (`LevelScene.ts`) les images du monde : couches de parallaxe, bande de sol, remplissage, embouts, dessous des
  blocs suspendus, planches, eau, bloc cassable, portail, teintes. Au village, le bout de planche qui dépasse d'une passerelle porte le panda (`capStand`). Les images d'un monde sont découpées aux mêmes
  tailles que celles de la forêt, le code du terrain est donc commun. Provisoire dans les mondes 2 et 3 : portail
  sans animation (cadre et lueur), carte posée sur le fond d'arène, musique de la forêt, Branchotin comme ennemi du
  village.
- **Éclatillon** (grottes) : immobile, il s'illumine 0,65 s quand le panda approche sur son palier, bondit en arc
  vers lui, puis se repose ; un coup de lanterne le met à l'abri. **Pointes** (`spikes`, option `down` pour le
  plafond) : boîte de contact plus petite que le dessin.
- **Plateformes lumineuses** : éteintes, elles ne sont qu'un contour en pointillé sans collision ; la lanterne leur
  donne corps six secondes. Quand une plateforme éteinte est à portée, le jeu affiche « Lanterne : fais apparaître la
  plateforme » et, sur écran tactile, le bouton de la lanterne bat (`.pad.call`).
- **Herse du rempart** (niveau 2) : la porte O14, dessinée de face, se lisait comme une entrée ; une herse (O26,
  planche `gate`, deux états) barre maintenant le passage. Le levier allume son médaillon, puis elle monte dans le
  plafond du rempart (`openDoor`, course `GATE_LIFT`) : elle est dessinée derrière la terre, qui la masque.
- **Fenêtres sur écran bas** : la scène est un conteneur CSS mesuré en largeur et en hauteur ; les fenêtres passent en
  version compacte sous 700 px de large ou 470 px de haut ; leurs boutons, espaces et cadres suivent alors la
  hauteur de la scène (`cqh`), pour garder l'épaisseur d'un pouce sur un téléphone couché. Le panda de la pause et des résultats reste à côté de la
  fenêtre tant que la marge le permet (téléphone couché) et disparaît sur une scène étroite. Un fond couleur parchemin
  est glissé sous le raccord entre le bord et le centre du cadre : sur téléphone, ce raccord laissait voir un filet
  de décor de chaque côté. Même remède pour les boutons de bois et le bandeau de titre : le milieu de leur image est
  glissé 3 px sous chaque bout arrondi. Depuis 0.13.5, ce fond est celui de l'élément qui dessine le bouton et porte
  son ombre (`::before`), et non plus un élément à part : posé en dessous, il laissait l'ombre passer par la fente,
  d'où un trait de chaque côté du bouton, visible aussi sur ordinateur.

## Sons

Les sons sont préparés par `npm run audio` (`tools/audio/build.mjs`, qui demande `ffmpeg`) : il lit les sources de
`../audio/`, ramène les effets à la même crête et les musiques au même volume perçu, et écrit des M4A dans
`public/assets/audio/` (`sfx/`, `music/`, et `sources.json` qui garde la provenance de chaque fichier). Pour changer un
son : modifier la table du script, relancer, puis ajuster son volume de mixage dans `src/game/audio.ts`.

Les effets sont décodés au premier geste du joueur ; les musiques sont lues en flux (menu, forêt, gardien), baissent en
pause et sur les résultats. Volumes et coupure du son se règlent dans Réglages et sont gardés dans le navigateur.

**Licences :** les crédits obligatoires (`../audio/CREDITS.md`) sont affichés dans Réglages → Crédits. Ne pas publier
`../audio/` ni `public/assets/audio/` dans un dépôt public.

## Organisation

- `src/game/tuning.ts` : valeurs de physique du guide (§ 5), modifiables en direct.
- `src/game/player.ts` : machine d'états du panda, sans dépendance au rendu.
- `src/game/physics.ts` : collisions AABB, plateformes traversables fixes ou mobiles.
- `src/game/level/` : contrat de niveau, constructeur (`builder.ts`, dont l'habillage automatique `dress`), les niveaux
  écrits en code (LDtk plus tard) et leur registre (`index.ts`).
- `src/game/save.ts` : progression et déblocage.
- `src/game/audio.ts` : moteur audio (Web Audio), mixage, choix de la musique selon l'écran, réglages du joueur.
- `src/game/scenes/` : chargement, animations, scène de niveau (pas fixe 60 Hz, rendu interpolé, caméra, parallaxe,
  mécanismes) et combat d'apaisement de Sylvandre (`SylvandreFight.ts`).
- `src/ui/` : accueil, introduction, carte du monde, HUD, pause, résultats, réglages (fenêtres : composant `Card`,
  parchemin et bandeau étirés par `border-image`, boutons de bois ; images `btn_*`, `panel`, `ribbon` du lot `dom`),
  commandes tactiles, panneau de réglage de la physique, écran « Tourne ton téléphone ».

## Pas encore fait

Pentes, pousser une caisse, grimpe, accrochage, niveaux 3 à 9 de la forêt, boutique, notifications (l'icône de la barre d'état est prête), manette, tests automatisés,
traduction (l'interface est en français), reste de l'habillage de l'interface (curseurs, barre de chargement, HUD,
logo-titre : prompts dans `../prompts-chatgpt.md` § 2.11), suite des mondes 2 et 3 (un niveau chacun ; restent les ennemis EN06 à EN12, les gardiens Prismal et Brindacier, les pièges, les cartes et l'animation des portails : guide § 12.10), mécanismes du village (corde, échelle, poulie : images triées, code à écrire).
Les sons retenus sont un premier choix : à écouter en jouant et à ajuster.
Le poids de `public/assets/` (19 Mo, dont 5 Mo de sons lus à la demande) dépasse le budget de 6 Mo du premier chargement :
à réduire avant publication.
