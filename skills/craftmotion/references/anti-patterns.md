# Anti-Patterns & Real Fixes

Concrete broken-vs-fixed patterns harvested from production SaaS builds. Scan generated code for every pattern below before shipping.

---

## 1. Layout-Thrashing `transition: all`

**Broken** (animates layout/paint properties and causes jank):
```css
.card {
  transition: all 0.3s ease;
}
```

**Fixed** (GPU-composited properties only, intentional easing):
```css
.card {
  transition:
    transform 220ms cubic-bezier(0.23, 1, 0.32, 1),
    border-color 180ms cubic-bezier(0.23, 1, 0.32, 1),
    opacity 180ms cubic-bezier(0.23, 1, 0.32, 1);
}
```

---

## 2. `position: fixed` Trapped Inside `backdrop-filter`

`backdrop-filter`, `filter`, and `transform` create a new containing block. Any `position: fixed` modal, drawer, or command palette rendered inside a sticky blurred header gets clipped to that header's height.

**Broken**:
```tsx
<header className="sticky top-0 backdrop-blur-md">
  <CommandPalette /> {/* fixed inset-0 trapped inside 56px header */}
</header>
```

**Fixed** (portal overlays straight to `document.body`):
```tsx
import { createPortal } from 'react-dom';

export function Overlay({ open, children }: { open: boolean; children: React.ReactNode }) {
  if (!open || typeof document === 'undefined') return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45">
      {children}
    </div>,
    document.body,
  );
}
```

---

## 3. Clipped Dropdowns Inside Scrollable Tables

**Broken** (menu gets cut off by `overflow-x-auto` table wrapper):
```tsx
<div className="overflow-x-auto">
  <table>
    <td>
      <div className="relative">
        <ul className="absolute top-full left-0 z-50">...</ul>
      </div>
    </td>
  </table>
</div>
```

**Fixed** (portal the menu to `document.body` using `getBoundingClientRect()`, flip upward near viewport bottom, close on scroll/resize/`Escape`):
```tsx
const rect = triggerRef.current.getBoundingClientRect();
const openUpward = window.innerHeight - rect.bottom < menuHeight && rect.top > menuHeight;
const top = openUpward ? Math.max(8, rect.top - menuHeight - 6) : rect.bottom + 6;
const left = Math.max(8, Math.min(rect.left, window.innerWidth - minWidth - 8));
// Render <ul style={{ position: 'fixed', top, left, minWidth }} /> via createPortal
```

---

## 4. `transform` Breaking `position: sticky`

**Broken** (sticky column silently stops sticking):
```tsx
<main className="translate-y-0 transform transition-transform">
  <aside className="sticky top-20">Workflow steps</aside>
</main>
```

**Fixed** (use opacity-only or clip reveal on route wrappers that contain sticky columns):
```css
@keyframes page-fade-enter {
  from { opacity: 0; }
  to { opacity: 1; }
}
.page-enter {
  animation: page-fade-enter 280ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
```

---

## 5. Browser Default `window.confirm()` & Unconfirmed Destructive Actions

**Broken**:
```tsx
if (!window.confirm('Delete item?')) return;
await deleteItem(id);
```

**Fixed**: Render a portaled, accessible `role="alertdialog"` confirmation dialog with `Escape`/backdrop dismissal, clear consequence copy, and loading state on the confirm button. Always guard link revocation, disconnects, and deletes.

---

## 6. JS Height Measurement for Accordions

**Broken** (lags on font load or dynamic text wrapping):
```tsx
<div style={{ maxHeight: open ? '500px' : '0px', transition: 'max-height 0.3s' }}>
```

**Fixed** (pure CSS Grid `0fr -> 1fr`, zero JS measurement):
```css
.fold-content {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 300ms cubic-bezier(0.23, 1, 0.32, 1);
}
.fold-content[data-open="true"] {
  grid-template-rows: 1fr;
}
.fold-inner {
  overflow: hidden;
}
```

---

## 7. AI-Slop Visual & Copy Tells

| Slop Tell | Replace With |
|---|---|
| Generic `Inter` / `Space Grotesk` / `Plus Jakarta Sans` everywhere | Deliberate pairing (e.g. `Cabinet Grotesk` + `Switzer` + `JetBrains Mono`) |
| Purple/blue neon gradients & glassmorphism cards | High-contrast neutral surfaces, crisp 1px borders, one restrained accent |
| Eyebrow pills above every heading | Lead directly with a strong left-aligned headline |
| Three identical icon cards in a centered row | Asymmetric bento, interactive hover list, or numbered editorial rows |
| Em-dashes, middle-dot separators, trailing dots on buttons | Plain concise sentences and clean single-line labels |
| Fake testimonials, rounded vanity metrics (`10,000+ studios`) | Real product workflows, factual capabilities, or verified customer quotes |
| Submitting a restricted form only to return `402` | Gate upfront in the UI with a clear limit/upgrade state before submit |

---

## 8. Clipped Descenders in Masked Line Reveals

Tight display headlines (`line-height: 0.95`) wrapped in bare `overflow: hidden` slice off `g`, `j`, `p`, `q`, and `y`.

**Broken**:
```tsx
<h1 className="leading-[0.95]">
  <span className="block overflow-hidden">
    <span className="reveal-line">Rules agents actually obey.</span>
  </span>
</h1>
```

**Fixed** (add descender breathing room cancelled by matching negative margin):
```tsx
<h1 className="leading-[1.04]">
  <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
    <span className="reveal-line">Rules agents actually obey.</span>
  </span>
</h1>
```

---

## 9. Unlayered CSS Overriding Tailwind v4 Utilities

In Tailwind CSS v4, unlayered rules beat `@layer utilities`. An unlayered `.font-display { letter-spacing: -0.03em; }` silently disables `tracking-[0.08em]` and `hover:tracking-[0.14em]`.

**Broken**:
```css
.font-display {
  font-family: 'Cabinet Grotesk', sans-serif;
  letter-spacing: -0.03em;
}
```

**Fixed** (place custom classes inside `@layer components`):
```css
@layer components {
  .font-display {
    font-family: 'Cabinet Grotesk', sans-serif;
    letter-spacing: -0.03em;
  }
}
```

---

## 10. Absolute Badges Colliding Inside Compact Cards

Placing a `position: absolute` pill in the top-left of a card or preview hero causes text overlap whenever the card shrinks on mobile or a title wraps.

**Broken**:
```tsx
<div className="relative flex flex-col justify-end p-5">
  <span className="absolute top-3.5 left-3.5">2026 Release</span>
  <h3>Product Name</h3>
</div>
```

**Fixed** (keep the badge in normal flex flow):
```tsx
<div className="flex flex-col justify-between gap-6 p-5">
  <div>
    <span className="inline-flex">2026 Release</span>
  </div>
  <div>
    <h3>Product Name</h3>
  </div>
</div>
```

---

## 11. Segmented Pill Thumbs Inside CSS Grid Flow

Putting an animated sliding thumb inside `grid-cols-2` as a regular child shifts the first button into column 2 and pushes the second button onto a new row.

**Broken**:
```tsx
<div className="relative grid grid-cols-2 p-1">
  <div className="h-8 rounded-full bg-accent" /> {/* steals column 1 */}
  <button className="-mt-8 h-8">Split</button>
  <button className="-mt-8 h-8">Curtain</button>
</div>
```

**Fixed** (take the thumb out of grid flow with `position: absolute`):
```tsx
<div className="relative grid grid-cols-2 p-1">
  <div
    aria-hidden="true"
    className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-accent transition-transform"
  />
  <button className="relative z-10 h-8">Split</button>
  <button className="relative z-10 h-8">Curtain</button>
</div>
```
