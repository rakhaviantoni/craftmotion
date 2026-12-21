---
name: craft-motion-patterns
description: Curated catalog of high-craft, non-AI-slop web interaction patterns (page transitions, navigations, hero reveals, buttons, footers, preloaders, scroll animations, image sections, services, how-it-works, and testimonials) with selection heuristics, copy-paste GPU-composited CSS/React references, anti-slop typography rules, and a pre-ship verification checklist. Use when designing or building landing pages, marketing sites, editorial web experiences, or interactive UI micro-interactions.
---

# Craft Motion & Layout Patterns

Use this skill when designing or building marketing pages, product landing pages, portfolios, and editorial web experiences that must feel intentionally engineered rather than generated from generic SaaS templates.

## When to Use (and When Not to Use)
- **Use for**: Landing pages, hero sections, scroll storytelling, navigation headers, interactive buttons, accordions, feature lists, comparison panels, footers, and tactile UI transitions.
- **Skip for**: Pure backend APIs, database migrations, CLI tools, or high-frequency data-entry tables where extra motion slows the operator down.

## Engineering Rules (Always Apply)

1. **Animate only GPU-composited properties**: `transform`, `opacity`, and `clip-path`. Never animate `width`, `height`, `top`, `left`, or use `transition: all`.
2. **Custom easing curves** (copy from [references/motion.css](references/motion.css)):
   - Enter/exit and micro-interactions: `cubic-bezier(0.23, 1, 0.32, 1)` (`--ease-out`)
   - On-screen morphing & curtain wipes: `cubic-bezier(0.77, 0, 0.175, 1)` (`--ease-in-out`)
   - Drawers and off-canvas overlays: `cubic-bezier(0.32, 0.72, 0, 1)` (`--ease-drawer`)
3. **Never break `position: sticky` or `position: fixed`**:
   - Avoid `transform` or `filter` on route/page wrappers that contain sticky columns.
   - Never render `position: fixed` modals/command palettes inside elements with `backdrop-filter`; portal them directly to `document.body`.
4. **Tactile press states**: Buttons respond on `:active` with `transform: scale(0.97)` (`120ms–160ms`).
5. **Restraint by surface**: Pick **1 signature pattern per section** so motion directs attention instead of competing with itself.
6. **Accessibility**: Wrap all non-essential animations in `@media (prefers-reduced-motion: reduce)` fallbacks (included in `references/motion.css`).
7. **Anti-AI-slop design rules**:
   - Pair contrasting deliberate typefaces (e.g., `Cabinet Grotesk` + `Switzer` + `JetBrains Mono`). Avoid generic Inter / Space Grotesk / Plus Jakarta Sans defaults.
   - No purple/blue AI gradients, glassmorphism clutter, random floating badges, or fake statistics/testimonials.
   - No em-dashes, middle-dot separators, or unnecessary trailing periods on short UI labels.

---

## Reference Implementation
Copy-paste, production-tested CSS tokens, keyframes, button rollovers, arrow shifts, CSS Grid accordions, scroll reveals, editorial hover underlines, marquee tracks, and reduced-motion fallbacks live in:
- **[references/motion.css](references/motion.css)**

Include it in your global stylesheet and pair with an `IntersectionObserver` toggle on `[data-shown="true"]` for `.scroll-reveal` elements.

---

## Pattern Catalog & Best-Fit Guide

### 1. Page Transitions
- **Fade Entry (`page-clip-enter`)**: Opacity crossfade without transform so sticky descendants never break (best default for multi-section SaaS).
- **Clip Reveal**: Crisp `clip-path: inset(...)` curtain reveal (minimal SaaS/product).
- **Bending Images**: Subtle perspective warp on route change (editorial/portfolio).
- **Blue Scribble**: Expressive SVG stroke mask wipe (creative studio).
- **Fade & Sweep**: Opacity crossfade paired with directional translate (clean app/marketing).
- **Color Stack** (ref: mindmarket.com): Layered brand-color sheets stacking and clearing (bold brand).
- **Diagonal Clip Reveal**: Angled polygon `clip-path` wipe (agency/launch).
- **Logo Cover**: Centered wordmark overlay briefly bridges routes (brand-forward).

### 2. Navigations
- **Minimal Top Morph**: Header tightens into a compact floating pill on scroll with translucent border (best fit for SaaS marketing).
- **Bottom Morphling Navigation**: Thumb-friendly floating dock pill at viewport bottom (mobile-first/showcase).
- **Layered / Right Side / Serif Side / Push-Down Drawer**: Tactile off-canvas menus using `--ease-drawer`.
- **Diagonal Full Screen**: Angled clip-path full-viewport menu.
- **Page Drop Navigation**: Page scales down slightly to reveal top navigation tray.

### 3. Hero Sections
- **Bold Typography Reveal (`reveal-mask` + `reveal-line`)**: Masked line-by-line upward reveal (`translateY(105%) -> 0`) with strong display contrast (best fit for B2B/agency SaaS).
- **Expanding Hero Reveal (`hero-media-reveal`)**: Product preview frame unfolds smoothly from `scale(0.98)` + rounded `clip-path` into full width.
- **Minimal Hero Reveal**: Restrained headline + immediate interactive product surface.
- **Shrinking Hero**: Full-bleed hero frames down into a rounded container on scroll.
- **Animated Logo Reveal / Circular Hero Reveal / Abstract Video Hero**: High-impact brand/studio openers.

### 4. Buttons
- **Rollover + Arrow Shift (`btn-premium`)**: Stacked label text slides vertically while primary arrow exits right and a second enters from the left (best fit for primary SaaS CTAs).
- **Editorial Link Sweep (`editorial-link`)**: Clean at rest, hairline underline sweeps in left-to-right on hover/active.
- **Arrow Reveal**: Label shifts left to reveal a trailing arrow.
- **Side Swap**: Icon and label swap sides cleanly.
- **Bouncy / Fast Forward / Liquid Arrow / Pixel Dissolve / Viewfinder / Dock / Liquid Glass**: Expressive micro-interactions for creative surfaces.

### 5. Services / Features Sections
- **Interactive List / Folding Rows (`fold-content`)**: Numbered editorial rows with CSS Grid `grid-template-rows: 0fr -> 1fr` accordion expansion (zero JS height measurement).
- **Hover List**: Clean row list that previews an associated visual on hover (`image-swap-enter`).
- **Stacking Cards / Playing Cards / Shuffle Stack / Notepad Cards**: Tactile layered card presentations.

### 6. How It Works Sections
- **Sticky List**: Sticky left narrative column paired with scrolling numbered step panels on the right (best fit for 3-step SaaS workflows).
- **Stacking Cards**: Cards pin and stack progressively on scroll.
- **Dial / Spotlight / Staircase / Behind the Scenes / Tilted Cards**: Visual process narratives.

### 7. Scroll Animations
- **Up / Clip / Diagonal Scroll Reveal (`scroll-reveal`)**: `IntersectionObserver`-driven reveal using `transform`, `opacity`, and `clip-path`.
- **Expanding Card / Stepped Transition / Media Scale / Parallax Hero / Pinned Carousel / Flyover / Traveling Photo**.

### 8. Image Sections
- **Image Trio (Flexible Hover Width)**: Three studio photographs side by side where hovered card smoothly expands.
- **Zoom Reveal (`editorial-image`)**: Subtle `scale(1.035)` inside `overflow: hidden` viewfinder frame on hover.
- **Floating Gallery / Exploding Grid / Edge to Edge / Diagonal Carousel / Photo Orbit**.

### 9. Testimonial / Comparison Sections
- **Two-in-One Comparison Panel (`panel-item-enter`)**: Interactive segmented switcher comparing before vs after states inside a crisp bordered panel.
- **Clip Reveal / Masked Panels / Logo Switcher / Diagonal Slider / Stat Cards / Tilted Stack**.
- *(Rule: Never invent fake testimonials or fake stats; use factual product capabilities or real customer quotes only.)*

### 10. Preloaders (Use Sparingly — Only for Heavy Media Sites)
- **Sliced Letters + Curtain Lift (`preloader-curtain` + `preloader-char`)**: Brief character rise followed by `clip-path: inset(0 0 100% 0)` lift.
- **Portfolio Zoom / Gradient Sweep / Spinning Cube / Blurred Clip / Hero Drop**.

### 11. Footers
- **Stretching Letters Footer**: Oversized architectural brand wordmark spanning a dark footer with crisp multi-column links above (best fit for modern SaaS).
- **Background Reveal / Frosted Glass / Parallax / Blurred Logo / Staircase / Hover Image Footer**.

---

## Pre-Ship Verification Checklist
- [ ] Only `transform`, `opacity`, and `clip-path` are animated (zero `transition: all`).
- [ ] `@media (prefers-reduced-motion: reduce)` fallback disables motion cleanly.
- [ ] Sticky sections are not wrapped in transformed ancestors; fixed overlays portal to `document.body`.
- [ ] Every section uses at most one signature motion pattern.
- [ ] Contrast passes in both light and dark modes (`data-theme="dark"` / light).
- [ ] Zero placeholder metrics, fake testimonials, or generic AI gradient clichés.
