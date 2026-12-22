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
