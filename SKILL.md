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

### Tier 2 — Purpose Gates (Require an Explicit Reason)
1. **Preloaders:** Use only on media-heavy sites where assets visibly benefit from staged entry; skip on fast B2B apps.
2. **Badges, pills & eyebrow labels:** Omit unless they communicate real live state (e.g. `Active`, `Pro`, `Live`, `Expired`). Never place decorative micro-bars / short colored accent lines above minimal centered headlines, and never put colored left-border accent bars (`border-l-2` / `border-l-4`) on cards or hero panels.
3. **Gradients & glassmorphism:** Skip unprompted purple/blue AI gradients and nested frosted cards; use solid neutral surfaces and hairline borders by default.
4. **Icons:** Use one consistent icon library and weight across the app. Never use emojis as UI icons.
5. **No Nested Boxes:** Avoid card-inside-card-inside-card border stacking. Flatten hierarchy with generous spacing and single hairlines instead of triple-nested rounded borders.
6. **Testable previews & no fake chip rows:** Any motion, scroll, or layout preview must be genuinely interactive (scrubber slider, toggle, or real scroll) rather than a static text label. Never pad hero previews with filler feature chips (`GPU motion`, `Zero slop`, `A11y ready`).

### Tier 3 — Quality Locks (Consistency & Taste)
1. **Custom easing curves** (from [references/motion.css](references/motion.css)):
   - Enter/exit & micro-interactions: `cubic-bezier(0.23, 1, 0.32, 1)` (`--ease-out`)
   - Morphing & curtain wipes: `cubic-bezier(0.77, 0, 0.175, 1)` (`--ease-in-out`)
   - Drawers & off-canvas overlays: `cubic-bezier(0.32, 0.72, 0, 1)` (`--ease-drawer`)
2. **Restraint by surface:** Pick **1 signature pattern per section** so motion directs attention instead of competing with itself.
3. **Tactile press states:** Buttons respond on `:active` with `transform: scale(0.97)` (`120ms-160ms`).
4. **Deliberate typography:** Pair contrasting typefaces (e.g. `Cabinet Grotesk` + `Switzer` + `JetBrains Mono`) instead of default `Inter` / `Space Grotesk` / `Plus Jakarta Sans`.
5. **Clean copy:** No em-dashes, middle-dot separators, buzzword filler, or unnecessary trailing periods on short UI labels.
6. **Upfront UX gating:** Disable or explain plan/limit restrictions before the user fills out a form, never after they hit submit.
7. **Tailwind v4 `@layer components` discipline:** Wrap custom helper classes like `.font-display` or `.font-mono` inside `@layer components` so utility overrides (`tracking-*`, `leading-*`, hover states) keep working.
8. **Show, don't tell:** On showcase or documentation pages, prefer draggable before/after curtains, live interactive mini-previews, real font-loaded mockups, and SVG curve visualizers over text-only cards.
9. **Comment hygiene:** Never leave changelog comments (`// Added dark mode`, `// Fixed bug`, `// NEW:`) or excuse comments (`// Simplified for brevity`) in generated source files.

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

## Precision Craft Standards (Motion, Surfaces, Layout, Type, Color, A11y & Copy)

Distilled from design-engineering discipline (`aiforui.dev` & `interfaces.dev`):

### Motion Timing, Frequency & Interruptibility
- **Frequency decides motion:** High-frequency actions (keystrokes, row hovers, command/context menus) skip opening animation or run `<= 150ms` on `opacity`/`background-color`. Reserve expressive motion for first load, empty states, or success moments.
- **Interruptibility first:** Drive interactive open/close state with CSS **transitions** or **springs**, never `@keyframes` (which cannot reverse mid-flight). Never disable a button while an animation finishes.
- **Duration follows size, exit faster than enter:** Tooltips `150ms`, dropdowns/menus `250ms`, modals/drawers `350ms-450ms`. Exits run shorter (e.g. `250ms` enter / `150ms` exit).
- **Springs only for physical weight:** Sheets, morphs, drags, and slider thumbs take springs; opacity and color changes use `ease-out`; continuous loops use `linear`.
- **Zero-rerender performance:** Never trigger React re-renders per frame; avoid animating inherited CSS variables; apply `will-change` only during active gestures, never globally.
- **1:1 Gestures:** Track pointer drag directly, rubber-band past edges, dismiss on **velocity or distance**, and derive backdrop opacity from drag progress.

### Surface Polish & Geometry
- **Concentric border radius:** For nested surfaces with even inset `<= 24px`, `outerRadius = innerRadius + padding + borderWidth`. Past `24px`, treat layers independently.
- **Optical alignment:** Give buttons `2px` less padding on their icon side; shift asymmetric glyphs (e.g. play triangles) visually toward their center of mass.
- **Shadows for elevation, borders for structure:** Use layered transparent `box-shadow` for depth; keep real borders on dividers, tables, selected states, and form inputs (`3:1` contrast). Pair shadow rings with `border: 1px solid transparent` for forced-colors mode.
- **Image outlines:** Give content photos/screenshots a `1px` inset outline in pure black/white (`oklch(0 0 0 / 0.1)` light, `oklch(1 0 0 / 0.1)` dark) to avoid colored fringe. Skip transparent logos/illustrations.
- **Touch & Mobile Native:** Gate hover rules under `@media (hover: hover)` so taps never latch `:hover`; add `-webkit-tap-highlight-color: transparent`; use `100dvh` (not `100vh`) and `env(safe-area-inset-bottom)`.

### Layout, Typography, Color & Worst-Case Data
- **Group with space, not lines:** Inter-group gap >= `2×` intra-group gap. Use logical properties (`margin-inline-start`, `padding-inline-end`, `text-align: start`) for RTL readiness. Keep visual order matching DOM order. One primary action per view (>3 secondary actions go in a menu).
- **Typography exactness:** Unitless `line-height`, weight `>= 400` below `18px` (`100-300` only at `28px+`), `60-75ch` prose measure, minimum `16px` inputs on iOS (prevents auto-zoom). Prefer CSS properties (`font-weight`, `font-variant-numeric: tabular-nums`) over raw `font-variation-settings` / `font-feature-settings`.
- **Zero layout shift:** Reserve explicit media dimensions, match fallback font metrics, apply `tabular-nums` to changing numbers, and size skeletons to match final content.
- **Color roles:** Primitives name hue (`--teal-600`); semantic tokens name role (`--accent`). Never borrow a border token for text. One color = one meaning (`<= 15°` OKLCH hue counts as same color). Fill exactly one primary action per view.
- **Worst-case stress testing:** Test UI with long names, unusual emails, 1-char names, huge counts, empty lists, non-Latin text, and emojis (`min-width: 0` + `Intl.PluralRules`).
- **Accessibility (WCAG 2.2):** Native `<button>` / `<a href>` first; `:focus-visible` with `3:1` contrast (never bare `outline: none`); `scroll-padding-top` matching sticky headers (2.4.11); roving `tabindex="0"/"-1"` only (never positive `tabindex`).
- **Direct copy & i18n:** Address the reader as `"you"`, avoid `"we"` deflection in errors, match tone to stakes, and assemble whole strings with placeholders + `Intl.PluralRules`.

### Review Output Format (`Before / After / Why`)
When reviewing UI or motion, report each finding with exact `file:line`, `Before`, `After`, and `Why`, classify viewport issues as **Broken** (clipped/unreachable/overlapping) vs **Awkward** (wraps/orphans/empty space), and end with an explicit **`Approve`** or **`Block`** verdict.

---

## Mandatory Delivery Gate (Scoped)

Match the report size to the task:
- **Full Gate** for new pages, screens, redesigns, and full UI audits.
- **Compact Gate** for bounded edits (one component, tweak, or copy pass): list only the rules the edit touched.

| Gate | Status | Notes |
|---|---|---|
| GPU-only motion, interruptible transitions, no `transition: all` | PASS / FAIL | |
| Frequency timing (fast/instant high-freq, asymmetric exits) | PASS / FAIL | |
| `prefers-reduced-motion` & `@media (hover: hover)` handled | PASS / FAIL | |
| Sticky safe, `scroll-padding-top`, overlays/dropdowns portaled | PASS / FAIL | |
| Concentric radius, optical alignment, pure B/W image outlines | PASS / FAIL | |
| Light + dark contrast (`3:1` inputs/focus), `100dvh`, `16px` iOS inputs | PASS / FAIL | |
| Worst-case data (`min-width: 0`, `tabular-nums`, `Intl.PluralRules`) | PASS / FAIL | |
| Custom confirm dialogs on destructive actions | PASS / FAIL | |
| No clipped descenders, colliding badges, or triple-nested boxes | PASS / FAIL | |
| No placebo controls, dead `href="#"`, or changelog/excuse comments | PASS / FAIL | |
| No fake stats, slop gradients, or eyebrow/separator clutter (`—`/`·`) | PASS / FAIL | |

Fix every `FAIL` before calling the task done. Verdict: **`Approve`** / **`Block`**.
