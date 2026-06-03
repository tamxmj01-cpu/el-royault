# Design Brief — Midnight Vault

**Tone**: Brutalist minimalism meets premium luxury. High contrast, intentional negative space, sharp visual hierarchy.

**Purpose & Context**: Premium Gen Z streetwear eCommerce. Auction-quality visual presentation, not discount vibes. Every pixel earns its place.

**Differentiation**: Navy blue category labels & CTAs create powerful visual anchors. Geometric display font (General Sans) for product headlines. Smooth hover scales (1.05x) without bouncing. Editorial grid layout with breathing room.

## Palette

| Token | OKLCH | Role |
|:------|:------|:-----|
| Background | `0.98 0 0` | Off-white, primary surface |
| Foreground | `0.15 0 0` | Deep charcoal text |
| Primary/Accent | `0.3 0.12 285` | Navy blue category highlights & CTAs |
| Secondary | `0.92 0 0` | Muted backgrounds, elevated zones |
| Border | `0.88 0 0` | Subtle dividers |
| Destructive | `0.55 0.22 25` | Red warnings/deletions |

## Typography

| Layer | Font | Use |
|:------|:-----|:----|
| Display | General Sans (geometric, bold) | Product names, category titles, hero |
| Body | DM Sans (modern clean) | Descriptions, copy, UI labels |
| Mono | Geist Mono | Prices, codes, quantities |

Type scale: 12px (caption) → 14px (body) → 16px (label) → 20px (subhead) → 28px (headline) → 42px (hero).

## Structural Zones

| Zone | Treatment |
|:-----|:-----------|
| Header/Navbar | White bg, navy border-b, sticky, minimal padding |
| Hero | White bg, navy headline, high contrast typography, breathing space |
| Product grid | White cards, minimal shadow (xs only), navy hover state (scale 1.05) |
| Category sections | White bg, navy label badges, subtle dividers |
| Footer | Muted grey bg (`0.92 0 0`), navy-link CTA |

## Shape Language

- **Border radius**: 0.5rem (cards, inputs, buttons)
- **Spacing**: 8px grid (tight, intentional)
- **Shadows**: Only xs (0 1px 2px) on cards; elevated hover states use scale not shadow
- **Stroke**: 1px navy borders for category badges

## Motion & Interaction

- **Hover**: Scale 1.05 + color shift to accent (navy)
- **Transition**: 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- **CTA buttons**: Navy bg, white text, hover scale + shadow-xs
- **None**: Bounce, drift, or decorative animations; stay sharp

## Constraints

- Light mode only (premium aesthetic — dark mode dilutes luxury)
- No gradients (solid colors only)
- Max 3 font weights (400, 500, 700)
- Navy accent sparingly; drives intentionality

## Signature Detail

Navy blue category labels on white background become the visual signature. Every interaction scales smoothly without fluff. Premium streetwear doesn't whisper — it states.
