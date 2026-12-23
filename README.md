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

[Live Playground](https://craftmotion.rakhaviantoni.com/) / [SaaS Pro](https://craftmotion.rakhaviantoni.com/saas-pro) / [Agensi](https://www.agensi.io/r/RAKHAVIANTONI?to=/skills/web-motion-and-anti-slop-ui-craft&utm_source=github) / [Install](#install) / [Before &amp; After](#before-and-after) / [Patterns](#pattern-catalog) / [Delivery Gate](#delivery-gate) / [FAQ](#faq)

[![skills.sh](https://img.shields.io/badge/skills.sh-craftmotion-ff5941?style=flat-square)](https://www.skills.sh/rakhaviantoni/craftmotion)
[![Agensi](https://img.shields.io/badge/Agensi-live-10b981?style=flat-square)](https://www.agensi.io/r/RAKHAVIANTONI?to=/skills/web-motion-and-anti-slop-ui-craft&utm_source=github)
[![MIT license](https://img.shields.io/badge/license-MIT-c45d3c?style=flat-square)](LICENSE)
[![Agents](https://img.shields.io/badge/agents-Antigravity%20%7C%20Claude%20%7C%20Cursor%20%7C%20Codex%20%7C%20Gemini%20%7C%20OpenCode-171614?style=flat-square)](#install)

</div>

---

**craftmotion** gives AI coding agents the engineering and taste required to build interfaces that actually feel crafted when you hover, scroll, resize, drag, or open an overlay. It pairs **3-tier rule gates** with **70+ named interaction patterns**, custom easing curves, copy-paste GPU-composited CSS and React primitives, **11 real broken-vs-fixed production anti-patterns**, and a mandatory `PASS / FAIL` delivery report. Copy `DESIGN.example.md` into your repo as `DESIGN.md` to supply your own brand direction.

## All-in-one skill coverage

One install (`npx skills add rakhaviantoni/craftmotion`) equips your AI coding agent across six frontend craft disciplines instead of juggling separate skills:

| Pillar | What `craftmotion` enforces |
|---|---|
| **Motion & Physics** | GPU-only `transform`/`opacity`/`clip-path`, custom easing curves, lerped zero-rerender scroll refs |
| **UI & Layout** | Hairline neutral surfaces, descender-safe reveals, pixel-exact `ResizeObserver` SVG connectors, portaled overlays |
| **Mobile & Responsive** | Fluid reflow, right-side mobile drawer, `0fr -> 1fr` accordions, zero horizontal overflow |
| **Human & Accessibility** | Keyboard dismissal (`Escape`, arrows), focus rings, `prefers-reduced-motion`, light/dark contrast |
| **Copywriting** | Honest data, plain concise labels, zero em-dashes, zero middle-dots, zero internal vendor jargon |
| **Code Hygiene** | Tailwind v4 `@layer components` discipline, zero `transition: all`, immediate shell state sync |

## Interactive reference site

Want to test the primitives before installing? Open [craftmotion.rakhaviantoni.com](https://craftmotion.rakhaviantoni.com/) to inspect draggable before/after comparisons, easing curves, live `DESIGN.md` font/layout previews, and the interactive delivery checklist.

## Before and after

| Area | Before (default output) | After (with `craftmotion`) |
|---|---|---|
| **Transitions** | `transition: all 0.3s ease` animating layout properties | GPU-composited `transform`, `opacity`, and `clip-path` with `--ease-out`, `--ease-in-out`, and `--ease-drawer` |
| **Modals & menus** | `position: fixed` trapped inside a sticky `backdrop-filter` header | Portaled directly to `document.body` with `Escape`, click-outside, and scroll dismissal |
| **Table dropdowns** | `position: absolute` menu clipped by `overflow-x-auto` | Viewport-aware portaled menu that auto-flips near viewport edges |
| **Sticky layouts** | `transform` on a page wrapper silently breaks `position: sticky` | Opacity-only / clip-path route transitions with zero transformed ancestors |
| **Masked reveals** | Bare `overflow: hidden` slicing `g`, `j`, `p`, `q`, `y` descenders | `pb-[0.14em] -mb-[0.14em]` clearance with breathable line-height |
| **Segmented switches** | Sliding thumb inside CSS Grid pushing buttons onto two rows | `position: absolute` thumb behind `relative z-10` buttons |
| **Tailwind v4 cascade** | Unlayered `.font-display` overriding `tracking-*` utilities | Custom helper classes wrapped inside `@layer components` |
| **Destructive actions** | `window.confirm('Delete?')` | Accessible `role="alertdialog"` modal with consequence copy |
| **Visuals & copy** | Generic neon gradients, eyebrow pills, fake stats, em-dashes | Neutral surfaces, hairline borders, one signature accent, honest data, plain labels |

Full production snippets live in [skills/craftmotion/references/anti-patterns.md](skills/craftmotion/references/anti-patterns.md).

## Install

<p align="center">
  <img src="assets/agents/claude.svg" width="18" height="18" align="absmiddle" alt="Claude Code" />&nbsp;Claude Code &nbsp;&nbsp;
  <img src="assets/agents/codex.svg" width="18" height="18" align="absmiddle" alt="Codex" />&nbsp;Codex &nbsp;&nbsp;
  <img src="assets/agents/cursor.svg" width="18" height="18" align="absmiddle" alt="Cursor" />&nbsp;Cursor &nbsp;&nbsp;
  <img src="assets/agents/gemini-cli.svg" width="18" height="18" align="absmiddle" alt="Gemini CLI" />&nbsp;Gemini CLI &nbsp;&nbsp;
  <img src="assets/agents/antigravity.svg" width="18" height="18" align="absmiddle" alt="Antigravity" />&nbsp;Antigravity &nbsp;&nbsp;
  <img src="assets/agents/opencode.svg" width="18" height="18" align="absmiddle" alt="OpenCode" />&nbsp;OpenCode
</p>

### skills.sh (recommended)

```bash
npx skills add rakhaviantoni/craftmotion
```

### Agensi

Install or load directly via Agensi (`web-motion-and-anti-slop-ui-craft`):
- [Web Motion and Anti-Slop UI Craft (Free)](https://www.agensi.io/r/RAKHAVIANTONI?to=/skills/web-motion-and-anti-slop-ui-craft&utm_source=github)
- [SaaS Landing, Pricing and Responsive UI Kit](https://www.agensi.io/r/RAKHAVIANTONI?to=/skills/saas-landing-pricing-and-responsive-ui-kit&utm_source=github) ([interactive preview](https://craftmotion.rakhaviantoni.com/saas-pro))
- [Technical SEO, GEO and AI Search Fix Kit](https://www.agensi.io/r/RAKHAVIANTONI?to=/skills/technical-seo-geo-and-ai-search-fix-kit&utm_source=github)

### By Agent

```bash
npx skills add rakhaviantoni/craftmotion -a claude-code
npx skills add rakhaviantoni/craftmotion -a codex
npx skills add rakhaviantoni/craftmotion -a cursor
npx skills add rakhaviantoni/craftmotion -a gemini-cli
npx skills add rakhaviantoni/craftmotion -a opencode
```

### Antigravity

```bash
git clone https://github.com/rakhaviantoni/craftmotion.git
cp -R craftmotion/skills/craftmotion ~/.gemini/config/skills/
```

### Single file (paste into any chat)

```bash
curl -o craftmotion.md https://raw.githubusercontent.com/rakhaviantoni/craftmotion/main/skills/craftmotion/SKILL.md
```

## Contents

| File | Covers | Pick it for |
|---|---|---|
| [SKILL.md](skills/craftmotion/SKILL.md) | 3-tier rule gates (*Hard*, *Purpose*, *Quality*), 11-category pattern catalog, mandatory `PASS / FAIL` delivery gate | Every UI, landing page, or motion task |
| [references/motion.css](skills/craftmotion/references/motion.css) | Keyframes, easing tokens, rollover buttons, arrow shifts, CSS Grid `0fr -> 1fr` accordions, scroll reveals, image zoom/swap, hover underlines, reduced-motion fallbacks | Drop-in stylesheet |
| [references/primitives.tsx](skills/craftmotion/references/primitives.tsx) | `useScrollReveal`, `ScrollReveal`, `BodyPortal`, `SegmentedSwitch` | React and TypeScript projects |
| [references/anti-patterns.md](skills/craftmotion/references/anti-patterns.md) | 11 concrete broken-vs-fixed snippets from production SaaS builds | Auditing and debugging UI jank, clipping, or layout bugs |
| [references/DESIGN.example.md](skills/craftmotion/references/DESIGN.example.md) | Minimal brand-direction starter template | Defining your own typography, color, and motion picks |

## Pattern catalog

11 curated non-slop categories inside [SKILL.md](skills/craftmotion/SKILL.md):

1. **Page transitions** (Fade Entry, Clip Reveal, Curtain Lift, Color Stack, Diagonal Clip Reveal, Logo Cover)
2. **Navigations** (Minimal Top Morph, Portaled Dropdowns, Right-Side Mobile Drawer, Command Palette `Cmd+K`, Layered Drawer, Page Drop)
3. **Hero sections** (Bold Typography Reveal, Expanding Media Frame, Minimal Hero Reveal, Shrinking Hero, Masked Hover List, 3D Tilt Media Card)
4. **Buttons & controls** (Rollover + Arrow Shift, Editorial Link Sweep, Portaled Select Dropdown, Segmented Pill Switch, Tactile Press Scale, Toast Stack)
5. **Features & services** (Folding Rows `0fr -> 1fr`, Hover List, Stacking Cards, Playing Cards, Notepad Cards)
6. **How it works** (Sticky Narrative List, Stacking Cards, Dial, Spotlight, Staircase, Tilted Cards)
7. **Scroll animations** (Up / Clip / Diagonal Scroll Reveal, Expanding / Contracting Frame, Section-Over-Section Sticky Stack, Curling Scroll Stroke Path, Reading Progress Rail, Staggered List Entry)
8. **Image sections** (Flexible Image Trio, Zoom Reveal, Floating Gallery, Exploding Grid, Edge to Edge)
9. **Comparisons & proof** (Draggable Split Curtain, Two-in-One Comparison Panel, Clip Reveal, Masked Panels, Diagonal Slider)
10. **Preloaders** (*Purpose Gate: media-heavy sites only*: Curtain Lift Preloader, Sliced Letters, Gradient Sweep)
11. **Footers** (Interactive Wordmark Footer, Background Reveal, Frosted Glass, Parallax, Staircase)

## Delivery Gate

Before finishing any UI or motion task, the agent must report:

| Gate | Status | Notes |
|---|---|---|
| GPU-only motion (no `transition: all`) | PASS / FAIL | |
| `prefers-reduced-motion` handled | PASS / FAIL | |
| Sticky safe & overlays/dropdowns portaled | PASS / FAIL | |
| Light + dark mode contrast & mobile layout | PASS / FAIL | |
| Custom confirm dialogs on destructive actions | PASS / FAIL | |
| No clipped descenders or colliding badges | PASS / FAIL | |
| Segmented thumbs positioned outside grid flow | PASS / FAIL | |
| No fake stats, slop gradients, or eyebrow clutter | PASS / FAIL | |
| Clean copy (no em-dashes, middle-dots, `->`, or internal jargon) | PASS / FAIL | |
| Pixel-exact SVG connectors (`ResizeObserver`, no squished circles) | PASS / FAIL | |
| Immediate shell state sync on settings save | PASS / FAIL | |

## FAQ

**Does it force specific colors or fonts?**
No. Bring your own brand direction in `DESIGN.md` using [DESIGN.example.md](skills/craftmotion/references/DESIGN.example.md).

**Does it work without React?**
Yes. `SKILL.md`, `references/motion.css`, and `references/anti-patterns.md` are pure CSS and framework-agnostic. `references/primitives.tsx` is optional for React/TypeScript apps.

**Why focus on motion and interaction engineering?**
Static layout rules prevent obvious clutter, but real product quality lives in transitions, easing curves, overlay physics, sticky behavior, descender clearance, and tactile controls.

## Contributing

Found a new motion failure mode, a cleaner CSS primitive, or a pattern missing from the catalog? Open an [issue](https://github.com/rakhaviantoni/craftmotion/issues) or submit a pull request.

<hr>

<p align="center"><em>"Restraint clears the noise.<br>
Crafted motion makes software feel intentionally built."</em></p>

<hr>

## License

MIT: [LICENSE](LICENSE)
