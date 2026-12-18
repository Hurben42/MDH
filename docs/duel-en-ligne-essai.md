# Essayer le duel en ligne sur deux ordinateurs (même réseau)

Le relais d'essai `?reseau=local` ne sert qu'à deux onglets du **même navigateur** : il ne passe pas par le réseau.
Sur deux ordinateurs, c'est le vrai relais, Supabase. Il marche aussi bien sur le même réseau qu'à distance.

## Une fois, avant le premier essai

1. **Supabase** (Lovable Cloud : demander d'appliquer les scripts tels quels), dans cet ordre, si ce n'est pas déjà fait :
   - `supabase/migrations/005-duel-en-ligne.sql`
   - `supabase/migrations/006-etat-des-parties.sql`
2. **Clés** sur l'ordinateur qui lance le jeu, dans `.env.local` à la racine du projet :
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=…
   ```
3. **Deux comptes**, chacun avec son pseudo, créés et confirmés à l'avance (le lien de confirmation par e-mail
   ramène à l'adresse du jeu sur l'ordinateur où le compte a été créé).

## Le soir de l'essai

Sur l'ordinateur 1 (celui qui a le projet) :

```
git checkout main
git pull
npm install
npm run dev:reseau
```

Vite affiche deux adresses : `Local` (pour cet ordinateur) et `Network`, du type `http://192.168.1.20:5173`.

- **Ordinateur 1** : ouvrir l'adresse `Local`.
- **Ordinateur 2** : ouvrir l'adresse `Network` dans son navigateur.
  - La page ne s'ouvre pas : le pare-feu de l'ordinateur 1 bloque. Sur Mac, accepter « Autoriser les connexions
    entrantes » pour `node` quand macOS le demande (sinon Réglages Système → Réseau → Coupe-feu → Options).
  - Les deux ordinateurs doivent être sur la même box (pas un réseau « invité » isolé).

## La partie

1. Chaque joueur se connecte avec **son** compte, **par e-mail et mot de passe** (la connexion Google refuse en
   général une adresse en `192.168…`).
2. Ordinateur 1 : **En ligne** → **Créer une partie** → le code à six caractères s'affiche.
3. Ordinateur 2 : **En ligne** → taper le code (ou ouvrir le lien d'invitation copié).
4. Chacun choisit sa faction (salon d'attente), puis initiative, héros, « prêt », et le combat.

## Si quelque chose bloque

| Message | Cause |
|---|---|
| « Le jeu en ligne n'est pas configuré. » | `.env.local` absent ou mal nommé : relancer `npm run dev:reseau` après l'avoir mis |
| « Connectez-vous pour jouer en ligne. » | pas de compte connecté sur cet ordinateur |
| « Choisissez d'abord un pseudo sur votre compte. » | compte sans pseudo |
| « Le duel en ligne n'est pas à jour sur le serveur… » | scripts 005 et 006 pas lancés dans Supabase |
| « Aucune partie ne porte ce code. » | code mal tapé, ou partie annulée par l'hôte |
| « Cette partie a déjà ses deux joueurs. » | même compte sur les deux ordinateurs, ou un troisième joueur |

À noter pendant l'essai : ce qui se passe quand le chrono d'un joueur arrive à zéro, et quand l'un ferme son onglet en
plein combat (l'autre doit voir « Votre adversaire a quitté la partie »).
