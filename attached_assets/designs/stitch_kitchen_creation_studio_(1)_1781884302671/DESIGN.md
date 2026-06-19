---
name: JustCric High-Performance System
colors:
  surface: '#131411'
  surface-dim: '#131411'
  surface-bright: '#3a3936'
  surface-container-lowest: '#0e0e0c'
  surface-container-low: '#1c1c19'
  surface-container: '#20201d'
  surface-container-high: '#2a2a27'
  surface-container-highest: '#353532'
  on-surface: '#e5e2dd'
  on-surface-variant: '#c1c8c4'
  inverse-surface: '#e5e2dd'
  inverse-on-surface: '#31302d'
  outline: '#8b928e'
  outline-variant: '#414845'
  surface-tint: '#a7cfc0'
  primary: '#a7cfc0'
  on-primary: '#0f372c'
  primary-container: '#022c22'
  on-primary-container: '#6e9587'
  inverse-primary: '#406659'
  secondary: '#e9c176'
  on-secondary: '#412d00'
  secondary-container: '#604403'
  on-secondary-container: '#dab36a'
  tertiary: '#c9c6c5'
  on-tertiary: '#313030'
  tertiary-container: '#262626'
  on-tertiary-container: '#8f8d8c'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c2ebdc'
  primary-fixed-dim: '#a7cfc0'
  on-primary-fixed: '#002018'
  on-primary-fixed-variant: '#284e42'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c9c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474646'
  background: '#131411'
  on-background: '#e5e2dd'
  surface-variant: '#353532'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  data-label:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.1em
  stats-number:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: -0.01em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
---

## Brand & Style

The design system embodies the "Gentleman’s Game" through a lens of ultra-premium precision. The aesthetic is inspired by luxury horology and high-end automotive cockpits—where heritage meets cutting-edge performance. 

The visual direction is **Minimalist-Luxury**. It relies on expansive whitespace (or "dark-space"), extreme typographic contrast, and a restrained application of color. Every element must feel intentional and engineered. We avoid unnecessary decoration, favoring structural integrity, subtle 0.5px borders, and high-fidelity monochromatic photography to elevate the stature of the athletes and the statistics of the game.

## Colors

The palette is anchored in a "Midnight Pitch" atmosphere. 
- **Primary (Forest Green):** Used sparingly for key brand moments and success states. It represents the hallowed turf.
- **Secondary (Champagne Gold):** Reserved for high-value accents, premium tiers, and critical call-to-actions. It should feel like metallic inlay.
- **Neutral/Background:** We use a deep charcoal/black (#0a0a0a) for the primary canvas to allow the typography and gold accents to shimmer.
- **Text/Surface:** Off-white (#f8f5f0) is used for primary text to reduce the harshness of pure white on dark backgrounds, maintaining a sophisticated readability.

## Typography

Typography is the primary vehicle for the brand’s "ultra-premium" promise. 

1.  **Serif (Playfair Display):** Used for headlines and editorial storytelling. It evokes the history and prestige of cricket. Use high contrast in weights (Bold for impact, Regular for elegance).
2.  **Sans-Serif (Inter):** Used for body copy and general interface elements. It provides a clean, neutral balance to the expressive serif.
3.  **Technical Sans (Geist):** Used for scoreboards, data grids, and player stats. Its monospaced-adjacent feel mimics the precision of a stopwatch or luxury car speedometer. 

**Note:** All data labels should use uppercase with generous letter spacing to enhance the "instrument cluster" aesthetic.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop to maintain a curated, editorial feel. The 12-column grid uses wide gutters (24px) to allow content to breathe. 

- **Desktop:** 64px outer margins provide a "frame" for the content, similar to a high-end magazine.
- **Mobile:** Margins tighten to 20px, but vertical rhythm remains generous to prevent the UI from feeling cluttered.
- **Rhythm:** All spacing (padding, margins) must be multiples of 8px. Use larger gaps (48px, 64px) between major sections to emphasize the premium "Minimalist" style.

## Elevation & Depth

In this design system, depth is achieved through **Tonal Layering** and **Subtle Outlines** rather than heavy shadows.

- **Surfaces:** Use a 0.5px border in a slightly lighter charcoal (#1a1a1a) or a muted gold (at 20% opacity) to define cards and containers.
- **Shadows:** When necessary for floating elements (like dropdowns), use a single, ultra-diffused "Ambient Shadow" (Black, 40% opacity, 30px blur, 0px offset).
- **Glassmorphism:** Use sparingly for navigation bars. A background blur of 20px with a 10% white overlay creates a "frosted lens" effect that feels expensive and modern.

## Shapes

The shape language is **Soft (0.25rem)**. We avoid aggressive rounds or "pill" shapes for primary containers to maintain a serious, structured tone. 

- **Primary Elements:** 4px (0.25rem) radius for buttons and cards.
- **Large Sections:** 8px (0.5rem) radius for hero sections or main containers.
- **Images:** Always sharp or 4px radius. Monochromatic player portraits should be clipped with clean, architectural lines.

## Components

- **Buttons:** Primary buttons use a solid Champagne Gold background with Black text. Secondary buttons use a 0.5px "Ghost" border in Gold or White. Transitions should be slow (300ms) and graceful.
- **Data Cards:** Scorecards should feature a dark background (#141414) with a top 2px accent border in Forest Green. Use Geist for all numbers to ensure tabular alignment.
- **Inputs:** Minimalist bottom-border-only fields or 0.5px fully enclosed fields. Active state is indicated by a subtle gold glow and a 1px border.
- **Chips:** Used for "Live," "Upcoming," or "Finished" match statuses. They should be rectangular with 2px radius, using high-contrast typography.
- **Lists:** Clean separation using 0.5px dividers. Hover states should use a subtle background shift (from #0a0a0a to #111111) rather than a color change.
- **Imagery:** All player and stadium photography should be treated with a bespoke monochromatic filter, emphasizing shadows and highlights for a dramatic, cinematic effect.