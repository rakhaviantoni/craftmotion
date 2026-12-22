<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/cover.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/cover-light.svg">
    <img src="assets/cover.svg" alt="craftmotion" width="100%" />
  </picture>
</p>

<div align="center">

# Motion &amp; Layout Craft for AI Coding Agents

<code>npx skills add rakhaviantoni/craftmotion</code>

[Playground](https://rakhaviantoni.github.io/craftmotion/) · [Install](#install) · [Before &amp; After](#before-and-after) · [Patterns](#pattern-catalog) · [Delivery Gate](#delivery-gate) · [FAQ](#faq)

[![skills.sh](https://skills.sh/b/rakhaviantoni/craftmotion?style=flat-square)](https://skills.sh/rakhaviantoni/craftmotion)
[![MIT license](https://img.shields.io/badge/license-MIT-c45d3c?style=flat-square)](LICENSE)
[![Agents](https://img.shields.io/badge/agents-Antigravity%20%7C%20Claude%20%7C%20Cursor%20%7C%20Codex-171614?style=flat-square)](#install)

</div>

---

**craftmotion** gives AI coding agents the engineering and taste required to build interfaces that actually feel crafted when you hover, scroll, resize, or open an overlay. It pairs **3-tier rule gates** with **70+ named interaction patterns**, custom easing curves, copy-paste GPU-composited CSS and React primitives, real broken-vs-fixed snippets, and a mandatory `PASS / FAIL` delivery report. Copy `DESIGN.example.md` into your repo as `DESIGN.md` to supply your own brand direction.

## Before and after

Most generated UI looks acceptable in a static screenshot and falls apart the moment a user interacts with it.

| Area | Before (default output) | After (with `craftmotion`) |
|---|---|---|
| **Transitions** | `transition: all 0.3s ease` animating width, height, and padding | GPU-composited `transform`, `opacity`, and `clip-path` with custom `--ease-out`, `--ease-in-out`, and `--ease-drawer` curves |
| **Modals & palettes** | `position: fixed` trapped inside a sticky `backdrop-filter` header | Portaled directly to `document.body` via `BodyPortal` with `Escape` and backdrop dismissal |
| **Table dropdowns** | `position: absolute` menu clipped by `overflow-x-auto` wrapper | Viewport-aware portaled menu that auto-flips upward near the bottom edge |
| **Sticky layouts** | `transform` on a page wrapper silently breaks `position: sticky` | Opacity-only / clip-path route transitions with zero transformed ancestors |
| **Accordions** | JS height measurement or `max-height: 500px` lag | Pure CSS Grid `grid-template-rows: 0fr -> 1fr` expansion |
| **Destructive actions** | `window.confirm('Delete?')` or unconfirmed link revocations | Accessible `role="alertdialog"` confirmation modal with consequence copy and busy state |
| **Visuals & copy** | Generic gradients, eyebrow pills, fake `10,000+` stats, em-dashes | Neutral surfaces, hairline borders, one intentional accent, honest data, plain labels |

<details>
<summary>Inspect broken vs. fixed code snippets</summary>

### 1. Clipped transitions vs. GPU-composited curves

| Before | After |
|---|---|
| `transition: all 0.3s ease;` | `transition: transform 220ms cubic-bezier(0.23, 1, 0.32, 1), opacity 180ms cubic-bezier(0.23, 1, 0.32, 1);` |

### 2. Sticky header containing-block trap

| Before | After |
|---|---|
| `<header className="sticky backdrop-blur-md"><Dialog /></header>` | Render `<Dialog />` inside `createPortal(..., document.body)` |

### 3. Pure CSS Grid accordion

| Before | After |
|---|---|
| `<div style={{ maxHeight: open ? '500px' : '0px' }}>` | `.fold-content { display: grid; grid-template-rows: 0fr; }` toggling to `1fr` |

Full production snippets live in [skills/craftmotion/references/anti-patterns.md](skills/craftmotion/references/anti-patterns.md).

</details>

## Install

### skills.sh (recommended)

```bash
npx skills add rakhaviantoni/craftmotion
```

### Antigravity

```bash
git clone https://github.com/rakhaviantoni/craftmotion.git
cp -R craftmotion/skills/craftmotion ~/.gemini/config/skills/
```

### Claude Code / Cursor / Codex / Gemini CLI

Use the `skills.sh` installer above, or copy `skills/craftmotion/` into your agent's project skills folder.

### Single file (paste into any chat)

```bash
curl -o craftmotion.md https://raw.githubusercontent.com/rakhaviantoni/craftmotion/main/skills/craftmotion/SKILL.md
```

## Contents

| File | Covers | Pick it for |
|---|---|---|
| [SKILL.md](skills/craftmotion/SKILL.md) | 3-tier rule gates (*Hard*, *Purpose*, *Quality*), 11-category pattern catalog, mandatory `PASS / FAIL` delivery gate | Every UI, landing page, or motion task |
| [references/motion.css](skills/craftmotion/references/motion.css) | Keyframes, easing tokens, rollover buttons, arrow shifts, CSS Grid `0fr -> 1fr` accordions, scroll reveals, image zoom/swap, hover underlines, marquees, reduced-motion fallbacks | Drop-in stylesheet |
| [references/primitives.tsx](skills/craftmotion/references/primitives.tsx) | `useScrollReveal`, `ScrollReveal`, `BodyPortal`, `SegmentedSwitch` | React and TypeScript projects |
| [references/anti-patterns.md](skills/craftmotion/references/anti-patterns.md) | Concrete broken-vs-fixed snippets from production SaaS builds | Auditing and debugging UI jank or clipping |
| [references/DESIGN.example.md](skills/craftmotion/references/DESIGN.example.md) | Minimal brand-direction starter template | Defining your own typography, color, and motion picks |

## Pattern catalog

11 curated categories inside [SKILL.md](skills/craftmotion/SKILL.md):

1. **Page transitions** (Fade Entry, Clip Reveal, Color Stack, Diagonal Clip Reveal, Logo Cover, Bending Images, Blue Scribble)
2. **Navigations** (Minimal Top Morph, Right-Side Mobile Drawer, Bottom Morphling, Layered Drawer, Page Drop)
3. **Hero sections** (Bold Typography Reveal, Expanding Hero Reveal, Minimal Hero Reveal, Shrinking Hero)
4. **Buttons & controls** (Rollover + Arrow Shift, Editorial Link Sweep, Portaled Select Dropdown, Segmented Switch, Side Swap, Liquid Arrow)
5. **Features & services** (Folding Rows `0fr -> 1fr`, Hover List, Stacking Cards, Playing Cards, Notepad Cards)
6. **How it works** (Sticky List, Stacking Cards, Dial, Spotlight, Staircase, Tilted Cards)
7. **Scroll animations** (Up / Clip / Diagonal Scroll Reveal, Expanding Card, Media Scale, Parallax Hero, Pinned Carousel)
8. **Image sections** (Flexible Image Trio, Zoom Reveal, Floating Gallery, Exploding Grid, Edge to Edge)
9. **Comparisons & proof** (Two-in-One Comparison Panel, Clip Reveal, Masked Panels, Logo Switcher, Diagonal Slider)
10. **Preloaders** (*Purpose Gate: media-heavy sites only* — Sliced Letters + Curtain Lift, Gradient Sweep, Blurred Clip)
11. **Footers** (Stretching Letters Footer, Background Reveal, Frosted Glass, Parallax, Staircase)

## Usage modes

- **During:** Apply the 3-tier gates while building, pick one signature motion pattern per section, and close with the Delivery Gate report.
- **After:** Audit an existing interface, report every `FAIL` item with file and line references, apply approved fixes, and re-run the Delivery Gate.

## Delivery Gate

Before finishing any UI or motion task, the agent must report:

| Gate | Status | Notes |
|---|---|---|
| GPU-only motion (no `transition: all`) | PASS / FAIL | |
| `prefers-reduced-motion` handled | PASS / FAIL | |
| Sticky safe & overlays/dropdowns portaled | PASS / FAIL | |
| Light + dark mode contrast & mobile layout | PASS / FAIL | |
| Custom confirm dialogs on destructive actions | PASS / FAIL | |
| No fake stats, slop gradients, or eyebrow clutter | PASS / FAIL | |
| Clean copy (no em-dashes or middle-dots) | PASS / FAIL | |

## FAQ

**Does it force specific colors or fonts?**
No. Bring your own brand direction in `DESIGN.md` using [DESIGN.example.md](skills/craftmotion/references/DESIGN.example.md).

**Does it work without React?**
Yes. `SKILL.md`, `references/motion.css`, and `references/anti-patterns.md` are pure CSS and framework-agnostic. `references/primitives.tsx` is optional for React/TypeScript apps.

**Why focus on motion and interaction engineering?**
Static layout rules prevent obvious clutter, but real product quality lives in transitions, easing curves, overlay physics, sticky behavior, and tactile controls.

## Contributing

Found a new motion failure mode, a cleaner CSS primitive, or a pattern missing from the catalog? Open an [issue](https://github.com/rakhaviantoni/craftmotion/issues) or submit a pull request.

<hr>

<p align="center"><em>“Restraint clears the noise.<br>
Crafted motion makes software feel intentionally built.”</em></p>

<hr>

## License

MIT: [LICENSE](LICENSE)
