# Plan de production

Objectif : rendre le jeu **accessible à tous, gratuitement**, puis y ajouter le duel contre l'IA, les comptes,
l'historique et la progression. Coût visé : **0 €**.

## Les grands choix techniques

### Où le jeu tourne : un site web installable

Recommandation : un **site web installable (PWA)**. Une seule version sert tout le monde :

| Support | Comment on joue | Coût |
|---|---|---|
| Ordinateur | Dans Chrome, Edge ou Firefox, ou **installé** comme une application (bouton « Installer » du navigateur : icône sur le bureau, fenêtre à part, sans barre d'adresse) | 0 € |
| Tablette et téléphone | Même principe : « Ajouter à l'écran d'accueil » | 0 € |
| Hors ligne | Le jeu se met en cache : le duel contre l'IA marche sans connexion | 0 € |

- **Hébergement : Cloudflare Pages.** Gratuit, rapide partout dans le monde, et compatible avec un dépôt GitHub
  privé (GitHub Pages ne l'est pas en gratuit). Chaque mise à jour de `main` met le site à jour tout seul. Adresse
  gratuite en `…pages.dev` ; un nom de domaine (environ 10 € par an) est optionnel, pour plus tard.
- **Plus tard, un vrai téléchargeable pour ordinateur : Tauri.** Il emballe le même jeu dans une application Windows,
  Mac ou Linux d'environ 10 Mo. Il s'appuie sur le navigateur du système : c'est **plus léger et moins gourmand en
  énergie qu'Electron**, qui embarque un Chrome entier. Gratuit, mais un installateur non signé déclenche un
  avertissement (« éditeur inconnu ») ; la signature est payante.
- **Les magasins d'applications** (App Store : 99 $ par an ; Google Play : 25 $ une fois) : à repousser. La PWA
  couvre déjà téléphones et tablettes.
- **Énergie** : navigateur, PWA et Tauri consomment à peu près pareil ; c'est le dessin du plateau qui coûte. À
  prévoir : ralentir l'animation quand rien ne bouge, et la couper quand l'onglet est caché.

### Le poids du jeu ✅ (fait)

Le jeu compilé pesait **403 Mo**. Il pèse maintenant **129 Mo** :
- **Images** : les PNG passent en WebP **au moment du build** (scripts/vite-webp.mjs) : 363 Mo → 63 Mo, sans
  différence visible. Les sources restent en PNG, les scripts de découpe ne changent pas.
- **Musiques** : réencodées en MP3 112 kbit/s : 57 Mo → 40 Mo.
- **Chargement** : il était déjà à la demande. Ce que télécharge un joueur, mesuré sur le jeu compilé :
  - accueil : **4,8 Mo**, dont 2,8 Mo de musique ;
  - une partie : **8,3 Mo** de plus, dont 5,3 Mo de sons.

### Les comptes : Supabase (gratuit)

**Supabase** fournit en un seul service gratuit :
- une base de données (PostgreSQL) ;
- la connexion par **compte Google** et par **email + mot de passe** ;
- la **double authentification** (application d'authentification, code à 6 chiffres) ;
- des règles d'accès par ligne : chaque joueur ne lit **que ses propres données** (historique privé) ;
- plus tard, les **échanges en temps réel** pour le duel en ligne.

Limites de l'offre gratuite : 50 000 joueurs actifs par mois et 500 Mo de base, largement suffisants au début. Un
projet sans aucune visite pendant une semaine se met en pause (un clic le relance).

Alternative possible : Firebase (Google), gratuit lui aussi. Supabase est préférable ici : vraie base SQL, double
authentification incluse, et règles d'accès plus simples à vérifier.

### L'intelligence artificielle : dans le navigateur

Le bot du simulateur d'équilibrage sait déjà jouer une partie entière avec le vrai moteur. On le fait tourner **dans
le navigateur du joueur**, en tâche de fond : **aucun serveur, aucun coût**, et le jeu ne fige pas pendant que l'IA
réfléchit. Trois niveaux :
- **Facile** : peu de réflexion, et des choix parfois au hasard.
- **Normal** : le bot actuel.
- **Difficile** : plus de tirages par action, et il choisit mieux qui activer.

## La vue joueur et le chrono

### Vue joueur (solo)

Aujourd'hui, les deux joueurs regardent le même écran. En solo contre l'IA :
- **Ton camp est toujours le tien** : ton panneau à gauche, ta barre d'action, ton pseudo (« Urbaine contre l'IA »).
- **Ce que l'adversaire cache reste caché** : le vrai corps de Wyrn, un héros invisible, un piège posé. Le moteur
  sait déjà le faire (`revealTeam`).
- **Le tour de l'IA se regarde** : ses gestes sont animés un par un, sans sa barre d'action.

La même vue servira au duel en ligne, chaque joueur sur son écran.

### Chrono : proposition

Le but : des parties de **20 à 30 minutes**, et pas de victoire en jouant la montre.

| Moment | Temps |
|---|---|
| Une activation | **40 s** |
| Réserve de partie | **3 min** par joueur, entamée quand une activation dépasse ses 40 s |
| Placement | 20 s par héros |
| Choix après l'initiative | 15 s |

- Réserve vide et 40 s écoulées : l'activation se termine d'office.
- En ligne : **trois fins d'office de suite = abandon**. C'est ce qui empêche de gagner en laissant filer le temps.
- Contre l'IA : chrono **au choix** (désactivé par défaut pour apprendre, activé en partie classée).

## Comptes, historique, progression

### Compte

- Connexion **Google**, ou **email + mot de passe** (avec email de confirmation).
- **Double authentification** proposée dans les réglages.
- À la création :
  - un **pseudo unique** (3 à 16 caractères, sans tenir compte des majuscules, filtré contre les insultes) ;
  - un **avatar** choisi parmi les portraits des héros débloqués.
- À l'écran : « **Urbaine contre Patte du 32** », « **Urbaine contre l'IA** », au lieu de « Joueur 1 ».

### Historique

Chaque partie terminée est enregistrée :
- la date et la durée ;
- le mode ;
- l'adversaire (pseudo ou IA, et son niveau) ;
- les factions et les héros des deux camps ;
- l'arène ;
- le vainqueur et la raison (K.O., points ou abandon) ;
- le score et les statistiques par héros.

L'historique est **visible par son seul propriétaire**. Contre l'IA, c'est le navigateur qui envoie le résultat : la
triche reste possible, sans enjeu en solo. Pour le classé en ligne, on rejouera la partie côté serveur à partir de la
graine et de la liste des actions (le moteur est rejouable à l'identique).

### Progression : XP, hauts faits, déblocages

- **Au départ, 30 héros débloqués** : les trois premiers de chaque faction, ceux de la première version.
  - Scribs : Sukel, Kujom, Koav
  - Nalga : Aata, Hunapo, Marama
  - Nains : Faria, Baldur, Thorak
  - Kawap : Gramdah, Kaliana, Bawal
  - Gnomes : Muryn, Berim, Duna
  - Elfes : Malfuri, Nerdaël, Galmir
  - Drakko : Trakna, Jikh, Brakkar
  - Dévian : Hönur, Virgil, Frigg
  - Nécro : Alfred, Herni, Slam
  - Hexapoda : Akito, Shinzu, Jindo
- **XP de compte** gagnée en jouant : victoire, défaite (un peu), première victoire du jour, leçons du didacticiel.
- **Livre des hauts faits** : des exploits qui rapportent de l'XP et un titre. Exemples :
  - « Pluie de critiques » : 4 critiques ou plus sur un jet de 6 dés ou plus ;
  - « Sans une égratignure » : gagner sans perdre un héros ;
  - « Tour de force » : 3 K.O. dans un même tour ;
  - « Grand voyageur » : gagner avec chaque faction ;
  - les leçons du didacticiel (« Premiers pas », « Premier sang »…).
- **Boutique** : l'XP s'y dépense pour **débloquer des héros**, puis des **apparences** (skins).
- Le **didacticiel** en donne déjà : les XP et hauts faits de chaque leçon sont gardés dans le navigateur, et seront
  versés sur le compte à sa création.

## Les étapes

| # | Étape | Contenu | Prérequis |
|---|---|---|---|
| 1 | ✅ **Alléger le jeu** | Images en WebP au build, musiques allégées (403 → 129 Mo) | — |
| 2 | 🟡 **Mettre en ligne** (prêt : docs/deploiement.md, reste à brancher Cloudflare) | Cloudflare Pages, PWA installable et hors ligne, mise à jour automatique depuis `main` | 1 |
| 3 | **Duel contre l'IA** | Choix de faction et de héros (l'IA choisit les siens), 3 niveaux, IA en tâche de fond, vue joueur solo | — |
| 4 | **Chrono** | Activation, réserve et placement ; réglage dans le menu | 3 |
| 5 | **Comptes** | Supabase, Google + email, double authentification, pseudo unique, avatar, page de profil | 2 |
| 6 | **Historique** | Parties contre l'IA enregistrées, page « Mes parties » privée | 3, 5 |
| 7 | **Progression** | XP, livre des hauts faits, boutique, héros verrouillés au départ | 5, 6 |
| 8 | **Duel en ligne** | Partie entre deux joueurs (Supabase Realtime), invitation par code, puis recherche d'adversaire ; vérification côté serveur | 4, 5 |
| 9 | Plus tard | Campagne contre l'IA, apparences, version Tauri à télécharger, magasins d'applications | — |

Les étapes 1 et 3 peuvent avancer en parallèle : l'une touche les images, l'autre le jeu.

**Prochaine étape : brancher Cloudflare Pages (docs/deploiement.md), puis la 3 (duel contre l'IA).** Le jeu sera alors jouable par tous, à deux sur un écran et
dans le didacticiel. On enchaîne ensuite sur le duel contre l'IA (3).
