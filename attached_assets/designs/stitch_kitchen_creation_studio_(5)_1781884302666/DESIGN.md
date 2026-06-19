---
name: JustCric
colors:
  surface: '#fbf8ff'
  surface-dim: '#dad9e3'
  surface-bright: '#fbf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f2fd'
  surface-container: '#eeedf7'
  surface-container-high: '#e8e7f1'
  surface-container-highest: '#e3e1ec'
  on-surface: '#1a1b22'
  on-surface-variant: '#404944'
  inverse-surface: '#2f3038'
  inverse-on-surface: '#f1effa'
  outline: '#707974'
  outline-variant: '#bfc9c3'
  surface-tint: '#2b6954'
  primary: '#003527'
  on-primary: '#ffffff'
  primary-container: '#064e3b'
  on-primary-container: '#80bea6'
  inverse-primary: '#95d3ba'
  secondary: '#735c00'
  on-secondary: '#ffffff'
  secondary-container: '#fed65b'
  on-secondary-container: '#745c00'
  tertiary: '#4f1f19'
  on-tertiary: '#ffffff'
  tertiary-container: '#6b342d'
  on-tertiary-container: '#ea9e93'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b0f0d6'
  primary-fixed-dim: '#95d3ba'
  on-primary-fixed: '#002117'
  on-primary-fixed-variant: '#0b513d'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#ffdad5'
  tertiary-fixed-dim: '#ffb4a9'
  on-tertiary-fixed: '#380d08'
  on-tertiary-fixed-variant: '#6e372f'
  background: '#fbf8ff'
  on-background: '#1a1b22'
  surface-variant: '#e3e1ec'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
  data-mono:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '500'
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
  unit: 4px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system embodies the prestige of a luxury sports club, reimagining cricket through a lens of high-end editorial sophistication. It targets an audience that values the "Gentleman’s Game" heritage while demanding modern, professional broadcast-quality data visualization.

The style is **Minimalist / Ultra-Premium**, characterized by an airy, light-filled environment. It prioritizes clarity and whitespace to evoke a sense of calm authority. Visual elements are governed by precision—using hairline borders and restrained accents rather than heavy decorative elements. The emotional response should be one of exclusivity, reliability, and timeless elegance.

## Colors

The palette is anchored in **Porcelain White** and **Pure White** to create a clean, high-contrast canvas. 

- **Deep Emerald (#064E3B):** Used for primary actions, navigation headers, and authoritative UI elements. It represents the "green" of the pitch but in a refined, dark jewel tone.
- **Champagne Gold (#D4AF37):** Reserved for premium signifiers, highlights, and subtle accents such as active states or achievement markers. 
- **Grayscale:** We utilize a range of soft grays for secondary text and hairline borders to maintain a low-clutter visual hierarchy without resorting to harsh blacks.

## Typography

This design system employs a sophisticated typographic pairing to balance editorial flair with technical precision.

- **Headlines:** Playfair Display provides the "prestige" factor. Use for page titles, section headers, and score highlights. Large display sizes should use tight letter-spacing for a modern look.
- **Body & UI:** Hanken Grotesk offers a sharp, contemporary sans-serif feel that ensures data and long-form text remain highly legible.
- **Labels:** Use uppercase Hanken Grotesk with increased tracking for category labels and small metadata to reinforce the organized, professional broadcast aesthetic.

## Layout & Spacing

The layout philosophy follows a **Fixed-Width Grid** on desktop to ensure content feels curated and focused, transitioning to a fluid layout on mobile devices.

- **Margins:** Generous external margins (48px+) on desktop create a "gallery" feel.
- **Guttering:** 24px gutters ensure that data-heavy cricket statistics have enough room to breathe.
- **Rhythm:** Use a 4px baseline grid. Components should favor larger vertical padding to emphasize the "airy" brand direction.
- **Responsive:** On mobile, collapse margins to 16px and utilize a single-column stack for statistics cards, maintaining the Playfair Display headers for brand consistency.

## Elevation & Depth

Depth is achieved through **Tonal Layering** and **Subtle Ambient Shadows** rather than heavy gradients or dark blurs.

- **Surface Levels:** 
  - Level 0: Pure White (#FFFFFF) background.
  - Level 1: Porcelain (#FAFAFA) for card containers or secondary sections.
- **Shadows:** Use extremely soft, low-opacity shadows (e.g., `0px 4px 20px rgba(0,0,0,0.04)`). The goal is for the user to sense the elevation without seeing a distinct "shadow" shape.
- **Outlines:** Use 0.5px or 1px hairlines in soft gray (#E4E4E7) to define boundaries between elements of the same elevation.

## Shapes

The shape language is **Soft (Level 1)**. This ensures the UI feels modern and approachable while maintaining the structural integrity of a professional data platform.

- **Standard Elements:** 0.25rem (4px) corner radius for buttons and input fields.
- **Containers:** 0.5rem (8px) for cards and modals to provide a gentle "frame" for content.
- **Interactive States:** Use subtle roundedness to ensure focus states feel precise and intentional.

## Components

- **Buttons:** Primary buttons use Deep Emerald with white text. Secondary buttons are outlined with a 1px hairline border. Hover states should introduce a very subtle Champagne Gold tint or a slight shift in background depth.
- **Cards:** White background with a 1px porcelain border. Use the Playfair Display for "Match Titles" within the card and Hanken Grotesk for the "Run Rate" or "Score" metrics.
- **Lists:** Clean, borderless lists separated by subtle 0.5px horizontal dividers. Ensure generous vertical padding (16px+) between items.
- **Inputs:** Minimalist text fields with only a bottom border or a very light gray perimeter. Focus states use a thin Champagne Gold accent.
- **Chips/Badges:** Small, uppercase labels with light emerald or champagne backgrounds at 10% opacity to highlight "Live" status or "Player of the Match."
- **Data Tables:** High-precision styling with monospaced-adjacent sans-serif weights. Headers should be in "Label-Caps" style for a technical, broadcast-inspired look.