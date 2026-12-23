---
name: craftmotion
description: High-craft, non-AI-slop web motion and layout skill combining 70+ curated interaction patterns, 3-tier anti-slop rule gates, copy-paste GPU-composited CSS/React primitives, broken-vs-fixed production patterns, and a mandatory PASS/FAIL delivery gate. Use when designing or building landing pages, marketing sites, editorial web experiences, interactive UI components, or auditing frontend code for AI slop.
---

# craftmotion

Build and audit marketing pages, product landing pages, portfolios, and interactive UI so they feel intentionally engineered rather than generated from generic SaaS templates.

This skill pairs two halves:
- **Positive craft:** 70+ named motion patterns, custom easing curves, and copy-paste CSS/React primitives.
- **Negative filter:** 3-tier anti-slop gates and a mandatory `PASS / FAIL` delivery report.

> Bring your own brand taste by adding a `DESIGN.md` to your project root (starter: [references/DESIGN.example.md](references/DESIGN.example.md)).

## When to Use (and When Not to Use)
- **Use for:** Landing pages, hero sections, scroll storytelling, navigation headers, buttons, drawers, dropdowns, dialogs, accordions, feature lists, comparison panels, footers, and anti-slop UI audits.
- **Skip for:** Pure backend APIs, database migrations, CLI tools, or high-frequency data-entry tables where extra motion slows operators down.

## All-in-One Coverage
One install covers every core frontend craft pillar without juggling separate skills:

| Pillar | What `craftmotion` enforces |
|---|---|
| **Motion & Physics** | GPU-only `transform`/`opacity`/`clip-path`, custom easing curves, lerped zero-rerender scroll refs |
| **UI & Layout** | Hairline neutral surfaces, descender-safe reveals, in-flow badges, sticky safety, portaled overlays |
| **Mobile & Responsive** | Fluid reflow, right-side mobile drawer, `0fr -> 1fr` accordions, no horizontal overflow |
| **Human & Accessibility** | Keyboard dismissal (`Escape`, arrows), focus rings, `prefers-reduced-motion`, light/dark contrast |
| **Copywriting** | Honest data, plain concise labels, zero em-dashes, zero middle-dots, zero eyebrow filler |
| **Code Hygiene** | Tailwind v4 `@layer components` discipline, zero `transition: all`, absolute segmented thumbs |

---

## 3-Tier Rule Gates

### Tier 1 — Hard Gates (Never Violate)
1. **GPU-composited properties only:** Animate `transform`, `opacity`, and `clip-path`. Never animate `width`, `height`, `top`, `left`, or use `transition: all`.
2. **Reduced motion fallback:** Wrap non-essential motion in `@media (prefers-reduced-motion: reduce)` (included in [references/motion.css](references/motion.css)).
3. **Never break sticky or fixed positioning:**
   - Never apply `transform` or `filter` to route/page wrappers containing `position: sticky` columns.
   - Always portal `position: fixed` modals, drawers, command palettes, and dropdown menus inside scrollable containers to `document.body`.
4. **Honest data & accessibility:**
   - Never fabricate testimonials, logos, or vanity metrics (`10,000+ teams`).
   - Maintain readable contrast in both light and dark modes, clear focus rings, and keyboard dismissal (`Escape`) on every overlay.
5. **Custom confirmations for destructive actions:** Never use browser `window.confirm()` / `alert()` for deletes, disconnects, or revocations.
6. **Descender-safe masked reveals & zero collisions:**
   - Never wrap tight display headings (`line-height < 1.08`) in bare `overflow: hidden` without bottom clearance (`pb-[0.14em] -mb-[0.14em]`) or descenders (`g, j, p, q, y`) clip.
   - Avoid `position: absolute` badges inside compact cards or hero previews where wrapping titles can collide; place them in normal flex flow (`flex flex-col justify-between`).
7. **No Placebo Controls:** Every button, toggle, filter pill, or link must perform its real action. Dead `href="#"` targets or empty `onClick={() => {}}` handlers are an automatic `FAIL`.
8. **Pixel-Exact SVG Connectors & Endpoints:** Multi-node SVG connectors and `<circle>` endpoints must measure DOM rects via `ResizeObserver` + `getBoundingClientRect()` with a 1:1 pixel `viewBox="0 0 ${w} ${h}"`. Never use `preserveAspectRatio="none"` on a normalized `100x100` viewBox when drawing circular dots or node-to-node curves.

### Tier 2 — Purpose Gates (Require an Explicit Reason)
1. **Preloaders:** Use only on media-heavy sites where assets visibly benefit from staged entry; skip on fast B2B apps.
2. **Badges, pills & eyebrow labels:** Omit unless they communicate real live state (e.g. `Active`, `Pro`, `Live`, `Expired`).
3. **Gradients & glassmorphism:** Skip unprompted purple/blue AI gradients and nested frosted cards; use solid neutral surfaces and hairline borders by default.
4. **Icons:** Use one consistent icon library and weight across the app. Never use emojis as UI icons.
5. **No Nested Boxes:** Avoid card-inside-card-inside-card border stacking. Flatten hierarchy with generous spacing and single hairlines instead of triple-nested rounded borders.

### Tier 3 — Quality Locks (Consistency & Taste)
1. **Custom easing curves** (from [references/motion.css](references/motion.css)):
   - Enter/exit & micro-interactions: `cubic-bezier(0.23, 1, 0.32, 1)` (`--ease-out`)
   - Morphing & curtain wipes: `cubic-bezier(0.77, 0, 0.175, 1)` (`--ease-in-out`)
   - Drawers & off-canvas overlays: `cubic-bezier(0.32, 0.72, 0, 1)` (`--ease-drawer`)
2. **Restraint by surface:** Pick **1 signature pattern per section** so motion directs attention instead of competing with itself.
3. **Tactile press states:** Buttons respond on `:active` with `transform: scale(0.97)` (`120ms-160ms`).
4. **Deliberate typography:** Pair contrasting typefaces (e.g. `Cabinet Grotesk` + `Switzer` + `JetBrains Mono`) instead of default `Inter` / `Space Grotesk` / `Plus Jakarta Sans`.
5. **Clean copy & zero internal jargon:** No em-dashes, middle-dot separators, literal `->` arrows (use real icons), buzzword filler, or internal architecture/vendor names (`R2`, `Webhook`, `Hyperdrive`, `Cohort`) in user-facing copy.
6. **Upfront UX gating & non-redundant pricing:** Disable or explain plan/limit restrictions before the user fills out a form, never after they hit submit. On billing/pricing screens, show one canonical option per billing interval for the user's eligibility state (auto-applying eligible discounts rather than duplicating discounted and full-price cards).
7. **Tailwind v4 `@layer components` discipline:** Wrap custom helper classes like `.font-display` or `.font-mono` inside `@layer components` so utility overrides (`tracking-*`, `leading-*`, hover states) keep working.
8. **Show, don't tell:** On showcase or documentation pages, prefer draggable before/after curtains, live interactive mini-previews, real font-loaded mockups, and SVG curve visualizers over text-only cards.
9. **Comment hygiene:** Never leave changelog comments (`// Added dark mode`, `// Fixed bug`, `// NEW:`) or excuse comments (`// Simplified for brevity`) in generated source files.
10. **Immediate shell/mutation state sync:** Settings mutations affecting shell chrome (organization name, theme, plan badge, quota) must update parent shell state directly from the server response rather than waiting for a hard reload.
11. **Right-sized pattern fit:** Match the interaction primitive to the job (`ConfirmDialog` for destructive actions, `MobileSheet` for mobile drawers, `SegmentedSwitch` for mode toggles). Never force a signature motion pattern (like a drag curtain) where it adds friction.

---

## Reference Files (Load Only What You Need)
- **[references/motion.css](references/motion.css)** — GPU-composited tokens, keyframes, rollover buttons, arrow shifts, CSS Grid `0fr -> 1fr` accordions, scroll reveals, image zoom/swap, hover sweep links, marquee tracks, reduced-motion fallbacks.
- **[references/primitives.tsx](references/primitives.tsx)** — Copy-paste React primitives (`useScrollReveal`, `ScrollReveal`, `BodyPortal`, `SegmentedSwitch`).
- **[references/anti-patterns.md](references/anti-patterns.md)** — Real broken-vs-fixed production snippets (`transition: all`, `backdrop-filter` fixed trapping, clipped table dropdowns, sticky/transform breakage, `window.confirm`, slop tells).
- **[references/DESIGN.example.md](references/DESIGN.example.md)** — Minimal starter template for brand direction.

---

## Pattern Catalog & Best-Fit Guide

### 1. Page Transitions
- **Fade Entry (`page-clip-enter`)**: Opacity crossfade without transform so sticky descendants never break (best default for multi-section SaaS).
- **Clip Reveal**: Crisp `clip-path: inset(...)` curtain reveal (minimal product).
- **Bending Images / Blue Scribble / Fade & Sweep / Color Stack / Diagonal Clip Reveal / Logo Cover**.

### 2. Navigations
- **Minimal Top Morph**: Header tightens into a clean translucent bar on scroll (best fit for SaaS marketing).
- **Right-Side Mobile Drawer**: Portaled off-canvas drawer using `--ease-drawer` with `Escape` and backdrop dismissal.
- **Bottom Morphling / Layered / Serif Side / Push-Down Drawer / Diagonal Full Screen / Page Drop Navigation**.

### 3. Hero Sections
- **Bold Typography Reveal (`reveal-mask` + `reveal-line`)**: Masked line-by-line upward reveal (`translateY(105%) -> 0`).
- **Expanding Hero Reveal (`hero-media-reveal`)**: Product frame unfolds from `scale(0.98)` into full width.
- **Minimal Hero Reveal / Shrinking Hero / Animated Logo Reveal / Circular Hero Reveal / Abstract Video Hero**.

### 4. Buttons & Controls
- **Rollover + Arrow Shift (`btn-premium`)**: Stacked label slides vertically while arrow shifts cleanly.
- **Editorial Link Sweep (`editorial-link`)**: Clean at rest, hairline underline sweeps left-to-right on hover.
- **Portaled Select Dropdown & Segmented Switch**: Zero clipping inside scrollable tables; GPU-translated sliding thumb.
- **Arrow Reveal / Side Swap / Bouncy / Fast Forward / Liquid Arrow / Pixel Dissolve / Viewfinder / Dock / Liquid Glass**.

### 5. Services / Features Sections
- **Interactive List / Folding Rows (`fold-content`)**: CSS Grid `0fr -> 1fr` accordion expansion (zero JS height measurement).
- **Hover List**: Clean rows previewing associated visuals on hover (`image-swap-enter`).
- **Stacking Cards / Playing Cards / Shuffle Stack / Notepad Cards**.

### 6. How It Works Sections
- **Sticky List**: Sticky left narrative column paired with scrolling numbered steps on the right.
- **Stacking Cards / Dial / Spotlight / Staircase / Behind the Scenes / Tilted Cards**.

### 7. Scroll Animations
- **Up / Clip / Diagonal Scroll Reveal (`scroll-reveal`)**: `IntersectionObserver`-driven reveal using `transform`, `opacity`, and `clip-path`.
- **Expanding / Contracting Frame**: Scroll-progress `scale()` + `clip-path: inset(...)` driven by a single `requestAnimationFrame` listener.
- **Section-Over-Section Parallax Stack**: Pinned `position: sticky` base section receding subtly in scale/opacity as the next solid rounded section physically glides up over it (never put `transform` or `overflow: hidden` on the parent wrapper).
- **Scroll-Linked SVG Stroke Path**: Standalone vector ribbon animating `stroke-dashoffset` in sync with scroll milestones.
- **Expanding Card / Stepped Transition / Media Scale / Parallax Hero / Pinned Carousel / Flyover / Traveling Photo**.

### 8. Image Sections
- **Image Trio (Flexible Hover Width)**: Three photographs side by side where hovered card smoothly expands.
- **Zoom Reveal (`editorial-image`)**: Subtle `scale(1.035)` inside `overflow: hidden` viewfinder frame.
- **Floating Gallery / Exploding Grid / Edge to Edge / Diagonal Carousel / Photo Orbit**.

### 9. Comparison & Proof Sections
- **Two-in-One Comparison Panel (`panel-item-enter`)**: Interactive segmented switcher comparing before vs after states.
- **Clip Reveal / Masked Panels / Logo Switcher / Diagonal Slider / Stat Cards / Tilted Stack**.

### 10. Preloaders (Purpose Gate: Media-Heavy Only)
- **Sliced Letters + Curtain Lift (`preloader-curtain` + `preloader-char`)**: Brief character rise followed by `clip-path: inset(0 0 100% 0)` lift.
- **Portfolio Zoom / Gradient Sweep / Spinning Cube / Blurred Clip / Hero Drop**.

### 11. Footers
- **Stretching Letters Footer**: Oversized architectural wordmark spanning a dark footer with clean multi-column links above.
- **Background Reveal / Frosted Glass / Parallax / Blurred Logo / Staircase / Hover Image Footer**.

---

## Mandatory Delivery Gate (Scoped)

Match the report size to the task:
- **Full Gate** for new pages, screens, redesigns, and full UI audits.
- **Compact Gate** for bounded edits (one component, tweak, or copy pass): list only the rules the edit touched.

| Gate | Status | Notes |
|---|---|---|
| GPU-only motion (no `transition: all`) | PASS / FAIL | |
| `prefers-reduced-motion` handled | PASS / FAIL | |
| Sticky safe & overlays/dropdowns portaled | PASS / FAIL | |
| Light + dark mode contrast & mobile layout | PASS / FAIL | |
| Custom confirm dialogs on destructive actions | PASS / FAIL | |
| No clipped descenders or colliding badges | PASS / FAIL | |
| Segmented thumbs positioned outside grid flow | PASS / FAIL | |
| No placebo controls or dead `href="#"` links | PASS / FAIL | |
| No triple-nested boxes or changelog/excuse comments | PASS / FAIL | |
| No fake stats, slop gradients, or eyebrow clutter | PASS / FAIL | |
| Clean copy (no em-dashes, middle-dots, `->`, or internal jargon) | PASS / FAIL | |
| Pixel-exact SVG connectors (`ResizeObserver`, no squished circles) | PASS / FAIL | |
| Immediate shell state sync on settings save | PASS / FAIL | |

Fix every `FAIL` before calling the task done.
