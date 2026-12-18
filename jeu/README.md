# Nima & the Lost Lanterns — le jeu

Nom de travail : Panda aventurier (c'est encore le nom des dossiers et du paquet).

Version 0.86.1 · React + Vite (TypeScript) + Phaser 4 · écran d'accueil, introduction, monde 1 « Forêt des lucioles » (carte, ses neuf niveaux et le gardien, puis le chapitre 2 « Crépuscule » : neuf niveaux et le mini-gardien, la Roncemère), monde 2 « Grottes de cristal » (ses neuf niveaux et le gardien Prismal, puis le chapitre 2 « Crépuscule » : neuf niveaux et le mini-gardien, le crabe-géode royal), monde 3 « Village perché » (ses neuf niveaux avec leurs ennemis et pièges à eux, et le gardien Brindacier, le cloporte-tonnelet sur lequel on rebondit, puis le chapitre 2 « Crépuscule » : neuf niveaux et le mini-gardien, le Grand Poupon-poulie), niveaux deux fois plus longs depuis la 0.58.0, six gardiens de passage dans les chapitres 2 (une clairière fermée par un voile, qu'on ouvre en apaisant son gardien), monde 4 « Îles-nuages » (ses neuf premiers niveaux : méduse de nuage, poisson-volant, plumette d'orage, tourbillon de coton, rafales annoncées par leur panneau, nuages solides qui se dissipent, liane élastique, et le souffle des aurores débloqué en W04-04 ; puis la gardienne Nimbélis en W04-10 ; au crépuscule, le chapitre 2 W04-11 à W04-19 avec le mouton-nuage et le cerf-volant vivant, et la grande méduse de nuage, mini-gardienne de W04-20), monde 5 « Marais lunaire » (le chapitre 1 W05-01 à W05-09 : grenouille de nacre, mite lunaire, roseau-veilleur, poisson-lanterne, nénuphars qui dérivent, pontons qui s'enfoncent, miroir de lune et ses pierres-reflets, dalles qu'on ne voit qu'à la lanterne, ombres qui s'effacent sous la lumière de lune ; puis le gardien Sélunacre en W05-10 ; le chapitre 2 au crépuscule, W05-11 à W05-19 : libellule d'argent, tortue de vase ; puis la grenouille de nacre géante en W05-20), monde 6 « Dunes chantantes » (le chapitre 1 W06-01 à W06-09 : scorpion de grès, serpent des sables, cactus-toupie, gerboise, sables mouvants, sols qui s'écoulent, corniches qui glissent, épines, dune-tremplin, tempêtes de sable, et l'écho des dunes débloqué en W06-04 : l'onde de la lanterne fait monter le sable chantant en dalles ; puis le gardien Dunaroc en W06-10 ; le chapitre 2 au crépuscule, W06-11 à W06-19 : lézard-mirage, cruche vivante ; puis le scarabée roule-dune en W06-20), monde 7 « Cimes de givre » (le chapitre 1 W07-01 à W07-09 : pingouin-luge, boule de neige, hermine des congères, glaçon ailé, ponts de neige, glace glissante, pics de glace, avalanches, et la chaleur de la lanterne débloquée en W07-04 : elle fait fondre les murs de glace et dégèle le mécanisme de bronze ; puis la gardienne Givrelune en W07-10 ; le chapitre 2 au crépuscule, W07-11 à W07-19 : phoque de givre, flocon tournoyant ; puis le bouquetin de glace en W07-20), monde 8 « Lagune des coraux » (le chapitre 1 W08-01 à W08-09 : bernard-l'ermite, oursin roulant, anémone claqueuse, poisson-globe, radeaux, bassins à marée, bulles porteuses, rochers à oursins, courant marin, coraux à rallumer, dalles de nacre, et la bulle d'air débloquée en W08-04 : la lanterne enferme le panda dans une bulle qui flotte sur l'eau ; puis la gardienne Corallène en W08-10 ; le chapitre 2 au crépuscule, W08-11 à W08-19 : mouette de corail, crevette sauteuse ; puis le crabe-ermite géant en W08-20), monde 9 « Forges endormies » (W09-01 à W09-09 : escargot de lave, boule de suie, marteau-pilon, fourmi de cuivre, geysers, roches tièdes, coulées de lave, pistons, grilles de vapeur, tapis de laiton, forges à rallumer, et le cœur de braise débloqué en W09-04 : la lanterne réveille les geysers et rallume les forges ; puis la gardienne Braséole en W09-10 ; le chapitre 2 au crépuscule, W09-11 à W09-19 : chaudron sautillant, étincelle errante ; puis le golem de lave froide en W09-20), monde 10 « Sanctuaire des lanternes perdues » (W10-01 à W10-09 : lanterne errante, papillon de cendre, statuette éveillée, voile d'oubli, dalles qui font la navette, dalles de mémoire, pics de cristal, pendules, portes rondes, lanternes ancestrales, échos de la forêt, des grottes et du village, et la mémoire des lanternes débloquée en W10-03 : la lanterne rallume les lanternes-souvenirs, qui font paraître les ponts de lumière ; puis la gardienne Lumaëlle en W10-10 ; le chapitre 2 la nuit, W10-11 à W10-19 : miroir errant, lueur égarée, dalles qui s'effondrent ; puis l'Écho des bois en W10-20), météo dans quelques niveaux (feuilles, pluie, coup de vent, gouttes, pétales, copeaux), sons et musiques (chaque crépuscule a la sienne), fenêtres et boutons habillés, plein écran, fenêtre d'installation, jeu hors ligne, réglages en onglets, carnet des rencontres (ennemis croisés et gardiens apaisés, Réglages → Aventure ou bouton de la carte), seize objets à pouvoir et leur inventaire avec un interrupteur par pouvoir (Réglages → Aventure ; détail au § 4.4 du guide) : six cachés dans des passages secrets, dix sur le piédestal de la pièce secrète de chaque monde (une entrée dans le sol d'un niveau, ouverte à la lanterne, `src/game/level/secretRoom.ts` et `src/game/scenes/SecretRoom.ts`, guide § 8.5, § 12.55, § 12.56), des ennemis en plus dans les mondes 4 à 9 (`src/game/level/foes.ts`), accueil des nouveaux joueurs et niveau d'entraînement sur le modèle de Gemmora Blast, petit serveur (sauvegarde automatique en ligne chiffrée, rappel du jour par notification push), mise à jour automatique (phases 0 à 2 du guide, en partie).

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

En développement, `?niveau=w01-02` dans l'adresse ouvre directement un niveau (n'importe lequel : `w01-01`, `w02-15`, `w02-20`…).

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
| W01-11 | Le sentier des bogues | Chapitre 2, au crépuscule (ciel doré, sous-bois bleu-violet). Deux nouveaux habitants, vus d'abord sans danger depuis des planches, chacun avec sa consigne : le hérisson-bogues (il se met en boule et fonce une fois droit devant, puis reste au bout de son chemin ; on saute par-dessus) et le corbeau-brindilles (perché sur sa souche, il pique là où est le panda passé sous lui ; il ne blesse que pendant le piqué : ne pas s'arrêter). Trouées (fragment), terrier secret (fragment), plateformes lumineuses (fragment) |
| W01-12 | Les châtaigniers du soir | Trouées (fragment), plateformes lumineuses (fragment), deux corbeaux, île de terre mobile, terrier secret, deux hérissons. Générateur |
| W01-13 | La mare aux corbeaux | Île mobile, planches en escalier (fragment), deux branchotins, deux hérissons, plateformes lumineuses (fragment), terrier secret, deux corbeaux. Générateur |
| W01-14 | Les buttes hérissées | Planches, trouées (fragment), hérisson, corbeau après une trouée, courant et plané (fragment), terrier secret, deux hérissons. Générateur |
| W01-15 | Le grand châtaignier | Niveau spécial, fait main : deux hérissons, plateformes lumineuses (fragment), puis le grand châtaignier : un courant monte à une galerie haute gardée par un hérisson et un corbeau ; le tronc est creux, fermé par une paroi fissurée que la lanterne effrite (lucioles dorées, coffre du fragment) ; courant (fragment), corbeau après une trouée, la garde de la clairière, deux branchotins |
| W01-16 | Le vent des souches | Terrier secret, trouées (fragment), courant (fragment), corbeau après une trouée, hérisson, deux corbeaux, plateformes lumineuses. Générateur |
| W01-17 | Le gué des lucioles | Rondins sur la mare (fragment), île mobile, hérisson, plateformes lumineuses (fragment), deux branchotins, corbeau après une trouée, terrier secret, la garde de la clairière. Générateur |
| W01-18 | Le bois des sentinelles | Branchotin, planches (fragment), courant (fragment), deux corbeaux, la garde, deux hérissons, terrier secret, corbeau après une trouée. Générateur |
| W01-19 | La dernière clairière | Épreuve du chapitre : trouées (fragment), corbeau après une trouée, deux hérissons, terrier secret, plateformes lumineuses, courant, deux corbeaux, la garde, puis « la lisière » : une trouée et son fragment au-dessus du vide, le pré d'un corbeau à la retombée, un hérisson plus loin |
| W01-20 | Le roncier de la Roncemère | Mini-gardien à apaiser : elle se ramasse (son couloir s'allume au sol) puis roule d'un mur à l'autre ; on l'esquive sur les branches hautes (une marche pour chacune). Étourdie contre le mur, elle se calme à la lanterne ; à la seconde manche elle roule aller et retour, plus vite |
| W02-01 | La galerie des échos | Grottes de cristal : pointes au sol et au plafond, Éclatillon (il s'illumine puis bondit), bassin souterrain, plateformes lumineuses |
| W02-02 | Le tunnel des reflets | Stalactites qui se détachent (gravillons qui les annoncent, tremblement quand le panda passe dessous, chute), cheminée aux trois dalles (fragment), voûte basse aux pointes et Éclatillon (ne pas sauter), plateformes lumineuses sous une stalactite, salle secrète ouverte par une stalactite qui brise la roche fissurée (fragment), premier crabe-géode avant le portail |
| W02-03 | La chambre des prismes | Résonance : la lanterne réveille les prismes (O10), qui font apparaître des ponts de cristal et réveillent en chaîne les prismes voisins ; prismes permanents ou à durée (ponts qui clignotent avant de disparaître), gouffre en chaîne de trois prismes, îlot en cinq secondes (fragment) et crabe-géode que la résonance du prisme fait rentrer sous sa carapace, lac aux trois prismes, chambre secrète en hauteur (fragment) |
| W02-04 | Les dalles de lumière | Plateformes temporaires : escalier de plateformes lumineuses, ponts de prisme de cinq secondes au-dessus du vide, lac aux plateformes lumineuses sous une stalactite, première toupie de quartz sur son trajet balisé, montée au fragment en rallumant les plateformes, gouffre trop long pour le plané, cabane au mur secret (fragment) |
| W02-05 | Le lac souterrain | Sauts au-dessus de l'eau : dalles et îlots, plateformes mobiles de roche (horizontales, grande sous une stalactite, ascenseurs), pont de prisme et plateformes lumineuses, dalle sous la corniche (fragment), corniche de l'ascenseur (fragment), alcôve secrète en hauteur (fragment) |
| W02-06 | La faille violette | Plané et balises : vides à planer, courants ascendants de la faille (traits turquoise et éclats de cristal), grande traversée relancée par un courant (fragment en haut), première luciole d'ombre dans son couloir, ponts de prisme séparés par un vide, montée par deux courants le long de piliers (fragment au sommet), traversée sous les stalactites, rocher secret (fragment) |
| W02-07 | Le couloir des échos | Cristaux-pilons (le cristal mobile P10 retourné, framboise, illuminé de l'intérieur avant de tomber) : ils s'illuminent, tombent jusqu'au sol, remontent ; toupie de quartz et luciole d'ombre ; couloir en vague (fragment d'un saut sous un cristal au repos), pont de prisme sous un cristal, grande plateforme mobile sous deux cristaux, dalles sous un cristal, salle sous un sol secret (fragment) |
| W02-08 | Le réseau des veines | Relais de lumière (le socle à lanterne du monde 2) : la lanterne les allume, une veine turquoise court jusqu'au prisme qui s'éveille quand tous ses relais brillent ; relais en hauteur atteints par les dalles lumineuses (fragment sur un bloc flottant), relais entre trois cristaux-pilons, salle sous un sol secret avec un relais (fragment), relais facultatif vers des dalles et une corniche (fragment), crabe-géode avant le portail |
| W02-09 | La cathédrale minérale | Séquence mixte avant le gardien : galerie de stalactites et Éclatillon, lac à la plateforme mobile (fragment d'un saut depuis elle) et pont de prisme, couloir de cristaux-pilons et ses deux relais, courant ascendant jusqu'à un plateau (fragment par une plateforme lumineuse) et vide à planer, salle ouverte par une stalactite (fragment), deux relais pour le dernier pont ; les quatre ennemis des grottes, une fois chacun (Éclatillon, toupie, luciole d'ombre, crabe) |
| W02-10 | Le cœur de Prismal | Gardien à apaiser : sauter son coup de queue et sa roulade, s'écarter des stalactites qu'il fait tomber, puis faire résonner trois prismes avec la lanterne quand il s'effondre |
| W02-11 | Le sentier des limaces | Chapitre 2, au crépuscule (grottes bleu nuit et violettes). Deux nouveaux habitants, vus d'abord sans danger depuis une passerelle, chacun avec sa consigne : la limace-cristal (elle se ramasse, puis s'étire d'un coup ; endormie par la lanterne, son dos de gelée fait rebondir : seul moyen de monter les corniches de gelée) et la taupe de géode (ses cristaux suivent le panda sous le sol ; elle surgit sous lui s'il s'arrête). Fragments : rebond sur une limace, salle secrète, corniche. Fait main |
| W02-12 | Les galeries creusées | Salle secrète, deux limaces (fragment par rebond), dalles sur l'eau, stalactites (fragment), deux taupes, pont de prisme. Assemblé par le générateur |
| W02-13 | Le lac au crépuscule | Salle secrète, lac à l'îlot mobile, deux taupes, deux limaces (fragment), plateformes lumineuses (fragment), crabe-géode, deux toupies. Générateur |
| W02-14 | Les corniches de gelée | Luciole d'ombre, salle secrète, plateformes lumineuses (fragment), deux corniches à monter par le dos d'une limace (fragment sur la seconde), deux taupes, deux Éclatillons. Générateur |
| W02-15 | Le puits des mille reflets | Niveau spécial, fait main : limaces, cristal-pilon gardé par une limace (fragment), puis le puits : un courant ascendant monte à une galerie haute (lucioles dorées, coffre derrière un mur secret), taupe et toupie au fond ; relais et pont (fragment), taupe, corniche de gelée, stalactites et crabe |
| W02-16 | La veine endormie | Pont de prisme (fragment), salle secrète, deux toupies, deux taupes, deux limaces (fragment), crabe-géode, relais qui éveille le prisme du pont. Générateur |
| W02-17 | Les pilons du soir | Taupe, corniche de gelée (fragment), luciole d'ombre, Éclatillon, trois cristaux-pilons (fragment), salle secrète, trois pilons rapides et une toupie, stalactites et crabe. Générateur |
| W02-18 | La faille aux taupes | Limace (fragment), taupe, corniche de gelée, crabe-géode, trois cristaux-pilons, courant ascendant et plané (fragment), salle secrète, deux taupes. Générateur |
| W02-19 | Le dernier écho | Épreuve du chapitre, les six ennemis des grottes : corniche de gelée (fragment), luciole d'ombre, crabe, deux taupes, salle secrète, deux Éclatillons, relais et pont, puis « l'écho » : trois cristaux-pilons rapides, une toupie entre les deux premiers, une taupe qui interdit d'attendre sous le troisième. Tiré par le générateur, retouché à la main |
| W02-20 | La salle du crabe royal | Mini-gardien à apaiser : il frappe le sol (sauter la vague de cristaux) ; à la seconde manche, il bondit aussi (s'écarter de la marque, puis sauter les vagues de sa retombée) et frappe deux fois de suite (deux vagues) ; essoufflé, il ne fait plus mal et se laisse dépasser : faire résonner un prisme avec la lanterne. Deux prismes, et il retrouve son calme |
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
| W04-10 | Le vol de Nimbélis | Gardienne à apaiser (0.65.0, `NimbelisFight.ts`) : s'écarter de la marque de son piqué (les corniches n'abritent pas), sauter les trois boules de nuage qu'elle lâche, s'accroupir au sol contre son tourbillon qui aspire, puis, quand elle se repose au ras du sol, calmer avec la lanterne l'un des trois courants sauvages qui tournent autour des mâts ; trois courants, et ses aurores se rallument |
| W04-11 à W04-19 | Les îles-nuages au crépuscule | Chapitre 2 (0.66.0, `level/w04c2.ts`), assemblé à la main à partir des tronçons des îles-nuages : le mouton-nuage (EN47, comme le hérisson-bogues : il broute, baisse la tête et fonce droit devant jusqu'au bout de son îlot) en W04-11, le cerf-volant vivant (EN48, comme le corbeau-brindilles, sans souche : il plane à hauteur de perchoir et pique là où il voit le panda) en W04-12, puis tout le monde 4 mêlé ; 317 à 384 colonnes, grotte, dalles et trois fragments par niveau ; musique « The sun awoke » |
| W04-20 | Le nid de la grande méduse | Mini-gardienne à apaiser (0.66.0, `MedusaQueenFight.ts`) : elle flotte au-dessus de l'arène et suit le panda, s'arrête au-dessus de lui et presse son chapeau : la pluie tombe sur sa marque, on s'en écarte ; épuisée au bout de sa série, elle descend au ras du sol : on la calme à la lanterne, deux fois |

Météo (depuis la 0.53.0, `src/game/weather.ts`, pur décor) : feuilles en W01-12, pluie en W01-13, coup de vent en
W01-16, gouttes en W02-13 et W02-16, pétales en W03-05 et W03-12, copeaux en W03-16, pluie du village en W03-18. Dans
la forêt, la terre fissurée qui barre un passage (W01-08, W01-09) est le mur coiffé de feuilles P14.

Le jeu s'ouvre sur l'écran d'accueil ; le premier « Jouer » montre l'introduction en quatre images (rejouable par « Histoire »).
La carte débloque les niveaux dans cet ordre ; ses flèches passent d'un monde à l'autre, et un monde qui a plusieurs chapitres montre leurs pastilles (« 1 · Jour », « 2 · Crépuscule » : dans la plaque du titre à la souris, dans la bande du bas au doigt). Seul W01-01 est ouvert au départ ; chaque niveau s'ouvre en finissant le précédent, chapitre après chapitre, puis le monde suivant (W02-01 après W01-20) ; un niveau déjà fini reste ouvert. Le chapitre 2 d'un monde s'ouvre quand son niveau 10 est terminé ; sa carte est la même image, teintée de nuit, ses pastilles sont numérotées 11 à 20. En développement, `?tout=1` ouvre tous les niveaux et `?niveau=w02-01` lance un niveau directement. La progression (niveaux terminés, distinctions, meilleur temps) est gardée
dans le navigateur ; « Effacer la progression de la carte » est dans le panneau de réglage (T).
Dans un niveau, le grand lotus a 3 pétales (un par coup) ; à côté, 2 petits lotus (5 jusqu'à la 0.79 ; 3 avec la lanterne-étoile de
la pièce secrète du monde 10, `lotusPerLevel` dans `src/game/save.ts`) : un lotus est perdu quand ses
pétales le sont, et l'on repart de la dernière balise ; le dernier perdu, le niveau recommence depuis le début.
Réglages → Jeu → Difficulté (0.88.0, `src/game/difficulty.ts`, guide § 12.59) : **Facile** (le mode assisté : plus tolérant, sans
limite de lotus), **Normal**, **Difficile** (parcours doublés par `src/game/level/hard.ts`, deux fois moins de balises, un
tiers d'ennemis en plus et plus rapides, les plus gros enlèvent deux pétales, gardiens deux fois plus longs à apaiser, un
seul lotus, objets à pouvoir limités à 10 utilisations par niveau). Les 200 niveaux finis, l'écran de fin propose le mode
au-dessus. Le robot joue un mode avec `--facile` ou `--difficile`. Après 10
lotus perdus sur un même niveau, le jeu le propose pour ce niveau seulement (`src/game/assist.ts`) ; le niveau fini, il
repasse en normal. Réglages → Jeu montre aussi les règles du jeu, illustrées (`src/ui/Rules.tsx`).

## Commandes

| Action | Clavier | Tactile |
|---|---|---|
| Marcher, courir | Flèches ou Q / D | flèches gauche et droite |
| Sauter (maintenir = plus haut) | Espace | patte |
| Glissade | Bas en courant | flèche bas en courant |
| Roulade | Bas en l'air, puis Bas plusieurs fois au sol pour la relancer (dorée, elle casse) | flèche bas en l'air, puis tapes sur la flèche bas |
| Traverser une plateforme fine | Bas + Espace | flèche bas + patte |
| Lanterne | E | lanterne |
| Ouvrir un coffre, actionner un levier | F ou Haut | main |
| Pause | Échap | bouton Pause |
| Réglages (volume, crédits) | — | engrenage (accueil, carte, jeu, pause) |
| Panneau de réglage de la physique | T | Réglages → « Physique (T) » |

## Niveaux en tronçons, générateur et robot

Les chapitres 2 des grottes (0.43.0), de la forêt (0.45.0) et du village (0.46.0) sont construits en tronçons (guide § 8.4 et § 10.11) :

- **Tronçons** (`src/game/level/chunks/`) : des morceaux de niveau faits main (`caves.ts` : limaces, corniche de gelée,
  taupes, cristaux-pilons, pont de prisme, relais, plateformes lumineuses, lac, courant, stalactites, salle secrète,
  toupies, lucioles d'ombre, crabes, Éclatillons, dalles ; `forest.ts` : hérissons, corbeaux, corbeau après une
  trouée, la garde de la clairière, branchotins, plateformes lumineuses, courant, rondins, trouées, planches en
  escalier, île mobile, terrier secret ; `village.ts` : écureuils à ressort, araignées de laiton, écureuil sur plancher
  étroit, araignée après une trouée, la garde du village, branchotins, ponts de cordes, trouées, planches, plateformes
  lumineuses, nacelle, grenier secret), chacun avec sa fiche (mécaniques, difficulté, emplacements de fragment) et le
  parcours qu'un joueur y suit (`plan`). `kit.ts` les assemble bout à bout (`assemble`, dans le décor demandé).
- **Générateur** : `npm run niveaux` (`scripts/make-levels.mjs`) tire les niveaux des places 2 à 4 et 6 à 8 d'un
  chapitre (graine fixe : même graine, même niveau) et écrit `src/game/level/generated/w01.ts`, `w02.ts` et `w03.ts`, où le
  tirage est figé (chaque chapitre dit son jeu de tronçons : `SETS` dans le script) :
  la liste des tronçons de chaque niveau et leurs réglages. Ce fichier ne se modifie pas à la main. Les places 1
  (découverte), 5 (niveau spécial) et 10 (mini-gardien) sont faites main ; la place 9 est tirée
  (`npm run niveaux -- --brouillon w02-19`), puis retouchée dans son propre fichier. Ajouter un chapitre ne change
  pas les niveaux déjà tirés.
- **Robot clavier** (`tools/robot/robot.js`) : il joue comme un joueur. Il n'envoie que des touches, lit ce qu'un
  joueur voit et suit le parcours des tronçons ; la simulation est celle du jeu (`stepSim(1/60)`), rien n'est modifié.
  Trois styles (« lanterne », « sauteur », « fonceur ») et des parties aux réactions retardées de 2 à 4 pas. Il tourne
  dans l'aperçu de développement (`npm run dev`, `?niveau=w02-11&tout=1`), depuis la console :

  ```js
  const robot = await import('/tools/robot/robot.js');
  await robot.run({ style: 'sauteur', delay: 7 });                 // une partie (delay : graine du retard)
  await robot.run({ style: 'fonceur', wait: 51 });                 // part après 51 pas d'attente
  (await robot.campaign(['w02-11', 'w02-12'])).map(robot.line);    // 3 styles × 3 retards × 5 moments de départ
  ```

  Dernier passage (0.43.0) : les dix niveaux du chapitre, 3 styles × 3 réglages de retard × 5 moments de départ (le
  robot attend 0 à 126 pas avant de partir : les ennemis sont ailleurs dans leur cycle), soit 450 parties : 450
  terminées, 450 sans dégât, les trois fragments pris par « lanterne » et « sauteur » (« fonceur » laisse les détours).
  Durées du robot : 32 à 62 s par niveau, 21 à 24 s pour le crabe royal.

  Chapitre 2 de la forêt (0.45.0), même campagne sur W01-11 à W01-20 : 450 parties, 450 terminées, aucune vie
  perdue, les trois fragments pris par « lanterne » et « sauteur » ; 2 parties avec un dégât (W01-18,
  « sauteur », un seul des trois réglages de retard : il retombe sur un branchotin qui se remet à marcher dans son sens). Durées du
  robot : 36 à 72 s par niveau, 19 s pour la Roncemère (le robot a sa conduite à lui dans l'arène : marche, branche
  haute, lanterne quand elle est étourdie).

  Chapitre 2 du village (0.46.0), W03-11 à W03-20 : 3 styles × 2 réglages de retard × 3 moments de départ, 180 parties :
  180 terminées, aucun dégât. Le robot a sa conduite à lui dans l'arène du Grand Poupon-poulie (s'écarter de la marque,
  se baisser sous les bras, lanterne quand ses cordes sont emmêlées) ; il passe dessous l'écureuil quand celui-ci est en
  l'air, et sous l'araignée sans s'arrêter.

  Chapitre 2 des îles-nuages (0.66.0), W04-11 à W04-19 : 3 styles, 27 parties, 27 terminées sans dégât (74 à 111 s) ;
  l'arène de la grande méduse se joue dans le navigateur (`robot.load('w04-20')` puis `robot.run`), avec sa conduite à
  elle (rester loin des murs, s'écarter de la marque de la pluie, lanterne quand elle est épuisée) : 29 s, aucun dégât.

  Chapitre 1 du marais lunaire (0.72.0), W05-01 à W05-09 : 3 styles, 27 parties, 27 terminées sans dégât ; l'arène de
  Sélunacre se joue dans le navigateur (`robot.load('w05-10')` puis `robot.run`), avec sa conduite à lui (sauter
  l'ombre qui rampe et les ondes du plongeon, s'écarter de sa marque, se placer entre les colonnes de brume, lanterne
  près d'un socle pendant son repos) : 3 styles × 3 réglages de retard, 9 parties, 52 à 53 s, aucun dégât.

  Chapitre 2 du marais lunaire (0.73.0), W05-11 à W05-19 : 3 styles, 27 parties, 27 terminées sans dégât (99 à
  138 s) ; l'arène de la grenouille de nacre géante (`robot.load('w05-20')` puis `robot.run`), avec sa conduite à elle
  (s'écarter de la marque de son bond de son côté, sauter les ondes, lanterne quand elle s'assied, essoufflée) :
  3 styles × 3 réglages de retard, 9 parties, 22 à 23 s, aucun dégât.

  Après la 0.47.0 (roulade relancée par des appuis sur Bas), les trois chapitres 2 rejoués ensemble, W01-11 à W01-20,
  W02-11 à W02-20 et W03-11 à W03-20 : 3 styles × 2 réglages de retard × 3 moments de départ, 540 parties, 540 terminées,
  aucun dégât, aucun retour à la balise. Le robot lit une plateforme mobile là où elle sera quand il y arrivera (une
  nacelle qui s'éloigne ouvre le trou pendant qu'il marche) et, lancé, retombe à 50 u derrière l'ennemi qu'il saute
  (un branchotin au repos qui se remet à marcher dans son sens le rattrapait) : les deux dégâts de W01-18 ont disparu.

**Niveaux allongés et gardiens de passage (0.58.0).** Les 54 niveaux qui ne sont pas des arènes sont environ deux fois
plus longs :

- Les 27 niveaux du chapitre 1, faits main, gardent leur parcours d'origine intact. `lengthen` (`chunks/kit.ts`) y
  pose deux passages en tronçons, chacun fini par une balise, sur un sol plat où rien ne déborde d'une colonne à
  l'autre (plateforme, eau, patrouille, trajet d'une plateforme mobile, zone sombre, salle secrète). La suite du niveau
  glisse vers la droite, et les identifiants, cibles et parcours sont renumérotés. Le niveau note ses passages
  (`segments`) : le robot les joue un par un.
- Les niveaux faits main du chapitre 2 et les niveaux tirés ont deux fois plus de tronçons (le générateur peut tirer
  chaque tronçon du lot deux fois ; 260 à 420 colonnes).
- Nouveaux tronçons : roncebulles, escargots, buttes et fleur à ressort (forêt) ; pointes (grottes) ; scarabées,
  Poupons-poulies, oiseaux de papier et ballotins (village).
- `gardien` est la clairière d'un **gardien de passage** (`scenes/Warden.ts`) : six mini-gardiens dessinés pour les
  chapitres mis en réserve (hulotte des averses, phalène des fougères, chauve-souris de quartz, grande luciole
  d'ombre, cerf-volant d'orage, araignée tisseuse ; lots `pass1` à `pass3`). Le gardien annonce chaque attaque
  (piqué ou bond sur une marque au sol, charge à hauteur de tête), puis se pose, fatigué, au bout de trois. Calmé
  à la lanterne, il dissipe le voile (FX30 étiré, quatre cases plus haut que le saut). On le croise aux places 5,
  7 et 9 de chaque chapitre 2, et il entre au carnet des rencontres.

**Niveaux allongés et variés (0.69.0, guide § 12.34).** Les 72 niveaux jouables des mondes 1 à 4 sont un tiers plus
longs (+25 % à +42 %, le rythme montant dans chaque monde), sans image nouvelle :

- Chaque tronçon a plusieurs **variantes** (`variants`, réglage `v` ; `v: 0` est l'agencement d'origine) et la plupart
  un **cadre** de terrain avant ou après l'épreuve (`framed` : saut, marches ou gué). 18 tronçons neufs sont faits
  des ennemis et objets existants.
- Chaque niveau garde son parcours (`route`, une signature par épreuve : tronçon, variante, motifs, version dure,
  ennemi ajouté). `scripts/check-levels.mjs` échoue si un niveau pose deux fois la même épreuve, plus de deux formes
  d'un tronçon, deux formes à la suite ou deux fois la même paire, ou si deux niveaux ont le même parcours ou trois
  épreuves de suite en commun.

Le robot se lance aussi sans fenêtre, dans Chromium (Playwright) avec Vite, plusieurs parties à la fois :

```bash
node tools/robot/headless.mjs --tout
```

Options : `--pouvoirs` (tous les pouvoirs des objets allumés ; sans lui, le robot joue sans aucun pouvoir), `--vite` (rapide), `--styles`, `--delays`, `--waits`, `--pages`, `--why`. Sans nom de niveau, il joue tous les niveaux qui ne sont pas des arènes ; avec des noms (`w10-02 w05-12`), seulement ceux-là.

Un seul robot (ou `npm test`, qui lance Chromium pour les écrans) à la fois sur la machine : `../../robot-tour.sh <session> <commande>` attend que le verrou `runner-game/.robot-en-cours` soit libre, le prend, lance la commande et le rend (deux robots en même temps ralentissent chacun beaucoup). Dernier tour complet (0.82.0, 180 niveaux × 3 styles) : 624 parties, aucune avec un dégât ni un retour à la balise (10 min, 6 pages). Résultat de la 0.58.0 : 3 645 parties sur les 54 niveaux (3 styles × 3 retards de clavier × 5 moments de départ, sur chaque passage d'un niveau du chapitre 1 et sur tout un niveau du chapitre 2), toutes finies sans un dégât ni un retour à la balise (13 min, 8 pages). En 0.59.0, deux passes de 3 645 parties, sans pouvoir puis avec les six pouvoirs allumés (`--pouvoirs`) : toutes finies sans un dégât ni un retour à la balise (environ 27 min chacune, 6 pages).

Ce que le robot a fait corriger dans le jeu : l'îlot du lac n'atteignait aucune des deux rives ; au bord du relais, un
saut en courant tombait à l'eau ; au pied de la corniche de gelée, un panda tombé contre le mur restait à portée de
la limace ; et un relais n'éveillait pas son prisme au rythme de la simulation (il comptait à l'horloge de l'écran). Dans la forêt : le corbeau ne
part plus que lorsque le panda passe sous lui (il piquait en travers d'un panda qui venait vers lui, et touchait sa
tête depuis un perchoir trop bas) ; le hérisson ne fait plus demi-tour après sa roulade ; et la trouée passe avant le
corbeau, qui plongeait juste au bord du vide, là où l'on s'arrête pour viser son saut.

## Images

Les images du jeu sont découpées depuis `../references/` par `npm run assets` (`tools/slice-sprites/`), qui écrit
`public/assets/` en WebP et le manifeste `public/assets/manifest.json`. Pour ajouter une planche : une ligne dans
`tools/slice-sprites/config.mjs`, puis `npm run assets` (ou `node tools/slice-sprites/slice.mjs clé1 clé2` pour ne
redécouper que certaines planches).

Une image découpée n'est jamais rognée ni mêlée à un dessin voisin (exigé en 0.65.0) : `npm test` passe par
`scripts/check-sprites.mjs`, qui refuse toute image dont le dessin touche le bord de sa case ou qui garde un petit
morceau isolé au bord (les rares dessins complets qui finissent pile au bord, ou coupés dans l'image d'origine, y sont
listés un par un), et le découpeur signale « ROGNÉE(S) » chaque image qu'il a dû couper. Pour corriger : `padX` (marge à
gauche et à droite) ou `padBottom` agrandissent la case sans toucher à l'échelle ni à la place du dessin (penser aux
repères qui dépendent de la largeur : carnet, accroches) ; `owner: [[x, y, case]]` rend à son dessin un éclat posé pile
sur la limite des cases ; `anchor: 'mass'` cale chaque dessin sur son centre de masse (créature volante dont le
générateur a semé les dessins dans leurs cases : le corps ne saute plus d'une image à l'autre). Hors `cellCut`, chaque
dessin est pris par ses propres pixels : les pixels pâles à plus de deux pixels de lui ne sont pas gardés.

Les bords des blocs à flancs de pierre (thèmes avec `side` dans `LevelScene.ts`) sont mesurés sur les images par
`scripts/check-edges.mjs` (dans `npm test`, depuis 0.86.3) : aucun embout ne dépasse du flanc du bloc (rien ne pend
au-dessus de la lave ou de l'eau), le bout carré de la bande du dessus reste caché sous l'embout, le coin de la terre
sous sa pierre la plus large, et la tête d'un bloc d'une tuile de large (`capOne`) a la largeur de la tuile. Les forges
sont faites ; les embouts des mondes 5 à 8 et 10 dépassent encore (liste `PENDING` du script, signalés sans échec).

Options utiles du découpeur : `blackKey` (planche sur fond noir : l'opacité suit la luminosité, couleurs rendues),
`cellCut` + `feather` (grille découpée case par case, bords fondus, pour les lueurs qui se touchent), `scale` imposé en
mode grille (deux lignes dessinées à des tailles différentes), `desaturate` (effet passé en blanc que le jeu teinte),
`alphaFloor` (voile presque transparent à retirer), `trim` (image seule recadrée sur son dessin : les portraits de fin
de combat touchent ainsi la fenêtre).

La météo vient des planches `wx_forest`, `wx_caves` et `wx_village` (`public/assets/shared/fx/`, découpées de FX36 à
FX38) ; le mur cassable de la forêt, de `wall_break` (P14). L'icône du carnet est `ui_carnet` (I14, image 1 ; les
images 2 et 3 sont deux variantes non utilisées).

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
  Chaque fichier gardé porte un numéro de révision, sauf le code et les styles à nom haché : sans lui, une image ou le
  manifeste, qui gardent leur nom d'une version à l'autre, ne seraient jamais remplacés (bug de la 0.53.0, réparé en
  0.53.2). `npm run build` le vérifie (`scripts/check-sw.mjs`).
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
  blocs suspendus, planches, eau, bloc cassable, bloc du passage secret, plateformes lumineuses, portail, teintes. Au village, le bout de planche qui dépasse d'une passerelle porte le panda (`capStand`), et le
  plancher reste visible sous un bloc fissuré ou secret (`keepTop`). Les images d'un monde sont découpées aux mêmes
  tailles que celles de la forêt, le code du terrain est donc commun. Depuis la 0.44.0, grottes et village ont leurs
  propres blocs secrets (W02-18, W03-18), le village son bloc cassable (W03-18, montré fissuré), les grottes leurs
  dalles de quartz (W02-07) ; dans leur portail, le voile FX30 s'ouvre à l'approche, teinté turquoise ou doré, en
  mélange additif. Provisoire : Branchotin et escargot comme ennemis du village.
- **Éclatillon** (grottes) : immobile, il s'illumine 0,65 s quand le panda approche sur son palier, bondit en arc
  vers lui, puis se repose ; un coup de lanterne le met à l'abri.
- **Crabe-géode** (`crab`, EN06) : il marche de côté entre `minX` et `maxX` ; à moins de 150 u du panda il se fige et
  tremble 0,7 s, puis se jette de côté vers lui (84 u), se repose, et repart en s'écartant. La lanterne le calme, et
  la résonance d'un prisme aussi (portée `PRISM_CHAIN`). **Luciole d'ombre** (`shade`, EN07) : posée à 32 u du sol à
  un bout de son couloir (`minX`–`maxX`), elle s'assombrit 0,75 s quand le panda approche à 110 u du couloir, puis le
  traverse d'un trait ; accroupi ou en roulade, le panda passe dessous. **Toupie de quartz** (`top`, EN08) : va-et-vient
  continu sur un trajet balisé de losanges framboise, pause à chaque bout ; on saute par-dessus ou on la calme.
  Chacun a sa consigne écrite tant que le joueur n'en a pas passé deux (`foeKnown`). **Stalactite qui se détache**
  (P09) : dessin à part (`stal`), son morceau de plafond reste en place et la pointe éclate au sol (`stal_impact`).
  **Effets** : résonance d'un prisme (`fx_reson`, FX03), lien des sentiers tendu de la lanterne au levier
  (`fx_link`, FX04). **Pointes** (`spikes`, option `down` pour le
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
  chacun de leur côté ouvrent « Deux progressions » (`ui/ConflictDialog.tsx`). Carte du code (`ui/RecoveryCard.tsx`) sur
  le modèle de Gemmora Blast et de Lumélia Tile : « Copier » et « Imprimer » côte à côte, « Enregistrer la carte » dessous
  (en image, dans les photos, ou en PDF au code sélectionnable) ; imprimée, elle est toujours entière, en noir sur blanc.
  La fenêtre « Ton code » qui suit « Activer » se ferme par « J'ai noté mon code » ou par sa croix (image I13
  `shared/ui/btn_close`, bois sombre à anneau doré comme les boutons UI01, depuis la 0.60.1, comme toutes les croix des fenêtres) : dans les deux cas la
  sauvegarde reste activée, et le code se revoit dans Réglages → Sauvegarde, « Voir mon code ». Export et import d'un fichier en plus, sans serveur.
- **Rappel du jour** (`src/game/reminder.ts`, Réglages → Jeu, juste après l'installation, et une étape de l'accueil des
  nouveaux joueurs ; logique commune dans `ui/useReminder.ts`) : une notification push par
  jour, à l'heure choisie, seulement si le joueur n'a pas encore joué ce jour-là. Le serveur ne connaît que l'abonnement, l'heure, le fuseau, le prochain niveau
  et le dernier jour joué. Ne marche que dans la version construite (service worker) ; en développement, `?rappel` fait
  comme si les notifications étaient possibles (activation simulée, rien n'est envoyé).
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

Deux copies du jeu tournent sur le VPS, chacune avec son `.env` et ses données :

| Copie | Adresse | Dossier | Accès | Routeur Traefik |
|---|---|---|---|---|
| Développement | **https://panda-dev.rodolphe-augusto.fr** | `/opt/panda-dev` | mot de passe, pas indexée | `panda` (défaut) |
| Joueurs (depuis 0.84.0) | **https://game.nimalanterns.com** | `/opt/nima` | ouverte à tous, indexable | `nima` (`PANDA_ROUTER`) |

Comme Gemmora Blast, chaque copie est un seul conteneur Docker (`panda`) qui construit le jeu et le sert avec le
serveur (`Dockerfile`), derrière le Traefik partagé (réseau `traefik-public`, certificats Let's Encrypt,
`security-headers@file`), sans port publié (`docker-compose.vps.yml`). Les deux suivent `main` (racine du dépôt ; le
jeu est dans `jeu/`). La copie des joueurs a `COMPOSE_PROJECT_NAME=nima` (sinon, même dossier `jeu`, elle prendrait la
place du conteneur de panda-dev) et `PANDA_ROUTER=nima` (routeur, service et compression Traefik distincts). Le site
vitrine, **https://nimalanterns.com**, est sur Netlify (dossier `website/` hors de ce dépôt, site `nima-game`).

Installation (une fois, faite le 9 déc. 2026) :

```bash
# Dépôt privé : clé de déploiement en lecture seule, alias github-red-panda dans ~/.ssh/config de deploy
git clone git@github-red-panda:rodolphe37/red-panda-game.git /opt/panda-dev
cd /opt/panda-dev/jeu && cp .env.example .env   # ACCESS_PASSWORD, COMPOSE_FILE, PANDA_HOST, PANDA_UID/GID
mkdir -p data && scripts/deploy.sh
```

**Distinguer les deux une fois installées** (0.85.0) : `APP_FLAVOR=dev` dans le `.env` de panda-dev (passé au
conteneur comme argument de construction, `docker-compose.yml` et `Dockerfile`) construit un jeu nommé « Nima DEV »
(manifeste, titre, nom sur l'écran d'accueil de l'iPhone), avec les icônes à bandeau orange « DEV » de `dev-icons/`
(refaites par `node scripts/make-dev-icons.mjs` si les icônes du jeu changent) et « dev » après le numéro de
version. Sans `APP_FLAVOR` (joueurs), rien ne change. Une app déjà installée garde son ancien nom et son ancienne icône
sur iPhone : la retirer de l'écran d'accueil puis la réinstaller.

Copie des joueurs (13 déc. 2026) : même chose dans `/opt/nima`, avec un `.env` sans `ACCESS_PASSWORD` et
`COMPOSE_PROJECT_NAME=nima`, `PANDA_HOST=game.nimalanterns.com`, `PANDA_ROUTER=nima` (voir `.env.example`).

- **CI** (`.github/workflows/ci.yml`, à la racine du dépôt) : à chaque push et pull request, lint (le moindre avertissement fait échouer), tests (`npm test` :
  règles CSS `scripts/check-css.mjs`, contrôle des niveaux `scripts/check-levels.mjs`, contrôle des écrans
  `scripts/check-screens.mjs` et tests du serveur) puis build. Le contrôle des écrans ouvre le jeu dans Chromium sans
  tête (Playwright, version figée) à 844 × 390 (iPhone 12 couché), 915 × 412 (Android), 760 × 342 et 1280 × 800 :
  accueil, histoire, carte, réglages (5 onglets), carnet, fenêtres de sauvegarde, accueil des nouveaux joueurs (étapes
  attendues, rappel du jour activé, reprise à la bonne étape quand le jeu est installé en route), fenêtre d'installation iPhone et Android, niveau W01-03 (consigne, pause, fin) et entraînement. Il échoue si la page
  ou la scène défile (même remise en place aussitôt), si la scène ne remplit pas la hauteur d'un téléphone couché, si
  une fenêtre ou un bouton sort de l'écran, si une croix quitte le coin de son cadre, ou si un bouton tactile est
  invisible ou recouvert. `TAILLE=844 npm run test:screens` : une seule taille. Si quelque chose échoue, rien
  n'est déployé.
- **Déploiement** : à chaque tag `vX.Y.Z`, la CI teste, construit, puis met à jour les deux copies l'une après
  l'autre : `deploy` lance `/opt/panda-dev/jeu/scripts/deploy.sh`, et, une fois panda-dev en ligne dans la nouvelle
  version, `deploy-game` lance `/opt/nima/jeu/scripts/deploy.sh`. Une clé SSH à commande forcée par copie (secrets
  `VPS_SSH_KEY` et `VPS_SSH_KEY_GAME`, plus `VPS_KNOWN_HOSTS`). Le script récupère exactement la version du tag (passé par la CI, lu dans
  `SSH_ORIGINAL_COMMAND`, depuis 0.84.1 : un commit poussé sur `main` pendant le déploiement n'est plus mis en ligne) et
  reconstruit le conteneur de sa copie ; la CI vérifie ensuite que son `/api/health` annonce la nouvelle version. Si panda-dev échoue, les joueurs
  gardent leur version.
- **Mot de passe** : `ACCESS_PASSWORD` dans `/opt/panda-dev/jeu/.env` (et sur le Mac, hors du dépôt, dans
  `runner-game/panda-dev-mot-de-passe.txt`). Le changer : modifier `.env`, puis `docker compose up -d panda`.
- **Données** : `jeu/data` de chaque copie (clés VAPID à conserver, abonnements, sauvegardes chiffrées), séparées :
  une sauvegarde faite sur panda-dev ne se retrouve pas chez les joueurs.
- **Sauvegarde** : `scripts/backup.sh` archive tout `data/`, chiffré avec age (même clé publique que les autres projets
  du VPS ; seule la clé privée du Mac, `~/.config/age/backup-vps.key`, peut le relire), 14 jours dans
  `/opt/backups/panda-dev/`, que le NAS recopie chaque matin et garde 180 jours. Lancé chaque nuit par la crontab de
  `deploy` : `23 3 * * * /opt/panda-dev/jeu/scripts/backup.sh >> /opt/backups/logs/panda-dev.log 2>&1`, et pour les
  joueurs `25 3 * * * BACKUP_DIR=/opt/backups/nima /opt/nima/jeu/scripts/backup.sh >> /opt/backups/logs/nima.log 2>&1`
  (dans `/opt/backups/nima/`). Déchiffrer :
  `age -d -i ~/.config/age/backup-vps.key data_AAAA-MM-JJ_HHMMSS.tar.gz.age | tar xzf -`.
- **Surveillance** : `/opt/healthcheck/check-sites.sh` (dépôt `vps-infra`) teste le `/api/health` des deux copies
  toutes les 5 minutes.

Publier une version (un numéro neuf à chaque fois, jamais un tag réutilisé) : même numéro dans `package.json` et `server/package.json`, commit et push sur `main`, puis

```bash
git tag -a v0.46.0 -m "Nima v0.46.0" && git push origin v0.46.0
```

Redéployer à la main : `ssh -i ~/.ssh/id_ed25519_deploy deploy@164.132.79.143 /opt/panda-dev/jeu/scripts/deploy.sh`
(ou `/opt/nima/jeu/scripts/deploy.sh` pour les joueurs), suivi d'un tag (`… deploy.sh v0.84.1`) pour une version
précise ; sans tag, la dernière version de `main`.

## Réglages, accueil et mises à jour

- **Réglages** (`ui/SettingsPanel.tsx`) : la fenêtre parchemin, en cinq onglets (Son, Jeu, Aventure, Sauvegarde,
  À propos). Le jeu se joue couché : la rangée d'onglets reste en haut, seul le contenu de l'onglet défile.
- **Accueil des nouveaux joueurs** (`ui/WelcomeScreen.tsx`, `game/welcome.ts`) : au tout premier lancement, l'histoire
  passe d'abord, puis l'accueil s'ouvre sur la carte (bienvenue, langue, sons, installation, rappel du jour, sauvegarde,
  commandes). L'installation n'est proposée que si elle est possible et pas faite ; le rappel du jour seulement si les
  notifications marchent là où le joueur se trouve (Android et ordinateur : toujours, sauf notifications bloquées ou
  serveur injoignable ; iPhone : dans le jeu installé seulement, dont l'accueil repart du début puisque sa mémoire est à
  part de Safari). L'étape en cours est retenue par son nom : un rechargement, ou le jeu installé pendant l'accueil sur
  Android ou ordinateur, reprend là où le joueur en était. Une seule fois par appareil ; « Revoir l'accueil » dans
  Réglages → Jeu. En développement, `?accueil` le montre à chaque chargement (avec `&rappel` pour voir l'étape du rappel).
- **Écrans de chargement** (0.64.0), à la première ouverture seulement, retenue par l'appareil
  (`panda-aventurier.opened.v1`, `markLevelOpened`, `mapFirstOpen` dans `game/save.ts` ; un niveau ou un monde déjà
  joué compte comme ouvert) :
  - **carte d'un monde** (`MapLoader` dans `ui/MapScreen.tsx`) : le panda court sur le sentier, lanterne allumée, et le
    monde arrive pour de bon, étape par étape (carte, décors et habitants propres au monde, gardiens, musique). En fond
    (0.86.0), la carte du monde sous un voile sombre : d'abord sa version minuscule et floutée, intégrée au code
    (`ui/mapBlur.ts`, faite par `node scripts/make-map-blur.mjs`, à relancer si une carte change), donc là tout de
    suite, puis la vraie carte dès qu'elle est arrivée ;
  - **niveau** (`EntryCard` dans `ui/Overlays.tsx`, `LevelScene.init`) : titre et étapes propres au monde, au crépuscule ou au gardien (`game/loadingText.ts`) : images du
    lieu (si elles ne sont pas encore là), construction du niveau, musique ; le niveau attend derrière l'écran.
  Chaque étape a sa part égale de la barre, qui suit le vrai chargement sans aller plus vite qu'elle ne remplirait en
  2,6 s (carte) ou 2,4 s (niveau, `ENTRY_MIN`) ; le texte sous la barre dit l'étape. « Recommencer » et le dernier lotus
  perdu repartent sans écran. `scripts/check-screens.mjs` contrôle les deux écrans à chaque taille.
- **Sélecteur de monde** (0.94.0, `ui/WorldPicker.tsx`) : la plaque du titre de la carte est un bouton (pastille de bois
  « Monde N » et chevron) qui ouvre une fenêtre d'une vignette par carte : les dix mondes, et la carte bonus une fois
  les 200 niveaux finis. Un appui mène droit à la carte choisie, sans ouvrir celles d'entre deux (avec les seules
  flèches, aller du monde 10 au monde 1 passait par huit écrans de chargement). Chaque vignette montre les niveaux finis
  (« 14/20 ») ou un cadenas ; le panda est posé sur celle du monde où l'on est. Les vignettes viennent d'une seule image
  (`shared/ui/map_thumbs.webp`, faite par `node scripts/make-map-thumbs.mjs`, à relancer si une carte change). La
  vignette du monde où l'on est a en plus un cadre sobre (0.95.2 : double filet brun foncé, liseré crème, nom en brun
  foncé ; demandé par le joueur pour cette fenêtre seulement, ni doré ni halo).
- **Aucun contour de sélection** (0.94.0, demande du joueur, dans tout le jeu) : ni trait, ni anneau, ni halo autour de
  ce qui est choisi. Au doigt et à la souris, rien ne change ; au clavier et à la manette, ce qui est choisi grandit
  (règles en tête de `index.css`, près de `:focus-visible`) : les boutons en bois gagnent 8 px en hauteur et en largeur
  sans rien déplacer autour (`--grow`), les autres commandes sont agrandies de 7 à 25 % (`scale`). `scripts/check-css.mjs`
  refuse tout `outline` et tout halo dans une règle de sélection.
- **Ouverture de la carte** (0.94.0) : sur le niveau ouvert le plus avancé, carte bonus comprise (`furthestLevelId`
  dans `game/save.ts`) ; jusqu'à la 0.93.3, elle s'ouvrait sur le dernier niveau du monde 10 même au milieu de la carte
  bonus. `scripts/check-screens.mjs` contrôle les deux.
- **Relais des niveaux bonus** (0.95.0 : bibliothèque, cuisine, jouets, train ; 0.96.0 : rapides, marché, arbre-monde,
  observatoire, théâtre, voyage) : chacun des dix niveaux bonus a un relais au dessin de son thème (`checkpoint_b01` à
  `checkpoint_b10`, dans le lot du niveau ; `checkpointKey` dans `LevelScene.ts`). Leur case est plus large que celle de
  la forêt (232 px au lieu de 192, la lanterne part plus loin) ; `cpOriginX` garde le pied au même endroit.
  `scripts/check-screens.mjs` exige la planche de chaque thème et contrôle le pied de chaque relais des dix niveaux.
- **Détails de la carte bonus** (0.96.1, guide § 12.70) : le panda passe derrière la voûte du tunnel du train et devant
  son fond (deux images) ; les roues de la draisine et du wagon tournent à la vitesse du déplacement ; chaque objet est
  posé par son pied mesuré sur la ligne de marche (`stand()`) ; plus de marche entre la bande du sol et son remplissage ;
  le décor s'écarte des relais, coffres, chariots, passages et de l'arche (`level/decorClear.ts`) ; cuisine : confiture
  raccordée, blocs minces sans brique aux coins, dernier tiroir net, tuyau de cuivre sans aplat derrière le meuble.
  Garde-fous dans `check-edges`, `check-levels`, `check-screens` et `test:sprites`.
- **Marchand-tortue du marché** (0.96.1) : il n'est plus étiré à la largeur de la plateforme d'origine (jusqu'à 3,5 fois,
  corps sous l'écran, tête dans le ponton). Il garde sa taille (`MoverKind.solo`), le toit de l'étal fixe au ras des
  berges ; l'eau de son bassin est plus basse (`TURTLE_DROP`), il nage devant elle, carapace et tête sorties, nageoires
  vues à travers l'eau (`veil` du découpeur), et son trajet s'arrête aux berges (petit saut pour y monter). Gardes dans
  `check-edges` et `check-screens`. Le robot ne franchit plus ces bassins (guide § 12.70).
- **Taille des ennemis** (0.96.1) : ceux des mondes 6 à 10 et de la carte bonus étaient dessinés de plus en plus petit
  (30 u de côté moyen au monde 10 et sur la carte bonus, pour 41 dans les mondes 1 à 5). `FOE_GROW` (`LevelScene.ts`)
  agrandit chaque espèce trop petite à l'affichage, depuis ses pieds, jusqu'à la taille des mondes 1 à 5 (×1,1 à ×1,5) ;
  les zones de contact ne changent pas. `scripts/check-foe-size.mjs` (dans `npm run test:sprites`) refuse un nouvel
  ennemi resté plus petit.
- **Images du carnet et de l'inventaire** (0.95.1) : chaque créature et chaque objet est montré cadré sur son dessin, à
  ses proportions (`CutPic` dans `ui/Rules.tsx`). Avant, la case entière de la planche était forcée dans un carré : toute
  image plus large que haute était écrasée (83 créatures sur 104, jusqu'à 44 % pour celles de la carte bonus, 20 % pour
  les objets). Les cadres sont dans `game/bestiaryBoxes.ts`, écrit par `node scripts/make-bestiary-boxes.mjs` : à
  relancer quand une entrée du carnet ou de l'inventaire, ou sa planche, change (`npm run test:sprites` le refuse sinon).
  `scripts/check-screens.mjs` refuse toute image déformée ou qui sort de sa vignette.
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

Les effets sont décodés au premier geste du joueur ; les musiques sont lues en flux, baissent en pause et sur les
résultats. Chaque monde a la sienne, et chaque crépuscule (chapitre 2) aussi : forêt « Forested » (« Bright Days » au
crépuscule), grottes « Sparkly » (« Lac water »), village « Doo doo doo » (« Afternoon »), îles-nuages « Unbound space » (« The sun awoke ») ; chaque arène, mini-gardiens compris, joue le thème du gardien de son monde (Sylvandre, Prismal,
Brindacier). Le menu et la carte gardent leur musique. Sons, musique, leurs volumes et les vibrations (Android) se règlent dans Réglages et sont gardés dans le navigateur.

**Licences :** les crédits obligatoires (`../audio/CREDITS.md`) sont affichés dans Réglages → À propos. Ne pas publier
`../audio/` ni `public/assets/audio/` dans un dépôt public.

## Organisation

- `src/game/tuning.ts` : valeurs de physique du guide (§ 5), modifiables en direct.
- `src/game/player.ts` : machine d'états du panda, sans dépendance au rendu.
- `src/game/physics.ts` : collisions AABB, plateformes traversables fixes ou mobiles.
- `src/game/level/` : contrat de niveau, constructeur (`builder.ts`, dont l'habillage automatique `dress`), les niveaux
  écrits en code (LDtk plus tard) et leur registre (`index.ts`) ; `chunks/` (tronçons) et `generated/` (niveaux tirés
  par `npm run niveaux`).
- `src/game/save.ts` : progression et déblocage.
- `src/game/audio.ts` : moteur audio (Web Audio), mixage, choix de la musique selon l'écran, réglages du joueur.
- `src/game/scenes/` : chargement, animations, scène de niveau (pas fixe 60 Hz, rendu interpolé, caméra, parallaxe,
  mécanismes) et combats d'apaisement (`SylvandreFight.ts`, `PrismalFight.ts`, `BrindacierFight.ts`, et `RoyalCrabFight.ts` pour le crabe-géode royal).
- `src/ui/` : accueil, introduction, carte du monde, HUD, pause, résultats, réglages (fenêtres : composant `Card`,
  parchemin et bandeau étirés par `border-image`, boutons de bois ; images `btn_*`, `panel`, `ribbon` du lot `dom`),
  commandes tactiles, panneau de réglage de la physique, écran « Tourne ton téléphone ».

## Pas encore fait

**Carte bonus (0.91.0, guide § 12.64)** : `level/bonus.ts` (dix niveaux à trois étages, `BONUS_LEVELS`, monde 11), décor de
chaque thème découpé par `tools/slice-sprites/config-bonus.mjs` (mesures des kits) et `config-bonus-foes.mjs` (ennemis
EN62 à EN79), habillage `bonusArt()` dans `LevelScene.ts`, carte C17 dans `ui/MapScreen.tsx`, contrôles dans
`scripts/check-levels.mjs`.

**Mécanismes des thèmes bonus (0.93.0, guide § 12.66)** : `BONUS_MECH` et `bonusArt()` dans `LevelScene.ts` (montures,
tremplins, cas `jam`, décors animés), épreuves `mechStep` dans `level/bonus.ts`, confiture dans `Player.ts` (`jams`),
découpe `MECH` de `config-bonus.mjs`, planches B des ennemis dans `config-bonus-foes.mjs` (`_move`, `_hop`).

**Cœur caché (0.92.0, guide § 12.65)** : `level/heart.ts` (`HEART_SITES`, un niveau par monde, escalier de trois planches et
panneau fléché, posé en dernier dans `level/index.ts`), `hearts` et `lotusPerLevel(world)` dans `save.ts`, image `heart` découpée
d'OBJ06, contrôle dans `scripts/check-levels.mjs`.

**À faire maintenant que les 200 niveaux sont en jeu** (README racine, guide § 15) : le **mode duo** avec le lapin (images faites, guide § 8.5), l'**audit des planches** (tous les dessins
générés doivent servir en jeu).

Plus ancien, pas encore fait : pentes, accrochage, plaques de pression (O12, la caisse pourra s'y poser), boutique,
traduction (l'interface est en français ; Réglages et accueil montrent déjà la langue), reste de l'habillage de l'interface (curseurs, barre de chargement, HUD,
logo-titre : prompts dans `../prompts-chatgpt.md`, partie commune C.1), réserve du monde 3 (MG08, MG09, W03-16 et W03-17 gardés pour les chapitres 3 à 5), mécanismes du village (poulies, nacelles, cordes, échelles, ponts de cordes : en jeu depuis W03-02).
Chapitres : les deux chapitres des dix mondes existent ; le village au crépuscule est son décor de jour teinté par le jeu ; la
forêt au crépuscule est son décor de jour teinté par le jeu, avec sa musique depuis la 0.53.0 (la trappe P15 attend un
usage : le jeu n'a pas de mécanisme de trappe) ; chapitres 3 à 5 : en réserve (objectif de 200 niveaux, 2 chapitres par monde, guide § 8.4) ; leurs images validées
(MG02, MG03, MG05, MG06, MG08, MG09, W01-16 à W03-17) restent dans `references/`, non découpées. Grottes : décor du chapitre 1 teinté par le jeu, sa carte la carte du monde 2 teintée. Le robot joue dans l'aperçu et sans fenêtre (`tools/robot/headless.mjs`, ci-dessus), mais pas dans `npm test` ni dans la CI : on le lance à la main avant chaque version ; la recherche en faisceau du guide (§ 10.11) n'est pas écrite.
Les sons retenus sont un premier choix ; leurs volumes ont été mesurés et égalisés en 0.53.0 (`src/game/audio.ts`), reste à les écouter en jouant.
Le poids de `public/assets/` (98 Mo au 12 décembre 2026, dont 41 Mo de sons lus à la demande) dépasse le budget de 6 Mo du premier chargement :
à réduire avant publication (chaque monde se charge à part, mais le précache du service worker reste à revoir).
