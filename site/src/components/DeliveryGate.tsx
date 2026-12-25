import { Check, CheckCircle, Copy, WarningCircle } from '@phosphor-icons/react';
import { useState } from 'react';

const GATES = [
  { id: 'gpu', label: 'GPU-only & interruptible motion (no transition: all)', note: 'Animate transform, opacity, clip-path; use transitions/springs over @keyframes.' },
  { id: 'timing', label: 'Frequency timing & asymmetric exits', note: 'High-freq actions <=150ms; exits run faster than enters.' },
  { id: 'reduced', label: 'prefers-reduced-motion & @media (hover: hover)', note: 'Collapse motion when requested; prevent latched touch hovers.' },
  { id: 'sticky', label: 'Sticky safe, scroll-padding & portaled overlays', note: 'Portal menus to document.body; pad scroll for sticky headers.' },
  { id: 'geometry', label: 'Concentric radii & pure B/W image outlines', note: 'outerRadius = innerRadius + padding; oklch 0/1 at 0.1 inset outline.' },
  { id: 'contrast', label: 'Light + dark contrast, 100dvh & 16px iOS inputs', note: '3:1 focus/input borders; prevent mobile Safari jump & input zoom.' },
  { id: 'worstcase', label: 'Worst-case data & zero CLS (tabular-nums)', note: 'Test long/short/empty/non-Latin strings with min-width: 0.' },
  { id: 'confirm', label: 'Custom confirm dialogs on destructive actions', note: 'Replace window.confirm with role="alertdialog".' },
  { id: 'descenders', label: 'No clipped descenders or colliding badges', note: 'Add pb-[0.14em] on masked reveals; keep badges in flow.' },
  { id: 'thumbs', label: 'Segmented thumbs outside grid flow', note: 'Position sliding thumbs absolutely behind buttons.' },
  { id: 'honest', label: 'No fake stats, slop gradients, or eyebrow clutter', note: 'Use real capabilities and hairline neutral surfaces.' },
  { id: 'copy', label: 'Clean copy (no em-dashes, middle-dots, or internal jargon)', note: 'Short plain labels, direct "you" voice, whole i18n strings.' },
];

export function DeliveryGate() {
  const [checked, setChecked] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(GATES.map((g) => [g.id, true])),
  );
  const [copied, setCopied] = useState(false);

  const passCount = GATES.filter((g) => checked[g.id]).length;
  const allPass = passCount === GATES.length;

  function buildReport() {
    const lines = [
      '| Gate | Status |',
      '|---|---|',
      ...GATES.map((g) => `| ${g.label} | ${checked[g.id] ? 'PASS' : 'FAIL'} |`),
    ];
    return lines.join('\n');
  }

  return (
    <section id="gate" className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Mandatory delivery gate
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
              Toggle each rule to audit a screen before shipping, then copy the markdown report into your PR or chat.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {!allPass && (
              <button
                type="button"
                onClick={() => setChecked(Object.fromEntries(GATES.map((g) => [g.id, true])))}
                className="cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                Pass all
              </button>
            )}
            <span
              className={`rounded-full border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums ${
                allPass
                  ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'border-amber-500/35 bg-amber-500/10 text-amber-600 dark:text-amber-400'
              }`}
            >
              {allPass ? `Ready to ship (${passCount}/${GATES.length})` : `${passCount} / ${GATES.length} PASS`}
            </span>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(buildReport());
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="btn-roll h-9 rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              {copied ? <Check size={13} weight="bold" /> : <Copy size={13} />}
              {copied ? 'Copied report' : 'Copy report'}
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {GATES.map((g) => {
            const pass = checked[g.id];
            return (
              <button
                key={g.id}
                type="button"
                aria-pressed={pass}
                onClick={() => setChecked((prev) => ({ ...prev, [g.id]: !prev[g.id] }))}
                className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${
                  pass
                    ? allPass
                      ? 'border-emerald-500/25 bg-[var(--surface)] hover:border-emerald-500/45'
                      : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                    : 'border-amber-500/45 bg-amber-500/[0.06]'
                }`}
              >
                {pass ? (
                  <CheckCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-emerald-500" />
                ) : (
                  <WarningCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-amber-500" />
                )}
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--ink)]">{g.label}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[var(--ink-muted)]">{g.note}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
