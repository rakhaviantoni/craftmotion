import {
  ArrowUpRight,
  Code,
  DeviceMobile,
  Layout,
  Lightning,
  PersonArmsSpread,
  TextAa,
  X,
} from '@phosphor-icons/react';
import { type ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface Pillar {
  id: string;
  title: string;
  desc: string;
  icon: ReactNode;
  beforeTitle: string;
  beforeCode: string;
  beforeNote: string;
  afterTitle: string;
  afterCode: string;
  afterNote: string;
}

const PILLARS: Pillar[] = [
  {
    id: 'motion',
    title: 'Motion & Physics',
    desc: 'GPU-only transform, opacity, clip-path, custom easing curves, and zero-rerender scroll refs.',
    icon: <Lightning size={16} weight="bold" />,
    beforeTitle: 'Layout-thrashing transition',
    beforeCode: `.card {\n  transition: all 0.3s ease;\n}\n/* Forces layout & paint on every frame */`,
    beforeNote: 'Animates padding, width, and height, causing jitter under load.',
    afterTitle: 'GPU-composited curve',
    afterCode: `.card {\n  transition: transform 220ms var(--ease-out),\n              opacity 180ms var(--ease-out);\n}`,
    afterNote: 'Stays smoothly on the compositor thread with crisp deceleration.',
  },
  {
    id: 'layout',
    title: 'UI & Layout',
    desc: 'Hairline neutral surfaces, descender-safe reveals, in-flow badges, and portaled overlays.',
    icon: <Layout size={16} weight="bold" />,
    beforeTitle: 'Clipped descenders & badges',
    beforeCode: `<h1 className="leading-[0.95]">\n  <span className="block overflow-hidden">y g p q</span>\n</h1>`,
    beforeNote: 'Slices bottom strokes off descenders and collides absolute badges.',
    afterTitle: 'Descender-safe masked reveal',
    afterCode: `<h1 className="leading-[1.04]">\n  <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">\n    y g p q\n  </span>\n</h1>`,
    afterNote: 'Clears every descender cleanly while keeping tight editorial rhythm.',
  },
  {
    id: 'mobile',
    title: 'Mobile & Responsive',
    desc: 'Fluid grid reflow, right-side mobile drawer, 0fr to 1fr accordions, zero horizontal overflow.',
    icon: <DeviceMobile size={16} weight="bold" />,
    beforeTitle: 'Hidden nav & clipped tables',
    beforeCode: `<nav className="hidden md:flex">...</nav>\n<div style={{ maxHeight: open ? 500 : 0 }} />`,
    beforeNote: 'Leaves phone users stranded with no menu and laggy accordion hacks.',
    afterTitle: 'Portaled drawer & CSS Grid fold',
    afterCode: `createPortal(<MobileDrawer />, document.body)\n.fold[data-open="true"] { grid-template-rows: 1fr; }`,
    afterNote: 'Works reliably at every viewport with zero JS height measurement.',
  },
  {
    id: 'a11y',
    title: 'Human & Accessibility',
    desc: 'Keyboard Escape and arrow support, focus rings, prefers-reduced-motion, contrast parity.',
    icon: <PersonArmsSpread size={16} weight="bold" />,
    beforeTitle: 'window.confirm & low contrast',
    beforeCode: `if (window.confirm('Delete item?')) {\n  remove();\n}`,
    beforeNote: 'Blocks the thread, ignores brand theme, and breaks keyboard polish.',
    afterTitle: 'Accessible alertdialog & reduced motion',
    afterCode: `<div role="alertdialog" aria-modal="true">\n  {/* Escape + backdrop dismissal */}\n</div>`,
    afterNote: 'Respects focus, reduced-motion preferences, and light/dark contrast.',
  },
  {
    id: 'copy',
    title: 'Copywriting',
    desc: 'Honest metrics, plain concise labels, zero em-dashes, zero middle-dots, zero filler pills.',
    icon: <TextAa size={16} weight="bold" />,
    beforeTitle: 'Inflated AI hype copy',
    beforeCode: `"Revolutionize Your Workflow With\n10x AI Synergy. Trusted by 10,000+ teams."`,
    beforeNote: 'Generic claims, fake vanity stats, and eyebrow pills erode trust.',
    afterTitle: 'Direct, honest product copy',
    afterCode: `"Ship background jobs cleanly.\nTyped retries, clear alerts, zero jitter."`,
    afterNote: 'Short plain sentences that explain what the product actually does.',
  },
  {
    id: 'code',
    title: 'Code Hygiene',
    desc: 'Tailwind v4 @layer components discipline, zero transition: all, absolute segmented thumbs.',
    icon: <Code size={16} weight="bold" />,
    beforeTitle: 'Unlayered overrides & grid bugs',
    beforeCode: `.font-display { letter-spacing: -0.03em; }\n/* Silently overrides Tailwind tracking-* */`,
    beforeNote: 'Breaks utility overrides and shifts segmented thumbs out of row.',
    afterTitle: 'Layered utilities & absolute thumbs',
    afterCode: `@layer components {\n  .font-display { letter-spacing: -0.03em; }\n}`,
    afterNote: 'Keeps Tailwind v4 utility cascade clean and predictable.',
  },
];

export function AllInOneCoverage() {
  const [active, setActive] = useState<Pillar | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <section id="coverage" className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Six disciplines. One single install.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            Click any discipline below to inspect a real before/after example. One command loads the full rulebook.
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(p)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 text-left transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]">
                    {p.icon}
                  </span>
                  <ArrowUpRight
                    size={15}
                    weight="bold"
                    className="text-[var(--ink-faint)] transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                  />
                </div>
                <h3 className="font-display mt-3.5 text-base font-bold text-[var(--ink)]">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {p.desc}
                </p>
              </div>
              <span className="mt-4 font-mono text-[10px] font-medium text-[var(--accent)]">
                View before / after
              </span>
            </button>
          ))}
        </div>
      </div>

      {active &&
        createPortal(
          <div
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setActive(null);
            }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${active.title} before and after`}
              className="w-full max-w-2xl rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]">
                    {active.icon}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                      {active.title}
                    </h3>
                    <p className="text-xs text-[var(--ink-muted)]">{active.desc}</p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close dialog"
                  onClick={() => setActive(null)}
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <X size={15} weight="bold" />
                </button>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-red-500/30 bg-[var(--bg)] p-4">
                  <span className="inline-flex rounded-full bg-red-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-red-600 dark:text-red-400">
                    Before
                  </span>
                  <p className="mt-2.5 text-xs font-bold text-[var(--ink)]">{active.beforeTitle}</p>
                  <pre className="mt-2 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 font-mono text-[10px] leading-relaxed text-[var(--ink-muted)]">
                    {active.beforeCode}
                  </pre>
                  <p className="mt-2.5 text-[11px] leading-relaxed text-[var(--ink-muted)]">
                    {active.beforeNote}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-500/35 bg-[var(--bg)] p-4">
                  <span className="inline-flex rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    After
                  </span>
                  <p className="mt-2.5 text-xs font-bold text-[var(--ink)]">{active.afterTitle}</p>
                  <pre className="mt-2 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 font-mono text-[10px] leading-relaxed text-[var(--ink)]">
                    {active.afterCode}
                  </pre>
                  <p className="mt-2.5 text-[11px] leading-relaxed text-[var(--ink-muted)]">
                    {active.afterNote}
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
