# Mettre le jeu en ligne (gratuit)

Le jeu est hébergé sur **Cloudflare Pages**, en offre gratuite : bande passante illimitée, 500 mises en ligne par mois,
certificat HTTPS compris. Chaque fois que `main` est poussée sur GitHub, Cloudflare recompile le jeu et met le site à
jour tout seul, en 3 à 5 minutes.

## Une seule fois : brancher Cloudflare sur GitHub

1. Créer un compte gratuit sur **dash.cloudflare.com** (email et mot de passe, aucune carte bancaire demandée).
2. Menu **Workers & Pages** → **Créer** → onglet **Pages** → **Se connecter à Git**.
3. Autoriser Cloudflare sur GitHub. Il suffit de donner accès au seul dépôt **MDH**.
4. Choisir le dépôt **MDH**, puis régler :

   | Réglage | Valeur |
   |---|---|
   | Nom du projet | `mdh-arena` (il donne l'adresse : `mdh-arena.pages.dev`) |
   | Branche de production | `main` |
   | Préréglage du framework | `Vite` (ou « Aucun ») |
   | Commande de build | `npm run build` |
   | Répertoire de sortie | `dist` |

5. **Enregistrer et déployer**. La première compilation dure plus longtemps : il faut convertir toutes les images
   en WebP.
6. Le jeu est en ligne à l'adresse `https://mdh-arena.pages.dev`.

Les autres branches poussées sur GitHub donnent une **adresse d'aperçu** à part, par exemple
`claude-derniers-heros.mdh-arena.pages.dev`. Pratique pour essayer avant de fusionner dans `main`.

## Ce que le dépôt prépare déjà

| Fichier | Rôle |
|---|---|
| `.node-version` | Version de Node utilisée par Cloudflare pour compiler (22) |
| `scripts/vite-webp.mjs` | PNG convertis en WebP pendant la compilation (le jeu passe de 403 à 129 Mo) |
| `public/manifest.webmanifest` | Application **installable** : nom, icônes, plein écran, paysage |
| `public/icons/` | Icônes de l'application (refaites par `node scripts/make-icons.mjs` si le logo change) |
| `public/sw.js` | **Hors ligne** : ce que le joueur a déjà chargé reste disponible sans connexion |
| `public/_headers` | Cache : les fichiers du jeu sont gardés un an ; la page est revérifiée à chaque visite |

## Installer le jeu comme une application

- **Ordinateur** (Chrome, Edge) : icône « Installer » au bout de la barre d'adresse. Le jeu s'ouvre ensuite dans sa
  propre fenêtre, avec son icône sur le bureau.
- **Android** (Chrome) : menu ⋮ → « Installer l'application ».
- **iPhone, iPad** (Safari) : bouton Partager → « Sur l'écran d'accueil ».

## Mises à jour

Pousser `main` suffit. Au lancement suivant, le joueur reçoit la nouvelle version : la page est toujours redemandée au
réseau, et chaque fichier du jeu change de nom à chaque modification.

## Plus tard

- **Nom de domaine** (environ 10 € par an) : à brancher dans Cloudflare, onglet « Domaines personnalisés ».
- **Accès réservé** pendant la bêta : Cloudflare Access (gratuit jusqu'à 50 personnes) peut demander un email avant
  d'ouvrir le site.
