import { Check, Copy, Play } from '@phosphor-icons/react';
import { useState } from 'react';

const EASINGS = [
  {
    id: 'out',
    label: '--ease-out',
    tuple: '0.23, 1, 0.32, 1',
    curve: 'cubic-bezier(0.23, 1, 0.32, 1)',
    pts: [0.23, 1, 0.32, 1] as const,
    muted: false,
    note: 'Fast start, calm settle. Default for reveals and UI responses.',
  },
  {
    id: 'inout',
    label: '--ease-in-out',
    tuple: '0.77, 0, 0.175, 1',
    curve: 'cubic-bezier(0.77, 0, 0.175, 1)',
    pts: [0.77, 0, 0.175, 1] as const,
    muted: false,
    note: 'Confident S-curve for layout switches and shared transitions.',
  },
  {
    id: 'drawer',
    label: '--ease-drawer',
    tuple: '0.32, 0.72, 0, 1',
    curve: 'cubic-bezier(0.32, 0.72, 0, 1)',
    pts: [0.32, 0.72, 0, 1] as const,
    muted: false,
    note: 'High initial velocity with long magnetic stop for sheets and drawers.',
  },
  {
    id: 'ease',
    label: 'default CSS ease',
    tuple: '0.25, 0.1, 0.25, 1',
    curve: 'ease',
    pts: [0.25, 0.1, 0.25, 1] as const,
    muted: true,
    note: 'Browser baseline. Feels slightly sluggish on fast interactions.',
  },
];

function BezierGraph({ pts, muted }: { pts: readonly [number, number, number, number]; muted: boolean }) {
  const [x1, y1, x2, y2] = pts;
  const toX = (x: number) => 12 + x * 96;
  const toY = (y: number) => 108 - y * 96;
  const d = `M ${toX(0)} ${toY(0)} C ${toX(x1)} ${toY(y1)}, ${toX(x2)} ${toY(y2)}, ${toX(1)} ${toY(1)}`;

  return (
    <svg viewBox="0 0 120 120" className="h-32 w-32 shrink-0 sm:h-40 sm:w-40" aria-hidden="true">
      <rect x="12" y="12" width="96" height="96" rx="6" fill="none" stroke="var(--border)" strokeWidth="1" />
      <line x1="12" y1="108" x2="108" y2="12" stroke="var(--border)" strokeDasharray="3 3" strokeWidth="1" />
      {/* Control handles */}
      <line x1={toX(0)} y1={toY(0)} x2={toX(x1)} y2={toY(y1)} stroke="var(--ink-faint)" strokeWidth="1" opacity="0.6" />
      <line x1={toX(1)} y1={toY(1)} x2={toX(x2)} y2={toY(y2)} stroke="var(--ink-faint)" strokeWidth="1" opacity="0.6" />
      <path
        d={d}
        fill="none"
        stroke={muted ? 'var(--ink-faint)' : 'var(--accent)'}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx={toX(x1)} cy={toY(y1)} r="3.5" fill={muted ? 'var(--ink-faint)' : 'var(--accent)'} />
      <circle cx={toX(x2)} cy={toY(y2)} r="3.5" fill="var(--surface)" stroke={muted ? 'var(--ink-faint)' : 'var(--accent)'} strokeWidth="2" />
    </svg>
  );
}

export function EasingVisualizer() {
  const [reduced, setReduced] = useState(false);
  const [easingDir, setEasingDir] = useState(false);
  const [copiedTokens, setCopiedTokens] = useState(false);
  const [selectedId, setSelectedId] = useState(EASINGS[0].id);

  const selected = EASINGS.find((e) => e.id === selectedId) ?? EASINGS[0];

  return (
    <section id="easing" className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Custom cubic-bezier easing
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
              Click any curve to inspect its slope, then hit Replay to race all tokens over the same distance.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setReduced((v) => !v)}
              className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                reduced
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] text-[var(--ink-muted)]'
              }`}
            >
              {reduced ? 'Reduced motion: ON' : 'Simulate reduced motion'}
            </button>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(
                  `:root {\n  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);\n  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);\n  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);\n}`,
                );
                setCopiedTokens(true);
                setTimeout(() => setCopiedTokens(false), 1500);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold"
            >
              {copiedTokens ? <Check size={13} weight="bold" /> : <Copy size={13} />}
              {copiedTokens ? 'Copied' : 'Copy CSS tokens'}
            </button>
            <button
              type="button"
              onClick={() => setEasingDir((v) => !v)}
              className="btn-roll h-9 rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              <Play size={12} weight="fill" />
              Replay curves
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px] lg:items-center">
          <div className="space-y-3">
            {EASINGS.map((e) => {
              const isSelected = e.id === selected.id;
              return (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setSelectedId(e.id)}
                  className={`grid w-full cursor-pointer items-center gap-3 rounded-2xl border p-2.5 text-left transition-colors sm:grid-cols-[190px_1fr] ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--border)] bg-[var(--surface-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="pl-2">
                    <span className={`block font-mono text-xs font-semibold ${e.muted ? 'text-[var(--ink-faint)]' : 'text-[var(--ink)]'}`}>
                      {e.label}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                      ({e.tuple})
                    </span>
                  </div>
                  <div className="h-9 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)] p-1 [container-type:inline-size]">
                    <div
                      style={{
                        transform: easingDir ? 'translateX(calc(100cqw - 34px))' : 'translateX(0)',
                        transition: reduced ? 'none' : `transform 760ms ${e.curve}`,
                      }}
                      className={`h-6.5 w-6.5 rounded-full ${e.muted ? 'bg-[var(--ink-faint)]' : 'bg-[var(--accent)]'}`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live SVG Bezier Inspector */}
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] p-6 text-center">
            <BezierGraph pts={selected.pts} muted={selected.muted} />
            <div>
              <p className="font-mono text-xs font-semibold text-[var(--ink)]">
                {selected.label}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[var(--accent)]">
                cubic-bezier({selected.tuple})
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                {selected.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
