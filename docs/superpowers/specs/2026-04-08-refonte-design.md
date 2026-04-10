# Spec — Refonte Design Myoga

**Date:** 2026-04-08  
**Statut:** Approuvé

---

## 1. Direction générale

**Bordeaux Moderne** : conserver l'identité actuelle (bordeaux, crème, or) mais moderniser avec blanc pur, boutons pill, grille plus aérée, navbar flottante. Évolution sans rupture.

---

## 2. Palette de couleurs (WCAG AA)

| Token | Valeur | Usage |
|-------|--------|-------|
| `--color-primary` | `#3D0A13` | Bordeaux profond — CTA, titres forts |
| `--color-primary-dark` | `#2A0709` | Hover, sidebar admin |
| `--color-accent` | `#9B6B20` | Or ambre — labels, décorations |
| `--color-background` | `#FFFFFF` | Fond principal |
| `--color-surface` | `#F9F5F0` | Cartes, sections alternées |
| `--color-text` | `#111111` | Texte principal (contraste 18:1) |
| `--color-text-muted` | `#444444` | Texte secondaire (contraste 9:1) |
| `--color-border` | `#EEEEEE` | Bordures légères |

Tous les couples texte/fond respectent WCAG AA (≥ 4.5:1). Textes principaux atteignent AAA (≥ 7:1).

---

## 3. Navbar — Flottante pill

- Barre arrondie flottante (`border-radius: 40px`) avec ombre subtile
- Fond blanc, positionnée à `16px` du haut de la page
- Logo Myoga à gauche en bordeaux profond
- Liens de navigation au centre (`font-size: 9px`, `letter-spacing: 2px`, uppercase, `#444`)
- Bouton "Réserver" pill bordeaux à droite
- Sticky au scroll, légère élévation d'ombre au scroll
- Sur mobile : hamburger menu

---

## 4. Hero — Split écran

- Hauteur : `min-h-screen` (100vh)
- Moitié gauche : fond blanc, contenu textuel centré verticalement
  - Label doré `letter-spacing: 4px` uppercase (ex: "Studio de yoga · Paris")
  - Titre `font-family: Cormorant Garamond`, `font-size: clamp(3rem, 6vw, 6rem)`, `font-weight: 300`
  - Mot clé en bordeaux profond via `<em>`
  - Sous-titre corps en `#444`
  - Deux CTA : pill bordeaux "Nos cours" + lien underline "Découvrir ↓"
- Moitié droite : grande photo (image du studio ou yoga), `object-fit: cover`
- Sur mobile : photo en haut, texte en dessous (colonne)

---

## 5. Cartes de cours — Horizontales

- Layout : `display: flex`, photo carrée à gauche (80px), infos à droite
- `border-radius: 12px`, `box-shadow: 0 2px 16px rgba(0,0,0,0.07)`
- Fond blanc, bordure `#EEEEEE`
- Badges catégorie + niveau : pill légers (`background: #3D0A1311`, `color: #3D0A13`)
- Titre en Cormorant Garamond, instructeur + prix en `#444`
- Bouton "Réserver" pill bordeaux à droite
- Hover : légère élévation de l'ombre + translate `-2px`
- Grille : `grid-cols-1 md:grid-cols-2` (pas de 3 colonnes, les cartes horizontales sont larges)

---

## 6. Page détail cours — Sections enrichies

### Sections dans l'ordre (de haut en bas)

1. **Hero split** — Photo + titre, catégorie, instructeur, durée, prix, badges
2. **Sessions à réserver** — Liste des prochaines sessions avec bouton Réserver par session
3. **Bienfaits** — Chips iconiques selon le type de yoga (4-6 bienfaits)
4. **Votre séance** — 3 colonnes : Avant · Déroulé · Après
5. **Partenaires équipement** — Logos/noms de marques partenaires + lien "Devenir partenaire"

### Contenu auto-généré par catégorie

Le contenu (bienfaits, conseils avant/après, déroulé) est **pré-rempli automatiquement** selon la catégorie du cours (`course.category`) via un mapping statique dans le code :

```ts
// lib/course-content.ts
export const courseContent: Record<string, CourseContent> = {
  'Hatha': { benefits: [...], before: [...], during: [...], after: [...] },
  'Vinyasa': { ... },
  'Yin': { ... },
  'Restaurateur': { ... },
}
```

**Tous les champs sont surchargeables** : les colonnes `benefits`, `before_tips`, `during_description`, `after_tips` sont ajoutées à la table `courses` en base. Si null → affichage du contenu par défaut du mapping. Si rempli → affichage du contenu personnalisé.

### Interface admin

- Page `/admin/cours/[id]` : formulaire d'édition avec section "Contenu de la page"
- Champs éditables : bienfaits (liste), conseils avant, déroulé, conseils après
- Placeholder affiché dans les inputs = valeur par défaut de la catégorie (pour guider)
- Bouton "Réinitialiser aux valeurs par défaut" par champ

---

## 7. Typographie — inchangée

- `Cormorant Garamond` : titres H1, H2
- `Playfair Display` : H3, H4
- `Inter` : corps, navigation, boutons

---

## 8. Radius & spacing

- Boutons : `border-radius: 32px` (pill)
- Cartes : `border-radius: 12px`
- Inputs : `border-radius: 8px`
- Navbar : `border-radius: 40px`
- Espacement de base : `gap-4` / `gap-6`, sections `py-16`

---

## 9. Périmètre de la refonte

### Inclus
- `globals.css` — nouvelle palette
- `components/public/Navbar.tsx` — navbar flottante pill
- `components/public/Hero.tsx` — split écran
- `components/public/CourseCard.tsx` — carte horizontale
- `app/(public)/cours/[id]/page.tsx` — page enrichie
- `lib/course-content.ts` — mapping contenu par catégorie (nouveau fichier)
- Migration SQL — ajout colonnes contenu sur `courses`
- `app/(admin)/admin/cours/[id]/page.tsx` — formulaire enrichi

### Hors périmètre
- Pages auth (connexion/inscription)
- Dashboard client
- Interface admin (hors page cours)
- Logique de paiement / réservation
