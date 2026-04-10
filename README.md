# Myoga — Studio de Yoga

Application web complète pour la gestion d'un studio de yoga : réservation de cours, espace client et tableau de bord administrateur.

## Stack technique

- **Framework** : Next.js 15 (App Router)
- **Base de données** : Supabase (PostgreSQL + Auth)
- **Paiements** : Stripe
- **Emails** : Resend
- **UI** : Tailwind CSS + shadcn/ui
- **Tests** : Vitest (unitaires) + Playwright (E2E)

## Fonctionnalités

| Espace | Fonctionnalités |
|--------|----------------|
| Public | Catalogue des cours, détail par cours, page à propos, formulaire de contact |
| Client | Dashboard, réservation de cours, historique des paiements, gestion du profil |
| Admin | Gestion des cours et sessions, suivi des inscriptions, clients, paiements, emails |

## Prérequis

- Node.js 20+
- Un projet Supabase
- Un compte Stripe
- Un compte Resend

## Installation

```bash
git clone https://github.com/Yascherka-dev/MYoga.git
cd MYoga
npm install
cp .env.example .env.local
```

Renseigner les variables dans `.env.local`, puis appliquer les migrations :

```bash
# Via la CLI Supabase
supabase db push

# Ou directement dans le SQL Editor Supabase
# → supabase/migrations/001_initial_schema.sql
# → supabase/migrations/002_course_content_fields.sql
```

Lancer en développement :

```bash
npm run dev
```

## Variables d'environnement

Voir `.env.example` pour la liste complète des variables requises.

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

RESEND_API_KEY=
RESEND_FROM_EMAIL=
```

## Structure du projet

```
app/
├── (public)/        # Pages accessibles sans connexion
├── (auth)/          # Connexion et inscription
├── (client)/        # Espace membre connecté
├── (admin)/         # Tableau de bord administrateur
└── api/             # Routes API (Stripe, contact)

components/
├── ui/              # Composants shadcn/ui
├── public/          # Composants des pages publiques
├── client/          # Composants espace client
└── admin/           # Composants tableau de bord

lib/
├── supabase/        # Clients et middleware Supabase
├── stripe/          # Client Stripe
├── resend/          # Client et templates email
├── actions/         # Server Actions Next.js
└── validations/     # Schémas de validation Zod

supabase/
├── migrations/      # Migrations SQL
└── seed.sql         # Données initiales

tests/
├── unit/            # Tests unitaires (Vitest)
└── e2e/             # Tests end-to-end (Playwright)
```

## Tests

```bash
# Tests unitaires
npm run test

# Tests E2E
npm run test:e2e
```

## Webhook Stripe en local

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## Licence

Propriétaire — tous droits réservés.
