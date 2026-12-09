# Red Panda & the Lost Lanterns — le jeu

Nom de travail : Panda aventurier (c'est encore le nom des dossiers et du paquet).

Version 0.41.3 · React + Vite (TypeScript) + Phaser 4 · écran d'accueil, introduction, monde 1 « Forêt des lucioles » (carte, ses neuf niveaux et le gardien), monde 2 « Grottes de cristal » (ses neuf niveaux et le gardien Prismal), monde 3 « Village perché » (ses neuf niveaux et le gardien Brindacier), cartes des mondes 4 à 6 (leurs niveaux arrivent), sons et musiques, fenêtres et boutons habillés, plein écran, fenêtre d'installation, jeu hors ligne, réglages en onglets, accueil des nouveaux joueurs et niveau d'entraînement sur le modèle de Gemmora Blast, petit serveur (sauvegarde automatique en ligne chiffrée, rappel du jour par notification push), mise à jour automatique (phases 0 à 2 du guide, en partie).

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

En développement, `?niveau=w01-02` dans l'adresse ouvre directement un niveau (`w01-01` à `w01-04`, `w01-10`, `w02-01`, `w03-01`).

## Contenu

| Niveau | Nom | Ce qu'on y trouve |
|---|---|---|
| W01-01 | Sentier des lucioles | Saut, plateformes fines, Roncebulle, fleur élastique, passage secret, premier coffre |
| W01-02 | Les racines dorées | Îlot mobile et bassin, Branchotin, plateformes fragiles, plateforme suspendue, levier et porte, plateformes lumineuses, grotte secrète |
| W01-03 | Le ruisseau des feuilles | Gué de pierres et de troncs, pont de corde, îlot mobile, escargot de mousse (il s'arrête surpris, rentre dans sa coquille sous la lanterne ou une roulade, et sa coquille fermée fait rebondir), mur secret |
| W01-04 | La clairière des lanternes | Impulsion de lanterne : sceaux de lumière qui lèvent les herses, dalles à feuille à allumer toutes ensemble avant qu'elles s'éteignent, plateformes lumineuses, cabane fermée (fragment), mur secret |
| W01-05 | Les lianes suspendues | Grimper : falaises à monter par une liane, vides franchis de liane en liane, puits à descendre jusqu'à l'entrée d'un tunnel, coffre au fond du puits (fragment), fragments en haut des lianes |
| W01-06 | Le vallon des vents | Plané sans compte ; courants ascendants qui portent le panda en planant, vallon de trois courants, abri au mur fissuré (coffre), longue descente relancée par un courant |
| W01-07 | Les fleurs de ressort | Enchaînements de rebonds : piliers fleuris au-dessus du vide, rebond appuyé (Saut en touchant la fleur) pour les falaises de cinq tuiles, île au coffre, fleur sur une planche basse |
| W01-08 | Le chemin des lucioles | Caisses à pousser sous une planche trop haute, tunnel fermé de terre fissurée à ouvrir en roulade, niche fissurée (fragment), abri au mur fissuré (coffre) |
| W01-09 | L'arbre aux mille balises | Combinaison, une balise par épreuve : plateformes lumineuses, liane, piliers fleuris, tunnel en roulade, caisse, courants, dalles et sceau, niche secrète |
| W01-10 | Le sanctuaire de Sylvandre | Gardien à apaiser : esquiver ses gestes, puis rallumer trois relais avec la lanterne |
| W02-01 | La galerie des échos | Grottes de cristal : pointes au sol et au plafond, Éclatillon (il s'illumine puis bondit), bassin souterrain, plateformes lumineuses |
| W02-02 | Le tunnel des reflets | Stalactites qui se détachent (gravillons qui les annoncent, tremblement quand le panda passe dessous, chute), cheminée aux trois dalles (fragment), voûte basse aux pointes et Éclatillon (ne pas sauter), plateformes lumineuses sous une stalactite, salle secrète ouverte par une stalactite qui brise la roche fissurée (fragment) |
| W02-03 | La chambre des prismes | Résonance : la lanterne réveille les prismes (O10), qui font apparaître des ponts de cristal et réveillent en chaîne les prismes voisins ; prismes permanents ou à durée (ponts qui clignotent avant de disparaître), gouffre en chaîne de trois prismes, îlot en cinq secondes (fragment), lac aux trois prismes, chambre secrète en hauteur (fragment) |
| W02-04 | Les dalles de lumière | Plateformes temporaires : escalier de plateformes lumineuses, ponts de prisme de cinq secondes au-dessus du vide, lac aux plateformes lumineuses sous une stalactite, montée au fragment en rallumant les plateformes, gouffre trop long pour le plané, cabane au mur secret (fragment) |
| W02-05 | Le lac souterrain | Sauts au-dessus de l'eau : dalles et îlots, plateformes mobiles de roche (horizontales, grande sous une stalactite, ascenseurs), pont de prisme et plateformes lumineuses, dalle sous la corniche (fragment), corniche de l'ascenseur (fragment), alcôve secrète en hauteur (fragment) |
| W02-06 | La faille violette | Plané et balises : vides à planer, courants ascendants de la faille (traits turquoise et éclats de cristal), grande traversée relancée par un courant (fragment en haut), ponts de prisme séparés par un vide, montée par deux courants le long de piliers (fragment au sommet), traversée sous les stalactites, rocher secret (fragment) |
| W02-07 | Le couloir des échos | Cristaux-pilons (la colonne de cristal retournée, teintée framboise) : ils s'illuminent, tombent jusqu'au sol, remontent ; couloir en vague (fragment d'un saut sous un cristal au repos), pont de prisme sous un cristal, grande plateforme mobile sous deux cristaux, dalles sous un cristal, salle sous un sol secret (fragment) |
| W02-08 | Le réseau des veines | Relais de lumière (le socle à lanterne du monde 2) : la lanterne les allume, une veine turquoise court jusqu'au prisme qui s'éveille quand tous ses relais brillent ; relais en hauteur atteints par les dalles lumineuses (fragment sur un bloc flottant), relais entre trois cristaux-pilons, salle sous un sol secret avec un relais (fragment), relais facultatif vers des dalles et une corniche (fragment) |
| W02-09 | La cathédrale minérale | Séquence mixte avant le gardien : galerie de stalactites et Éclatillon, lac à la plateforme mobile (fragment d'un saut depuis elle) et pont de prisme, couloir de cristaux-pilons et ses deux relais, courant ascendant jusqu'à un plateau (fragment par une plateforme lumineuse) et vide à planer, salle ouverte par une stalactite (fragment), deux relais pour le dernier pont |
| W02-10 | Le cœur de Prismal | Gardien à apaiser : sauter son coup de queue et sa roulade, s'écarter des stalactites qu'il fait tomber, puis faire résonner trois prismes avec la lanterne quand il s'effondre |
| W03-01 | Les passerelles du matin | Village perché : passerelles de bois sur le vide, planches fragiles, plateforme suspendue, décor qui pend au premier plan |
| W03-02 | Les ateliers du vent | Leviers et poulies : la plateforme suspendue à sa poulie attend son levier, puis monte ; nacelle qui roule sous un câble (moufle) ; échelle vers un grenier (fragment ; en haut, le panda prend pied, Bas le fait redescendre) ; corde jusqu'à une planche haute (fragment) ; longue nacelle ; plancher sous l'atelier (coffre du fragment) et échelle pour remonter ; roues dentées qui tournent |
| W03-03 | Le marché suspendu | Nacelles qui roulent seules sous leurs câbles ; deux fois deux chemins : allée haute par une échelle (fragment) ou allée basse au Branchotin, corde et planches fragiles en haut (fragment) ou nacelle en bas ; nacelle qui monte au grenier (coffre du fragment) |
| W03-04 | La tour des relais | Déblocage du lien des sentiers : l'onde de la lanterne actionne les leviers à portée (posés sur des planches trop hautes pour la main) ; relais du village (veine ambre) qui mettent les poulies en marche ; plané depuis le sommet vers la planche d'un fragment, échelle pour redescendre, nacelle, coffre du plancher haut (fragment), second plané (fragment) |
| W03-05 | Les plateformes de l'horloger | Plateformes qui montent et descendent seules, réglées en décalé (phase) : escalier de trois plateformes sous une poutre à poulies, plateforme qui plonge vers l'atelier du bas (coffre du fragment), échelle, deux plateformes en opposition jusqu'au sommet (fragment), vague de trois plateformes (fragment au-dessus de la dernière) |
| W03-06 | Les greniers fleuris | Trois greniers, trois énigmes : fleur vers la soupente du levier qui lève la herse (fragment) ; caisse contre un seuil, sous l'étagère d'un fragment, à pousser vers l'étagère de la sortie haute ; échelle vers une soupente (coffre du fragment) et levier enfermé dans un placard, actionné à travers la cloison par l'onde de la lanterne |
| W03-07 | Le pont des rubans | Ponts de cordes du village (trois états : intact, craquant, rompu) : ils craquent sous le panda, cèdent 0,9 s plus tard et se raccrochent ; chaîne de trois ponts, corde vers un pont haut (fragment), plateforme de l'horloger vers les ponts du haut, fragment au-dessus d'un pont, échelle vers le plancher du bas (coffre du fragment) |
| W03-08 | Les toits d'ambre | Toits à différentes hauteurs : vides de cinq tuiles à planer, marche d'où l'on retombe en boule dans le mur fissuré sous une maison, fleurs vers le toit haut et la cheminée (fragment), niche fissurée au pied d'un toit, en roulade vers la gauche (fragment), fleur vers le dernier toit, plané au-dessus de la planche d'un fragment |
| W03-09 | Le grand atelier | Séquence mixte avant le gardien : levier haut perché et poulie, deux ponts de cordes, deux relais pour la poulie du sommet, échelle dans un trou du plancher vers l'atelier du bas (coffre du fragment), vague de trois plateformes qui descendent, herse levée par un levier haut perché, deux ponts, fleur vers la soupente (fragment), plané vers la planche d'un fragment |
| W03-10 | Le nid de Brindacier | Gardien à apaiser : s'écarter de l'endroit marqué de son piqué (les corniches n'abritent pas), s'accroupir au sol sous sa rafale, sauter les engrenages qu'il fait rouler, puis relancer trois rouages avec la lanterne quand il s'effondre |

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
  sans animation (cadre et lueur), musique de la forêt, Branchotin comme ennemi du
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
- **Escargot de mousse** (EN02, 0.14.0) : il rampe lentement, s'arrête surpris 0,75 s quand le panda approche, puis
  repart. Lanterne ou roulade rapide : il rentre dans sa coquille 4,5 s (son antenne ressort juste avant la fin) ; sa
  coquille fermée ne blesse plus et fait rebondir le panda (`SNAIL_*` dans `LevelScene.ts`). Tant que le joueur n'a
  jamais rebondi sur une coquille (`shell` dans la sauvegarde), le jeu l'explique par écrit. Les signes jaunes de
  surprise peints sur la planche sont effacés à la découpe (option `erase` de `tools/slice-sprites/config.mjs`).
- **Ruisseau** (W01-09, 0.14.0) : pierres, tronc, pont de corde (extrémités et travées) et berges, posés par le niveau
  au-dessus de l'eau avec une ligne de marche invisible calculée sur chaque pièce (`piece`, `bridge` dans `w01-03.ts`).
- **Blocs fissurés** (0.14.0) : près d'un passage secret, le jeu écrit « Lanterne : le mur fissuré s'effrite » ; près
  d'une terre fissurée, « Roulade : en l'air, garde Bas, le panda retombe en boule et brise la terre fissurée ». Jusque-là, seule la pierre-indice le dessinait.
- **Cartes des mondes 2 et 3** (0.15.1, C08 définitive en 0.16.0) : C07 (grottes) et C08 (village) remplacent les fonds
  d'arène ; les pastilles suivent leurs emplacements (`W02_SLOTS`, `W03_SLOTS` dans `MapScreen.tsx`) : neuf plateformes
  rondes et le balcon de l'atelier pour le gardien.
- **Lianes** (W01-08, PL10, 0.16.0) : en l'air, le panda attrape une liane en la touchant (sauf s'il tient Bas) ; au sol,
  Haut l'y accroche. Saut tenu ou Haut : il grimpe (le téléphone n'a pas de bouton Haut) ; Bas : il descend ; une
  direction avec Saut : il saute de côté. Il lâche la liane en touchant le sol ou en passant son bout. Une liane
  accrochée (`flip` : branche vers la gauche) pend de la branche d'un tronc mort planté au bord du sol (`branchVine` dans
  `w01-05.ts`) ; une liane commencée hors de l'écran tombe de la canopée. Le dernier tronçon est rogné, le bout tassé et
  son haut coupé net caché dans le nœud. Tant que le joueur n'a jamais sauté d'une liane (`vine` dans la sauvegarde),
  le jeu écrit comment grimper. Le bout de branche à gauche du nœud est effacé à la découpe (`eraseWarm` : seuls les
  pixels chauds, l'écorce, partent ; la liane verte reste).
- **Bords des blocs** (0.16.0) : l'extrémité d'herbe (TL01) ne vient pas du même endroit de la planche que la bande
  d'herbe et le remplissage posés dessous ; du côté qui recouvre le bloc, elle s'efface en dégradé (herbe et terre) pour
  s'y fondre, sans trait vertical (`fadeInner` dans la découpe). Sous un bloc d'une seule tuile d'épaisseur, elle est
  tassée en hauteur pour finir avec lui (`capDirt` dans `LevelScene.ts`).
- **Tronçons de liane** (0.16.0) : le haut de chaque tronçon s'efface en dégradé et recouvre le bas du précédent
  (`fadeTop`, `fadeBottom` dans la découpe, `VINE_FADE_PX` dans `LevelScene.ts`) : pas de raccord net le long d'une liane.
- **Courants ascendants** (W01-06, 0.17.0) : `wind` (x milieu, y bas, `w`, `h`). En plané dans la colonne, le panda
  monte jusqu'à son haut et y reste ; il a toujours du plané tant qu'il y est. Hors plané, la chute y est freinée.
  Dessin : colonne d'air pâle qui respire, traits de vent du plané tournés vers le haut et feuilles vertes (`fx_leaf`,
  tirée de FX28 : seuls les pixels vifs sont gardés, `satKey` dans la découpe, le halo de la planche disparaît).
- **Rebond appuyé** (W01-07, 0.18.0) : Saut tenu ou appuyé juste avant de toucher une fleur, ou dans les 0,2 s qui
  suivent, et la fleur renvoie à 307 u au lieu de 203 (`flowerBounceHigh`). Debout sur une fleur, Saut ne fait pas
  sauter (le panda connaît les fleurs, `pads`) : l'appui sert au rebond. Consigne écrite tant que ce n'est pas fait.
- **Caisse à pousser** (O25, PL25, W01-08, 0.19.0) : `crate`, une tuile de côté. Au sol, en avançant contre elle, le
  panda la pousse à 95 u/s ; elle s'arrête contre un mur ou une autre caisse, tombe quand rien ne la porte, et son
  dessus se marche. À la réapparition, les caisses au-delà de la balise reviennent à leur place. Pose de poussée :
  trois images de PL25 v2, la caisse peinte effacée ; la caisse du jeu passe devant les mains coupées.
- **Roulade qui brise** (0.19.0) : retombé en boule (Bas tenu en l'air), le panda rend 35 % de sa vitesse de chute vers
  l'avant (380 u/s après un saut sur le plat) ; la roulade freine de 120 u/s² au lieu de 250. La terre fissurée cède
  au-dessus de 260 u/s : jusqu'ici, aucune roulade ne l'atteignait.
- **Écran du téléphone** (0.17.0) : sur iPhone, l'application installée corrige la bande noire en bas (bogue WebKit
  301108, classe `ios-app`, comme Gemmora Blast) ; couché, la scène descend sous la barre d'accueil et les boutons du
  bas s'en écartent (`--sb`). Sur la carte, au doigt, pastilles de 66 px, boutons ronds de 62 px, bouton Jouer de 54 px ;
  les flèches de monde sont en bas, de part et d'autre du panneau du niveau.
- **Dalles lumineuses et sceaux** (TL07, O08, 0.15.0) : la lanterne allume une dalle six secondes (la feuille pâlit
  et clignote 1,6 s avant de s'éteindre) ; on peut monter dessus. Un sceau visé par des dalles (`target`) reste pris
  dans les lianes tant qu'elles ne sont pas toutes allumées ensemble ; il s'éveille alors seul. Un sceau libre
  s'éveille d'un coup de lanterne. Éveillé, il lève la herse qu'il vise (même `target` qu'un levier). Le jeu écrit
  quoi faire près d'un sceau ou de ses dalles.
- **Fenêtres sur écran bas** : la scène est un conteneur CSS mesuré en largeur et en hauteur ; les fenêtres passent en
  version compacte sous 700 px de large ou 470 px de haut ; leurs boutons, espaces et cadres suivent alors la
  hauteur de la scène (`cqh`), pour garder l'épaisseur d'un pouce sur un téléphone couché. Le panda de la pause et des résultats reste à côté de la
  fenêtre tant que la marge le permet (téléphone couché) et disparaît sur une scène étroite. Un fond couleur parchemin
  est glissé sous le raccord entre le bord et le centre du cadre : sur téléphone, ce raccord laissait voir un filet
  de décor de chaque côté. Même remède pour les boutons de bois et le bandeau de titre : le milieu de leur image est
  glissé 3 px sous chaque bout arrondi. Depuis 0.13.5, ce fond est celui de l'élément qui dessine le bouton et porte
  son ombre (`::before`), et non plus un élément à part : posé en dessous, il laissait l'ombre passer par la fente,
  d'où un trait de chaque côté du bouton, visible aussi sur ordinateur.

## Serveur (sauvegarde en ligne, rappel du jour)

Dossier `server/`, sur le modèle du serveur de Gemmora Blast (Node 22, une seule dépendance : `web-push`). Il est
facultatif : sans lui, le jeu fonctionne entièrement, seules la sauvegarde en ligne et le rappel restent indisponibles.

```bash
npm --prefix server install
npm run server        # port 8788 ; `npm run dev` lui passe /api (proxy de Vite)
npm run test:server
```

- **Sauvegarde automatique** (`src/game/cloud.ts`) : chiffrée de bout en bout avec une clé tirée d'un code de
  récupération de 16 caractères que seul le joueur connaît ; le serveur ne reçoit qu'un numéro et un paquet illisible.
  Envoyée 4 s après chaque progrès, relue au retour sur le jeu et au retour du réseau ; deux appareils qui ont avancé
  chacun de leur côté ouvrent « Deux progressions » (`ui/ConflictDialog.tsx`). Carte du code à copier, enregistrer
  (image ou PDF) ou imprimer. Export et import d'un fichier en plus, sans serveur.
- **Rappel du jour** (`src/game/reminder.ts`) : une notification push par jour, à l'heure choisie, seulement si le
  joueur n'a pas encore joué ce jour-là. Le serveur ne connaît que l'abonnement, l'heure, le fuseau, le prochain niveau
  et le dernier jour joué. Ne marche que dans la version construite (service worker).
- **Version** : `GET /api/health` donne la version du serveur, construite avec le jeu ; Réglages → À propos s'en sert
  pour dire si le jeu est à jour, et propose de forcer la mise à jour sinon.
- **Données** (`DATA_DIR`, `server/data/` en local, jamais versionné) : sauvegardes (5 dernières versions, effacées
  après un an sans envoi), abonnements, clés VAPID (`vapid.json`, à conserver : perdues, chaque appareil doit réactiver
  son rappel). `VAPID_SUBJECT` : voir `.env.example`.
- **Accès réservé** (`server/src/access.mjs`) : tant que `ACCESS_PASSWORD` est renseigné, le jeu et l'API ne
  s'ouvrent qu'après le mot de passe (page de connexion, puis cookie signé d'un an, qui marche aussi dans le jeu
  installé ; changer le mot de passe déconnecte tout le monde). Le site n'est alors pas indexé (`X-Robots-Tag`,
  `robots.txt`). Restent ouverts : `/api/health`, le manifeste et les icônes. Pas d'authentification HTTP « Basic » :
  un jeu installé sur iPhone la redemande sans cesse. 10 essais par quart d'heure et par adresse, une seconde
  d'attente par erreur.

## Déploiement sur le VPS

Version de développement privée sur **https://panda-dev.rodolphe-augusto.fr**, comme Gemmora Blast : un seul
conteneur Docker (`panda`) construit le jeu et le sert avec le serveur (`Dockerfile`), derrière le Traefik partagé
(réseau `traefik-public`, certificats Let's Encrypt, `security-headers@file`), sans port publié
(`docker-compose.vps.yml`). Le VPS suit `main` dans `/opt/panda-dev` (racine du dépôt ; le jeu est dans `jeu/`).

Installation (une fois, faite le 9 déc. 2026) :

```bash
# Dépôt privé : clé de déploiement en lecture seule, alias github-red-panda dans ~/.ssh/config de deploy
git clone git@github-red-panda:rodolphe37/red-panda-game.git /opt/panda-dev
cd /opt/panda-dev/jeu && cp .env.example .env   # ACCESS_PASSWORD, COMPOSE_FILE, PANDA_HOST, PANDA_UID/GID
mkdir -p data && scripts/deploy.sh
```

- **CI** (`.github/workflows/ci.yml`, à la racine du dépôt) : à chaque push et pull request, lint (le moindre avertissement fait échouer), tests (`npm test` :
  contrôle des niveaux `scripts/check-levels.mjs` et tests du serveur) puis build. Si quelque chose échoue, rien
  n'est déployé.
- **Déploiement** : à chaque tag `vX.Y.Z`, la CI teste, construit, puis lance `jeu/scripts/deploy.sh` sur le VPS par
  une clé SSH à commande forcée (secrets `VPS_SSH_KEY` et `VPS_KNOWN_HOSTS`). Le script fait `git pull` et
  reconstruit le seul conteneur `panda` ; la CI vérifie ensuite que `/api/health` annonce la nouvelle version.
- **Mot de passe** : `ACCESS_PASSWORD` dans `/opt/panda-dev/jeu/.env` (et sur le Mac, hors du dépôt, dans
  `runner-game/panda-dev-mot-de-passe.txt`). Le changer : modifier `.env`, puis `docker compose up -d panda`.
- **Données** : `/opt/panda-dev/jeu/data` (clés VAPID à conserver, abonnements, sauvegardes chiffrées).

Publier une version (un numéro neuf à chaque fois, jamais un tag réutilisé) : même numéro dans `package.json` et `server/package.json`, commit et push sur `main`, puis

```bash
git tag -a v0.41.3 -m "Red Panda v0.41.3" && git push origin v0.41.3
```

Redéployer à la main : `ssh -i ~/.ssh/id_ed25519_deploy deploy@164.132.79.143 /opt/panda-dev/jeu/scripts/deploy.sh`.

## Réglages, accueil et mises à jour

- **Réglages** (`ui/SettingsPanel.tsx`) : la fenêtre parchemin, en cinq onglets (Son, Jeu, Aventure, Sauvegarde,
  À propos). Le jeu se joue couché : la rangée d'onglets reste en haut, seul le contenu de l'onglet défile.
- **Accueil des nouveaux joueurs** (`ui/WelcomeScreen.tsx`, `game/welcome.ts`) : au tout premier lancement, l'histoire
  passe d'abord, puis l'accueil s'ouvre sur la carte (bienvenue, langue, sons, installation, sauvegarde, commandes).
  Une seule fois par appareil ; « Revoir l'accueil » dans Réglages → Jeu. En développement, `?accueil` le montre à
  chaque chargement.
- **Mise à jour automatique** (`game/appUpdate.ts`, `ui/UpdateBanner.tsx`), comme Gemmora Blast : bandeau « Nouvelle
  version trouvée », puis « installée, redémarrage… » ; jamais en plein niveau (elle attend le retour sur la carte).
  En développement : `?maj=installing`, `?maj=ready`, `?derniere=9.9.9`.
- **Entraînement** (`game/level/training.ts`, lancé par `game/training.ts`) : un petit parcours en forêt qui montre
  chaque geste (marcher, sauter, saut tenu, traverser une planche, planer, glisser, roulade dans la terre fissurée,
  lanterne, fleur, levier, coffre, Roncebulle), chacun avec sa consigne écrite (`lesson` du `LevelBuilder`). Une main
  (`tuto_hand.webp`, découpée de l'icône I08 « tactile ») montre l'endroit dans le niveau et, sur écran tactile, tapote
  le bouton à utiliser (`hud.tutoKey`). Proposé à la dernière étape de l'accueil (« M'entraîner ») et dans
  Réglages → Jeu. Il n'est pas sur la carte et n'enregistre rien, sauf `trained` dans la sauvegarde. En développement :
  `?niveau=entrainement`. Parcours vérifié par un robot clavier (saut du bord ou plus tôt, rebond droit ou en avançant).

## Sons

Les sons sont préparés par `npm run audio` (`tools/audio/build.mjs`, qui demande `ffmpeg`) : il lit les sources de
`../audio/`, ramène les effets à la même crête et les musiques au même volume perçu, et écrit des M4A dans
`public/assets/audio/` (`sfx/`, `music/`, et `sources.json` qui garde la provenance de chaque fichier). Pour changer un
son : modifier la table du script, relancer, puis ajuster son volume de mixage dans `src/game/audio.ts`.

Les effets sont décodés au premier geste du joueur ; les musiques sont lues en flux (menu, forêt, gardien), baissent en
pause et sur les résultats. Sons, musique, leurs volumes et les vibrations (Android) se règlent dans Réglages et sont gardés dans le navigateur.

**Licences :** les crédits obligatoires (`../audio/CREDITS.md`) sont affichés dans Réglages → À propos. Ne pas publier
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

Pentes, accrochage, plaques de pression (O12, la caisse pourra s'y poser), boutique, manette, tests automatisés,
traduction (l'interface est en français ; Réglages et accueil montrent déjà la langue), reste de l'habillage de l'interface (curseurs, barre de chargement, HUD,
logo-titre : prompts dans `../prompts-chatgpt.md`, partie commune C.1), suite des mondes 2 et 3 (neuf niveaux aux grottes, neuf au village ; restent les ennemis EN06 à EN12, les gardiens Prismal et Brindacier, les pièges, les cartes et l'animation des portails : guide § 12.10), mécanismes du village (poulies, nacelles, cordes, échelles, ponts de cordes : en jeu depuis W03-02).
Les sons retenus sont un premier choix : à écouter en jouant et à ajuster.
Le poids de `public/assets/` (19 Mo, dont 5 Mo de sons lus à la demande) dépasse le budget de 6 Mo du premier chargement :
à réduire avant publication.
