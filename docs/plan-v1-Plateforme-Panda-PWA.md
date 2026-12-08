# Panda aventurier — Plan complet du jeu de plateforme 2D et catalogue des assets

**Version 1.0 — 6 décembre 2026**  
**Nom de travail :** Panda aventurier (nom commercial à déterminer)  
**Support :** PWA mobile, tablette et desktop · **Genre :** plateforme 2D à défilement horizontal, aventure et exploration  
**Statut :** proposition de conception et dossier de production graphique, pas un jeu implémenté.

> Ce document remplace le périmètre du runner 3D décrit dans `Runner-PWA-plan-complet(1).md` et `runner-pwa-plan-assets-v3(1).html`. Il conserve leurs intentions féeriques, la mascotte choisie, les lucioles, les biomes, la gratuité, le hors-ligne, les 16 langues et les modules de progression. Il abandonne les trois couloirs, la course automatique obligatoire, les modèles GLB et le pipeline 3D. Les nouvelles mécaniques, les quantités et la campagne ci-dessous sont des propositions de travail à valider par le prototype. L'inspiration Super Mario Bros concerne uniquement le genre du jeu de plateforme ; aucune reproduction de personnages, niveaux, blocs, silhouettes, musiques, interfaces ou identité Nintendo.

## Sommaire

1. Vision et identité
2. Gameplay et pouvoirs
3. Contrôles et accessibilité
4. Progression et modes
5. Mondes, niveaux et boss
6. Architecture technique PWA
7. Direction artistique et conventions de production
8. Catalogue de production : mascotte et animations
9. Catalogue : terrains et biomes
10. Catalogue : ennemis et gardiens
11. Catalogue : objets, pièges, pouvoirs et effets
12. Catalogue : interfaces, navigation, carte et récompenses
13. Catalogue : illustrations, costumes et saisons
14. Catalogue : audio et assets techniques
15. Intégration, validation et suivi
16. Feuille de route et critères de lancement
17. Prompts de génération et prochaines planches

---

# 1. Vision et identité

Un petit panda roux aventurier découvre que les lanternes ancestrales qui entretiennent la lumière du monde s'éteignent. Les lucioles se dispersent et les chemins enchantés se referment. Il traverse cinq contrées, restaure leurs balises, découvre des chemins cachés et apaise les gardiens désorientés. Sa petite lanterne est le cœur narratif et mécanique du jeu.

**Pitch :** courir, sauter, planer et explorer des paysages féeriques en réactivant des mécanismes de lumière. L'aventure alterne adresse, observation, exploration et courtes énigmes physiques.

### Piliers

- **Réactivité :** contrôle direct du personnage, aucune course forcée, demi-tour possible à tout moment.
- **Lecture immédiate :** les surfaces solides, les dangers et les décors non interactifs sont visuellement distincts.
- **Exploration :** itinéraires alternatifs, trois fragments de lumière facultatifs par niveau, secrets et raccourcis.
- **Signature :** la lanterne et ses interactions avec l'environnement, la queue servant au vol plané, les gardiens apaisés plutôt que détruits.
- **Bienveillance :** aucun système de vies limitées, aucune attente, pas de publicité ni achat en argent réel.
- **Accessibilité :** commandes adaptables, progression sans obligation de finir tous les défis facultatifs, mode assisté.
- **PWA :** jouable hors ligne après mise en cache des contenus concernés ; responsive, 16 langues (liste à reprendre du projet existant).

### Mascotte officielle : référence immuable

Fichier de référence fourni : `mascotte-runner-game.webp`. Planches complémentaires : `planche_de_poses_du_panda_roux_aventurier.png` (M02) et `planche_de_référence_du_panda_aventurier.png` (M05).

- Panda roux anthropomorphe chibi bipède ; tête volumineuse, corps compact, oreilles arrondies, yeux bruns expressifs.
- Pelage orange roux, zones crème sur les joues, le museau et les oreilles, marques faciales rousses foncées.
- Grande queue touffue rayée de roux, crème et brun ; même longueur et mêmes bandes de référence d'une image à l'autre.
- Lunettes d'aviateur en bronze, verres turquoise, portées sur le front.
- Foulard vert orné d'une feuille jaune (pas d'étoile), tunique crème, ceinture et sacoche en cuir brun, petite lanterne jaune dorée attachée à la sacoche, pattes/gants foncés.
- Style 2D illustré à rendu volumétrique low-poly doux, sans besoin d'un modèle 3D.
- Ne pas réutiliser le renard de Gemmora Blast ni la mascotte de Lumélia Tile comme protagoniste. Les éventuels clins d'œil sont des extensions, distinctes de la base.

# 2. Gameplay et pouvoirs

## 2.1 Boucle principale

Sélectionner un niveau → explorer et collecter les lucioles → traverser les obstacles → réactiver une balise intermédiaire → découvrir les fragments secrets → atteindre le portail final → recevoir les récompenses → débloquer le niveau suivant.

Un niveau normal dure environ 2 à 5 minutes lors d'une première réussite ; les niveaux de gardien peuvent durer davantage. Aucun chronomètre éliminatoire en mode aventure.

## 2.2 Actions de base

| Action | Comportement | Remarques |
|---|---|---|
| Marcher / courir | Accélération et décélération contrôlées | La vitesse dépend de la commande ; pas de défilement forcé |
| Sauter | Hauteur variable selon durée d'appui | Petit saut ou saut complet |
| Tomber | Gravité et vitesse terminale limitées | Animation distincte de l'ascension |
| Atterrir | Courte compression des jambes | N'interrompt pas les commandes |
| S'accroupir | Réduit la hauteur du personnage | Passages bas ; collision adaptée |
| Glisser | Action courte après une course | Sous certains obstacles ; délai de récupération |
| Grimper | Sur lianes, échelles et cordages signalés | Pas d'escalade libre de tout mur |
| S'accrocher | Attraper un rebord marqué | Assistance de confort, optionnelle |
| Planer | Ralentir la chute avec la queue et le foulard | Débloqué dans la forêt ; ne permet pas de voler indéfiniment |
| Interagir | Action contextuelle sur balise, coffre, levier, porte | Bouton affiché uniquement si utile |
| Lanterne | Impulsion lumineuse de proximité | Réveille les runes, révèle les chemins, apaise certains ennemis |
| Rebond | Rebond sur une fleur élastique ou surface prévue | Pas de nécessité d'écraser les ennemis |

## 2.3 Pouvoirs propres à l'univers

| Pouvoir | Déblocage proposé | Utilité |
|---|---|---|
| Étincelle de lanterne | Début | Active les mécanismes de lumière, repousse une brume légère |
| Queue des vents | Monde 1 | Vol plané limité ; franchissement de distances horizontales |
| Résonance cristalline | Monde 2 | Active les ponts de cristal, matérialise des plateformes temporaires |
| Lien des sentiers | Monde 3 | Active poulies, leviers et relais lumineux à portée |
| Souffle des aurores | Monde 4 | Utilise des courants ascendants balisés |
| Lumière lunaire | Monde 5 | Dissipe certaines ombres et révèle les chemins cachés |

Les pouvoirs s'appliquent aux mécanismes dédiés, avec des symboles communs aux objets et aux commandes. Les pouvoirs indispensables sont acquis automatiquement, jamais achetés en boutique. Aucun pouvoir de combat obligatoire contre un ennemi ordinaire : éviter, attirer, désactiver ou apaiser selon son comportement.

### Bonus temporaires facultatifs

Aimant à lucioles (10 s), voile protecteur (absorbe un choc), ailes de brise (plané prolongé pendant 8 s), luciole jumelle (double les gains pendant 15 s). Durées proposées ; pas de bonus acheté nécessaire pour réussir un niveau. Le défi chronométré classé utilise des conditions fixes.

## 2.4 Santé, danger et checkpoints

Trois points de vigueur au départ (représentés par des pétales de lanterne, pas des vies). Un contact dangereux retire un point et déclenche un recul court ainsi qu'une invulnérabilité temporaire de 1,2 s. Les chutes dans le vide renvoient à la dernière balise et retirent un point ; à zéro, reprise gratuite à cette balise avec vigueur restaurée. Un redémarrage complet est toujours disponible.

Les lucioles déjà collectées depuis le dernier checkpoint ne peuvent pas être exploitées en boucle pour gagner indéfiniment de la monnaie : les gains permanents sont validés par identifiants de collecte et transaction de fin/reprise. Les fragments restent crédités une seule fois après validation du niveau ; sauvegarde intermédiaire de session possible.

## 2.5 Valeurs initiales de simulation (à tester)

| Paramètre | Valeur proposée |
|---|---:|
| Tuile logique | 48 unités |
| Personnage debout, collision | 30 × 46 unités |
| Personnage accroupi, collision | 30 × 26 unités |
| Vitesse horizontale max | 220 unités/s |
| Accélération au sol | 1 800 unités/s² |
| Décélération au sol | 2 000 unités/s² |
| Gravité | 1 500 unités/s² |
| Impulsion de saut | −540 unités/s |
| Vitesse terminale | 650 unités/s |
| Coyote time (après avoir quitté un bord) | 100 ms |
| Jump buffer (appui avant réception) | 120 ms |
| Vitesse de chute en plané | 100 unités/s |
| Durée du plané initial | 1,5 s |
| Impulsion lumineuse | Rayon 120 unités, recharge 1,5 s |

Avec ces valeurs, sans relâchement anticipé, le saut atteint environ 97 unités de haut et 158 unités de portée sur terrain de même hauteur à vitesse maximale. Prévoir des sauts obligatoires largement inférieurs à cette portée (2 tuiles typiquement) et tester les situations réelles avec accélération, dénivelé et hitboxes.

# 3. Contrôles et accessibilité

## Mobile / tablette

Orientation paysage privilégiée pour les niveaux ; menus adaptatifs en portrait et paysage. À gauche, deux grandes zones directionnelles ou joystick numérique configurable ; à droite, saut, lanterne, action contextuelle. L'appui bas peut être une zone dédiée ou un geste configurable. Plané par maintien du saut en phase descendante après déblocage. Glissade par bas + déplacement. Prévoir boutons de 48 CSS px au minimum si possible, marges de sécurité, opacité et placement personnalisables, multi-touch et prévention du scroll uniquement sur la surface de jeu.

## Clavier et manette

| Fonction | Clavier (modifiable) | Manette proposée |
|---|---|---|
| Gauche/droite | Flèches ou Q/D (A/D en QWERTY) | D-pad / stick gauche |
| Haut/bas | Flèches ou Z/S (W/S) | D-pad / stick gauche |
| Saut / plané | Espace | Bouton sud |
| Lanterne | E | Bouton ouest |
| Interaction | F | Bouton nord |
| Pause | Échap | Start/Menu |

Reconnexion de manette, zones mortes, touches remappables, pas de dépendance à un seul périphérique. Pause automatique au passage en arrière-plan, reprise explicite.

## Accessibilité

Mode assisté : impulsion de saut tolérante, rythme des dangers réduit, plané prolongé, invulnérabilité plus longue, reprise facilitée. Le mode normal et l'assisté sont tous deux valides pour la progression ; classement compétitif séparé ou désactivé si les paramètres affectent le score. Options de contraste, réduction de mouvement et flashs, taille du texte, contrôle du volume musique/bruitages, vibration désactivable, indices visuels et sonores redondants. Les menus sont en DOM accessible au clavier avec focus visible et textes traduits ; la partie nécessite néanmoins des commandes temps réel, à documenter.

# 4. Progression et modes

### Campagne et économie

- Proposition : 5 mondes × 10 niveaux = 50 niveaux au total, dont 30 au lancement (3 mondes). Mondes 4 et 5 ensuite. Extension possible vers 100 niveaux sans promesse de quantité.
- 9 niveaux d'exploration et 1 niveau de gardien par monde. Le premier niveau enseigne un nouveau mécanisme, le dernier le combine avec les acquis.
- Chaque niveau contient 3 fragments de lumière optionnels. Trois distinctions : terminer, trouver les 3 fragments, réussir le défi spécifique. La distinction n'est pas une condition d'accès au niveau suivant.
- Collecte de lucioles normales (1) et dorées (5). Monnaie dédiée aux cosmétiques et aux améliorations de confort facultatives.
- Récompenses cosmétiques : foulards, lunettes, sacoches, tenues, traînées ; aucun achat en argent réel. Aucun bonus de puissance payant.
- Missions quotidiennes et hebdomadaires, badges, collection des gardiens et souvenirs des contrées. Pas de série punitive perdue définitivement : calendrier consultable et récompenses de participation.

| Mode | Fonction | Priorité |
|---|---|---|
| Aventure | Campagne fixe, secrets et gardiens | Lancement |
| Rejeu libre | Rejouer les niveaux débloqués | Lancement |
| Défi du jour | Niveau ou variante fixe sélectionnée par graine ; conditions équitables | Lancement si infrastructure prête |
| Défi ami | Partage d'identifiant de niveau, version, paramètres, objectif et résultat par lien/code | Mise à jour si besoin |
| Balade Zen | Parcours sans dégâts bloquants, ambiance et collecte décorative | Mise à jour |
| Contre-la-montre | Temps de référence et fantôme local optionnel | Mise à jour |

# 5. Mondes, niveaux et boss

Les trois biomes de lancement repris du runner sont réinterprétés en niveaux latéraux. Les deux autres restent des extensions.

| Monde | Ambiance / palette | Mécanique distinctive | Gardien original |
|---|---|---|---|
| W01 Forêt des lucioles | Vert mousse, ambre, bois | Fleurs rebondissantes, lianes, balises, plané | Sylvandre, grand esprit de bois et de fougères |
| W02 Grottes de cristal | Violet, turquoise, indigo | Résonance, plateformes lumineuses, prismes | Prismal, lézard-géode aux plaques minérales |
| W03 Village perché | Bois miel, cuivre, ciel pêche | Poulies, plateformes suspendues, relais | Brindacier, automate de bois à ailes de toile |
| W04 Îles-nuages | Bleu pastel, lilas, crème | Courants d'air, voiles, plateformes flottantes | Nimbélis, raie céleste aux nageoires nuageuses |
| W05 Marais lunaire | Bleu nuit, vert d'eau, argent | Reflets, nénuphars mobiles, ombres révélées | Sélunacre, amphibien lunaire à carapace de nacre |

## 5.1 Campagne détaillée

### W01 — Forêt des lucioles

| Niveau | Titre | Objectif de conception |
|---|---|---|
| W01-01 | Le premier sentier | Marche, saut, collecte |
| W01-02 | Les racines dorées | Sauts variables et racines |
| W01-03 | Le ruisseau des feuilles | Passerelles et rebonds |
| W01-04 | La clairière des lanternes | Impulsion de lanterne |
| W01-05 | Les lianes suspendues | Grimper et descendre |
| W01-06 | Le vallon des vents | Déblocage du plané |
| W01-07 | Les fleurs de ressort | Enchaînements de rebonds |
| W01-08 | Le chemin des lucioles | Détours et secrets |
| W01-09 | L’arbre aux mille balises | Combinaison des mécanismes |
| W01-10 | Le sanctuaire de Sylvandre | Gardien : éclairer trois racines |

### W02 — Grottes de cristal

| Niveau | Titre | Objectif de conception |
|---|---|---|
| W02-01 | La bouche de la géode | Lecture des cristaux |
| W02-02 | Le tunnel des reflets | Stalactites et plafonds |
| W02-03 | La chambre des prismes | Déblocage résonance |
| W02-04 | Les dalles de lumière | Plateformes temporaires |
| W02-05 | Le lac souterrain | Sauts au-dessus de l’eau |
| W02-06 | La faille violette | Plané et balises |
| W02-07 | Le couloir des échos | Cristaux mobiles télégraphiés |
| W02-08 | Le réseau des veines | Relais de résonance |
| W02-09 | La cathédrale minérale | Séquence mixte |
| W02-10 | Le cœur de Prismal | Gardien : réaligner trois prismes |

### W03 — Village perché

| Niveau | Titre | Objectif de conception |
|---|---|---|
| W03-01 | Les premières passerelles | Ponts et cordages |
| W03-02 | Les ateliers du vent | Leviers et poulies |
| W03-03 | Le marché suspendu | Chariots et chemins alternatifs |
| W03-04 | La tour des relais | Déblocage lien des sentiers |
| W03-05 | Les plateformes de l’horloger | Mouvement vertical |
| W03-06 | Les greniers fleuris | Combinaisons intérieures |
| W03-07 | Le pont des rubans | Passerelles fragiles |
| W03-08 | Les toits d’ambre | Plané entre maisons |
| W03-09 | Le grand atelier | Relais, leviers et plateformes |
| W03-10 | Le nid de Brindacier | Gardien : rétablir les engrenages |

### W04 — Îles-nuages

| Niveau | Titre | Objectif de conception |
|---|---|---|
| W04-01 | Les îlots de coton | Plateformes aériennes |
| W04-02 | Les arches du ciel | Plané prolongé |
| W04-03 | Le moulin des nuages | Courants balisés |
| W04-04 | La voile des aurores | Déblocage souffle |
| W04-05 | Les jardins suspendus | Rebonds et courants |
| W04-06 | Les nuées capricieuses | Obstacles mobiles |
| W04-07 | Le pont de pluie | Alternance d’appuis |
| W04-08 | Les anneaux célestes | Passages secrets |
| W04-09 | Le sommet des vents | Combinaison aérienne |
| W04-10 | Le vol de Nimbélis | Gardien : calmer trois courants |

### W05 — Marais lunaire

| Niveau | Titre | Objectif de conception |
|---|---|---|
| W05-01 | La berge argentée | Nénuphars stables |
| W05-02 | Les saules de brume | Passages bas et lianes |
| W05-03 | Le miroir des eaux | Reflets comme indices |
| W05-04 | La lampe de lune | Déblocage lumière lunaire |
| W05-05 | Les îlots mouvants | Nénuphars mobiles |
| W05-06 | Le bois des murmures | Ombres temporaires |
| W05-07 | Les pierres de nacre | Résonance et lumière |
| W05-08 | Le chemin invisible | Révélation des passages |
| W05-09 | Les cinq lanternes | Synthèse des pouvoirs |
| W05-10 | Le repos de Sélunacre | Gardien final : restaurer la source |

## 5.2 Règles de level design

Chaque niveau dispose d'une entrée calme, d'une démonstration sûre du mécanisme, d'une mise en pratique, d'une combinaison, d'un secret facultatif, d'une balise avant la séquence la plus difficile et d'un portail final. Les dangers mobiles sont annoncés au moins 0,6 s avant contact dans une situation obligatoire ; ne pas placer d'ennemi ou de vide dangereux à l'aveugle hors caméra. Le chemin principal est atteignable sans amélioration de boutique. Les boss ont trois phases simples et télégraphiées, avec pauses de récupération. L'objectif est de restaurer un dispositif et d'apaiser le gardien, pas de reproduire un combat connu.

# 6. Architecture technique PWA

Proposition compatible avec le stack TypeScript/Vite du plan initial : Phaser 3 pour le moteur 2D (alternative PixiJS + simulation maison), React pour les menus et la boutique, Zustand pour l'état de méta-jeu, IndexedDB pour niveaux/sauvegardes, service worker Workbox via vite-plugin-pwa. Les noms de bibliothèques sont des choix d'architecture, pas des versions imposées. Vérifier la compatibilité au moment du développement.

```mermaid
flowchart LR
    Inputs[Clavier / tactile / manette] --> Sim[Simulation 60 Hz]
    Map[Niveaux JSON et collisions] --> Sim
    Sim --> Render[Rendu 2D / atlas / caméra]
    Sim --> Meta[Progression / inventaire / missions]
    Meta --> DB[IndexedDB]
    DB --> Sync[Sauvegarde en ligne facultative]
    SW[Service worker / cache versionné] --> Map
    SW --> Render
    Sim --> Replay[Entrées et résultats de défi]
    Replay --> API[Classement optionnel]
```

### Simulation et rendu

- Pas fixe 1/60 s, accumulateur borné, interpolation visuelle si utile. Utiliser une seule source d'autorité pour collisions, états et horloges ; éviter deux simulations concurrentes.
- Collision AABB avec balayage ou sous-pas pour éviter de traverser les tuiles à haute vitesse ; une-way platforms : collision uniquement en descendant depuis au-dessus ; déplacement des plateformes transportant le joueur ; pentes reportées si instables.
- Machine d'états du joueur : idle, walk, run, crouch, slide, jump, fall, land, glide, climb, hang, interact, pulse, hurt, respawn, victory. Priorités explicites et annulation de certaines animations sur commande.
- Caméra latérale avec zone morte, avance dans le sens du mouvement, limites de niveau, léger amortissement. Aucun mouvement forcé en mode normal ; réduire les secousses sur demande.
- Tilemaps en chunks, culling caméra, atlases avec filtrage et marges anti-bleeding, particules réutilisées. Décors de parallaxe en couches 0,15 / 0,35 / 0,65 / 1,0.
- Les sprites 2D restent indépendants de la logique ; hitboxes et points d'attache sont dans les métadonnées.
- L'orientation gauche est obtenue par miroir uniquement si acceptable visuellement. Pour respecter la sacoche et la lanterne asymétriques, prévoir un second côté explicite ou un calque d'accessoire repositionné ; choix à valider sur PL01.

### Structure suggérée

```text
src/
  game/
    core/       # boucle, temps, entrées, événements
    entities/   # panda, ennemis, boss, objets
    physics/    # collisions, plateformes, gravité
    systems/    # lumière, pouvoirs, checkpoints, collecte
    levels/     # validation, chargement, transitions
    render/     # caméra, sprites, particules, parallaxe
  features/    # campagne, boutique, missions, défis, sauvegarde
  ui/          # composants React, écrans, HUD, accessibilité
  i18n/        # traductions et fallback RTL / CJK
  storage/     # IndexedDB, migration et import/export
public/assets/
  characters/panda/
  characters/enemies/
  characters/guardians/
  worlds/w01/ ... w05/
  shared/objects/  shared/fx/  shared/ui/
  illustrations/  audio/  manifests/
```

### Contrat de niveau

```json
{
  "schemaVersion": 1,
  "levelId": "w01-01",
  "contentVersion": "1.0.0",
  "worldId": "w01",
  "tileSize": 48,
  "size": {"columns": 120, "rows": 24},
  "spawn": {"x": 96, "y": 720},
  "layers": {"background": [], "terrain": [], "foreground": [], "collision": []},
  "entities": [{"id": "firefly-001", "type": "firefly", "x": 192, "y": 660}],
  "checkpoints": [],
  "fragments": [],
  "exit": {"x": 5520, "y": 720},
  "requiredAbilities": [],
  "challenge": {"type": "finish"}
}
```

Exemple de structure uniquement : les données de terrain, checkpoints et fragments sont à compléter pour un niveau jouable. Éditeur Tiled ou LDtk exportant vers ce contrat ; règles de collision dans les propriétés, jamais déduites uniquement du dessin.

### Hors-ligne, sauvegarde et défi

- Shell PWA et premier monde mis en cache après premier téléchargement ; autres mondes téléchargeables séparément avec indicateur de taille, progression et reprise. Pas de promesse de disponibilité d'un contenu non téléchargé.
- Manifest avec icônes normales et maskable, lancement standalone, orientation paysage préférée pour le jeu ; fallback si le navigateur n'autorise pas le verrouillage.
- Sauvegarde locale transactionnelle : profil, niveaux, fragments, inventaire, monnaie, paramètres, version de schéma ; export/import validé. Réutilisation du système chiffré avec code de récupération si compatible ; privilégier un chiffrement authentifié et une gestion de clé éprouvée, sans exposer de secrets serveur au client.
- Défi du jour : niveau fixe versionné ou variante prévalidée par graine ; mêmes pouvoirs et réglages pour le classement. Backend FastAPI/PostgreSQL optionnel pour profils et scores ; si vérification par rejeu, même simulation TypeScript côté serveur (service Node ou validation isolée), sans supposer qu'un client est fiable. Hors-ligne : scores locaux, synchronisation ultérieure explicite.

### Budgets et qualité

| Mesure | Cible initiale |
|---|---|
| Fluidité | 60 FPS sur Android milieu de gamme de référence |
| Simulation | 60 Hz indépendante du taux de rafraîchissement |
| Frame time | 16,7 ms cible, p95 à mesurer |
| Téléchargement initial | objectif ≤ 6 Mo compressés pour shell + niveau initial ; à mesurer |
| Atlas GPU | 2048 × 2048 max par défaut ; variantes selon appareil |
| Qualité | 3 niveaux (particules, décor, densité et résolution) |
| Audio | Musique streamée ou mise en cache par monde ; effets courts en mémoire |

# 7. Direction artistique et conventions de production

**Fantasy low-poly premium illustré**, silhouettes douces, couleurs riches mais hiérarchisées, éclairage supérieur gauche constant, facettes délicates, pas de contour noir lourd. Le décor n'est pas un plateau isométrique : terrain **strictement de profil**, visible en coupe latérale, avec profondeur peinte légère compatible avec des raccords de tuiles. Les objets jouables ont des contours précis et des accents plus clairs que l'arrière-plan. Pas de fond dégradé derrière les éléments isolés ; la lumière d'une lanterne peut être dessinée dans sa matière, son rayonnement externe reste un FX séparé.

## 7.1 Spécification des images

| Type | Master | Export jeu |
|---|---|---|
| Mascotte | 512 × 512 px par frame ou plus, si source le permet | 192 × 192 ou 256 × 256 px par frame, pivot fixe |
| Ennemis ordinaires | 384 × 384 ou 512 × 512 par frame | 128–256 px par frame |
| Gardiens | 768 × 768 par frame | 384–512 px par frame |
| Tuiles | 192 × 192 par tuile (4× logique) | 96 × 96 (2×) ou 48 × 48 (1×) |
| Props | 512–1024 px par élément | Selon emprise, ratio préservé |
| Icônes UI | 256 ou 512 px par icône | 48/96/192 selon usage |
| FX | 256 × 256 par frame | 64/128/256 px selon effet |
| Fond de niveau | 2048 × 1152 minimum recommandé | WebP optimisé, couches indépendantes |
| Illustration écran | 1920 × 1080 desktop ; 1080 × 1920 mobile | WebP/PNG selon usage |

Dimensions masters = objectifs de production, pas garantie de résolution des images générées. Ne pas agrandir artificiellement un rendu flou pour le déclarer HD. Les planches générées nécessitent découpe, contrôle de cohérence et corrections avant intégration.

### Transparence et découpage

PNG RGBA en sRGB pour masters, alpha réellement transparent, pas de damier dessiné, pas de voile ou halo externe, pas de fond opaque, pas d'ombre portée intégrée sauf FX isolé. Personnage entier, queue et accessoires jamais coupés. Grilles régulières, cellules identiques, marges d'au moins 16 px au master. Export jeu en PNG ou WebP avec alpha selon tests ; préserver les masters PNG.

- Même caméra orthographique latérale pour les animations de gameplay ; visage trois quarts uniquement pour portraits et promotion.
- Pivot du panda : milieu de l'appui au sol, ancré au même pixel dans chaque cellule, même taille de tête et de corps. Ne pas recentrer chaque frame sur sa boîte alpha.
- Contrôle frame à frame : pas de changement de lunettes, de nombre de rayures, de sacoche, d'emblème, de longueur des jambes. La lanterne suit son point d'attache.
- Atlas : padding/extrusion 2–4 px, noms uniques, manifeste de frames ; exporter les frames séparées avant assemblage. Les sprites FX ont leur propre pivot et durée.
- Tuiles : pas d'ombre qui déborde sur le voisin, bords raccordables, test de répétition 3×3 ; conserver une couche d'ornements indépendante de la géométrie.

### Nommage

`pl01_panda_run_r_00.png`, `w01_ground_top_01.png`, `en01_bramble_idle_00.png`, `boss01_sylvandre_pulse_00.png`, `fx01_firefly_collect_00.png`, `ui01_button_primary_pressed.png`.

`L` = lancement ; `M` = mise à jour ; `C` = conditionnel. Les références du nouveau catalogue sont des identifiants de lots, non des nombres d'images. Toutes les lignes non explicitement réalisées sont à produire et contrôler.

# 8. Catalogue — Mascotte, sprites et animations

## 8.1 Références de conception M

| ID | Livrable | Priorité | État |
|---|---|---|---|
| M01 | Choix des six concepts | L | Panda choisi, terminé en tant que décision |
| M02 | Rotation face, dos, profils, trois quarts | L | Référence existante ; contrôler l'alpha |
| M03 | Six expressions : neutre, heureux, déterminé, surpris, inquiet, triste | L | À refaire proprement |
| M04 | Douze attitudes distinctes | L | À refaire ; ne remplace pas les sprites |
| M05 | Fiche anatomique et proportions, pose T | L | Référence existante ; concept seulement |
| M06 | Lunettes, foulard, tunique, ceinture, sacoche, lanterne, gants, pattes/chaussures de référence séparés | M | À reprendre : aucun panda sur la planche |
| M07 | Palette officielle et nuances | L | Fichiers M07 existants, à valider |
| M08 | Deux poses promotionnelles : salut et exploration | L | À faire |
| M09 | Référence profil droit/gauche spécifique au gameplay, pivot et hitbox | L | À faire |

M01/M02/M05/M07 servent de références graphiques ; ils ne sont pas déclarés intégrables sans contrôle. Les grandes planches composites générées précédemment ne satisfont pas les contraintes d'animation.

## 8.2 Sprites PL — une planche par action

Les fréquences sont des réglages de lecture proposés. Les images d'une action sont des phases successives, non des poses aléatoires. Le moteur pilote les transitions ; une animation de saut ne détermine pas la trajectoire physique.

| ID | Action | Frames / grille | Lecture | Priorité |
|---|---|---|---|---|
| PL01 | Course droite | 8 / 4×2 | 12 FPS boucle | L |
| PL02 | Attente, respiration | 6 / 3×2 | 6 FPS boucle | L |
| PL03 | Marche | 8 / 4×2 | 10 FPS boucle | L |
| PL04 | Démarrage et freinage | 6 / 3×2 | 12 FPS, 3+3 | L |
| PL05 | Saut : compression, impulsion, montée, sommet, chute | 8 / 4×2 | Phases pilotées par vitesse verticale | L |
| PL06 | Réception | 4 / 2×2 | 12 FPS une fois | L |
| PL07 | Accroupissement, maintien, redressement | 4 / 2×2 | Maintien de la pose centrale | L |
| PL08 | Glissade | 6 / 3×2 | 12 FPS une fois | L |
| PL09 | Plané avec queue et foulard | 6 / 3×2 | 8 FPS boucle | L |
| PL10 | Grimper sur liane, vue adaptée | 6 / 3×2 | 10 FPS boucle | L |
| PL11 | Accrochage au rebord et remontée | 6 / 3×2 | 10 FPS une fois | L |
| PL12 | Impulsion de la lanterne, sans effet dessiné | 6 / 3×2 | 12 FPS une fois | L |
| PL13 | Action contextuelle : tendre la patte | 4 / 2×2 | 10 FPS une fois | L |
| PL14 | Rebond sur fleur | 4 / 2×2 | Pilotée par simulation | L |
| PL15 | Réaction à un choc | 4 / 2×2 | 12 FPS une fois | L |
| PL16 | Épuisement / défaite douce | 6 / 3×2 | 8 FPS une fois | L |
| PL17 | Réapparition à la balise | 4 / 2×2 | 8 FPS une fois | L |
| PL18 | Victoire / salut | 8 / 4×2 | 10 FPS une fois | L |
| PL19 | Ouverture de coffre | 6 / 3×2 | 10 FPS une fois | M |
| PL20 | Attente longue, curiosité | 6 / 3×2 | 6 FPS une fois | M |
| PL21 | Courant ascendant | 6 / 3×2 | 8 FPS boucle | M |
| PL22 | Activation lunaire | 6 / 3×2 | 10 FPS une fois | M |
| PL23 | Célébration exceptionnelle | 8 / 4×2 | 10 FPS une fois | M |
| PL24 | Variantes orientées à gauche | Selon PL01–23 | Mêmes timings / pivot | L pour actions L, M pour actions M |

PL24 est un lot de production, pas une planche unique : utiliser un miroir des sprites avec accessoires repositionnés si convaincant, sinon redessiner les vues gauches. Les actions symétriques (vue de dos, par exemple) peuvent partager des frames. PL01 reste à produire : les essais précédents étaient des atlas composites.

## 8.3 Prompt détaillé de référence PL01

> Planche de sprites professionnelle pour un jeu de plateforme 2D latéral. Reprendre STRICTEMENT le panda roux aventurier du fichier `mascotte-runner-game.webp` : mêmes proportions, pelage, rayures de la queue, lunettes bronze à verres turquoise, foulard vert à feuille jaune, tunique crème, sacoche cuir et petite lanterne jaune dorée. Exactement HUIT exemplaires du personnage entier, tous orientés vers la droite en profil latéral, dans une grille de quatre colonnes et deux lignes égales. Cycle de course sur place, lecture de gauche à droite puis deuxième ligne : 1 contact pied droit devant, 2 amorti, 3 passage de la jambe gauche, 4 poussée/envol, 5 contact pied gauche devant, 6 amorti, 7 passage de la jambe droite, 8 poussée/envol. Bras en opposition, variations discrètes de la queue, du foulard et de la sacoche, tête stable. Même caméra, même échelle, même pivot, aucun changement de tenue ni morphologie. Style fantasy low-poly doux de la référence. PNG haute définition RGBA, vrai fond transparent, sans halo, sans ombre au sol, sans poussière, sans texte, sans décor, sans autre asset, aucun élément coupé. Les huit phases doivent former une boucle fluide.

# 9. Catalogue — Terrains et biomes 2D

## 9.1 Tilesets et surfaces modulaires

Chaque monde a un tileset propre. Gabarit commun de 16 variantes de bordure selon masque cardinal N/E/S/O, plus 8 variantes de coins internes (incluant combinaisons fréquentes) et 4 centres décoratifs. Les tuiles non couvertes sont composées par overlays de coins ; ne pas prétendre qu'il s'agit d'un autotile 47 cases complet. Ajouter 6 tuiles indépendantes pour plateformes fines (gauche, milieu, droite, court, intérieur et extrémité alternative). Pentes en extension uniquement si physique validée. Les tuiles au bord d'un vide sont clairement lisibles.

| ID | Lot commun | Livrable | Priorité |
|---|---|---|---|
| TL01 | Gabarit de coupe de terrain | 16 masques + 8 coins + 4 centres, exemple raccordé | L |
| TL02 | Plateformes fines traversables | 6 variantes | L |
| TL03 | Pentes | 4 raccords + 4 pentes, collision dédiée | M |
| TL04 | Bordures de sécurité et fin de terrain | 6 overlays | L |
| TL05 | Eau | 4 surfaces animées + corps répétable | L |
| TL06 | Terre / roches destructibles | 3 états intact, fissuré, détruit, débris séparés | L |
| TL07 | Dalles lumineuses | 3 états inactive, active, extinction | L |
| TL08 | Zone de vide et brume | 3 couches non solides | L |
| TL09 | Tuiles de passage secret | 3 états mur, révélation, ouverture | L |

## 9.2 Planches par monde

Chaque ligne est un lot séparé. Pour les animations, une sous-planche par type d'objet si le nombre de frames dépasse huit ; ne pas mélanger sprites, tuiles et fonds dans un même atlas de génération.

### W01 — Forêt des lucioles

| ID | Planche / contenu | Priorité |
|---|---|---|
| W01-01 | Terre brune et herbe vert mousse, racines incrustées | L |
| W01-02 | Plateformes de terre, branches et écorces | L |
| W01-03 | Arbres, 4 silhouettes et 2 troncs | L |
| W01-04 | Buissons, fougères, herbes, fleurs, 10 éléments | L |
| W01-05 | Champignons décoratifs non rebondissants, 5 variantes | L |
| W01-06 | Fleurs rebondissantes, 3 états × 4 frames | L |
| W01-07 | Racines et ronces, 5 dangers clairement marqués | L |
| W01-08 | Lianes grimpables, haut/milieu/bas + extrémités | L |
| W01-09 | Ruisseau, pierres et passerelles, 8 modules | L |
| W01-10 | Lanternes forestières et balises, 3 états | L |
| W01-11 | Ruines et pierres gravées, 6 éléments | L |
| W01-12 | Arche du sanctuaire et portail de sortie | L |
| W01-13 | Parallaxe : ciel doré, collines, forêt lointaine, troncs intermédiaires | L |
| W01-14 | Avant-plan : feuilles et végétation, 5 éléments | L |
| W01-15 | Décor complet du sanctuaire de Sylvandre | L |

### W02 — Grottes de cristal

| ID | Planche / contenu | Priorité |
|---|---|---|
| W02-01 | Roche violette et minérale turquoise en coupe | L |
| W02-02 | Plateformes de cristal et pierre | L |
| W02-03 | Géodes ouvertes, 4 variantes | L |
| W02-04 | Cristaux décoratifs, 8 variantes | L |
| W02-05 | Stalactites et stalagmites de danger, 6 variantes | L |
| W02-06 | Prismes résonants, 3 états | L |
| W02-07 | Dalles temporaires de lumière, 4 états | L |
| W02-08 | Éboulis et blocs fissurés, 3 états | L |
| W02-09 | Bassins, cascades et rochers, 8 modules | L |
| W02-10 | Relais minéraux et balises, 3 états | L |
| W02-11 | Murs et voûtes minérales, 6 éléments | L |
| W02-12 | Arche cristalline et portail de sortie | L |
| W02-13 | Parallaxe : cavité, masses rocheuses, veines, cristaux lointains | L |
| W02-14 | Avant-plan : cristaux et roches, 5 éléments | L |
| W02-15 | Décor complet du cœur de Prismal | L |

### W03 — Village perché

| ID | Planche / contenu | Priorité |
|---|---|---|
| W03-01 | Coupe de bois miel, pierre et planches | L |
| W03-02 | Passerelles fines et poutres | L |
| W03-03 | Maisons perchées, 5 silhouettes | L |
| W03-04 | Ateliers, toits, fenêtres, volets, 8 éléments | L |
| W03-05 | Fanions, pots et lanternes, 8 éléments | L |
| W03-06 | Poulies et roues, 4 frames par mécanisme | L |
| W03-07 | Ponts fragiles, 3 états | L |
| W03-08 | Cordages et échelles, haut/milieu/bas | L |
| W03-09 | Chariots en mouvement, 4 frames | L |
| W03-10 | Relais, leviers et balises, 3 états | L |
| W03-11 | Plateformes suspendues et rails, 6 modules | L |
| W03-12 | Arche en bois et portail de sortie | L |
| W03-13 | Parallaxe : ciel pêche, montagnes, village lointain, arbres | L |
| W03-14 | Avant-plan : cordes et feuillages, 5 éléments | L |
| W03-15 | Décor complet du nid de Brindacier | L |

### W04 — Îles-nuages

| ID | Planche / contenu | Priorité |
|---|---|---|
| W04-01 | Terre aérienne pastel et roche légère | M |
| W04-02 | Plateformes nuageuses et îlots | M |
| W04-03 | Îles flottantes, 5 silhouettes | M |
| W04-04 | Végétation aérienne, 8 éléments | M |
| W04-05 | Moulins et arches de ciel, 6 éléments | M |
| W04-06 | Courants ascendants, 4 frames + signal | M |
| W04-07 | Voiles et plateformes flottantes, 4 frames | M |
| W04-08 | Nuages d’orage, 3 états télégraphiés | M |
| W04-09 | Passerelles de vent et anneaux, 6 modules | M |
| W04-10 | Relais célestes et balises, 3 états | M |
| W04-11 | Jardins suspendus, 6 éléments | M |
| W04-12 | Arche d’aurore et portail de sortie | M |
| W04-13 | Parallaxe : ciel, nuages lointains, îles, nuages proches | M |
| W04-14 | Avant-plan : nuages légers, 5 éléments | M |
| W04-15 | Décor complet du vol de Nimbélis | M |

### W05 — Marais lunaire

| ID | Planche / contenu | Priorité |
|---|---|---|
| W05-01 | Terre humide, racines et pierre de nacre | M |
| W05-02 | Plateformes de bois et nénuphars | M |
| W05-03 | Saules, 4 silhouettes | M |
| W05-04 | Fleurs bioluminescentes et roseaux, 8 éléments | M |
| W05-05 | Nénuphars stables, 5 variantes | M |
| W05-06 | Nénuphars mobiles, 4 frames | M |
| W05-07 | Ombres bloquantes, 3 états | M |
| W05-08 | Lianes et racines immergées, 6 éléments | M |
| W05-09 | Eaux et reflets, 8 modules | M |
| W05-10 | Relais lunaires et balises, 3 états | M |
| W05-11 | Pierres runiques et sanctuaires, 6 éléments | M |
| W05-12 | Arche lunaire et portail de sortie | M |
| W05-13 | Parallaxe : ciel étoilé, brume, saules, eau lointaine | M |
| W05-14 | Avant-plan : roseaux et feuilles, 5 éléments | M |
| W05-15 | Décor complet du repos de Sélunacre | M |

## 9.3 Fonds et parallaxe

Pour chaque monde, Wxx-13 = quatre fichiers distincts : `sky`, `far`, `mid_far`, `mid_near`. Ciel opaque, les autres couches avec alpha si nécessaire, sans sol jouable ni panda. Prévoir un raccord horizontal ou un panorama assez large pour toute la zone ; tester les jointures. Wxx-14 est un ensemble de sprites de premier plan, utilisés parcimonieusement pour ne pas masquer les plateformes. Wxx-15 est l'arène de gardien en couches ; obstacles jouables séparés.

# 10. Catalogue — Créatures et gardiens

## 10.1 Ennemis ordinaires originaux

Tous les ennemis ont des silhouettes distinctes, aucun clone de Goomba, Koopa, plante Piranha ou autre personnage identifiable. Les comportements reposent sur la lumière, les mouvements de faune et les mécanismes du décor. Chaque ennemi : concept de face/profil (2 vues), attente (4 frames), déplacement (6 frames), avertissement (3 frames), action (4–6 frames), apaisement/retrait (4 frames). Une sous-planche par action, mêmes proportions, FX séparés. Ennemis mobiles et attaques ont hitbox et temps de télégraphie dans les données.

| ID | Nom / concept | Comportement | Priorité |
|---|---|---|---|
| EN01 | Roncebulle, boule végétale à graines | Roule sur un chemin, s'immobilise à la lumière | L |
| EN02 | Escargot de mousse, coquille de feuilles | Patrouille lente, abri temporaire | L |
| EN03 | Papillon crépusculaire, ailes en pétales | Vol sinusoïdal, se détourne d'une balise | L |
| EN04 | Branchotin, petit esprit de brindilles | Se déplace après un signal de feuilles | L |
| EN05 | Éclatillon, insecte minéral | S'allume avant de bondir | L |
| EN06 | Crabe-géode | Pince latérale télégraphiée, sensible à résonance | L |
| EN07 | Luciole d'ombre, orbe sombre ailée | Traverse un couloir après avertissement | L |
| EN08 | Toupie de quartz | Rotation sur trajet balisé | L |
| EN09 | Poupon-poulie, automate à cordes | Descend puis remonte verticalement | L |
| EN10 | Scarabée de cuivre | Patrouille sur passerelles, s'arrête aux relais | L |
| EN11 | Oiseau mécanique de papier | Passe à intervalles réguliers | L |
| EN12 | Ballotin de vent, sac de toile animé | Roule et rebondit en suivant un rail | L |
| EN13 | Méduse de nuage | Flotte puis se laisse tomber lentement | M |
| EN14 | Plumette d'orage | Envoie un souffle annoncé | M |
| EN15 | Poisson-volant céleste | Traverse une ligne de courant | M |
| EN16 | Tourbillon de coton | Se déplace par impulsions | M |
| EN17 | Grenouille de nacre | Saut télégraphié entre nénuphars | M |
| EN18 | Mite lunaire | Suit la lumière puis s'apaise | M |
| EN19 | Roseau marcheur | Patrouille sur la berge | M |
| EN20 | Lueur des profondeurs | Émerge par intermittence | M |

Les animaux décoratifs inoffensifs (papillons clairs, oiseaux, lucioles de fond) sont une famille séparée ENV et ne doivent pas être confondus avec les ennemis.

## 10.2 Gardiens — série G

| ID | Gardien | Animation / mécanique | Priorité |
|---|---|---|---|
| G01 | Sylvandre | Racines signalées, trois balises à éclairer | L |
| G02 | Prismal | Balayage de prismes, trois relais à réaligner | L |
| G03 | Brindacier | Ailes de toile, plateformes et engrenages à restaurer | L |
| G04 | Nimbélis | Courants et voiles à stabiliser | M |
| G05 | Sélunacre | Ombres et reflets, cinq lanternes à restaurer | M |

Pour chaque Gxx : A = concept face/profil/trois quarts ; B = attente 6 frames ; C = mouvement 8 frames ; D = avertissement 4 frames ; E = action de phase 1 (6 frames) ; F = phase 2 (6 frames) ; G = phase 3 (6 frames) ; H = récupération 4 frames ; I = apaisement 6 frames ; J = portrait amical 1 image. Soit 10 lots par gardien, à générer séparément. FX, projectiles, balises et accessoires interactifs sont indépendants. Taille apparente 2 à 4 fois le panda selon arène, sans que la hitbox couvre arbitrairement l'image.

# 11. Catalogue — Collecte, mécanismes, pièges, pouvoirs et effets

| ID | Lot | Détail / états | Priorité |
|---|---|---|---|
| O01 | Luciole normale | 4 frames de battement, corps doré doux, pas de halo externe | L |
| O02 | Luciole dorée | 4 frames, taille ou couleur distincte | L |
| O03 | Fragment de lumière | 3 variantes, 6 frames de rotation chacune | L |
| O04 | Pétale de vigueur | Plein, vide, récupération (3 sprites) | L |
| O05 | Balise de checkpoint | Inactive, allumage 4 frames, active 4 frames | L |
| O06 | Portail final | Inactif, ouverture 6 frames, boucle active 6 frames | L |
| O07 | Coffre de récompense | Fermé, ouverture 6 frames, ouvert, vide | L |
| O08 | Sceau de lumière | Inactif / actif / verrouillé | L |
| O09 | Relais de lanterne | 3 états, symbole propre au pouvoir | L |
| O10 | Prisme résonant | 3 états, activation 4 frames | L |
| O11 | Levier | Gauche / transition / droite | L |
| O12 | Plaque de pression | Repos / enfoncée | L |
| O13 | Poulie / corde | 4 frames et corde répétable | L |
| O14 | Porte enchantée | Fermée, 6 frames d'ouverture, ouverte | L |
| O15 | Clés et emblèmes | 5 thèmes, sans forme de clé issue d'une licence | M |
| O16 | Souvenirs des contrées | 5 reliques narratives | M |
| O17 | Panneaux directionnels | 4 orientations sans texte | L |
| O18 | Indice de secret | 3 symboles et version révélée | L |
| O19 | Aimant à lucioles | Icône + objet collectible | M |
| O20 | Voile protecteur | Icône + objet collectible | M |
| O21 | Ailes de brise | Icône + objet collectible | M |
| O22 | Luciole jumelle | Icône + objet collectible | M |
| O23 | Courant ascendant | 4 frames / zone de mécanisme | M |
| O24 | Miroir lunaire | 3 états | M |

## 11.1 Plateformes mobiles, obstacles et pièges — série P

| ID | Lot | États / variantes | Priorité |
|---|---|---|---|
| P01 | Plateforme horizontale | Corps, extrémités et rail séparés | L |
| P02 | Plateforme verticale | Corps, guide et poulie | L |
| P03 | Plateforme fragile | Intacte / fissurée / rupture 4 frames | L |
| P04 | Plateforme temporaire lumineuse | Inactive / matérialisation 4 frames / active / extinction | L |
| P05 | Fleur élastique | Repos / compression / extension / repos | L |
| P06 | Tronc oscillant | Tronc et cordes séparés, rotation moteur | L |
| P07 | Racines dangereuses | 3 silhouettes basses | L |
| P08 | Ronces | Bord gauche, milieu, droite, vertical | L |
| P09 | Stalactite tombante | Avertissement / chute / impact séparé | L |
| P10 | Cristal mobile | 3 variantes, anticipation visuelle | L |
| P11 | Chariot de passerelle | 4 frames roues, corps stable | L |
| P12 | Dalle basculante | Corps + pivot, rotation moteur | L |
| P13 | Roue de mécanisme | 4 frames ou rotation moteur | L |
| P14 | Mur cassable | Intact / fissuré / débris | L |
| P15 | Trappe | Fermée / ouverture 4 frames / ouverte | L |
| P16 | Zone venteuse | Flèches-feuilles / mouvement directionnel | M |
| P17 | Nuage instable | 3 états de densité | M |
| P18 | Nénuphar mobile | 4 frames, surface solide stable | M |
| P19 | Ombre temporaire | Fermée / révélée / dissipée | M |
| P20 | Liane élastique | 4 phases de flexion, ancrage constant | M |

## 11.2 Pouvoirs et FX — série FX

Les FX sont transparents et indépendants du panda, sans grand aplat ou voile extérieur. Une traînée, étincelle ou onde peut comporter un alpha dégradé voulu ; ce n'est pas un halo parasite de détourage. Aucun effet stroboscopique obligatoire. Les FX peuvent être simplifiés avec des particules procédurales.

| ID | Lot | Frames / réalisation | Priorité |
|---|---|---|---|
| FX01 | Collecte de luciole | 6 frames d'étincelles | L |
| FX02 | Étincelle de lanterne | 6 frames, expansion radiale | L |
| FX03 | Résonance cristalline | 6 frames d'onde et fragments | L |
| FX04 | Lien des sentiers | 6 frames de ligne énergétique | L |
| FX05 | Plané | 4 sprites de brise et feuilles | L |
| FX06 | Poussière de course | 4 sprites, génération moteur | L |
| FX07 | Réception | 4 frames de petites particules | L |
| FX08 | Glissade | 4 sprites de poussière | L |
| FX09 | Choc doux | 5 frames, lisible sans flash | L |
| FX10 | Activation de checkpoint | 6 frames de pétales lumineux | L |
| FX11 | Transition de portail | 8 frames ou masque shader 2D | L |
| FX12 | Révélation de secret | 6 frames | L |
| FX13 | Débris de bois / pierre / cristal | 3 familles × 6 fragments | L |
| FX14 | Apaisement d'ennemi | 6 frames de petites feuilles | L |
| FX15 | Restauration du gardien | 8 frames, sans lumière envahissante | L |
| FX16 | Confettis de victoire | 6 sprites séparés | L |
| FX17 | Ouverture de coffre | 6 frames | L |
| FX18 | Aimant | 6 frames d'arcs fins | M |
| FX19 | Bouclier | 6 frames d'apparition, 4 de rupture | M |
| FX20 | Bonus de brise | 6 frames | M |
| FX21 | Luciole jumelle | 4 frames | M |
| FX22 | Souffle des aurores | 6 frames | M |
| FX23 | Lumière lunaire | 6 frames | M |
| FX24 | Pluie, neige, pétales, feuilles | 4 familles × 6 sprites | M |
| FX25 | Traînées cosmétiques | 6 styles × 4 sprites | M |
| FX26 | Eau : gouttes et éclaboussures | 6 frames | L |
| FX27 | Points de vent / ambiance | 6 sprites discrets | L |

# 12. Catalogue — UI, navigation, carte, récompenses

Interface DOM/CSS responsive ; préférer composants 9-slice, formes CSS et SVG lorsque plus adaptés que PNG. Pas de texte rasterisé : toutes les chaînes sont traduites. Interface sobre de bois, vert sapin, bronze et ambre, inspirée de la tenue du panda, non des interfaces de Mario ni des deux match-3 existants.

## 12.1 Composants UI

| ID | Lot | Détails | Priorité |
|---|---|---|---|
| UI01 | Boutons principaux et secondaires | Normal, pressé, focus, désactivé | L |
| UI02 | Boutons icônes ronds / carrés | 4 états, 9-slice si nécessaire | L |
| UI03 | Frames de modales | Petite, moyenne, large, zones d'étirement | L |
| UI04 | Bandeaux de titre | 3 variantes sans texte | L |
| UI05 | Cartes de contenu et boutique | 3 variantes, sélection | L |
| UI06 | Onglets | Inactif, actif, focus | L |
| UI07 | HUD de vigueur | 3 pétales, plein/vide | L |
| UI08 | HUD lucioles et fragments | Deux compteurs, cadres vides | L |
| UI09 | Barres de progression | Fond, remplissage, capuchons séparés | L |
| UI10 | Jauge de recharge lanterne | Anneau ou barre vide + remplissage | L |
| UI11 | Indicateurs des pouvoirs | Verrouillé, prêt, recharge | L |
| UI12 | Interrupteurs et curseurs | Off/on, piste, poignée, focus | L |
| UI13 | Cases et radios | États standards | L |
| UI14 | Emplacements d'inventaire | Vide, rempli, sélection, verrouillé | L |
| UI15 | Cadres de portraits | 3 raretés décoratives | M |
| UI16 | Tutoriel tactile | Doigt, flèches, appui prolongé | L |
| UI17 | Contrôles tactiles | Gauche, droite, haut, bas, saut, lanterne, action ; 3 états | L |
| UI18 | Cadenas et clés de progression | Verrouillé / disponible | L |
| UI19 | Pastilles et notifications | 4 variantes, sans nombre préintégré | L |
| UI20 | Distinctions de niveau | Trois symboles : fini, fragments, défi ; plein/vide | L |
| UI21 | Podium / tableau de classement | Cadre et trois positions | M |
| UI22 | Calendrier quotidien | Jour, actif, terminé | M |
| UI23 | Téléchargement de monde | Progression, prêt, erreur, hors ligne | L |
| UI24 | Pause / reprise | Frames et pictogrammes | L |
| UI25 | Résultats / checkpoint | Réussite, reprise, redémarrage | L |
| UI26 | Sélecteur de qualité et accessibilité | CSS/SVG | L |
| UI27 | Barre de navigation | Desktop et mobile, état actif | L |
| UI28 | Tutoriel du niveau | Cadre avec portrait du panda, sans texte | L |

## 12.2 Icônes de navigation

| ID | Famille | Icônes | Priorité |
|---|---|---|---|
| I01 | Navigation | Accueil, aventure, retour, pause, jouer, reprendre, quitter | L |
| I02 | Modes | Rejeu, défi quotidien, ami, Zen, chrono | L pour rejeu, M autres selon mode |
| I03 | Boutique | Boutique, garde-robe, inventaire, traînées | L |
| I04 | Progression | Missions, réussites, récompenses, collection, carte | L |
| I05 | Statistiques | Distance, durée, fragments, lucioles, niveaux | L |
| I06 | Social | Classement, partage, code, copie, défi ami | M |
| I07 | Pouvoirs | Lanterne, plané, résonance, lien, aurore, lune | L pour 4 premiers, M pour 2 derniers |
| I08 | Réglages | Son, musique, langue, thème, graphisme, accessibilité, manette | L |
| I09 | Données | Sauvegarde, export, import, cloud, hors ligne | L |
| I10 | Contrôles | Directions, saut, interaction, lumière | L |
| I11 | Biomes | 5 emblèmes | L pour 3, M pour 2 |
| I12 | Aide / PWA | Aide, info, installation, notification, téléchargement | L |

## 12.3 Carte des mondes et niveaux — série C

| ID | Lot | Contenu | Priorité |
|---|---|---|---|
| C01 | Emblèmes des mondes | 5 emblèmes, 3 au lancement | L/M |
| C02 | Miniatures des mondes | 5 paysages miniatures en 2D | L/M |
| C03 | Pastilles de niveaux | Verrouillé, actif, terminé, sélection, gardien | L |
| C04 | Connecteurs | Droits, courbes, jonctions, pont, verrou | L |
| C05 | Balises de carte | Checkpoint, secret, coffre | L |
| C06 | Carte W01 | Sentier forestier et 10 emplacements libres | L |
| C07 | Carte W02 | Galeries et 10 emplacements libres | L |
| C08 | Carte W03 | Passerelles et 10 emplacements libres | L |
| C09 | Carte W04 | Îles et 10 emplacements libres | M |
| C10 | Carte W05 | Marais et 10 emplacements libres | M |
| C11 | Bandeaux de mondes | 5 cadres sans texte | L/M |
| C12 | Carte globale | 5 contrées reliées, zones d'extension | L |
| C13 | Récompense de fin de monde | 5 reliques lumineuses | L/M |

Le tracé, les numéros et les états des niveaux restent en DOM ou SVG dynamique. Ne pas les dessiner dans un fond non modifiable.

## 12.4 Badges et récompenses — série R

Chaque famille propose trois paliers (bronze doux, argent, or ou matériaux équivalents bois, nacre, ambre), symbole unique, silhouette cohérente, aucun texte. Les paliers sont des propositions, réglés sur données réelles.

| ID | Famille | Priorité |
|---|---|---|
| R01 | Niveaux terminés | L |
| R02 | Lucioles collectées | L |
| R03 | Fragments retrouvés | L |
| R04 | Sauts et rebonds | L |
| R05 | Balises réactivées | L |
| R06 | Secrets découverts | L |
| R07 | Niveaux sans dégâts | L |
| R08 | Gardiens apaisés | L |
| R09 | Exploration de contrées | L |
| R10 | Défis du jour | M |
| R11 | Défis amis | M |
| R12 | Collection de costumes | M |
| R13 | Maîtrise des pouvoirs | L |
| R14 | Contre-la-montre | M |
| R15 | Réussites saisonnières | M |
| R16 | Badge final des cinq contrées (1 emblème exceptionnel) | M |

# 13. Catalogue — Illustrations, costumes et saisons

## 13.1 Illustrations et écrans — série A

Les compositions mobile et desktop sont recadrées ou recomposées, jamais étirées. Pas de texte ni barre intégrée aux fonds. Le logo avec nom est produit uniquement après choix du nom commercial.

| ID | Illustration | Formats / nombre | Priorité |
|---|---|---|---|
| A01 | Logo sans texte : lanterne et feuille, silhouette originale | 1 PNG transparent + source vectorielle si disponible | L |
| A02 | Logotype avec titre | 1 version claire, 1 sombre | C — nom validé |
| A03 | Icône app | 512², 192², maskable 512², Apple 180² | L |
| A04 | Accueil, panda et forêt | Mobile + desktop | L |
| A05 | Chargement, panda sur sentier | Mobile + desktop | L |
| A06 | Aventure / sélection des mondes | Mobile + desktop | L |
| A07 | Rejeu libre | 1 vignette | L |
| A08 | Défi du jour | 1 vignette | M |
| A09 | Défi ami | 1 vignette | M |
| A10 | Mode Zen | 1 vignette | M |
| A11 | Contre-la-montre | 1 vignette | M |
| A12 | Réussite de niveau | Panda victorieux isolé + décor séparé | L |
| A13 | Nouveau record | Panda isolé + décor séparé | M |
| A14 | Reprise après échec | Panda encouragé, 1 sprite promotionnel | L |
| A15 | Ouverture de coffre | 1 illustration | L |
| A16 | Déblocage de monde | 5 illustrations | L/M |
| A17 | Boutique | 1 décor sans texte | L |
| A18 | Garde-robe | 1 décor sans texte | M |
| A19 | Intro narrative | 4 illustrations séquentielles | L |
| A20 | Fin de monde | 5 illustrations avec gardien apaisé | L/M |
| A21 | Fin de la campagne initiale | 1 illustration W03 | L |
| A22 | Fin de campagne complète | 1 illustration W05 | M |
| A23 | Image partage / Open Graph | 1200×630 | L |
| A24 | Icône push monochrome blanche | 96², silhouette simple, alpha | C — notifications activées |
| A25 | Présentation des 5 biomes | 5 panoramas | L/M |
| A26 | Fonds d'écran | 5 mondes × 2 ambiances × 2 formats | M |
| A27 | Captures réelles de jeu | 4–8, selon canaux de publication | C — jeu disponible |

## 13.2 Tenues et accessoires — série T

La base reste identique. Pour limiter le coût, privilégier les recolorations de palette, les accessoires en calques ancrés et les tenues à silhouette proche ; toute tenue modifiant la forme du corps nécessite les cycles PL correspondants. Pas de simple overlay statique qui flotte durant la course. Vignettes de boutique dérivées des mêmes dessins.

| ID | Lot | Contenu | Priorité |
|---|---|---|---|
| T01 | Variantes d'explorateur | 3 palettes de la tenue de base | L |
| T02 | Lunettes | 6 variantes | M |
| T03 | Foulards | 6 variantes | M |
| T04 | Sacoches et lanternes | 6 paires | M |
| T05 | Tenues thématiques | 5 : botaniste, minéralogiste, artisan, navigateur du ciel, veilleur lunaire | M |
| T06 | Tenues légendaires | 3 originales | M |
| T07 | Tenues saisonnières | Noël, Halloween, Pâques, Saint-Valentin | M |
| T08 | Vignettes de boutique | Une par article disponible | L/M |
| T09 | Accessoires isolés de chaque tenue | Un fichier par pièce, sans personnage | M |
| T10 | Poses promotionnelles en tenue | Une par tenue | M |
| T11 | Clins d'œil aux anciens jeux | Emblèmes ou accessoires distincts | C — après validation |

## 13.3 Saisons — série S

Habillage uniquement, sans modifier la collision des niveaux ni ajouter des exigences de paiement. Les événements réutilisent les décors avec overlays. Chaque lot comprend : 6 accessoires de décor, 3 icônes, 1 bandeau, 1 portrait costumé, 1 fond d'événement ; cycles PL à produire si tenue jouable.

| ID | Événement | Motifs originaux | Priorité |
|---|---|---|---|
| S01 | Nouvel An | Lanternes de célébration, rubans | M |
| S02 | Saint-Valentin | Pétales rosés, rubans, lucioles jumelles | M |
| S03 | Printemps / Pâques | Fleurs, bourgeons, œufs décoratifs | M |
| S04 | Fête de la nature | Feuillages et graines | M |
| S05 | Été | Guirlandes, voiles, fleurs dorées | M |
| S06 | Automne | Feuilles cuivre, récoltes | M |
| S07 | Halloween | Lanternes citrouilles, feuilles nocturnes | M |
| S08 | Hiver / Noël | Givre, neige, lanternes et rubans | M |
| S09 | Anniversaire du jeu | Décor de fête, badge commémoratif | M |

## 13.4 Décor vivant — série ENV

| ID | Lot | Détail | Priorité |
|---|---|---|---|
| ENV01 | Papillons décoratifs | 3 couleurs × 4 frames | L |
| ENV02 | Lucioles de fond | 3 tailles, trajectoires moteur | L |
| ENV03 | Oiseaux lointains | 2 silhouettes × 4 frames | M |
| ENV04 | Feuilles de vent | 6 sprites réutilisables | L |
| ENV05 | Ambiances jour/nuit | 5 palettes, aucune recoloration des dangers | M |
| ENV06 | Clairières Zen | 3 scènes au lancement de Zen | M |
| ENV07 | Compagnons cosmétiques | Luciole, chouette, papillon : sprites 4–6 frames/action | M |
| ENV08 | Événements rares contemplatifs | Pluie d'étoiles, migration de lucioles, envol de feuilles | M |

# 14. Catalogue — Audio et assets techniques

## 14.1 Audio original — série AU

Les musiques ne doivent pas reprendre mélodies, jingles ni sons reconnaissables de franchises existantes. Création originale ou licences vérifiées, crédits par fichier. Masters WAV 44,1/48 kHz ; export Ogg/Opus ou AAC selon compatibilité, fallback si nécessaire. Boucles testées sans clic, volumes homogènes, musiques et ambiances séparées.

| ID | Lot | Quantité proposée | Priorité |
|---|---|---:|---|
| AU01 | Thème du menu | 1 | L |
| AU02 | Musiques des mondes | 5 boucles 90–120 s | L 3 / M 2 |
| AU03 | Musiques de gardien | 5 boucles | L 3 / M 2 |
| AU04 | Ambiances naturelles | 5 boucles | L 3 / M 2 |
| AU05 | Marche, course, saut, réception, glissade, grimper, plané, rebond | 8 sons + 4 variantes | L |
| AU06 | Collecte, fragments, récupération | 5 sons | L |
| AU07 | Choc, chute, reprise, checkpoint | 4 sons | L |
| AU08 | Lanterne, résonance, lien, aurore, lune | 5 sons | L 3 / M 2 |
| AU09 | Leviers, portes, poulies, ponts, plateformes | 5 sons | L |
| AU10 | Ennemis et gardiens | 10 sons mutualisés | L 6 / M 4 |
| AU11 | UI : clic, retour, sélection, confirmation, erreur, verrou | 6 sons | L |
| AU12 | Coffre, badge, victoire, record, fin de monde | 5 jingles | L 4 / M 1 |
| AU13 | Bonus temporaires | 4 sons d'activation + 1 fin commun | M |
| AU14 | Vocalisations non verbales du panda | 6 sons | M |
| AU15 | Ambiance Zen | 1 boucle | M |

## 14.2 Assets techniques — série TECH (2D uniquement)

| ID | Livrable | Critère | Priorité |
|---|---|---|---|
| TECH01 | Gabarits PSD/PNG de cellules et pivots | Alignement identique | L |
| TECH02 | Palette JSON/PNG et variantes | sRGB, couleurs documentées | L |
| TECH03 | Atlas PNG/WebP + manifeste JSON | Frames, noms, pivots, rectangles | L |
| TECH04 | Métadonnées de hitboxes | Debout, crouch, ennemis, dangers | L |
| TECH05 | Points d'attache | Sacoche, lanterne, foulard, accessoires | L |
| TECH06 | Tileset de collisions et objets | Tiled/LDtk, solides, one-way, danger | L |
| TECH07 | Gabarit de niveau JSON | Schéma versionné et exemples validés | L |
| TECH08 | Shader/paramètres 2D de lumière | Optionnel, fallback sans effet | L |
| TECH09 | Atlas de particules | Sprites isolés et durées | L |
| TECH10 | 9-slice UI | Marges et tailles minimales | L |
| TECH11 | Polices et fallbacks 16 langues | Licences et couverture RTL/CJK | L |
| TECH12 | Icônes PWA / manifeste | Normal, maskable et Apple | L |
| TECH13 | Manifestes de cache par monde | Version, tailles et intégrité | L |
| TECH14 | Scène de benchmark | Tuiles, particules, sprites, 60 FPS mesurés | L |
| TECH15 | Éditeur et validateur de niveaux | Chemins, objets, ID et références | L |
| TECH16 | Inventaire des licences | Origine, auteur, licence et attribution | L |
| TECH17 | Localisation | Clés, pluriels, RTL, tailles variables | L |
| TECH18 | Générateur de miniatures / atlas | Reproductible, sans modifier les masters | L |

# 15. Intégration, validation et suivi

## 15.1 Exemple de manifeste de sprite

```json
{
  "id": "pl01_panda_run_r",
  "texture": "panda_run_r.png",
  "frameSize": [256, 256],
  "grid": [4, 2],
  "frames": 8,
  "fps": 12,
  "loop": true,
  "pivot": {"x": 128, "y": 224},
  "facing": "right",
  "collisionProfile": "panda_stand",
  "source": "mascotte-runner-game.webp"
}
```

Exemple de grille brute sans padding : l'atlas final pourra être packé avec rectangles explicites et extrusion. Le pivot est une valeur proposée, à adapter à la taille et à la position réelles du panda. Les dimensions logiques de hitbox sont indépendantes des dimensions du sprite.

## 15.2 Contrôle qualité par lot

- [ ] Référence et contenu exacts, une seule famille d'assets par planche.
- [ ] Nombre exact de sprites, ordre vérifié, aucune duplication involontaire.
- [ ] PNG RGBA : alpha de fond à 0, test sur fond blanc, noir et vert foncé ; pas de damier incrusté, bordures parasites, halo blanc ou noir.
- [ ] Dimensions, cellules, marges et pivot cohérents ; aucun élément coupé.
- [ ] Personnage conforme : feuille jaune, lunettes, lanterne, rayures, couleurs, proportions.
- [ ] Lecture de l'animation à vitesse normale et ralentie, boucle sans saut de silhouette.
- [ ] Tuiles testées en répétition et raccords de coins ; surfaces lisibles.
- [ ] Contrôle des collisions et animations sur une scène jouable.
- [ ] UI testée sur petit écran, desktop, thème clair/sombre et chaînes longues/RTL.
- [ ] Export optimisé, noms et métadonnées validés, crédits enregistrés.

### États de suivi

`à faire` → `généré` → `à corriger` ou `validé graphiquement` → `découpé` → `intégré` → `testé en jeu`. Une planche n'est pas validée au seul motif qu'une image a été générée. Un fichier de référence ne vaut pas un spritesheet d'animation.

| Lot | État au début de cette nouvelle conception |
|---|---|
| M01 | Choix du panda validé |
| M02, M05 | Images de référence disponibles, transparence/cohérence à contrôler |
| M07 | Palette disponible à vérifier |
| M03, M04, M06 | À refaire, essais non conformes |
| PL01 | À refaire, essais composites non exploitables |
| Tous autres nouveaux lots | À produire |

# 16. Feuille de route

## Phase 0 — Prototype sans assets définitifs

- Carrés de collision, commandes, saut variable, plateformes one-way, caméra, checkpoint et lanterne.
- Un niveau gris de 2 minutes, avec un saut, un secret, une plateforme et un mécanisme.
- Test clavier, tactile, Android/iOS ; mesurer les 60 FPS et la lisibilité.
- Valider les paramètres de saut avant de dessiner les tilesets définitifs.

## Phase 1 — Tranche verticale artistique W01

- M09 et PL01–PL18 nécessaires aux actions retenues, en commençant par PL01 à PL06.
- TL01/TL02, W01-01/02/03/04/13, O01/O03/O05/O06, P05/P07/P08, FX01/02/06/07, UI07/08/10/17.
- Un ennemi EN01 complet et un gardien simplifié, puis remplacement par G01 final.
- Un niveau jouable avec les vrais graphismes, son, checkpoint et résultats.
- Critère : au moins 5 testeurs externes, dont une majorité termine le niveau de prise en main sans aide ; rejouabilité, absence de bug bloquant et mesure de fluidité.

## Phase 2 — Campagne W01 et méta-jeu

- Achever les 10 niveaux, G01, quatre ennemis W01, interface, sauvegarde, carte et récompenses.
- Produire toutes les planches de lancement W01 et leurs variantes d'états.
- Préparer les prototypes de résonance et de relais avant W02/W03.

## Phase 3 — W02 et W03

- Produire les tilesets, props, fonds, ennemis, gardiens et pouvoirs distinctifs.
- Construire 20 niveaux supplémentaires et leurs secrets. Vérifier que les pouvoirs acquis suffisent pour le parcours obligatoire.
- Tester et corriger les combinaisons de mécanismes ; validation manuelle des niveaux et tests automatisés du mouvement/collisions.

## Phase 4 — Publication PWA

- Logo et nom après validation, icônes PWA, écrans d'accueil et de chargement, textes des 16 langues, licences, test d'installation et mode hors ligne.
- QA : pas de crash ou blocage de progression sur la matrice d'appareils retenue ; sauvegarde, import/export, reprise, orientation, cache, mises à jour et accessibilité.
- Mesurer réellement le poids initial et le p95 du rendu. Si les objectifs sont ratés, réduire la taille des atlases, particules et parallaxes avant d'ajouter du contenu.

## Phase 5 — Extensions

W04, W05, défis sociaux, Zen, tenues, saisons, compagnons et fonds d'écran. Prioriser sur retours utilisateurs, sans retarder la campagne principale. Aucune production de modèle 3D prévue dans ce périmètre.

# 17. Prompts de génération et prochaines planches

## 17.1 Préambule obligatoire (à copier dans chaque prompt graphique)

> Créer uniquement la planche indiquée pour le jeu de plateforme 2D original du panda roux aventurier. Respecter l'identité visuelle de `mascotte-runner-game.webp` lorsque le panda est concerné. Style fantasy low-poly premium, facettes douces, rendu illustré volumétrique, éclairage supérieur gauche, couleurs cohérentes. Haute définition native, PNG RGBA réellement transparent pour les sprites isolés, contours propres, sans halo parasite, sans ombre portée, sans texte ni décor non demandé. Ne pas mélanger plusieurs familles. Respecter le nombre, l'ordre, les angles, la taille et les marges. Aucun personnage, bloc, décor ou signe distinctif copié de Super Mario Bros ou d'autres licences.

Les descriptions des catalogues ci-dessus constituent les briefs individuels. Pour chaque lot, compléter le préambule avec l'ID, le contenu exact, les états, la grille et la perspective. Ne pas lancer un prompt global contenant tout le catalogue : c'est précisément ce qui a donné des planches composites non conformes. Pour un décor de fond, remplacer la clause de transparence par la spécification de couche appropriée. Pour un logo vectoriel, utiliser un vrai format vectoriel si requis.

## 17.2 Prompts des premières planches, après PL01

| Planche | Contenu détaillé à ajouter au préambule |
|---|---|
| M09 | Deux vues latérales strictes, droite et gauche du panda de référence, debout, accessoires sur leur côté réel. Même hauteur et pivot. Guide de pivot et collision sur une fiche séparée, pas dans les sprites. |
| PL02 | Six frames du panda immobile de profil droit, respiration douce, léger clignement, léger mouvement de queue, pieds fixes, bouche neutre. Grille 3×2, boucle. |
| PL03 | Huit phases de marche, contacts alternés, passage et poussée, pas courts, bras opposés, queue équilibrante. Grille 4×2, profil droit. |
| PL04 | Six frames : inclinaison de départ, premier pas, accélération ; ralentissement, appui de freinage, retour debout. Grille 3×2 ; deux clips indépendants. |
| PL05 | Huit poses : précompression, poussée, décollage, montée, sommet, début de descente, chute, pré-réception. Aucun sol ni traînée. Profil droit, pivot fixe en coordonnées de sprite. |
| PL06 | Quatre phases : contact, compression, redressement, retour à la posture de course. Grille 2×2. |
| PL07 | Quatre phases d'accroupissement et redressement, queue haute mais silhouette réduite, sans perte d'accessoires. |
| PL08 | Six phases de glissade, corps bas, jambes projetées, retour en position. Sans poussière : FX08 séparé. |
| PL09 | Six phases de plané, bras ouverts et queue servant de balancier, pas d'ailes ajoutées ; boucle souple. |
| PL10 | Six phases de grimpe, pattes alternées, vue trois quarts dos si nécessaire. Sans liane dessinée, elle est un asset indépendant. |
| PL11 | Six poses de prise de rebord, traction et montée ; sans plateforme intégrée, ancrage des mains défini dans métadonnées. |
| PL12 | Six poses d'activation de lanterne, main vers la lanterne puis extension, récupération. Aucun effet rayonnant : FX02 séparé. |
| PL13 | Quatre poses d'interaction, main tendue et retour. Pas de levier ou coffre dans le sprite. |
| PL14 | Quatre poses de rebond, compression et extension, aucune fleur dessinée. |
| PL15 | Quatre poses de surprise, recul, protection et récupération. Pas de symboles flottants ni flash. |
| PL16 | Six poses de déception puis assise, sans violence, personnage entier. |
| PL17 | Quatre poses de reprise, redressement et retour prêt ; FX de balise indépendant. |
| PL18 | Huit poses de victoire, salut et sourire, retour debout, pas de trophée ni texte. |
| W01-01 | Tileset forestier orthographique de profil en coupe, herbe verte et terre brune à racines discrètes. 16 variantes de masque sur grille 4×4 puis coins et centres dans une autre planche. Bords parfaitement raccordables, surface jouable horizontale. |
| W01-02 | Six modules de plateforme fine forestière, même épaisseur, extrémités raccordables. Pas de perspective isométrique. |
| W01-03 | Six arbres et troncs distincts, isolés, style de la forêt dorée, silhouettes adaptées au défilement latéral. |
| W01-13 | Générer quatre images séparées : ciel doré opaque ; collines lointaines ; forêt de silhouettes ; troncs intermédiaires. Même horizon, pas de panda, pas de sol de jeu, raccord horizontal. |
| EN01-A | Roncebulle : petit animal fantastique sphérique végétal, graines et feuilles en écailles, yeux ambrés, sans ressemblance avec un ennemi Nintendo. Vues face et profil droit, sans effets. |
| O01 | Quatre phases d'ailes d'une petite luciole, corps ambre, silhouette claire, sans halo externe ; même pivot. |
| O05 | Balise originale en bois et bronze, symbole de feuille ajourée, état éteint puis allumé ; animation d'allumage distincte. |
| O06 | Portail de pierres et branches entrelacées, ouverture lisible, cadre fixe ; aucun personnage. Surface énergétique sur calque séparé. |
| P05 | Fleur élastique originale à pétales épais, vue latérale, quatre états de compression/rebond, aucun champignon de type Mario. |
| FX02 | Six étapes d'une impulsion de lanterne : noyau ambre, expansion, petits pétales lumineux, disparition. Sans personnage, alpha propre. |
| UI17 | Sept pictogrammes de contrôle tactile indépendants, formes arrondies en bois et bronze, symboles clairs, sans texte. États pressés séparés. |

## 17.3 Ordre immédiat des prochaines générations d'images

1. PL01 — Cycle de course, 8 frames (à refaire).
2. M09 — Profil de gameplay droite/gauche, validation du pivot.
3. PL02 à PL06 — Attente, marche, démarrage/freinage, saut, réception.
4. PL07 à PL18 — Autres actions de base, une planche par action.
5. W01-01 et W01-02 — Terrain et plateformes en coupe latérale.
6. W01-03 à W01-15 — Décors forestiers, mécanismes et fonds séparés.
7. O01 à O14, P01 à P15 et FX nécessaires — selon disponibilité du prototype.
8. EN01 à EN04, G01 — Créatures de la forêt et gardien.
9. UI, I, C, R et A de lancement — puis biomes W02 et W03.
10. Refaire M03/M04/M06 si utiles aux menus et tenues ; préparer les extensions seulement après validation des actifs de lancement.

**Règle de production :** aucun passage à la planche suivante en cas de rendu manifestement hors sujet. Une planche d'intention générale ne remplace jamais une série de sprites correctement découpables. Les fichiers sources et quantités restent des objectifs : ajuster à la jouabilité sans multiplier les assets inutiles.

---

Fin du dossier — nouvelle version 2D. Le catalogue du runner 3D reste archivé à titre de référence historique.
