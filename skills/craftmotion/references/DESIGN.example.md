# DESIGN.md (Starter Template)

Copy this file into your project root and fill in your own brand direction.
`craftmotion` enforces motion engineering and quality guardrails;
this file supplies your intentional aesthetic taste.

## Positioning & Tone
- Product name:
- One-line positioning:
- Voice: (e.g. calm, direct, editorial, no hype, no filler)

## Typography
- Display font: (e.g. Cabinet Grotesk, Clash Display, Bricolage Grotesque)
- Body font: (e.g. Switzer, Satoshi, General Sans, Geist)
- Mono font: (e.g. JetBrains Mono, IBM Plex Mono)

## Color Roles (Light & Dark)
- Background (`--bg`):
- Surface (`--surface`):
- Primary ink (`--ink`):
- Muted ink (`--ink-muted`):
- Hairline border (`--border`):
- Single signature accent (`--accent`): (pick 1 intentional accent, not rainbow gradients)

## Signature Motion Picks (1 per section)
- Page transition: (e.g. Fade Entry)
- Navigation: (e.g. Minimal Top Morph + mobile drawer)
- Hero reveal: (e.g. Bold Typography Reveal + Expanding Card)
- Primary button: (e.g. Rollover + Arrow Shift)
- How it works: (e.g. Sticky List)
- FAQ: (e.g. Folding Rows)
- Footer: (e.g. Stretching Letters Footer)

## Measured CSS Token Block
Paste and adjust directly into your global stylesheet:

```css
:root {
  --bg: #f6f5f1;
  --surface: #ffffff;
  --ink: #0f0f10;
  --ink-muted: #585753;
  --border: rgba(15, 15, 16, 0.1);
  --accent: #e04a33;
  --radius-card: 16px;
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
}
```

## Hard Rules for This Repo
- Zero placeholder metrics or fake customer quotes
- Zero `transition: all`
- Respect light/dark parity and `prefers-reduced-motion`
