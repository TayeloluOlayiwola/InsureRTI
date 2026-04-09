@AGENTS.md

# InsureRTI — Design System & Development Guide

## Project Overview
InsureRTI is a Research & Technological Innovation company. This is a Next.js 14+ (App Router) marketing website using Tailwind CSS v4, Framer Motion, and Lucide React.

## Tech Stack
- **Framework**: Next.js 16 (App Router) — `app/` at project root
- **Styling**: Tailwind CSS v4 (configured via `app/globals.css` `@theme`, NOT `tailwind.config.ts`)
- **Animations**: Framer Motion — keep animations subtle, `duration ≤ 0.6s`, ease `[0.22, 1, 0.36, 1]`
- **Icons**: Lucide React
- **Fonts**: Google Fonts via `next/font/google` — Space Mono (400, 700) + Inter (400, 500, 600, 700)
- **Path alias**: `@/*` maps to project root

---

## Colour Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `brand-red` | `#e5363b` | CTAs, active states, highlights, key numbers, logo mark |
| `brand-red-muted` | `rgba(229,54,59,0.1)` | Tag backgrounds, subtle tints |
| `bg-primary` | `#0f0f0f` | Main page background |
| `bg-surface` | `#1a1a1a` | Cards, section backgrounds |
| `bg-elevated` | `#242424` | Hovered cards, modals, scrolled nav |
| `text-primary` | `#ffffff` | Headings, important text |
| `text-secondary` | `#a3a3a3` | Body copy, descriptions |
| `text-muted` | `#525252` | Placeholders, disabled, labels |
| `border` | `#2e2e2e` | Card borders, dividers |

**Rules:**
- Never use white/light backgrounds — always dark-first
- `brand-red` should be used sparingly — like a highlighter
- Never use `font-weight: 300` — illegible on many screens

---

## Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| H1 | Space Mono | 64px (`clamp(38px, 5.5vw, 64px)`) | 700 |
| H2 | Space Mono | 48px (`clamp(26px, 3.5vw, 48px)`) | 700 |
| H3 | Space Mono | 32px | 600 |
| Body | Inter | 17px | 400 |
| Small | Inter | 15px minimum | 400 |
| Section labels | Space Mono | 12px | 400 |
| Stats/numbers | Space Mono | varies | 700 |

**Class usage:**
- `font-mono` → Space Mono (headings, stats, labels, code-like elements)
- `font-sans` → Inter (body copy, descriptions, UI text)

---

## Spacing
- Section vertical padding: `py-[120px]` (120px top and bottom minimum)
- Container: `max-w-7xl mx-auto px-6 lg:px-8`
- Card internal padding: `p-8` (32px)

---

## Component Patterns

### Buttons (`components/ui/Button.tsx`)
```tsx
<Button variant="primary" href="/contact">Book a Demo</Button>
<Button variant="secondary" href="/products">View Products</Button>
<Button variant="ghost" href="/about">Learn More →</Button>
```
- **Primary**: `bg-brand-red`, white text, Space Mono, uppercase, `tracking-[0.05em]`
- **Secondary**: transparent bg, `border brand-red`, text `brand-red`
- **Ghost**: transparent, text `text-secondary`, underline on hover in `brand-red`
- No border-radius (or max 2px)

### Section Labels (`components/ui/SectionLabel.tsx`)
```tsx
<SectionLabel>[ What We Do ]</SectionLabel>
<SectionLabel>01 / Our Products</SectionLabel>
```
Space Mono, `brand-red`, 12px, `tracking-[0.15em]`, uppercase.

### Badges (`components/ui/Badge.tsx`)
```tsx
<Badge>Featured Product</Badge>
```
`bg-brand-red-muted`, text `brand-red`, Space Mono, uppercase, 11px.

### Cards
Card hover pattern — use inline `onMouseEnter/Leave` to set `borderLeftColor`:
```tsx
onMouseEnter={(e) => { e.currentTarget.style.borderLeftColor = "#e5363b"; }}
onMouseLeave={(e) => { e.currentTarget.style.borderLeftColor = "transparent"; }}
```
Always pair with `transition-all duration-200`.

### Dot Grid Texture (Hero sections)
```tsx
<div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
```
Defined in `globals.css`:
```css
.dot-grid {
  background-image: radial-gradient(circle, #2e2e2e 1px, transparent 1px);
  background-size: 28px 28px;
}
```

### Red Glow / Gradient Accents
```tsx
<div style={{ background: "radial-gradient(ellipse at top right, rgba(229,54,59,0.06) 0%, transparent 70%)" }} />
```

---

## Framer Motion Conventions

### Standard fade-up entry
```tsx
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, margin: "-60px" }}
transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
```

### Staggered children
```tsx
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
```

**Rules:**
- All components using Framer Motion need `"use client"` at the top
- No flashy animations — fade + slide only
- `once: true` on `viewport` for performance

---

## File Structure

```
/
├── app/
│   ├── globals.css          ← Tailwind v4 @theme + base styles
│   ├── layout.tsx           ← Root layout (Navbar + Footer)
│   ├── page.tsx             ← Home page
│   ├── about/page.tsx
│   ├── products/page.tsx
│   ├── services/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       ← Sticky nav with scroll effect + mobile menu
│   │   ├── Footer.tsx
│   │   └── MarqueeTicker.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── SectionLabel.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── WhoWeServe.tsx
│       ├── WhatWeDo.tsx
│       ├── AgricShieldSpotlight.tsx
│       ├── StatBar.tsx
│       └── CTABanner.tsx
└── lib/
    └── constants.ts         ← All static data (nav links, stats, copy, etc.)
```

---

## Adding New Pages

1. Create `app/[slug]/page.tsx`
2. Start with the hero section using the same pattern:
   - `pt-40 pb-[120px]` padding, `dot-grid` texture overlay
   - `<SectionLabel>` then `<h1>` in Space Mono
3. All sections: `py-[120px]`, `border-t border-border`
4. End with `<CTABanner />` import from sections

## Adding New Sections

1. Create in `components/sections/NewSection.tsx`
2. Add `"use client"` if using Framer Motion or state
3. Wrap in `<section className="py-[120px] bg-bg-primary border-t border-border">`
4. Use `<div className="max-w-7xl mx-auto px-6 lg:px-8">` as container
5. Import data from `lib/constants.ts`

## Adding Data / Content

All static copy lives in `lib/constants.ts`. Add new arrays/objects there and import into components.

---

## Tailwind v4 Notes

This project uses **Tailwind CSS v4** — configuration is via `app/globals.css` `@theme`, NOT `tailwind.config.ts`.

Custom tokens defined in `@theme`:
- `bg-brand-red`, `text-brand-red`, `border-brand-red`
- `bg-bg-primary`, `bg-bg-surface`, `bg-bg-elevated`
- `text-text-primary`, `text-text-secondary`, `text-text-muted`
- `border-border`
- `font-mono` (Space Mono), `font-sans` (Inter)

For `brand-red-muted` (10% opacity red), use inline `style` or arbitrary: `bg-[rgba(229,54,59,0.1)]`.

---

## Brand Voice
Authoritative · Precise · Research-driven. Like Bloomberg Terminal meets a modern developer tool. Never casual or startup-bro. Sentences are declarative and specific.
