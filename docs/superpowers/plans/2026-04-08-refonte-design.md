# Refonte Design Myoga — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Moderniser le design de l'application Myoga — nouvelle palette accessible, navbar flottante pill, hero split écran, cartes horizontales, page cours enrichie avec contenu auto par catégorie.

**Architecture:** Mise à jour CSS tokens en cascade (tous les composants héritent), nouveaux composants UI, migration SQL pour les champs de contenu additionnels sur `courses`, mapping statique `lib/course-content.ts` comme source de vérité avec surcharge possible en base.

**Tech Stack:** Next.js 15 App Router, Tailwind CSS v4, Supabase, TypeScript, shadcn/ui

---

## File Map

| Fichier | Action | Rôle |
|---------|--------|------|
| `app/globals.css` | Modifier | Nouvelle palette CSS tokens |
| `lib/course-content.ts` | Créer | Mapping contenu par catégorie |
| `supabase/migrations/002_course_content_fields.sql` | Créer | Colonnes content sur courses |
| `types/database.ts` | Modifier | Nouveaux champs Course |
| `lib/validations/course.ts` | Modifier | Champs content optionnels |
| `lib/actions/courses.ts` | Modifier | Passer les champs content |
| `components/public/NavbarClient.tsx` | Créer | Comportement scroll (client) |
| `components/public/Navbar.tsx` | Modifier | Wrapper server + layout pill |
| `components/public/Hero.tsx` | Modifier | Split écran |
| `components/public/CourseCard.tsx` | Modifier | Carte horizontale |
| `app/(public)/cours/page.tsx` | Modifier | Grille 2 colonnes |
| `app/(public)/cours/[id]/page.tsx` | Modifier | Sections enrichies |
| `app/(admin)/admin/cours/[id]/page.tsx` | Modifier | Champs content editables |

---

## Task 1 — Palette CSS accessible

**Files:**
- Modify: `app/globals.css`

- [ ] **Step 1 : Remplacer les tokens de couleur dans globals.css**

Remplacer le bloc `:root` existant (lignes 47-96) par :

```css
:root {
  /* Palette Bordeaux Profond & Or — WCAG AA */
  --color-primary: #3D0A13;
  --color-primary-dark: #2A0709;
  --color-accent: #9B6B20;
  --color-background: #FFFFFF;
  --color-surface: #F9F5F0;
  --color-text: #111111;
  --color-text-muted: #444444;
  --color-border: #EEEEEE;

  /* shadcn/ui token overrides */
  --background: #FFFFFF;
  --foreground: #111111;
  --card: #F9F5F0;
  --card-foreground: #111111;
  --popover: #F9F5F0;
  --popover-foreground: #111111;
  --primary: #3D0A13;
  --primary-foreground: #FFFFFF;
  --secondary: #F9F5F0;
  --secondary-foreground: #111111;
  --muted: #F9F5F0;
  --muted-foreground: #444444;
  --accent: #9B6B20;
  --accent-foreground: #2A0709;
  --destructive: oklch(0.577 0.245 27.325);
  --border: #EEEEEE;
  --input: #EEEEEE;
  --ring: #9B6B20;
  --radius: 0.5rem;
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --sidebar: #F9F5F0;
  --sidebar-foreground: #111111;
  --sidebar-primary: #3D0A13;
  --sidebar-primary-foreground: #FFFFFF;
  --sidebar-accent: #EEEEEE;
  --sidebar-accent-foreground: #111111;
  --sidebar-border: #EEEEEE;
  --sidebar-ring: #9B6B20;

  /* Font variables */
  --font-cormorant: 'Cormorant Garamond', serif;
  --font-playfair: 'Playfair Display', serif;
  --font-inter: 'Inter', sans-serif;
}
```

- [ ] **Step 2 : Vérifier visuellement**

Lancer `npm run dev`, ouvrir http://localhost:3000. Le site doit afficher bordeaux profond sur les boutons, fond blanc, texte quasi-noir. Pas d'erreurs dans la console.

- [ ] **Step 3 : Commit**

```bash
git add app/globals.css
git commit -m "feat: nouvelle palette WCAG AA — bordeaux profond + or ambre"
```

---

## Task 2 — Mapping contenu cours par catégorie

**Files:**
- Create: `lib/course-content.ts`

- [ ] **Step 1 : Créer lib/course-content.ts**

```typescript
export interface CourseContent {
  benefits: Array<{ icon: string; label: string }>
  before: string[]
  during: string[]
  after: string[]
}

export const DEFAULT_COURSE_CONTENT: Record<string, CourseContent> = {
  Hatha: {
    benefits: [
      { icon: '🧘', label: 'Flexibilité' },
      { icon: '💆', label: 'Réduction du stress' },
      { icon: '🌬️', label: 'Maîtrise du souffle' },
      { icon: '⚖️', label: 'Équilibre corps-esprit' },
      { icon: '💪', label: 'Renforcement doux' },
    ],
    before: [
      'Évitez de manger 2h avant la séance',
      'Hydratez-vous bien dans les heures précédentes',
      'Portez une tenue souple et confortable',
      'Arrivez 5 min en avance pour vous installer',
    ],
    during: [
      '10 min — Échauffement et respirations conscientes',
      '40 min — Postures (asanas) tenues et enchaînées',
      '10 min — Relaxation profonde (savasana)',
    ],
    after: [
      'Prenez le temps de rester allongé(e) quelques minutes',
      'Buvez de l\'eau dès la fin du cours',
      'Évitez les efforts intenses dans les 2h qui suivent',
      'Notez vos ressentis pour suivre votre progression',
    ],
  },
  Vinyasa: {
    benefits: [
      { icon: '🔥', label: 'Cardio & endurance' },
      { icon: '🌊', label: 'Fluidité du mouvement' },
      { icon: '🌬️', label: 'Synchronisation souffle' },
      { icon: '💪', label: 'Renforcement musculaire' },
      { icon: '🧠', label: 'Concentration' },
    ],
    before: [
      'Évitez de manger 2-3h avant la séance',
      'Hydratez-vous bien — le cours est dynamique',
      'Échauffez légèrement les poignets et épaules',
      'Prévenez l\'instructeur si vous avez des blessures',
    ],
    during: [
      '10 min — Salutations au soleil et échauffement',
      '40 min — Enchaînements fluides synchronisés à la respiration',
      '10 min — Postures d\'étirement et savasana',
    ],
    after: [
      'Reposez-vous — le cours est intense',
      'Réhydratez-vous abondamment',
      'Des courbatures légères les jours suivants sont normales',
      'Un bain chaud peut aider la récupération musculaire',
    ],
  },
  Yin: {
    benefits: [
      { icon: '🦴', label: 'Mobilité des fascias' },
      { icon: '🧘', label: 'Méditation en mouvement' },
      { icon: '💆', label: 'Lâcher-prise profond' },
      { icon: '⚡', label: 'Circulation de l\'énergie' },
      { icon: '😴', label: 'Qualité du sommeil' },
    ],
    before: [
      'Ce cours est accessible même sans expérience yoga',
      'Portez des vêtements chauds — on reste immobile longtemps',
      'Prévoyez une couverture pour rester au chaud',
      'Mangez léger si nécessaire — les postures compriment le ventre',
    ],
    during: [
      '5 min — Centrage et mise en conscience',
      '65 min — Postures tenues 3 à 5 min chacune',
      '5 min — Intégration et relaxation finale',
    ],
    after: [
      'Levez-vous lentement — les articulations ont besoin de temps',
      'Vous pouvez vous sentir émotionnellement libéré(e)',
      'Buvez de l\'eau et mangez quelque chose de chaud',
      'Le yin yoga s\'associe très bien avec un autre style de yoga',
    ],
  },
  Restaurateur: {
    benefits: [
      { icon: '🌿', label: 'Récupération profonde' },
      { icon: '💆', label: 'Système nerveux apaisé' },
      { icon: '❤️', label: 'Réduction de l\'anxiété' },
      { icon: '😴', label: 'Amélioration du sommeil' },
      { icon: '🌸', label: 'Régénération cellulaire' },
    ],
    before: [
      'Idéal en fin de journée ou de semaine chargée',
      'Portez des vêtements confortables, idéalement en couches',
      'Apportez une couverture et des chaussettes',
      'Désactivez vos notifications — c\'est votre moment',
    ],
    during: [
      '5 min — Accueil et mise au calme',
      '50 min — Postures soutenues par des bolsters et couvertures',
      '5 min — Relaxation guidée finale',
    ],
    after: [
      'Prolongez l\'état de calme — évitez les écrans',
      'C\'est le cours idéal avant de dormir',
      'Journalisez ou méditez quelques minutes',
      'Pratiquez régulièrement pour des effets durables',
    ],
  },
  Kundalini: {
    benefits: [
      { icon: '⚡', label: 'Éveil de l\'énergie' },
      { icon: '🔮', label: 'Chakras & vitalité' },
      { icon: '🎵', label: 'Mantras & sons' },
      { icon: '🌬️', label: 'Pranayama avancé' },
      { icon: '🧠', label: 'Clarté mentale' },
    ],
    before: [
      'Portez de préférence des vêtements blancs ou clairs',
      'Amenez un châle ou turban si vous en avez',
      'Évitez de manger 2h avant',
      'Venez avec une intention ou une question intérieure',
    ],
    during: [
      '10 min — Chant d\'ouverture (Adi Mantra)',
      '45 min — Kriyas (séquences) et pranayama',
      '5 min — Chant de clôture et relaxation',
    ],
    after: [
      'Restez assis(e) quelques minutes après le cours',
      'Évitez les décisions importantes juste après',
      'L\'énergie libérée peut continuer à travailler pendant 48h',
      'Buvez de l\'eau et mangez sainement',
    ],
  },
  Ashtanga: {
    benefits: [
      { icon: '💪', label: 'Force et endurance' },
      { icon: '🌊', label: 'Fluidité Vinyasa' },
      { icon: '🔥', label: 'Chaleur interne (tapas)' },
      { icon: '🎯', label: 'Discipline & régularité' },
      { icon: '🧘', label: 'Méditation en action' },
    ],
    before: [
      'Cours physiquement exigeant — niveau intermédiaire minimum',
      'Ne mangez pas 3h avant',
      'Arrivez en avance pour vous échauffer',
      'Prévenez l\'instructeur si c\'est votre première fois',
    ],
    during: [
      '10 min — Salutations au soleil A et B',
      '50 min — Série primaire ou adaptée',
      '10 min — Backbends, inversions et savasana',
    ],
    after: [
      'La récupération est importante — reposez-vous',
      'Hydratation et alimentation protéinée recommandées',
      'Ne pratiquez pas deux jours de suite au début',
      'La progression est lente et progressive — c\'est normal',
    ],
  },
  Nidra: {
    benefits: [
      { icon: '😴', label: 'Sommeil profond conscient' },
      { icon: '🧠', label: 'Reprogrammation mentale' },
      { icon: '💆', label: 'Stress chronique' },
      { icon: '❤️', label: 'Guérison émotionnelle' },
      { icon: '🌙', label: 'États méditatifs profonds' },
    ],
    before: [
      'Ce cours se pratique allongé(e) du début à la fin',
      'Apportez une couverture et un oreiller fin',
      'Portez des vêtements dans lesquels vous pouvez dormir',
      'Il est normal de s\'endormir — c\'est même bénéfique',
    ],
    during: [
      '5 min — Installation confortable et intention (sankalpa)',
      '50 min — Rotation de la conscience guidée',
      '5 min — Retour progressif à l\'éveil',
    ],
    after: [
      'Levez-vous très lentement',
      'Une séance de 45 min équivaut à 3h de sommeil réparateur',
      'Évitez les activités stimulantes dans l\'heure qui suit',
      'Notez vos images ou ressentis — ils ont du sens',
    ],
  },
}

export function getCourseContent(
  category: string,
  overrides?: {
    benefits?: Array<{ icon: string; label: string }> | null
    before?: string[] | null
    during?: string[] | null
    after?: string[] | null
  }
): CourseContent {
  const defaults = DEFAULT_COURSE_CONTENT[category] ?? DEFAULT_COURSE_CONTENT['Hatha']
  return {
    benefits: overrides?.benefits ?? defaults.benefits,
    before: overrides?.before ?? defaults.before,
    during: overrides?.during ?? defaults.during,
    after: overrides?.after ?? defaults.after,
  }
}
```

- [ ] **Step 2 : Commit**

```bash
git add lib/course-content.ts
git commit -m "feat: mapping contenu cours par catégorie avec surcharge possible"
```

---

## Task 3 — Migration SQL colonnes contenu

**Files:**
- Create: `supabase/migrations/002_course_content_fields.sql`

- [ ] **Step 1 : Créer le fichier de migration**

```sql
-- Ajout des colonnes de contenu surchargeables sur la table courses
ALTER TABLE public.courses
  ADD COLUMN IF NOT EXISTS benefits      JSONB DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS before_tips   JSONB DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS during_steps  JSONB DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS after_tips    JSONB DEFAULT NULL;
```

- [ ] **Step 2 : Exécuter dans Supabase SQL Editor**

Copier le contenu du fichier dans **Supabase > SQL Editor** et exécuter.

- [ ] **Step 3 : Commit**

```bash
git add supabase/migrations/002_course_content_fields.sql
git commit -m "feat: migration SQL — colonnes contenu surchargeables sur courses"
```

---

## Task 4 — Mettre à jour types et validations

**Files:**
- Modify: `types/database.ts`
- Modify: `lib/validations/course.ts`
- Modify: `lib/actions/courses.ts`

- [ ] **Step 1 : Ajouter les nouveaux champs dans types/database.ts**

Dans le bloc `courses > Row`, ajouter après `created_at: string` :

```typescript
benefits: Array<{ icon: string; label: string }> | null
before_tips: string[] | null
during_steps: string[] | null
after_tips: string[] | null
```

Dans `courses > Insert` et `courses > Update`, ajouter :

```typescript
benefits?: Array<{ icon: string; label: string }> | null
before_tips?: string[] | null
during_steps?: string[] | null
after_tips?: string[] | null
```

Aussi mettre à jour le type `Course` exporté (s'il existe séparément) ou ajouter en bas du fichier :

```typescript
export type Course = Database['public']['Tables']['courses']['Row']
```

- [ ] **Step 2 : Ajouter les champs optionnels dans lib/validations/course.ts**

Ajouter à `courseSchema` :

```typescript
benefits: z.array(z.object({ icon: z.string(), label: z.string() })).optional().nullable(),
before_tips: z.array(z.string()).optional().nullable(),
during_steps: z.array(z.string()).optional().nullable(),
after_tips: z.array(z.string()).optional().nullable(),
```

- [ ] **Step 3 : Mettre à jour lib/actions/courses.ts**

La fonction `updateCourse` appelle `courseSchema.safeParse(input)` et passe `parsed.data` directement à Supabase — aucun changement nécessaire car Zod passera les nouveaux champs automatiquement. Vérifier que `CourseInput` est bien réexporté :

```typescript
export type CourseInput = z.infer<typeof courseSchema>
```

- [ ] **Step 4 : Commit**

```bash
git add types/database.ts lib/validations/course.ts lib/actions/courses.ts
git commit -m "feat: types et validations pour champs contenu cours"
```

---

## Task 5 — Navbar flottante pill

**Files:**
- Create: `components/public/NavbarClient.tsx`
- Modify: `components/public/Navbar.tsx`

- [ ] **Step 1 : Créer components/public/NavbarClient.tsx**

```typescript
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface NavbarClientProps {
  studioName: string
  user: { role: string | null; fullName: string | null } | null
  onLogout: () => Promise<void>
}

export default function NavbarClient({ studioName, user, onLogout }: NavbarClientProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav
        className="max-w-5xl mx-auto flex items-center justify-between px-6 py-3 bg-white rounded-[40px] transition-shadow duration-300"
        style={{ boxShadow: scrolled ? '0 4px 24px rgba(61,10,19,0.12)' : '0 2px 12px rgba(61,10,19,0.07)' }}
      >
        {/* Logo */}
        <Link
          href="/"
          className="font-[var(--font-cormorant)] text-xl tracking-[0.2em] uppercase"
          style={{ color: 'var(--color-primary)' }}
        >
          {studioName}
        </Link>

        {/* Liens desktop */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { href: '/cours', label: 'Cours' },
            { href: '/a-propos', label: 'À propos' },
            { href: '/contact', label: 'Contact' },
          ].map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs tracking-[0.15em] uppercase transition-colors hover:opacity-70"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link href="/admin/dashboard">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border text-xs tracking-widest uppercase"
                    style={{ borderColor: 'var(--color-accent)', color: 'var(--color-accent)' }}
                  >
                    Admin
                  </Button>
                </Link>
              )}
              <Link href="/dashboard">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full border text-xs tracking-widest uppercase"
                  style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
                >
                  Mon espace
                </Button>
              </Link>
              <form action={onLogout}>
                <button
                  type="submit"
                  className="text-xs tracking-widest uppercase px-3 py-1.5 transition-opacity hover:opacity-60"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  Déco
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/connexion">
                <button
                  className="text-xs tracking-widest uppercase px-3 py-1.5 transition-opacity hover:opacity-60"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  Connexion
                </button>
              </Link>
              <Link href="/inscription">
                <Button
                  size="sm"
                  className="rounded-full text-xs tracking-widest uppercase"
                  style={{ background: 'var(--color-primary)', color: 'white' }}
                >
                  Réserver
                </Button>
              </Link>
            </>
          )}

          {/* Hamburger mobile */}
          <button
            className="md:hidden ml-2 flex flex-col gap-1 p-1"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Menu"
          >
            <span className="block w-5 h-0.5 bg-[var(--color-primary)]" />
            <span className="block w-5 h-0.5 bg-[var(--color-primary)]" />
            <span className="block w-5 h-0.5 bg-[var(--color-primary)]" />
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      {mobileOpen && (
        <div
          className="md:hidden max-w-5xl mx-auto mt-2 bg-white rounded-2xl px-6 py-4 flex flex-col gap-4"
          style={{ boxShadow: '0 4px 24px rgba(61,10,19,0.10)' }}
        >
          {[
            { href: '/cours', label: 'Cours' },
            { href: '/a-propos', label: 'À propos' },
            { href: '/contact', label: 'Contact' },
          ].map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm tracking-widest uppercase"
              style={{ color: 'var(--color-text)' }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
```

- [ ] **Step 2 : Mettre à jour components/public/Navbar.tsx**

```typescript
import { createClient } from '@/lib/supabase/server'
import { logout } from '@/lib/actions/auth'
import NavbarClient from './NavbarClient'

export default async function Navbar() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let userProps: { role: string | null; fullName: string | null } | null = null
  if (user) {
    const { data } = await supabase
      .from('profiles')
      .select('role, full_name')
      .eq('id', user.id)
      .single()
    userProps = { role: data?.role ?? null, fullName: data?.full_name ?? null }
  }

  return (
    <NavbarClient
      studioName={process.env.NEXT_PUBLIC_STUDIO_NAME ?? 'Studio'}
      user={userProps}
      onLogout={logout}
    />
  )
}
```

- [ ] **Step 3 : Ajouter padding-top au layout public pour compenser la navbar fixe**

Ouvrir `app/(public)/layout.tsx`. Ajouter `pt-24` au `<main>` ou wrapper principal pour que le contenu ne soit pas caché sous la navbar.

- [ ] **Step 4 : Vérifier**

http://localhost:3000 — navbar arrondie flottante en haut, ombre qui s'intensifie au scroll.

- [ ] **Step 5 : Commit**

```bash
git add components/public/Navbar.tsx components/public/NavbarClient.tsx app/(public)/layout.tsx
git commit -m "feat: navbar flottante pill avec comportement scroll"
```

---

## Task 6 — Hero split écran

**Files:**
- Modify: `components/public/Hero.tsx`

- [ ] **Step 1 : Remplacer Hero.tsx**

```typescript
import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row">
      {/* Moitié gauche — texte */}
      <div className="flex-1 flex flex-col justify-center px-10 md:px-20 py-20 bg-white order-2 md:order-1">
        <p
          className="text-xs tracking-[0.4em] uppercase mb-6"
          style={{ color: 'var(--color-accent)' }}
        >
          Studio de yoga · Paris
        </p>
        <h1
          className="font-[var(--font-cormorant)] font-light leading-none mb-6"
          style={{
            fontSize: 'clamp(3rem, 6vw, 6rem)',
            color: 'var(--color-text)',
          }}
        >
          L&apos;art du<br />
          <em style={{ color: 'var(--color-primary)' }}>yoga</em>
        </h1>
        <p
          className="text-lg font-light mb-12 max-w-sm leading-relaxed"
          style={{ color: 'var(--color-text-muted)' }}
        >
          Un espace dédié à votre pratique, votre équilibre et votre transformation intérieure.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/cours"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full text-xs tracking-widest uppercase font-medium transition-opacity hover:opacity-90"
            style={{ background: 'var(--color-primary)', color: 'white' }}
          >
            Nos cours
          </Link>
          <Link
            href="/cours"
            className="inline-flex items-center justify-center text-xs tracking-widest uppercase border-b transition-opacity hover:opacity-60"
            style={{ color: 'var(--color-primary)', borderColor: 'var(--color-primary)' }}
          >
            Découvrir ↓
          </Link>
        </div>
      </div>

      {/* Moitié droite — photo */}
      <div className="flex-1 relative min-h-[50vh] md:min-h-screen order-1 md:order-2">
        <Image
          src="https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=1200&q=85"
          alt="Séance de yoga au studio Myoga"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, transparent 60%, rgba(61,10,19,0.15))' }}
        />
      </div>
    </section>
  )
}
```

- [ ] **Step 2 : Vérifier**

http://localhost:3000 — hero split avec photo à droite, texte à gauche sur desktop. Sur mobile, photo en haut, texte en dessous.

- [ ] **Step 3 : Commit**

```bash
git add components/public/Hero.tsx
git commit -m "feat: hero split écran avec photo Unsplash"
```

---

## Task 7 — Carte de cours horizontale

**Files:**
- Modify: `components/public/CourseCard.tsx`
- Modify: `app/(public)/cours/page.tsx`

- [ ] **Step 1 : Remplacer CourseCard.tsx**

```typescript
import Link from 'next/link'
import Image from 'next/image'
import type { Course } from '@/types/database'

interface CourseCardProps {
  course: Course
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/cours/${course.id}`} className="block group">
      <article
        className="flex gap-0 overflow-hidden transition-all duration-300 rounded-xl border"
        style={{
          background: 'white',
          borderColor: 'var(--color-border)',
          boxShadow: '0 2px 16px rgba(61,10,19,0.07)',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 28px rgba(61,10,19,0.13)'
          ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 16px rgba(61,10,19,0.07)'
          ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
        }}
      >
        {/* Photo carrée */}
        <div className="relative w-24 h-24 shrink-0 self-stretch" style={{ minHeight: '96px' }}>
          {course.image_url ? (
            <Image
              src={course.image_url}
              alt={course.title}
              fill
              className="object-cover"
              sizes="96px"
              loading="lazy"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ background: 'var(--color-surface)' }}
            >
              <span
                className="font-[var(--font-cormorant)] text-3xl"
                style={{ color: 'var(--color-primary)', opacity: 0.4 }}
              >
                {course.category[0]}
              </span>
            </div>
          )}
        </div>

        {/* Infos */}
        <div className="flex flex-1 items-center justify-between px-4 py-3 gap-4">
          <div className="min-w-0">
            {/* Badges */}
            <div className="flex gap-1.5 mb-1.5">
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: 'rgba(61,10,19,0.07)',
                  color: 'var(--color-primary)',
                }}
              >
                {course.category}
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: 'rgba(155,107,32,0.10)',
                  color: 'var(--color-accent)',
                }}
              >
                {course.level}
              </span>
            </div>
            {/* Titre */}
            <h3
              className="font-[var(--font-cormorant)] text-lg leading-tight truncate transition-colors"
              style={{ color: 'var(--color-text)' }}
            >
              {course.title}
            </h3>
            {/* Instructeur */}
            <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--color-text-muted)' }}>
              {course.instructor} · {course.duration_min} min
            </p>
          </div>

          {/* Prix + CTA */}
          <div className="flex flex-col items-end gap-2 shrink-0">
            <span
              className="font-medium text-sm"
              style={{ color: 'var(--color-primary)' }}
            >
              {course.price.toFixed(2)} €
            </span>
            <span
              className="text-xs px-3 py-1.5 rounded-full tracking-widest uppercase transition-opacity group-hover:opacity-80"
              style={{ background: 'var(--color-primary)', color: 'white' }}
            >
              Voir
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
```

- [ ] **Step 2 : Passer la grille en 2 colonnes dans app/(public)/cours/page.tsx**

Remplacer la classe de grille :

```typescript
// Avant
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

// Après
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
```

- [ ] **Step 3 : Vérifier**

http://localhost:3000/cours — cartes horizontales en grille 2 colonnes.

- [ ] **Step 4 : Commit**

```bash
git add components/public/CourseCard.tsx app/(public)/cours/page.tsx
git commit -m "feat: carte cours horizontale avec badges et grille 2 colonnes"
```

---

## Task 8 — Page cours enrichie

**Files:**
- Modify: `app/(public)/cours/[id]/page.tsx`

- [ ] **Step 1 : Remplacer app/(public)/cours/[id]/page.tsx**

```typescript
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { getCourseContent } from '@/lib/course-content'

export default async function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: course } = await supabase
    .from('courses')
    .select('*')
    .eq('id', id)
    .eq('is_active', true)
    .single()

  if (!course) notFound()

  const { data: sessions } = await supabase
    .from('sessions')
    .select('*')
    .eq('course_id', id)
    .gte('starts_at', new Date().toISOString())
    .order('starts_at', { ascending: true })

  const { data: { user } } = await supabase.auth.getUser()

  const content = getCourseContent(course.category, {
    benefits: course.benefits as Array<{ icon: string; label: string }> | null,
    before: course.before_tips as string[] | null,
    during: course.during_steps as string[] | null,
    after: course.after_tips as string[] | null,
  })

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">

      {/* ── Section 1 : Hero split ── */}
      <div className="grid md:grid-cols-2 gap-10 mb-16">
        <div className="relative aspect-square overflow-hidden rounded-xl">
          {course.image_url ? (
            <Image src={course.image_url} alt={course.title} fill
              className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          ) : (
            <div className="w-full h-full flex items-center justify-center rounded-xl"
              style={{ background: 'var(--color-surface)' }}>
              <span className="font-[var(--font-cormorant)] text-8xl"
                style={{ color: 'var(--color-primary)', opacity: 0.2 }}>
                {course.category[0]}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <div className="flex gap-2 mb-3">
            <span className="text-xs px-3 py-1 rounded-full"
              style={{ background: 'rgba(61,10,19,0.07)', color: 'var(--color-primary)' }}>
              {course.category}
            </span>
            <span className="text-xs px-3 py-1 rounded-full"
              style={{ background: 'rgba(155,107,32,0.10)', color: 'var(--color-accent)' }}>
              {course.level}
            </span>
          </div>

          <h1 className="font-[var(--font-cormorant)] text-4xl font-light mb-3"
            style={{ color: 'var(--color-text)' }}>
            {course.title}
          </h1>

          <p className="text-sm mb-6 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            {course.description}
          </p>

          <dl className="grid grid-cols-2 gap-3 text-sm mb-8">
            {[
              { label: 'Instructeur', value: course.instructor },
              { label: 'Durée', value: `${course.duration_min} min` },
              { label: 'Capacité', value: `${course.capacity} personnes` },
              { label: 'Tarif', value: `${course.price.toFixed(2)} €` },
            ].map(item => (
              <div key={item.label} className="p-3 rounded-lg border"
                style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
                <dt className="text-xs tracking-widest uppercase mb-1"
                  style={{ color: 'var(--color-text-muted)' }}>{item.label}</dt>
                <dd style={{ color: 'var(--color-text)' }}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* ── Section 2 : Sessions ── */}
      <section className="mb-16">
        <h2 className="font-[var(--font-cormorant)] text-2xl font-light mb-6"
          style={{ color: 'var(--color-text)' }}>
          Prochaines sessions
        </h2>
        {!sessions?.length ? (
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Aucune session disponible pour le moment.
          </p>
        ) : (
          <ul className="space-y-3">
            {sessions.map(session => (
              <li key={session.id}
                className="flex items-center justify-between p-4 rounded-xl border transition-shadow hover:shadow-sm"
                style={{ borderColor: 'var(--color-border)', background: 'white' }}>
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>
                    {format(new Date(session.starts_at), "EEEE d MMMM 'à' HH'h'mm", { locale: fr })}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                    {session.location} · {session.spots_left > 0
                      ? `${session.spots_left} place${session.spots_left > 1 ? 's' : ''} disponible${session.spots_left > 1 ? 's' : ''}`
                      : 'Complet'}
                  </p>
                </div>
                {session.spots_left > 0 ? (
                  user ? (
                    <Link href={`/api/stripe/checkout?session_id=${session.id}`}>
                      <button
                        className="px-5 py-2 rounded-full text-xs tracking-widest uppercase transition-opacity hover:opacity-80"
                        style={{ background: 'var(--color-primary)', color: 'white' }}>
                        Réserver
                      </button>
                    </Link>
                  ) : (
                    <Link href={`/connexion?redirect=/cours/${course.id}`}>
                      <button
                        className="px-5 py-2 rounded-full text-xs tracking-widest uppercase border transition-opacity hover:opacity-80"
                        style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}>
                        Se connecter
                      </button>
                    </Link>
                  )
                ) : (
                  <span className="text-xs uppercase tracking-widest"
                    style={{ color: 'var(--color-text-muted)' }}>Complet</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ── Section 3 : Bienfaits ── */}
      <section className="mb-16">
        <h2 className="font-[var(--font-cormorant)] text-2xl font-light mb-6"
          style={{ color: 'var(--color-text)' }}>
          Les bienfaits du {course.category} Yoga
        </h2>
        <div className="flex flex-wrap gap-3">
          {content.benefits.map(b => (
            <div key={b.label}
              className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm"
              style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)', color: 'var(--color-text)' }}>
              <span>{b.icon}</span>
              <span>{b.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 4 : Avant / Déroulé / Après ── */}
      <section className="mb-16">
        <h2 className="font-[var(--font-cormorant)] text-2xl font-light mb-6"
          style={{ color: 'var(--color-text)' }}>
          Votre séance
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { title: 'Avant', items: content.before, accent: false },
            { title: 'Déroulé', items: content.during, accent: true },
            { title: 'Après', items: content.after, accent: false },
          ].map(col => (
            <div key={col.title}
              className="p-5 rounded-xl border"
              style={{
                background: col.accent ? 'rgba(61,10,19,0.03)' : 'var(--color-surface)',
                borderColor: col.accent ? 'rgba(61,10,19,0.12)' : 'var(--color-border)',
              }}>
              <h3 className="text-xs tracking-widest uppercase font-medium mb-4"
                style={{ color: 'var(--color-primary)' }}>
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.items.map((item, i) => (
                  <li key={i} className="text-sm leading-relaxed flex gap-2"
                    style={{ color: 'var(--color-text-muted)' }}>
                    <span style={{ color: 'var(--color-accent)' }}>·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 5 : Partenaires ── */}
      <section>
        <h2 className="font-[var(--font-cormorant)] text-2xl font-light mb-6"
          style={{ color: 'var(--color-text)' }}>
          Équipement recommandé
        </h2>
        <div className="flex flex-wrap gap-3 items-center">
          {['Lululemon', 'Manduka', 'Gaiam', 'Alo Yoga'].map(brand => (
            <div key={brand}
              className="px-5 py-2 rounded-xl border text-sm font-medium tracking-wide"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}>
              {brand}
            </div>
          ))}
          <div className="px-5 py-2 rounded-xl border text-sm tracking-wide cursor-pointer transition-opacity hover:opacity-70"
            style={{ borderColor: 'var(--color-accent)', color: 'var(--color-accent)', borderStyle: 'dashed' }}>
            + Devenir partenaire
          </div>
        </div>
      </section>

    </div>
  )
}
```

- [ ] **Step 2 : Vérifier**

http://localhost:3000/cours/[id-d-un-cours] — toutes les sections s'affichent correctement.

- [ ] **Step 3 : Commit**

```bash
git add app/(public)/cours/\[id\]/page.tsx
git commit -m "feat: page cours enrichie — bienfaits, avant/déroulé/après, partenaires"
```

---

## Task 9 — Admin : champs contenu éditables

**Files:**
- Modify: `app/(admin)/admin/cours/[id]/page.tsx`

- [ ] **Step 1 : Ajouter la section contenu dans le formulaire admin**

Après le bloc `<Button type="submit" ...>` existant et avant la fermeture de `<form>`, ajouter une nouvelle section. D'abord, ajouter les imports en haut du fichier existant :

```typescript
import { DEFAULT_COURSE_CONTENT } from '@/lib/course-content'
```

Ajouter dans le state :

```typescript
const [category, setCategory] = useState(CATEGORIES[0])
// Ces états existent déjà — ajouter :
const [benefits, setBenefits] = useState<string>('')
const [beforeTips, setBeforeTips] = useState<string>('')
const [duringSteps, setDuringSteps] = useState<string>('')
const [afterTips, setAfterTips] = useState<string>('')
```

Dans le `useEffect` existant, après `setCategory(course.category)`, ajouter :

```typescript
const defaults = DEFAULT_COURSE_CONTENT[course.category]
setBenefits(
  course.benefits
    ? (course.benefits as Array<{icon: string; label: string}>).map(b => `${b.icon} ${b.label}`).join('\n')
    : defaults?.benefits.map(b => `${b.icon} ${b.label}`).join('\n') ?? ''
)
setBeforeTips(
  course.before_tips
    ? (course.before_tips as string[]).join('\n')
    : defaults?.before.join('\n') ?? ''
)
setDuringSteps(
  course.during_steps
    ? (course.during_steps as string[]).join('\n')
    : defaults?.during.join('\n') ?? ''
)
setAfterTips(
  course.after_tips
    ? (course.after_tips as string[]).join('\n')
    : defaults?.after.join('\n') ?? ''
)
```

Dans `handleSubmit`, avant `updateCourse`, parser les états texte :

```typescript
const parsedBenefits = benefits.split('\n').filter(Boolean).map(line => {
  const match = line.match(/^(\S+)\s+(.+)$/)
  return match ? { icon: match[1], label: match[2] } : { icon: '·', label: line }
})

const result = await updateCourse(id, {
  title: form.get('title') as string,
  description: form.get('description') as string,
  category,
  instructor: form.get('instructor') as string,
  duration_min: Number(form.get('duration_min')),
  capacity: Number(form.get('capacity')),
  price: Number(form.get('price')),
  level,
  image_url: form.get('image_url') as string,
  benefits: parsedBenefits,
  before_tips: beforeTips.split('\n').filter(Boolean),
  during_steps: duringSteps.split('\n').filter(Boolean),
  after_tips: afterTips.split('\n').filter(Boolean),
})
```

Ajouter avant le `<Button type="submit">` :

```typescript
<div className="border-t border-[var(--color-border)] pt-6 mt-2 space-y-5">
  <h2 className="font-[var(--font-playfair)] text-xl text-[var(--color-text)]">
    Contenu de la page cours
  </h2>
  <p className="text-xs text-[var(--color-text-muted)]">
    Ces champs sont pré-remplis selon la catégorie. Modifiez-les pour personnaliser ce cours.
    Un bienfait par ligne, format : <code>🧘 Flexibilité</code>
  </p>

  {[
    { label: 'Bienfaits (un par ligne : emoji label)', value: benefits, onChange: setBenefits, rows: 5 },
    { label: 'Conseils avant la séance (un par ligne)', value: beforeTips, onChange: setBeforeTips, rows: 4 },
    { label: 'Déroulé du cours (un par ligne)', value: duringSteps, onChange: setDuringSteps, rows: 3 },
    { label: 'Conseils après la séance (un par ligne)', value: afterTips, onChange: setAfterTips, rows: 4 },
  ].map(field => (
    <div key={field.label} className="space-y-1.5">
      <div className="flex items-center justify-between">
        <Label className="text-xs tracking-widest uppercase">{field.label}</Label>
        <button
          type="button"
          className="text-xs text-[var(--color-accent)] hover:opacity-70 transition-opacity"
          onClick={() => {
            const defaults = DEFAULT_COURSE_CONTENT[category]
            if (!defaults) return
            if (field.onChange === setBenefits)
              setBenefits(defaults.benefits.map(b => `${b.icon} ${b.label}`).join('\n'))
            else if (field.onChange === setBeforeTips)
              setBeforeTips(defaults.before.join('\n'))
            else if (field.onChange === setDuringSteps)
              setDuringSteps(defaults.during.join('\n'))
            else if (field.onChange === setAfterTips)
              setAfterTips(defaults.after.join('\n'))
          }}
        >
          Réinitialiser par défaut
        </button>
      </div>
      <Textarea
        rows={field.rows}
        value={field.value}
        onChange={e => field.onChange(e.target.value)}
        className="border-[var(--color-border)] font-mono text-xs"
      />
    </div>
  ))}
</div>
```

- [ ] **Step 2 : Vérifier**

http://localhost:3000/admin/cours/[id] — section "Contenu de la page cours" visible avec champs pré-remplis et boutons "Réinitialiser".

- [ ] **Step 3 : Commit**

```bash
git add app/\(admin\)/admin/cours/\[id\]/page.tsx
git commit -m "feat: admin — champs contenu cours éditables avec réinitialisation"
```

---

## Self-Review

**Couverture spec :**
- ✅ Palette WCAG AA (Task 1)
- ✅ Navbar flottante pill + scroll (Task 5)
- ✅ Hero split écran (Task 6)
- ✅ Cartes horizontales + grille 2col (Task 7)
- ✅ Page cours enrichie — bienfaits, avant/déroulé/après, partenaires (Task 8)
- ✅ Contenu auto par catégorie avec surcharge (Tasks 2 + 8)
- ✅ Interface admin éditables + réinitialisation (Task 9)
- ✅ Migration SQL (Task 3)
- ✅ Types + validations (Task 4)

**Cohérence des types :**
- `getCourseContent()` défini Task 2, utilisé Task 8 ✅
- `CourseContent.benefits` = `Array<{icon, after}>`, cohérent Tasks 2, 8, 9 ✅
- `course.before_tips`, `course.during_steps`, `course.after_tips` définis Task 3+4, utilisés Tasks 8+9 ✅
- `CourseInput` étendu Task 4, utilisé Task 9 ✅
