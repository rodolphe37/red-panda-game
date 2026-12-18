# Nima & the Lost Lanterns

Jeu de plateforme en 2D à défilement horizontal, en application web installable (PWA) qui fonctionne sur ordinateur, téléphone et tablette, même hors ligne. Un petit panda roux en peluche traverse des contrées dont les lanternes se sont éteintes : il rallume les balises, trouve les chemins cachés et **apaise** les gardiens au lieu de les combattre.

- **Nom de travail :** « Panda aventurier ». C'est encore le nom des dossiers, du paquet npm et des clés de sauvegarde.
- **Modèle :** gratuit, sans publicité ni achat réel.
- **État :** en développement, version **0.86.1** du jeu (`jeu/package.json`).

---

## Démarrer le jeu

Les commandes se lancent dans le dossier `jeu/`.

### Prérequis

| Outil | Pourquoi | Version |
| --- | --- | --- |
| Node.js + npm | Tout le projet | Node 20.19 ou plus, ou 22.12 ou plus (Vite 8) |
| openssl | Seulement pour le mode https (certificat de test) | Celui de macOS suffit |
| ffmpeg | Seulement pour `npm run audio` | Toute version récente |

```bash
cd jeu
```

```bash
npm install
```

### Lancer

| Mode | Commande | Adresse | Usage |
| --- | --- | --- | --- |
| **http**, sur l'ordinateur | `npm run dev` | http://localhost:5173 | Le développement habituel. `localhost` compte comme adresse sûre : l'installation et l'écran allumé y fonctionnent aussi. |
| **http**, sur un téléphone (même Wi-Fi) | `npm run dev:tel` | http://192.168.1.127:5184 sur le téléphone (http://localhost:5184 sur le Mac) | Essai sur le téléphone, tenu à l'horizontale. Les fonctions réservées au https n'y marchent pas. |
| **https**, sur l'ordinateur et le téléphone | `npm run dev:tel:https` | https://192.168.1.127:5186 sur le téléphone, https://localhost:5186 sur le Mac | Pour l'écran qui reste allumé et les autres fonctions réservées aux adresses sûres. Certificat de test fabriqué sur place. |
| Version construite (hors ligne) | `npm run build`, puis `npm run preview` | http://localhost:4173 | Seule version qui a le service worker, donc le jeu hors ligne. |
| Certificat à installer sur l'iPhone | `npm run dev:tel` (après un premier `dev:tel:https`) | http://192.168.1.127:5184/certificat-test.crt, à ouvrir dans Safari | Supprime l'avertissement du https (marche à suivre plus bas). |

**192.168.1.127** est l'adresse Wi-Fi du Mac sur la box de la maison, relevée le 8 décembre 2026. Elle peut changer, par exemple après un redémarrage de la box ou sur un autre réseau. Les commandes `dev:tel` et `dev:tel:https` affichent toujours la bonne adresse à la ligne `Network:`. On peut aussi la retrouver avec cette commande :

```bash
ipconfig getifaddr en0
```

Si elle a changé, remplacer 192.168.1.127 par la nouvelle dans les adresses ci-dessus. Le certificat https est refait tout seul au lancement suivant de `dev:tel:https`, mais il faut alors le réinstaller sur l'iPhone.

Commande http, sur l'ordinateur :

```bash
npm run dev
```

Commande http, pour le téléphone :

```bash
npm run dev:tel
```

Commande https (ordinateur et téléphone) :

```bash
npm run dev:tel:https
```

Version construite :

```bash
npm run build
```

```bash
npm run preview
```

Les trois serveurs de développement ont chacun leur port et leur cache Vite : ils peuvent tourner en même temps. Si la page ne s'ouvre pas sur le téléphone, vérifier trois choses : que le téléphone est sur le même Wi-Fi, que le pare-feu du Mac laisse passer Node, et que le Wi-Fi n'isole pas les appareils (réseau « invité »).

**Certificat https.** `vite.config.ts` le fabrique avec openssl au nom de `localhost` et des adresses du Mac, dans `jeu/certificat-test/`. Ce dossier ne doit jamais être publié, car il contient une clé privée. Le certificat est refait quand l'adresse Wi-Fi change. Le navigateur affiche un avertissement qu'il faut accepter :
- **Chrome :** « Paramètres avancés », puis « Continuer vers le site ».
- **Safari :** « Afficher les détails », puis « consulter ce site web ».

Sur iPhone, on peut aussi installer le certificat pour ne plus avoir d'avertissement : la marche à suivre est dans [jeu/README.md](jeu/README.md#essayer-sur-un-téléphone). Pour installer le jeu comme une application, il faut un vrai certificat : ce n'est possible que sur la version publiée.

Avec Claude Code, la configuration `.claude/launch.json` (dossier parent) lance le jeu sur le port 5183 (`panda-aventurier`) et la version construite sur le port 4183 (`panda-construit`).

### Raccourcis de développement

| Dans l'adresse ou au clavier | Effet |
| --- | --- |
| `?niveau=w01-02` | Ouvre directement un niveau (`w01-01`, `w01-02`, `w01-10`, `w02-01`, `w03-01`) |
| `?tout=1` | Débloque tous les niveaux de la carte |
| `?zoom=1.6` | Force le zoom de la caméra des téléphones sur l'ordinateur |
| `?installer=android` ou `?installer=ios` | Affiche la fenêtre d'installation sans rien installer |
| Touche **T** | Panneau de réglage de la physique, en direct |
| Console : `window.__level.stepSim(1/60)`, `window.__audio.state()` | Avancer la simulation pas à pas, lire l'état du son |

### Autres commandes (dans `jeu/`)

| Commande | Rôle |
| --- | --- |
| `npm run assets` | Découpe les planches de `../references/` en images WebP dans `public/assets/`, avec leur manifeste. Les images du jeu ne se retouchent jamais à la main : on modifie la planche ou `tools/slice-sprites/config.mjs`, puis on relance. |
| `npm run audio` | Prépare les sons et les musiques à partir de `../audio/` (demande ffmpeg). |
| `npm run icons` | Fabrique les icônes de l'application à partir des images A03. |
| `npm run lint` | Vérifie le code (oxlint). |
| `npm run build` | Vérifie les types, construit la version publiable dans `dist/`, puis contrôle le service worker (`scripts/check-sw.mjs`) : tout ce qu'il garde sur l'appareil doit pouvoir se mettre à jour. |

---

## Jouer

| Action | Clavier | Tactile |
| --- | --- | --- |
| Marcher, courir | Flèches ou Q / D | Flèches gauche et droite |
| Sauter (maintenir pour monter plus haut) | Espace | Patte |
| Planer | Garder Espace en l'air | Garder la patte en l'air |
| Glissade / roulade | Bas en courant / bas en l'air | Flèche bas |
| Traverser une plateforme fine | Bas + Espace | Flèche bas + patte |
| Lanterne | E | Lanterne |
| Coffre, levier | F ou Haut | Main |
| Pause | Échap | Bouton Pause |

**Manette de jeu (0.89.0)** : sur ordinateur, toute manette à disposition standard (Xbox, PlayStation, Switch Pro, la plupart des manettes USB ou Bluetooth). En jeu : croix ou stick gauche pour marcher, A (✕) pour sauter, X (□) pour la lanterne, B ou Y (○, △) pour un coffre ou un levier, Start pour la pause. Dans les menus : la croix choisit un bouton, A le valide, B revient en arrière. À la première manette branchée, une fenêtre « Manette détectée » montre un guide illustré, une seule fois ; ce guide reste dans Réglages → Jeu → Manette (où l'on peut couper la manette) et à la fin des règles du jeu. Les consignes nomment le bouton de la manette quand on joue avec. `npm test` la vérifie avec une manette simulée (`scripts/check-gamepad.mjs`).

**Nouvelles espèces d'ennemis (0.97.0)** : 26 espèces de plus, une ou deux propres à chaque monde et une par thème de la carte bonus (pomme de pin roulante, marcassin de mousse, papillon crépusculaire, sauterelle de cristal, ver luisant, coq-girouette, aigrette de pissenlit, rhino-nuage, salamandre de lune, fennec, ourson des glaces, petit yéti, pélican de nacre, hippocampe, soufflet, bougie, clochette ; encrier, pop-corn, robot à clef, montre à gousset, galet, panier, gland, longue-vue, renard d'ombre). Chacune prend la place d'un exemplaire sur deux de l'ennemi le plus répété de son monde, dont elle garde le comportement : les niveaux et leur difficulté ne changent pas (`level/looks.ts`, guide § 12.71, demandes d'images dans `prompts-especes.md`).

**Carte bonus (0.91.0)** : une onzième carte (C17) après le monde 10, ouverte quand les 200 niveaux sont finis. Dix niveaux « fun » à trois étages (haut, milieu, bas) qui se croisent et mènent au même portail, deux fois plus longs et deux fois plus hauts qu'un niveau : bibliothèque des géants, cuisine des géants, chambre des jouets, grand train de nuit, rapides en radeau, marché flottant, arbre-monde, observatoire, théâtre d'ombres, voyage de Nima. Chaque thème a son décor, ses panneaux qui montrent les chemins, ses ennemis (dans le carnet des rencontres) et sa musique (Nihilore). Détail dans le guide § 12.64.

**Mécanismes des thèmes bonus (0.93.0)** : pages volantes, wagonnet, draisine, radeau, barque et marchand-tortue comme plateformes mobiles ; tremplins (cuillère, ressort, auvent, feuille, planète), confiture qui colle, trappes du théâtre ; coupoles qui s'ouvrent, comètes, décor tournant, portes des mondes au départ du voyage. Les ennemis bonus marchent, volent et bondissent sur leurs planches B ; la berge des rapides a ses objets. Détail dans le guide § 12.66.

**Cœur caché (0.92.0)** : dans chaque monde, un niveau cache un cœur en haut d'un escalier de planches à l'écart du chemin, signalé par un panneau fléché vers le haut. Trouvé, il donne un lotus de plus dans tous les niveaux de son monde. Détail dans le guide § 12.65.

**Modes de difficulté (0.88.0)** : Réglages → Jeu → Difficulté, à tout moment. Facile = le mode assisté ; Normal = le jeu tel qu'il est pensé ; Difficile = parcours deux fois plus longs, deux fois moins de balises, un tiers d'ennemis en plus et plus rapides, les plus gros enlèvent deux pétales, gardiens deux fois plus longs à apaiser, un seul lotus, objets à pouvoir limités à 10 utilisations par niveau. Les 200 niveaux finis, le jeu propose le mode au-dessus. Détail dans le guide § 12.59.

**Pièce secrète : en jeu dans les dix mondes** (mondes 1 à 9 depuis la 0.82.0, monde 10 depuis la 0.83.0 ; guide § 8.5, § 12.55, § 12.56) : une entrée dans le sol d'un niveau tiré parmi les niveaux 1 à 4 de chaque monde, une fois pour toutes (le même pour tous les joueurs), ouverte à la lanterne ; dessous, le refuge des gardiens des lanternes et un objet de pouvoir sur son piédestal ; l'objet pris, l'entrée se referme. Celle du monde 10 est en W10-02, au tout début du monde, pour que son objet (la lanterne-étoile : un lotus de plus dans chaque niveau) serve encore. Le **mode duo** (un second joueur joue le lapin, référence REF07) n'est pas encore en jeu ; ses images sont faites (`prompts-apres-mondes.md`).

**Où jouer (0.86.1) :** https://game.nimalanterns.com, ouvert à tous ; site vitrine https://nimalanterns.com (Netlify). La version de développement, avec mot de passe, reste sur https://panda-dev.rodolphe-augusto.fr (installée, elle s'appelle « Nima DEV » et ses icônes portent un bandeau « DEV », depuis 0.85.0) ; chaque tag met à jour les deux (voir `jeu/README.md`, « Déploiement sur le VPS »).

**Ce qui est jouable (0.83.0) :** l'écran d'accueil, l'introduction, la carte des mondes (dix cartes) et **les 200 niveaux** : les dix mondes complets (forêt des lucioles, grottes de cristal, village perché, îles-nuages, marais lunaire, dunes chantantes, cimes de givre, lagune des coraux, forges endormies, sanctuaire des lanternes perdues), chacun avec son chapitre 1 (jour, neuf niveaux et l'arène du gardien) et son chapitre 2 (crépuscule, neuf niveaux et l'arène d'un mini-gardien). S'y ajoutent un niveau d'entraînement, la météo de quelques niveaux, le carnet des rencontres, seize objets à pouvoir et leur inventaire (Réglages → Aventure) : six cachés dans des passages secrets, dix sur le piédestal de la pièce secrète de chaque monde (une entrée dans le sol, ouverte à la lanterne, qui se referme une fois l'objet pris), les règles du jeu illustrées, le mode assisté, les sons et les musiques (une par monde et par crépuscule), les réglages, le plein écran, l'installation, le mode hors ligne et la sauvegarde en ligne.

---

## Le projet en bref

| Sujet | Résumé | Détail |
| --- | --- | --- |
| Pile technique | React 19, Vite 8, TypeScript, Phaser 4 ; physique écrite à la main, à pas fixe de 60 Hz, déterministe ; vite-plugin-pwa + Workbox pour le hors-ligne | Guide § 10, `jeu/README.md` |
| Campagne visée | **200 niveaux** : 10 mondes de 2 chapitres de 10 niveaux (décidé le 9 décembre 2026) ; **les 200 sont en jeu** depuis la 0.81.0. Les chapitres 3 à 5 sont en réserve pour une extension, si les joueurs en redemandent. | Guide § 7, § 8.4 |
| Fabrication des niveaux | Les niveaux clés sont faits à la main. Les autres sont assemblés par un générateur à partir de tronçons dessinés à la main, puis gardés seulement si un robot panda les finit (méthode de Gemmora Blast). | Guide § 8.4, § 10.11 |
| Mondes | Forêt des lucioles, Grottes de cristal, Village perché, Îles-nuages, Marais lunaire, Dunes chantantes, Cimes de givre, Lagune des coraux, Forges endormies, Sanctuaire des lanternes perdues : les dix en jeu, chacun avec sa pièce secrète | Guide § 8.1 |
| Images | Générées avec ChatGPT à partir des prompts, triées, puis découpées par `npm run assets`. **Tout est généré** depuis le 12 décembre 2026 : les dix mondes, la pièce secrète et le lapin du mode duo. Prompts : `prompts-chatgpt.md` (mondes 1 à 4 et partie commune), `prompts-W05.md` à `prompts-W10.md`, `prompts-apres-mondes.md` (pièce secrète, lapin). | `prompts-chatgpt.md` (tableau de bord au § 4), guide § 12 à § 14 |
| Sons | Packs libres, préparés par `npm run audio` ; crédits dans Réglages → Crédits | `audio/CREDITS.md` |

### Règles du projet

- **Version :** à chaque changement du jeu, monter la version dans `jeu/package.json`, `jeu/package-lock.json`, `jeu/server/package.json` et `jeu/server/package-lock.json`, alignées (correctif → patch, fonctionnalité → mineure). Le jeu l'affiche à partir de `package.json`.
- **Ordinateur et téléphone :** tout écran doit fonctionner sur ordinateur et sur un téléphone couché (environ 915 × 412). Pas de bandes noires, et aucun bouton ne doit rester enfoncé.
- **Interface :** pas d'étoile, de cœur ni de pièce. La vigueur est un lotus rose, la monnaie ce sont les lucioles.
- **Aucune ressemblance** avec Mario, Sonic ou une autre licence : seul le genre est repris.
- **Niveaux publiés :** un niveau publié ne change plus (records, défis).

---

## Dossiers

| Dossier ou fichier | Contenu |
| --- | --- |
| `jeu/` | Le jeu. Son fonctionnement détaillé est dans [jeu/README.md](jeu/README.md). |
| `GUIDE-COMPLET-panda-aventurier.md` | Le guide de conception, qui fait foi : univers, règles, physique, mondes et niveaux, technique, inventaire des images, ce qui manque, journal des versions |
| `prompts-chatgpt.md`, `prompts-W05.md` à `prompts-W10.md`, `prompts-apres-mondes.md`, `prompts-reference/` | Les prompts des images du jeu (une demande par conversation ChatGPT, références jointes) et les images de référence à leur joindre |
| `docs/` | Les plans d'origine |
| `communication/` | Les textes d'annonce et la bande-annonce (projet Remotion dans `communication/video/`, voir son README) |

**Bande-annonce.** Les commandes se lancent dans `communication/video/` : `npm run studio` pour la monter, `npm run render` pour fabriquer les deux vidéos (français et anglais).

## Ce qui n'est pas dans le dépôt

Le dépôt est privé (GitHub `rodolphe37/red-panda-game`) et sa racine est ce dossier.

- **Les sources de design** (`references/`, `assets-v2.30/`, `last-assets/`, `new-planches/`) pèsent plus d'un gigaoctet de planches. Les images découpées, elles, sont versionnées dans `jeu/public/assets`. Sans ces dossiers, on ne peut pas refaire le découpage : il faut en garder une sauvegarde.
- **Les packs de sons d'origine** (`audio/`) ne sont pas versionnés : leurs licences n'autorisent pas à les redistribuer tels quels.
- **Le certificat de test** (`jeu/certificat-test/`) est propre à cet ordinateur.

**Avant de rendre ce dépôt public :** retirer aussi `jeu/public/assets/audio/` (les sons du jeu), y compris de l'historique git, pour la même raison de licences.
