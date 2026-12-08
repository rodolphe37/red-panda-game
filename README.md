# Red Panda & the Lost Lanterns

Jeu de plateforme en 2D (application web installable) : un petit panda roux part rallumer les lanternes d'une forêt qui
s'est éteinte. Nom de travail : « Panda aventurier ». Jeu en cours de développement.

| Dossier ou fichier | Contenu |
| --- | --- |
| `jeu/` | Le jeu : React, Vite, TypeScript, Phaser. Voir `jeu/README.md`. |
| `GUIDE-COMPLET-panda-aventurier.md` | Le guide de conception : univers, règles, niveaux, liste des images et des sons, journal des versions. |
| `prompts-chatgpt.md`, `prompts-reference/` | Les prompts des images du jeu, et les images de référence à leur joindre. |
| `docs/` | Les plans d'origine. |
| `communication/` | Les textes d'annonce et la bande-annonce (projet Remotion dans `communication/video/`). |

## Ce qui n'est pas dans le dépôt

- Les **sources de design** (`references/`, `assets-v2.30/`, `last-assets/`, `new-planches/`) : plus d'un gigaoctet de
  planches. Les images du jeu en sont découpées par `npm run assets` (dans `jeu/`), et le résultat, lui, est versionné
  dans `jeu/public/assets`. Sans ces dossiers, on ne peut pas refaire le découpage : en garder une sauvegarde.
- Les **packs de sons d'origine** (`audio/`) : leurs licences n'autorisent pas à les redistribuer tels quels.

**Avant de rendre ce dépôt public** : retirer aussi `jeu/public/assets/audio/` (les sons du jeu), historique compris,
pour la même raison.
