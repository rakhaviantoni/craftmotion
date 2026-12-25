import {
  ArrowUpRight,
  Code,
  DeviceMobile,
  Layout,
  Lightning,
  PersonArmsSpread,
  Plus,
  TextAa,
  X,
} from '@phosphor-icons/react';
import { type ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

type PillarId = 'motion' | 'layout' | 'mobile' | 'a11y' | 'copy' | 'code';

interface Pillar {
  id: PillarId;
  title: string;
  desc: string;
  icon: ReactNode;
}

const PILLARS: Pillar[] = [
  {
    id: 'motion',
    title: 'Motion & Interruptibility',
    desc: 'GPU-only transform/opacity/clip-path, interruptible transitions, asymmetric exits, and 1:1 gestures.',
    icon: <Lightning size={16} weight="bold" />,
  },
  {
    id: 'layout',
    title: 'Surfaces & Geometry',
    desc: 'Concentric radii, optical icon nudges, pure B/W image outlines, and portaled overlays.',
    icon: <Layout size={16} weight="bold" />,
  },
  {
    id: 'mobile',
    title: 'Mobile Native',
    desc: '100dvh heights, @media (hover: hover) gating, 16px iOS inputs, and zero horizontal overflow.',
    icon: <DeviceMobile size={16} weight="bold" />,
  },
  {
    id: 'a11y',
    title: 'WCAG 2.2 Accessibility',
    desc: 'Native elements, :focus-visible rings, scroll-padding-top, Escape handling, reduced motion.',
    icon: <PersonArmsSpread size={16} weight="bold" />,
  },
  {
    id: 'copy',
    title: 'Copy & Worst-Case Data',
    desc: 'Direct "you" voice, tabular-nums, Intl.PluralRules, zero em-dashes or middle-dot clutter.',
    icon: <TextAa size={16} weight="bold" />,
  },
  {
    id: 'code',
    title: 'Code Hygiene',
    desc: 'Tailwind v4 @layer components, zero transition: all, min-width: 0, absolute segmented thumbs.',
    icon: <Code size={16} weight="bold" />,
  },
];

export function AllInOneCoverage() {
  const [active, setActive] = useState<Pillar | null>(null);
  const [foldOpen, setFoldOpen] = useState(false);
  const [segRight, setSegRight] = useState(false);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <section id="coverage" className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Six disciplines. One single install.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            Click any discipline below to interact with a real before/after UI comparison. One command loads the full rulebook.
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setActive(p);
                setFoldOpen(false);
                setSegRight(false);
              }}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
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
                Open live comparison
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
                {/* BEFORE: Real rendered broken UI */}
                <div className="flex flex-col justify-between rounded-2xl border border-red-500/30 bg-[var(--bg)] p-4">
                  <span className="inline-flex w-fit rounded-full bg-red-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-red-600 dark:text-red-400">
                    Before
                  </span>

                  <div className="my-5 flex min-h-[120px] items-center justify-center">
                    {active.id === 'motion' && (
                      <button
                        type="button"
                        style={{ transition: 'padding 0.3s ease, letter-spacing 0.3s ease' }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.padding = '14px 24px';
                          e.currentTarget.style.letterSpacing = '0.08em';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.padding = '9px 14px';
                          e.currentTarget.style.letterSpacing = '0';
                        }}
                        className="cursor-pointer rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold"
                      >
                        Hover (jumps layout)
                      </button>
                    )}
                    {active.id === 'layout' && (
                      <div className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                        <p className="font-display overflow-hidden text-3xl leading-[0.82] font-extrabold text-[var(--ink)]">
                          agypqj
                        </p>
                        <p className="mt-2 text-[11px] text-[var(--ink-muted)]">
                          Descenders sliced right off
                        </p>
                      </div>
                    )}
                    {active.id === 'mobile' && (
                      <div className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
                        <button
                          type="button"
                          onClick={() => setFoldOpen((v) => !v)}
                          className="flex w-full cursor-pointer items-center justify-between text-xs font-semibold"
                        >
                          <span>Tap to toggle (abrupt)</span>
                          <Plus size={13} weight="bold" />
                        </button>
                        {foldOpen && (
                          <p className="mt-2.5 text-[11px] text-[var(--ink-muted)]">
                            Snaps open with zero easing or row transition.
                          </p>
                        )}
                      </div>
                    )}
                    {active.id === 'a11y' && (
                      <div className="w-full rounded-xl bg-white p-4">
                        <p className="text-[11px] text-slate-300">Work email</p>
                        <div className="mt-1 rounded-lg border border-slate-200 px-3 py-2 text-[11px] text-slate-300">
                          name@company.com
                        </div>
                        <div className="mt-2.5 rounded-lg bg-slate-200 py-1.5 text-center text-[11px] text-slate-400">
                          Continue
                        </div>
                      </div>
                    )}
                    {active.id === 'copy' && (
                      <div
                        style={{ background: 'linear-gradient(135deg, #2e1065, #0f4c75)' }}
                        className="w-full rounded-xl p-4 text-center text-white"
                      >
                        <span className="inline-block rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-bold">
                          NEXT-GEN AI 2.0
                        </span>
                        <p className="mt-2 text-sm font-extrabold">
                          10x Your Seamless Synergy
                        </p>
                        <p className="mt-1 text-[10px] text-white/70">
                          Trusted by 10,000+ teams
                        </p>
                      </div>
                    )}
                    {active.id === 'code' && (
                      <div className="grid w-44 grid-cols-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1 text-center text-[11px]">
                        <div className="h-7 rounded-full bg-red-500/80" />
                        <span className="py-1 font-semibold">Split</span>
                        <span className="col-span-2 py-1 text-[var(--ink-muted)]">Curtain (broken row)</span>
                      </div>
                    )}
                  </div>

                  <p className="text-[11px] text-[var(--ink-muted)]">
                    {active.id === 'motion' && 'Hover shifts neighboring layout geometry.'}
                    {active.id === 'layout' && 'Tight line-height + overflow: hidden clips g, y, p, q.'}
                    {active.id === 'mobile' && 'Conditional mount snaps height instantaneously.'}
                    {active.id === 'a11y' && 'Fails WCAG contrast on labels, placeholders, and CTA.'}
                    {active.id === 'copy' && 'Hype buzzwords and invented vanity metrics.'}
                    {active.id === 'code' && 'Sliding thumb sits in grid flow and wraps buttons.'}
                  </p>
                </div>

                {/* AFTER: Real rendered crafted UI */}
                <div className="flex flex-col justify-between rounded-2xl border border-emerald-500/35 bg-[var(--bg)] p-4">
                  <span className="inline-flex w-fit rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    After
                  </span>

                  <div className="my-5 flex min-h-[120px] items-center justify-center">
                    {active.id === 'motion' && (
                      <button
                        type="button"
                        className="btn-roll h-10 rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
                      >
                        <span className="roll-mask">
                          <span className="roll-a">Hover &amp; press me</span>
                          <span className="roll-b" aria-hidden="true">Hover &amp; press me</span>
                        </span>
                      </button>
                    )}
                    {active.id === 'layout' && (
                      <div className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
                        <p className="font-display -mb-[0.14em] overflow-hidden pb-[0.14em] text-3xl leading-[1.06] font-extrabold text-[var(--ink)]">
                          agypqj
                        </p>
                        <p className="mt-2 text-[11px] text-[var(--ink-muted)]">
                          Every descender stays intact
                        </p>
                      </div>
                    )}
                    {active.id === 'mobile' && (
                      <div className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-3.5">
                        <button
                          type="button"
                          onClick={() => setFoldOpen((v) => !v)}
                          className="flex w-full cursor-pointer items-center justify-between text-xs font-semibold"
                        >
                          <span>Tap to toggle (smooth)</span>
                          <Plus
                            size={13}
                            weight="bold"
                            className={`transition-transform duration-200 ${foldOpen ? 'rotate-45 text-[var(--accent)]' : ''}`}
                          />
                        </button>
                        <div className="fold-content" data-open={foldOpen ? 'true' : 'false'}>
                          <div className="fold-inner">
                            <p className="pt-2.5 text-[11px] leading-relaxed text-[var(--ink-muted)]">
                              Pure CSS Grid 0fr to 1fr transition with zero JS height measurement.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                    {active.id === 'a11y' && (
                      <div className="w-full rounded-xl border border-white/15 bg-[#121215] p-4 text-[#f4f3ee]">
                        <p className="text-[11px] font-medium text-[#d4d3cd]">Work email</p>
                        <div className="mt-1 rounded-lg border border-white/25 bg-[#09090b] px-3 py-2 text-[11px] text-[#f4f3ee]">
                          alex@relay.dev
                        </div>
                        <div className="mt-2.5 rounded-full bg-[#ff5941] py-1.5 text-center text-[11px] font-semibold text-white">
                          Continue
                        </div>
                      </div>
                    )}
                    {active.id === 'copy' && (
                      <div className="w-full rounded-xl border border-white/15 bg-[#121215] p-4 text-[#f4f3ee]">
                        <p className="font-display text-sm font-extrabold">
                          Ship background jobs cleanly.
                        </p>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-[#a1a09a]">
                          Typed retries, clear failure alerts, and instant webhook logs.
                        </p>
                      </div>
                    )}
                    {active.id === 'code' && (
                      <div className="relative grid w-44 grid-cols-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1">
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-[var(--accent)] transition-transform duration-200 ${
                            segRight ? 'translate-x-full' : 'translate-x-0'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setSegRight(false)}
                          className={`relative z-10 h-7 cursor-pointer text-[11px] font-semibold ${!segRight ? 'text-white' : 'text-[var(--ink-muted)]'}`}
                        >
                          Split
                        </button>
                        <button
                          type="button"
                          onClick={() => setSegRight(true)}
                          className={`relative z-10 h-7 cursor-pointer text-[11px] font-semibold ${segRight ? 'text-white' : 'text-[var(--ink-muted)]'}`}
                        >
                          Curtain
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="text-[11px] text-[var(--ink-muted)]">
                    {active.id === 'motion' && 'Rollover swap + GPU press scale(0.97) with zero shift.'}
                    {active.id === 'layout' && 'Descender padding cleared with matching negative margin.'}
                    {active.id === 'mobile' && 'Fluid CSS Grid row transition works on every screen.'}
                    {active.id === 'a11y' && 'High-contrast labels, borders, focus rings, and Escape key.'}
                    {active.id === 'copy' && 'Plain sentence describing the exact product value.'}
                    {active.id === 'code' && 'Absolute thumb slides cleanly behind both buttons.'}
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
