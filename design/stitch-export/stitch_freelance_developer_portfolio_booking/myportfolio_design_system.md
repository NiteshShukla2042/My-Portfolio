---
name: "MyPortfolio"
description: "A refined, dark-themed personal portfolio and freelance service booking design system pairing deep charcoal surfaces with warm bronze and muted gold accents."
---

## Overview

MyPortfolio embodies an understated, editorial minimalism tailored for an independent freelance web developer and IT service provider. The visual language balances technical credibility with warmth: deep charcoal surfaces create a calm, distraction-free stage for case studies and service offerings, while warm bronze and muted gold accents guide attention to primary calls to action and availability status without visual noise.

- **Audience:** Founders, small business owners, and product leads seeking reliable web development, maintenance, and technical consultation.
- **Design Style:** Dark Editorial Minimalism — generous whitespace, crisp typographic hierarchy, tonal surface layering, and subtle hairline borders.
- **Do's and Don'ts:**
  - Do use tonal surface shifts (`surface-container-low`, `surface-container`) and subtle 1px `outline-variant` borders to define cards.
  - Do keep layouts spacious with one clear focal point per section.
  - Don't use excessive gradients, neon glows, glassmorphism blurs, or decorative badges.
  - Don't use bright, saturated colors that compete with project imagery or typography.

## Colors

The palette anchors on near-black charcoal (`surface` and `surface-container-*`) to eliminate harsh glare, paired with crisp off-white (`on-surface`) and warm neutral grey (`on-surface-variant`) typography. Warm gold (`primary`) and bronze (`primary-container`) serve as the sole brand accents for primary actions, active states, and key highlights.

```yaml
colors:
  primary: "#EBBF82"
  on-primary: "#442B00"
  primary-container: "#C89F65"
  on-primary-container: "#291800"
  secondary: "#DBC3A6"
  on-secondary: "#3C2E19"
  secondary-container: "#574630"
  on-secondary-container: "#F8DFC0"
  tertiary: "#ACC9F0"
  on-tertiary: "#123252"
  tertiary-container: "#2C4869"
  on-tertiary-container: "#D2E4FF"
  error: "#FFB4AB"
  on-error: "#690005"
  error-container: "#93000A"
  on-error-container: "#FFDAD6"
  success: "#81C995"
  on-success: "#0A3818"
  background: "#131315"
  on-background: "#E4E2E4"
  surface: "#131315"
  surface-dim: "#131315"
  surface-bright: "#39393B"
  surface-container-lowest: "#0E0E10"
  surface-container-low: "#1B1B1D"
  surface-container: "#1F1F21"
  surface-container-high: "#2A2A2C"
  surface-container-highest: "#353437"
  on-surface: "#E4E2E4"
  surface-variant: "#4F453A"
  on-surface-variant: "#D2C4B5"
  outline: "#9B8F81"
  outline-variant: "#4F453A"
  inverse-surface: "#E4E2E4"
  inverse-on-surface: "#303032"
  inverse-primary: "#795825"
  shadow: "#000000"
  scrim: "#000000"
```

## Typography

A refined editorial pairing: **Yrsa** brings measured serif character to display headlines and section titles, **Instrument Sans** delivers clean neo-grotesque legibility for body copy, navigation, and form controls, and **Source Code Pro** handles technology tags, pricing figures, and metadata.

```yaml
typography:
  display-lg:
    fontFamily: "Yrsa"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Yrsa"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Yrsa"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 48px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Yrsa"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Yrsa"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

The layout uses a centered **Max-Width Container** (`max-w-6xl` / 1152px) on desktop with generous horizontal page padding (`24px` mobile, `48px` desktop) and a 12-column responsive CSS Grid. Vertical rhythm follows an 8px base unit, separating major sections with `64px`–`96px` of breathing room while keeping internal card padding compact (`24px`–`32px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layering** and **Low-Contrast Outlines** rather than heavy drop shadows. The base canvas sits on `surface` (`#131315`), cards step up to `surface-container-low` (`#1B1B1D`) with a 1px `outline-variant` (`#4F453A`) border, and interactive hover states shift to `surface-container` (`#1F1F21`) with a subtle `outline` border highlight.

## Shapes

Corners are softly rounded to feel approachable yet structured. Cards and containers use `12px` (`md`) or `16px` (`lg`), interactive buttons and form inputs use `8px` (`DEFAULT`), and status indicators or technology pills use `full` (`9999px`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are restrained and immediate. Hover color shifts and border highlights complete in `150ms` with `ease-out`, while card elevation or drawer reveals take `250ms` with a gentle deceleration curve. No decorative looping animations are used.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Clear, grounded, and confident — never hyperbolic or buzzword-heavy. Copy speaks directly to client outcomes (speed, reliability, maintainability).
- **Capitalisation:** Title Case for navigation items, primary headings, and button labels; Sentence case for descriptions, form labels, and helper text.
- **Button Labels:** Action-oriented verb phrases (`Explore My Work`, `Book a Service`, `Continue to Payment`, `Send Message`).
- **Numbers & Currency:** Service pricing uses Indian Rupees (`INR` / `₹`) formatted with `tabular-nums` (e.g., `₹15,000`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
