# CLAUDE.md — Kola Noir Project Context

## Project Overview
**Kola Noir** is a luxury scroll-animation website for a small-batch craft cola.
- Stack: Next.js 14 (App Router, TypeScript), Tailwind CSS, HTML5 Canvas API
- No Three.js. No GSAP. Canvas only.
- Fonts: Cormorant Garamond (headings) + Inter (body) from Google Fonts
- Deploy target: Vercel

---

## Brand Identity
| Key         | Value                                                                          |
| Name        | Kola Noir                                                                      |
| Tagline     | Darkness, Bottled.                                                             |
| Sub-tagline | Slow-brewed kola nut. Real spice. Nothing synthetic.                           |
| Aesthetic   | Aesop meets Fentimans meets Apple.com — dark, warm, botanical                  |
| Feel        | Nocturnal, botanical, obsessive. Like a craft cola brewed after midnight.      |

---

## Color System
--bg-deep:       #0A0503;   /* near-black warm cola brown — main background */
--bg-section:    #140A05;   /* deep cola brown — section background */
--bg-card:       #1E0F08;   /* card background */
--caramel:       #C57B2C;   /* caramel amber — primary accent */
--caramel-light: #E6A65C;   /* soft caramel — glows and highlights */
--spice:         #8B2500;   /* burnt spice red — sparing secondary accent */
--cream:         #F5EBDD;   /* warm cream — primary text */
--cream-muted:   #C2A88A;   /* warm taupe — secondary text */

--gradient-hero: linear-gradient(180deg, #0A0503 0%, #1A0D06 50%, #0A0503 100%);
--gradient-gold: linear-gradient(135deg, #C57B2C 0%, #E6A65C 50%, #C57B2C 100%);
--gradient-text: linear-gradient(135deg, #F5EBDD 0%, #C57B2C 40%, #E6A65C 100%);

---

## Typography System
### Google Fonts Import (in layout.tsx)
- Cormorant Garamond: weights 300, 400, 500, 600 (include italic variants)
- Inter: weights 300, 400, 500

### Scale (desktop)
| Role    | Size  | Weight | Letter-spacing | Font                      | Notes           |
| Display | 100px | 300    | -2px           | Cormorant Garamond italic | Hero/CTA        |
| H1      | 76px  | 300    | -1.5px         | Cormorant Garamond        |                 |
| H2      | 52px  | 400    | -1px           | Cormorant Garamond        |                 |
| H3      | 32px  | 500    | —              | Cormorant Garamond        |                 |
| Body    | 16px  | 300    | —              | Inter                     | line-height 1.9 |
| Caption | 11px  | 400    | 4px            | Inter                     | UPPERCASE       |
| CTA     | 13px  | 500    | 3px            | Inter                     | UPPERCASE       |

---

## Scroll Animation Architecture
### Source
- Video file: scroll-animation.mp4 in project root (a single ~20s clip that already runs calm → eruption → calm — no merge needed)
- Extract frames: ffmpeg -i scroll-animation.mp4 -vf fps=30 -quality 92 public/frames/frame_%04d.webp
- fps=30 (native rate): 600 real frames, no interpolation/duplication
- Output format: .webp to /public/frames/, with a generated public/frames/manifest.json ({"total": <count>}) so the frame count is always read dynamically rather than hardcoded

### Canvas Setup
- Full viewport, position: sticky, background #0A0503
- Total scroll height: 500vh
- Frame driven by scroll progress (0–1)
- Warm caramel radial glow behind canvas: radial-gradient(rgba(197,123,44,0.06) at center) — matches the warm glow already lit in the footage, gives the cola an emanating warmth

### 3-Act Story
| Act | Scroll % | Scene                                                              |
| 1   | 0–28%    | Sealed cola bottle floats still, ice-cold, condensation, spotlight |
| 2   | 30–68%   | Cap pops → cola erupts → ice, spice and citrus bloom outward        |
| 3   | 72–100%  | Everything reverses → cap reseals → bottle returns to calm          |

---

## Text Overlay Specs
### Section 1 — Small Batch (visible 0%–22%)
- Position: bottom-left, 10% from left, 15% from bottom
- Label: SMALL BATCH — 11px Inter, letter-spacing 4px, color #C57B2C, uppercase
- Headline: "Darkness,\nBottled." — 84px Cormorant Garamond, weight 300, italic, gradient text #F5EBDD → #C57B2C, line-height 1.0
- Subtext: "Slow-brewed kola nut. Real spice." — 16px Inter weight 300, color #C2A88A, margin-top 24px

### Section 2 — Uncapped (visible 30%–55%)
- Position: top-right, 8% from right, 18% from top
- Label: UNCAPPED — same label style
- Headline: "Everything\nAt Once." — 76px Cormorant Garamond, weight 400, color #F5EBDD
- Subtext: "Spice, citrus, cane. Nothing hidden." — same subtext style, color #C2A88A

### Section 3 — Reborn (visible 60%–78%)
- Position: center, perfectly centered horizontally
- Label: MADE TO BE OPENED — centered
- Headline: "Sealed Cold.\nBorn to Pour." — 92px Cormorant Garamond, weight 300, italic, gradient #C57B2C → #E6A65C → #F5EBDD, centered
- Subtext: "Every bottle capped by hand." — centered, color #C2A88A

### Section 4 — CTA (visible 84%–100%)
- Position: perfectly centered
- Headline: "Taste the Dark." — 96px Cormorant Garamond, weight 300, color #F5EBDD, centered
- Subtext: "Brewed in small batches. Ships chilled." — 15px Inter, color #C2A88A, centered
- CTA Button:
    Text: FIND A BOTTLE →
    13px Inter, weight 500, letter-spacing 3px
    Background: linear-gradient(135deg, #C57B2C, #E6A65C)
    Color: #0A0503
    Padding: 18px 52px
    Border-radius: 0px (sharp — craft, not corporate)
    Hover: scale(1.03) with 0.3s ease
    Box-shadow: 0 0 50px rgba(197, 123, 44, 0.4)
- Secondary link below button:
    See the Ingredients — 13px Inter, color #C57B2C, margin-top 20px

---

## Navbar
- Fixed, full width, initially transparent
- After scroll past 100px: background: rgba(10,5,3,0.88), backdrop-filter: blur(20px)
- Left: KOLA NOIR — 13px Inter, weight 500, letter-spacing 5px, color #F5EBDD
- Right links: Origin  Process  Batch — 12px Inter, letter-spacing 2px, color #C2A88A, hover → #C57B2C with 0.3s transition
- Far right pill: ORDER
    Border: 1px solid #C57B2C, color #C57B2C, padding 8px 22px, border-radius 2px
    Hover: background #C57B2C, color #0A0503

---

## Loading Screen
- Background: #0A0503
- Center: KOLA NOIR — 14px Inter, letter-spacing 7px, color #C57B2C
- Below brand: POURING... — 10px Inter, letter-spacing 4px, color #C2A88A
- Progress bar: 200px wide, 1px height
    Track: rgba(255,255,255,0.08)
    Fill: linear-gradient(90deg, #C57B2C, #E6A65C)
- Below bar: percentage counter — 11px Inter, color #C2A88A
- Dismiss: 0.8s opacity fade when frames fully loaded
- Site does not render until 100% of frames are preloaded

---

## Below-Fold Sections
### Origin Section
- Background: #140A05, full bleed
- 3 columns: KOLA NUT / REAL SPICE / CANE SUGAR
    Each: caramel SVG icon, 11px caramel label (letter-spacing 3px), 26px Cormorant Garamond heading, 15px Inter body in #C2A88A
- Column dividers: 1px solid rgba(197,123,44,0.12)

### Process Quote Section
- Background: #0A0503, full bleed
- Centered quote: "Brewed slow. Poured cold.\nNothing synthetic." — 52px Cormorant Garamond italic, color #F5EBDD
- Caramel divider: 60px wide, 1px, centered, color #C57B2C, margin 48px auto

### Tasting Notes Section
- Background: #140A05
- 3 floating flavour cards:
    Card bg: #1E0F08, border: 1px solid rgba(197,123,44,0.15), border-radius 4px, padding 40px
    Each: percentage circle in caramel, flavour name in Cormorant Garamond, tasting notes in Inter
    Labels: 100% — Deep Kola / 80% — Warm Spice / 65% — Bright Citrus
    Hover: border-color rgba(197,123,44,0.5), translateY(-4px) with transition

### Final CTA Section
- Background: linear-gradient(180deg, #140A05, #0A0503)
- Centered "Taste the Dark." heading
- Same caramel CTA button as scroll overlay

---

## Micro-Details (Non-Negotiable)
### Grain Texture Overlay
/* Full page, pointer-events: none, z-index top */
/* SVG feTurbulence filter noise */
opacity: 0.04;
position: fixed;
inset: 0;
pointer-events: none;

### Scroll Progress Bar
- position: fixed, top 0, left 0
- height: 1px, background: linear-gradient(90deg, #C57B2C, #E6A65C)
- Width driven by window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100

### Custom Cursor
- Inner: 8px filled circle, color #C57B2C
- Outer: 28px ring, border: 1px solid #C57B2C, follows with ~100ms lag
- On CTA hover: outer ring scales to 48px

### Warm Canvas Glow
- radial-gradient(rgba(197,123,44,0.06) at center) positioned behind canvas
- Gives the cola a soft warm emanation — mandatory to match the footage lighting

### Page Transition
- Fade in on load: opacity 0 → 1 over 0.7s

---

## Performance Rules
- Preload ALL frames before showing any content
- Use requestAnimationFrame for canvas rendering — never setInterval
- Mobile (< 768px): skip every 2nd frame
- Cache frames in next.config.js: source '/frames/:path*', Cache-Control: public, max-age=31536000, immutable
- All frame images must be .webp

---

## SEO & Metadata (layout.tsx)
title: 'Kola Noir — Darkness, Bottled. Small-Batch Craft Cola.'
description: 'Slow-brewed kola nut. Real spice. Nothing synthetic. Handcrafted small-batch craft cola.'
themeColor: '#0A0503'
openGraph.images: ['/frames/frame_0001.webp']

---

## File Structure Reference
/
├── public/
│   └── frames/               ← .webp frames extracted from video
├── app/
│   ├── layout.tsx             ← fonts, metadata, grain overlay, cursor
│   ├── page.tsx               ← main scroll page
│   └── globals.css            ← CSS variables, base resets
├── components/
│   ├── Navbar.tsx
│   ├── LoadingScreen.tsx
│   ├── ScrollCanvas.tsx       ← Canvas + frame animation + warm glow
│   ├── TextOverlay.tsx        ← Section text with opacity transitions
│   ├── OriginSection.tsx
│   ├── ProcessQuote.tsx
│   ├── TastingNotes.tsx
│   └── FinalCTA.tsx
├── hooks/
│   └── useScrollProgress.ts
├── scroll-animation.mp4
└── next.config.js

---

## Claude Code Behavior Rules
- Never use Three.js, GSAP, Framer Motion, or any animation library — Canvas + CSS only
- Every color must reference the CSS variable system above — no hardcoded hex in components
- Tailwind for layout/spacing only; typography and color styles via CSS variables
- Always build mobile-responsive (frame-skip logic on < 768px)
- Prioritize perceived performance: loading screen → instant canvas → lazy below-fold sections
- The warm canvas glow is mandatory — it matches the lighting already in the footage
- The source video already runs calm → eruption → calm in a single clip; do NOT attempt to loop, trim, or re-time it — extract every frame straight through
- Every section must feel nocturnal, warm, and botanical — check the design philosophy before writing any new component
