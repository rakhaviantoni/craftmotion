import {
  PersonArmsSpread,
  Code,
  DeviceMobile,
  Layout,
  Lightning,
  TextAa,
} from '@phosphor-icons/react';
import { type ReactNode } from 'react';

const PILLARS: Array<{ title: string; desc: string; icon: ReactNode }> = [
  {
    title: 'Motion & Physics',
    desc: 'GPU-only transform, opacity, clip-path, custom easing curves, and zero-rerender scroll refs.',
    icon: <Lightning size={16} weight="bold" />,
  },
  {
    title: 'UI & Layout',
    desc: 'Hairline neutral surfaces, descender-safe reveals, in-flow badges, and portaled overlays.',
    icon: <Layout size={16} weight="bold" />,
  },
  {
    title: 'Mobile & Responsive',
    desc: 'Fluid grid reflow, right-side mobile drawer, 0fr to 1fr accordions, zero horizontal overflow.',
    icon: <DeviceMobile size={16} weight="bold" />,
  },
  {
    title: 'Human & Accessibility',
    desc: 'Keyboard Escape and arrow support, focus rings, prefers-reduced-motion, contrast parity.',
    icon: <PersonArmsSpread size={16} weight="bold" />,
  },
  {
    title: 'Copywriting',
    desc: 'Honest metrics, plain concise labels, zero em-dashes, zero middle-dots, zero filler pills.',
    icon: <TextAa size={16} weight="bold" />,
  },
  {
    title: 'Code Hygiene',
    desc: 'Tailwind v4 @layer components discipline, zero transition: all, absolute segmented thumbs.',
    icon: <Code size={16} weight="bold" />,
  },
];

export function AllInOneCoverage() {
  return (
    <section id="coverage" className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Six disciplines. One single install.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            No juggling separate skills for motion, mobile, accessibility, copy, and code hygiene. One command loads the full rulebook.
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 transition-colors hover:border-[var(--border-strong)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]">
                {p.icon}
              </span>
              <h3 className="font-display mt-3.5 text-base font-bold text-[var(--ink)]">
                {p.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
