# RESTO OS — lot 1 (fondation)

## Installation (Node.js 22 ou plus récent)
1. `npm ci`
2. Créer un projet Supabase, puis exécuter `supabase/migrations/0001_fondation.sql` dans l’éditeur SQL.
3. Copier `.env.example` vers `.env.local` : URL du projet et clé « publishable » (jamais la clé secrète).
4. `npm run dev`, puis ouvrir http://localhost:3000
5. `npm test` : isolation entre restaurants (PostgreSQL embarqué, `auth` simulé).

## Déploiement
Importer le dépôt GitHub dans Vercel et ajouter les deux variables d’environnement.
Dans Supabase Auth, renseigner l’URL du site.

## Règles en place
- Le créateur d’un restaurant en devient propriétaire ; un compte déjà rattaché ne peut pas en créer un autre.
- Les rôles et droits ne sont pas modifiables directement depuis le navigateur.
- Les changements d’organisation, d’établissements, de membres et de droits sont journalisés.

## Reste à faire sur la fondation
Invitation des employés, PIN et appareils, gestion des rôles, affectation par établissement,
niveau « restaurant/enseigne », test sur un vrai projet Supabase.m
