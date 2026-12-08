# Bande-annonce — Red Panda & the Lost Lanterns

Vidéo d'annonce « Prochainement disponible » (Remotion, 1920 × 1080, 30 i/s, 58 s : moins d'une minute, pour les formats courts), en **français** et en **anglais** :
`../red-panda-annonce-fr.mp4` et `../red-panda-annonce-en.mp4`. Les textes à publier avec elle sont dans
`../annonce-reseaux-sociaux.md`.

Elle reprend le style des vidéos de Gemmora Blast : une image de couverture dès la première image (c'est la vignette sur
les réseaux), le ruban du jeu pour titrer les scènes, des cartes parchemin, le panda qui traverse l'écran entre deux
scènes, la musique et les bruitages du jeu.

Rien n'est dessiné pour la vidéo, tout vient du jeu :

- les **écrans** (chargement, accueil, carte) sont de vraies captures du jeu ;
- les **extraits** sont de vraies parties, jouées par un robot qui appuie sur les touches (`capture/parcours/*.json`) et
  filmées image par image, donc sans saccade ;
- les **bruitages** des extraits sont ceux que le jeu a joués, relevés à l'image près pendant le tournage (`src/sons/`) ;
- les **illustrations** de l'histoire, le ruban, le panda et la musique sont les fichiers du jeu.

**Version anglaise.** Le jeu n'est pas encore traduit : sur les écrans de menu de la version anglaise, les libellés
(« Jouer », « Histoire », « Monde 1 »…) sont remplacés par leur traduction au moment de la capture (`capture/menus.mjs`).
Les extraits de jeu sont les mêmes dans les deux langues : leurs messages d'aide en français sont masqués.

## Le déroulé

| Début | Scène | Ce qu'on voit |
| --- | --- | --- |
| 0:00 | Couverture | Le titre, le panda, « Prochainement disponible » ; elle s'efface sur l'écran de chargement. |
| 0:02 | Chargement | Le vrai écran de chargement, sa barre de 0 à 100 %. |
| 0:04 | Accueil | L'écran d'accueil ; un doigt appuie sur « Jouer ». |
| 0:07 | Histoire | Les quatre illustrations et les quatre phrases de l'introduction du jeu. |
| 0:20 | Carte | La carte du monde 1 ; « En route ! », puis « Jouer ». |
| 0:23 | Niveau 1 | Saut et plateformes ; la lanterne qui apaise une Roncebulle ; fleur élastique et coffre. |
| 0:35 | Niveau 2 | Plateformes fragiles ; plateformes lumineuses révélées par la lanterne, et une feuille dorée. |
| 0:45 | Gardien | Sylvandre frappe, le panda esquive, puis rallume un relais. |
| 0:51 | Appel final | Le panda en fête, le titre, « Prochainement disponible », le genre et les supports. |

Le découpage est le tableau `SCENES` de `src/Annonce.tsx` ; les textes des deux langues sont dans `src/textes.ts`.

## Refaire la vidéo

```bash
npm install
npm run assets     # copie dans public/ les images et les sons repris du jeu
npm run capture    # filme les menus et les extraits (voir ci-dessous)
npm run render     # rend les deux langues, puis met le son au niveau (−16 LUFS)
npm run studio     # pour régler le montage à l'écran
```

Le rendu utilise le Chrome installé sur le Mac (`remotion.config.ts`) et `ffmpeg` pour la mise au niveau du son
(`scripts/master.mjs`).

### Le tournage

`npm run capture` pilote un Chrome sans fenêtre par le protocole DevTools. Il lui faut :

1. le jeu en mode développement (les raccourcis `?niveau=` n'existent que là) :
   `cd ../../jeu && npm run dev` (adresse `http://localhost:5183`, ou une autre dans la variable `JEU`) ;
2. un Chrome sans fenêtre à l'écoute sur le port 9333 (ou un autre dans `CDP_PORT`) :

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --remote-debugging-port=9333 --user-data-dir=/tmp/chrome-tournage --window-size=1920,1080 --force-device-scale-factor=1 --hide-scrollbars --mute-audio --enable-unsafe-swiftshader about:blank
```

Chaque extrait est joué au pas de simulation du jeu (deux pas par image de vidéo) ; `public/<extrait>/trace.txt` donne,
image par image, la position du panda et l'état du gardien. Les ennemis et le gardien ne sont pas toujours au même endroit
d'un tournage à l'autre : après un nouveau tournage, relire les traces et ajuster les images de début et de fin des
extraits dans `SCENES`.

## Ce qui n'est pas versionné

`public/` (images filmées, copies des fichiers du jeu) et `out/` (rendus) se refont avec les commandes ci-dessus.
**Les sons du jeu copiés dans `public/` ne doivent pas être publiés tels quels** (licences des packs d'origine) : les
intégrer à la vidéo est permis, redistribuer les fichiers ne l'est pas.

## Licence de Remotion

Remotion est gratuit pour une personne seule ou une structure de trois personnes au plus ; au-delà, il faut une licence
d'entreprise (remotion.dev/license).
