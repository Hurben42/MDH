# Comptes joueurs — mise en route (Supabase, offre gratuite)

> **État actuel** : le projet est sur **Lovable Cloud** (Supabase), schéma appliqué, Google activé avec les
> identifiants gérés par Lovable. Restent : l'adresse de retour `http://127.0.0.1:5173/**`, la connexion par
> e-mail (désactivée par défaut, à activer), et les deux clés dans `.env.local`.

Le code des comptes est prêt. Tant que les deux clés ci-dessous ne sont pas renseignées, le jeu reste en mode
invité et ne fait **aucune** requête.

## 1. Créer le projet

1. Sur https://supabase.com, créer un compte puis **New project**.
2. Région : **Europe** (Paris `eu-west-3` ou Francfort `eu-central-1`) — les données restent dans l'UE (RGPD).
3. Noter le mot de passe de la base (il ne sert pas au jeu, mais gardez-le).

## 2. Créer la table des profils

**SQL Editor → New query**, coller tout le fichier [`supabase/schema.sql`](../supabase/schema.sql), puis **Run**.
Cela crée la table `profiles` (pseudo unique, avatar, bilan), ses règles d'accès (chacun ne voit que sa ligne),
et deux fonctions : `pseudo_available` et `delete_my_account`.

Puis, de la même façon, [`supabase/migrations/002-pseudo-definitif.sql`](../supabase/migrations/002-pseudo-definitif.sql) :
le pseudo devient définitif une fois choisi, et les pseudos grossiers, haineux ou réservés sont refusés par la base
(même liste que `src/ui/pseudoFilter.js`, à tenir ensemble).

## 3. Réglages de connexion

**Authentication → URL Configuration**
- *Site URL* : l'adresse du jeu en ligne (ou `http://localhost:5173` pour l'instant).
- *Redirect URLs* : ajouter `http://127.0.0.1:5173/**` (Lovable Cloud refuse `localhost` ; le serveur de
  développement est servi sur 127.0.0.1) et, plus tard, l'adresse en ligne.

**Authentication → Providers → Email** : **activer** (désactivé par défaut sur Lovable Cloud), avec « Confirm email ».
Le jeu propose la connexion par e-mail et mot de passe en plus de Google.

> ⚠️ Limite d'e-mails : le serveur d'e-mails intégré de Supabase n'envoie que **quelques e-mails par heure**
> (confirmation d'inscription, mot de passe oublié). Suffisant pour tester ; avant l'ouverture au public,
> brancher un service d'e-mails gratuit (par ex. Resend, 3 000 e-mails / mois) dans
> **Authentication → Emails → SMTP Settings**.

## 4. Connexion avec Google (facultatif)

1. Sur https://console.cloud.google.com : créer un projet, puis **APIs & Services → OAuth consent screen**
   (type *External*, nom du jeu, e-mail de contact).
2. **Credentials → Create credentials → OAuth client ID** (type *Web application*).
   *Authorized redirect URI* : l'adresse donnée par Supabase dans **Authentication → Providers → Google**
   (de la forme `https://xxxx.supabase.co/auth/v1/callback`).
3. Recopier le *Client ID* et le *Client secret* dans **Authentication → Providers → Google**, puis activer.
4. Dans `.env.local`, ajouter `VITE_AUTH_GOOGLE=on` : le bouton « Continuer avec Google » n'apparaît qu'avec ce réglage.

> **Lovable Cloud** : les identifiants Google « gérés par Lovable » ne marchent que pour les applis hébergées par
> Lovable. Le jeu, lui, appelle le service directement : sans vos propres identifiants, Google répond
> « Unsupported provider: missing OAuth secret ». Dans Lovable, **Users → Auth settings → Google** : passer à vos
> propres identifiants (étapes 1 à 3 ci-dessus ; l'adresse de retour à déclarer chez Google est celle qu'affiche
> Lovable), puis seulement mettre `VITE_AUTH_GOOGLE=on`.

## 5. Brancher le jeu

**Project Settings → API** : copier *Project URL* et la clé *anon public*, puis créer à la racine du projet un
fichier `.env.local` (il n'est jamais commité) :

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=...
```

(`VITE_SUPABASE_ANON_KEY` est aussi accepté.) Sur Lovable Cloud, ces deux valeurs sont dans le fichier `.env` du
projet Lovable. Relancer le serveur de développement, puis ouvrir le jeu sur `http://127.0.0.1:5173`. La clé *anon* est publique par nature : la sécurité vient des règles
d'accès de la table (étape 2). Ne jamais mettre la clé *service_role* dans le jeu.

## Ce que le jeu consomme

- Au lancement : la session est relue dans le navigateur, puis le profil est chargé **une fois**.
- Écritures : création du profil, changement de pseudo ou d'avatar, et **une** mise à jour par duel terminé.
- Rien en temps réel, aucune boucle. Largement dans l'offre gratuite (50 000 utilisateurs actifs / mois).
