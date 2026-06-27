---
version: alpha
name: GitWrapped
description: "GitHub Year in Review — dark-mode-native developer stats wrapped experience blending Stripe's gradient luxury, Linear's precision darkness, and Vercel's geometric compression."
colors:
  bg-deep: "#0a0a0a"
  bg-surface: "#111111"
  bg-elevated: "#1a1a1a"
  bg-card: "#161616"
  accent-purple: "#635bff"
  accent-cyan: "#00d4ff"
  accent-red: "#ff6b6b"
  accent-green: "#27a644"
  gradient-start: "#635bff"
  gradient-end: "#00d4ff"
  text-primary: "#f7f8f8"
  text-secondary: "#a0a0a0"
  text-muted: "#62666d"
  border-subtle: "rgba(255,255,255,0.05)"
  border-default: "rgba(255,255,255,0.08)"
  border-accent: "rgba(99,91,255,0.3)"
  shadow-blue: "rgba(99,91,255,0.15)"
  overlay: "rgba(0,0,0,0.85)"
typography:
  display-hero:
    fontFamily: Inter
    fontSize: 4rem
    fontWeight: 700
    lineHeight: 1.0
    letterSpacing: "-0.04em"
  display-stat:
    fontFamily: Inter
    fontSize: 4rem
    fontWeight: 700
    lineHeight: 1.0
    letterSpacing: "-0.03em"
  h1:
    fontFamily: Inter
    fontSize: 2rem
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  h2:
    fontFamily: Inter
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  h3:
    fontFamily: Inter
    fontSize: 1.25rem
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body-lg:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Inter
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.04em"
  mono:
    fontFamily: JetBrains Mono
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.6
  mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
components:
  button-primary:
    backgroundColor: "{colors.accent-purple}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    typography: "{typography.body-md}"
  button-primary-hover:
    backgroundColor: "#5048e0"
    textColor: "#ffffff"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    border: "1px solid {colors.border-default}"
  button-ghost-hover:
    backgroundColor: "rgba(255,255,255,0.04)"
  card:
    backgroundColor: "{colors.bg-card}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
    border: "1px solid {colors.border-default}"
  card-elevated:
    backgroundColor: "{colors.bg-elevated}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
    border: "1px solid {colors.border-default}"
    shadow: "{colors.shadow-blue} 0px 8px 32px -8px"
  stat-number:
    textColor: "gradient({colors.gradient-start}, {colors.gradient-end})"
    typography: "{typography.display-stat}"
  badge:
    backgroundColor: "rgba(99,91,255,0.15)"
    textColor: "{colors.accent-purple}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
    typography: "{typography.label}"
  navbar:
    backgroundColor: "rgba(10,10,10,0.8)"
    backdropFilter: "blur(12px)"
    border: "1px solid {colors.border-subtle}"
    height: "64px"
---

## Overview

GitWrapped is a dark-mode-native web app that generates a "Year in Review" for developers based on their GitHub activity. The design blends three distinct philosophies:

- **Stripe's gradient luxury** — purple-to-cyan gradients for hero moments and stat highlights, multi-layer blue-tinted shadows for depth
- **Linear's precision darkness** — near-black canvas where content emerges through luminance gradations, semi-transparent borders, Inter at weight 510+
- **Vercel's geometric compression** — aggressive negative letter-spacing on display text, shadow-as-border technique, three-weight simplicity

The result feels like opening a developer's personal analytics cockpit — dark, precise, data-rich, but with moments of color and personality that make the numbers feel human.

## Colors

### Background Surfaces (Luminance Stacking)

| Token | Hex | Use |
|-------|-----|-----|
| `bg-deep` | `#0a0a0a` | Page background, deepest canvas |
| `bg-surface` | `#111111` | Panel backgrounds, sidebars |
| `bg-elevated` | `#1a1a1a` | Cards, elevated containers |
| `bg-card` | `#161616` | Stat cards, content blocks |

Surface hierarchy follows Linear's luminance stacking: deeper = darker, elevated = slightly lighter. Each step is ~0.05 white opacity apart.

### Accent Colors

- **Purple (`#635bff`)**: Primary brand. CTAs, active states, gradient start. Borrowed from Stripe's signature purple, adjusted slightly warmer for dark backgrounds.
- **Cyan (`#00d4ff`)**: Secondary accent. Gradient end, highlights, interactive feedback. Adds developer-tool energy.
- **Red (`#ff6b6b`)**: Error states, destructive actions, "hot" stats (streaks, high activity).
- **Green (`#27a644`)**: Success states, merged PRs, positive metrics.

### Gradients

- **Primary**: `linear-gradient(135deg, #635bff, #00d4ff)` — hero text, stat numbers, CTA buttons
- **Subtle**: `linear-gradient(135deg, rgba(99,91,255,0.1), rgba(0,212,255,0.1))` — card backgrounds, hover states
- **Slide Backgrounds**: Each slide gets a unique radial gradient from its accent color at 5% opacity

### Text

- **Primary (`#f7f8f8)`**: Not pure white. Linear's approach — prevents eye strain on dark backgrounds.
- **Secondary (`#a0a0a0)`**: Descriptions, body copy, metadata.
- **Muted (`#62666d)`**: Timestamps, disabled states, least-emphasized content.

### Borders

- **Subtle (`rgba(255,255,255,0.05)`)**: Default for containers, dividers. Whisper-thin.
- **Default (`rgba(255,255,255,0.08)`)**: Cards, inputs, interactive elements.
- **Accent (`rgba(99,91,255,0.3)`)**: Active/selected states, focus indicators.

## Typography

**Inter** for everything. **JetBrains Mono** for code and technical labels.

### Display Text (Hero, Stat Numbers)

At 64px (4rem), Inter runs at weight 700 with -0.04em letter-spacing. This is more assertive than Linear's 510 or Stripe's 300 — appropriate for a "wrapped" experience where stats need to hit hard. The gradient text treatment (`bg-gradient-to-r from-purple to-cyan`) on stat numbers is the signature visual.

### Body Text

Weight 400, standard line-height. Secondary text uses `#a0a0a0` — warm gray, not blue-gray.

### Labels & Caps

Weight 500, 12px, 0.04em letter-spacing, uppercase. Used for section labels, slide indicators, badge text.

### Mono

JetBrains Mono at 14px for code references, repo names, language labels.

## Layout

### Spacing

8px base grid. Component padding: 16-24px. Section gaps: 48-96px. The spacing is generous — this is a presentation experience, not a data-dense dashboard.

### Container

Max-width: 1200px for landing/dashboard. Full-width for wrapped slides (immersive experience).

### Slide Layout

Each stat slide fills the viewport (100dvh). Content centered vertically and horizontally. Horizontal scroll-snap for navigation between slides.

## Shapes

- **4px (sm)**: Inline badges, small interactive elements
- **8px (md)**: Buttons, inputs, small cards
- **12px (lg)**: Cards, containers, panels
- **16px (xl)**: Featured cards, hero elements
- **9999px (full)**: Pills, avatars, status badges

Conservative rounding — closer to Stripe/Linear than Material Design. Nothing excessively rounded.

## Components

### `button-primary`

Purple gradient background, white text, 8px radius. The only high-emphasis action per screen. Hover darkens to `#5048e0`. On the landing page, this is "Connect GitHub". On the dashboard, "Generate My Wrapped".

### `button-ghost`

Transparent with semi-transparent white border. Secondary actions: "Learn More", "Share", "Download". Hover adds subtle white fill.

### `card`

Dark surface (`#161616`) with subtle border. No shadow by default — depth comes from luminance stacking. The `card-elevated` variant adds a blue-tinted shadow for featured moments (selected year, active slide).

### `stat-number`

The hero element. 64px Inter bold with gradient text fill. This is what makes GitWrapped feel premium — the numbers are the stars, and they glow.

### `badge`

Purple-tinted pill for labels like "Top 5%", "Night Owl", "Merged 38 PRs". Small, punchy, colorful.

### `navbar`

Frosted glass effect (`backdrop-filter: blur(12px)`) over the deep black background. Logo left, auth right. Thin bottom border at 5% white opacity.

## Do's and Don'ts

### Do

- Use `#0a0a0a` as the base, not `#000000` — the slight warmth matters
- Use `#f7f8f8` for primary text, not `#ffffff` — prevents eye strain
- Apply gradient text to stat numbers — this is the brand signature
- Use semi-transparent white borders (`rgba(255,255,255,0.08)`) not solid borders
- Keep shadow layers blue-tinted (`rgba(99,91,255,0.15)`) for brand consistency
- Use Inter weight 700 for display, 500 for labels, 400 for body
- Enable `font-feature-settings: "cv01", "ss03"` on Inter for geometric alternates

### Don't

- Don't use pure black (`#000000`) or pure white (`#ffffff`) — always use the off-tones
- Don't use solid colored backgrounds for buttons — use the gradient for primary, transparent for ghost
- Don't exceed 12px border-radius on cards — keep it geometric
- Don't use weight 300 for headlines — this isn't Stripe's whisper-weight aesthetic; GitWrapped is bold
- Don't add warm accent colors (orange, yellow) — palette is purple-cyan-red-green only
- Don't use traditional CSS borders — use border-color on the element or shadow-as-border
- Don't stack more than 2 shadow layers — keep depth subtle

## Accessibility

- All text meets WCAG AA contrast on dark backgrounds
- Focus rings use `rgba(99,91,255,0.5)` at 2px width
- Keyboard navigation for slides (arrow keys)
- Screen reader labels on all interactive elements
- Reduced motion: disable slide transitions and number animations via `prefers-reduced-motion`
