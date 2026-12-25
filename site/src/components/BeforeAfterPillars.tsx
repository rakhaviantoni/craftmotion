import { useState } from 'react';
import { createPortal } from 'react-dom';
import { CompareCurtain } from './CompareCurtain';
import { SelectDropdown } from './SelectDropdown';

type PillarId = 'motion' | 'overlay' | 'sticky' | 'confirm';

const PILLARS: Array<{ id: PillarId; name: string; sub: string }> = [
  { id: 'motion', name: 'Smooth Motion', sub: 'GPU transforms vs layout jitter' },
  { id: 'overlay', name: 'Dropdown Clipping', sub: 'Portaled menu vs clipped table' },
  { id: 'sticky', name: 'Sticky Sidebars', sub: 'Locked rail vs broken transform' },
  { id: 'confirm', name: 'Confirm Dialogs', sub: 'Custom modal vs browser alert' },
];

export function BeforeAfterPillars() {
  const [active, setActive] = useState<PillarId>('motion');
  const [view, setView] = useState<'split' | 'curtain'>('split');
  const [plan, setPlan] = useState('Pro ($20/mo)');
  const [confirmOpen, setConfirmOpen] = useState(false);

  const beforeCard = (
    <div className="flex h-full flex-col justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <span className="inline-flex w-fit rounded-full bg-red-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-red-600 dark:text-red-400">
        Before
      </span>
      {active === 'motion' && (
        <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold">Pro Plan</p>
              <p className="text-[11px] text-[var(--ink-muted)]">For growing teams</p>
            </div>
            <p className="font-display text-2xl font-extrabold">$20/mo</p>
          </div>
          <button
            type="button"
            style={{ transition: 'padding 0.35s ease, letter-spacing 0.35s ease' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.padding = '14px 22px';
              e.currentTarget.style.letterSpacing = '0.07em';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.padding = '9px 14px';
              e.currentTarget.style.letterSpacing = '0';
            }}
            className="w-full cursor-pointer rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)]"
          >
            Start free trial (hover to see layout shift)
          </button>
        </div>
      )}
      {active === 'overlay' && (
        <div className="mt-4 overflow-x-auto overflow-y-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[var(--border)] font-mono text-[10px] text-[var(--ink-faint)]">
              <tr>
                <th className="px-4 py-2.5">WORKSPACE</th>
                <th className="px-4 py-2.5">PLAN</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-4 py-3 font-semibold">Acme Cloud</td>
                <td className="relative px-4 py-3">
                  <span className="inline-flex rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs">
                    {plan}
                  </span>
                  <div className="absolute top-11 left-4 w-36 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-1 shadow-lg">
                    <div className="rounded bg-[var(--accent-soft)] px-2 py-1">Starter</div>
                    <div className="px-2 py-1">Pro</div>
                    <div className="px-2 py-1">Scale</div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
      {active === 'sticky' && (
        <div className="mt-4 h-44 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
          <div className="grid grid-cols-[110px_1fr] gap-3" style={{ transform: 'translateZ(0)' }}>
            <div className="h-fit rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5 text-xs font-bold">
              Not sticky
            </div>
            <div className="space-y-2.5 text-xs">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
                  Step {n}: Scroll down to watch the left column vanish.
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {active === 'confirm' && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
          <div>
            <p className="text-sm font-semibold">Production API key</p>
            <p className="text-xs text-[var(--ink-muted)]">Read and write access</p>
          </div>
          <button
            type="button"
            onClick={() => window.confirm('Revoke production API key?')}
            className="cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium"
          >
            Revoke key
          </button>
        </div>
      )}
    </div>
  );

  const afterCard = (
    <div className="flex h-full flex-col justify-center rounded-2xl border border-[var(--accent)]/45 bg-[var(--surface)] p-6">
      <span className="inline-flex w-fit rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
        After
      </span>
      {active === 'motion' && (
        <div className="mt-4 rounded-xl border border-[var(--accent)]/40 bg-[var(--bg)] p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold">Pro Plan</p>
              <p className="text-[11px] text-[var(--ink-muted)]">For growing teams</p>
            </div>
            <p className="font-display text-2xl font-extrabold text-[var(--accent)]">$20/mo</p>
          </div>
          <button
            type="button"
            className="btn-roll h-10 w-full rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            <span className="roll-mask">
              <span className="roll-a">Start free trial</span>
              <span className="roll-b" aria-hidden="true">Start free trial</span>
            </span>
          </button>
        </div>
      )}
      {active === 'overlay' && (
        <div className="mt-4 overflow-x-auto rounded-xl border border-[var(--accent)]/40 bg-[var(--bg)]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[var(--border)] font-mono text-[10px] text-[var(--ink-faint)]">
              <tr>
                <th className="px-4 py-2.5">WORKSPACE</th>
                <th className="px-4 py-2.5">PLAN</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-4 py-3 font-semibold">Acme Cloud</td>
                <td className="w-44 px-4 py-2.5">
                  <SelectDropdown
                    ariaLabel="Select workspace plan"
                    value={plan}
                    onChange={setPlan}
                    options={['Starter ($0)', 'Pro ($20/mo)', 'Scale ($49/mo)']}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
      {active === 'sticky' && (
        <div className="mt-4 h-44 overflow-y-auto rounded-xl border border-[var(--accent)]/40 bg-[var(--bg)] p-4">
          <div className="grid grid-cols-[110px_1fr] gap-3">
            <div className="sticky top-0 h-fit rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] p-2.5 text-xs font-bold">
              Locked
            </div>
            <div className="space-y-2.5 text-xs">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
                  Step {n}: Left column stays pinned cleanly.
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {active === 'confirm' && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[var(--accent)]/40 bg-[var(--bg)] p-4">
          <div>
            <p className="text-sm font-semibold">Production API key</p>
            <p className="text-xs text-[var(--ink-muted)]">Read and write access</p>
          </div>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="btn-roll h-9 rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            Revoke key
          </button>
        </div>
      )}
    </div>
  );

  return (
    <section id="sandbox" className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Before and after, in real UI scenarios
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              Toggle any pillar below and interact directly with both sides, or switch to Curtain mode to swipe across.
            </p>
          </div>
          {active === 'motion' && (
            <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] p-1">
              {([
                { id: 'split', label: 'Side by side' },
                { id: 'curtain', label: 'Drag curtain' },
              ] as const).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setView(m.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    view === m.id
                      ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => {
            const on = p.id === active;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setActive(p.id);
                  if (p.id !== 'motion') setView('split');
                }}
                className={`cursor-pointer rounded-2xl border p-4 text-left transition-colors ${
                  on
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <p className="font-mono text-xs font-semibold text-[var(--ink)]">{p.name}</p>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">{p.sub}</p>
              </button>
            );
          })}
        </div>

        {view === 'split' ? (
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {beforeCard}
            {afterCard}
          </div>
        ) : (
          <div className="mt-5">
            <CompareCurtain
              key={active}
              heightClass="h-[270px]"
              beforeLabel="Before"
              afterLabel="After"
              ariaLabel={`Drag to compare ${active} before and after`}
              before={beforeCard}
              after={afterCard}
            />
          </div>
        )}
      </div>

      {confirmOpen &&
        createPortal(
          <div
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setConfirmOpen(false);
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          >
            <div
              role="alertdialog"
              aria-modal="true"
              className="w-full max-w-md rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-2xl"
            >
              <h3 className="font-display text-lg font-bold">Revoke production API key?</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                Services using this key will lose access immediately. Generate a new key anytime in settings.
              </p>
              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmOpen(false)}
                  className="cursor-pointer rounded-full border border-[var(--border)] px-4 py-1.5 text-xs font-medium text-[var(--ink-muted)]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmOpen(false)}
                  className="cursor-pointer rounded-full bg-red-600 px-4 py-1.5 text-xs font-semibold text-white"
                >
                  Revoke key
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
