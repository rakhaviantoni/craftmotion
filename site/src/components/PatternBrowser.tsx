import { Plus, X } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

type Cat = 'All' | 'Transitions' | 'Hero' | 'Buttons' | 'Scroll' | 'Overlays';

interface PatternItem {
  id: string;
  cat: Exclude<Cat, 'All'>;
  title: string;
  desc: string;
  snippet: string;
}

const ITEMS: PatternItem[] = [
  { id: 'rollover', cat: 'Buttons', title: 'Rollover and Arrow Shift', desc: 'Dual-layer vertical label swap with GPU press scale.', snippet: '.btn:hover .roll-a { transform: translateY(-115%); }\n.btn:hover .roll-b { transform: translateY(0); }' },
  { id: 'sweep', cat: 'Buttons', title: 'Editorial Underline Sweep', desc: 'Clean link at rest with left-to-right hairline sweep on hover.', snippet: '.link::after { transform: scaleX(0); transform-origin: left; }\n.link:hover::after { transform: scaleX(1); }' },
  { id: 'accordion', cat: 'Scroll', title: 'Folding Rows (0fr to 1fr)', desc: 'Pure CSS Grid accordion with zero JS height measurement.', snippet: '.fold { display: grid; grid-template-rows: 0fr; }\n.fold[data-open="true"] { grid-template-rows: 1fr; }' },
  { id: 'trio', cat: 'Scroll', title: 'Flexible Image Trio', desc: 'Three side-by-side panels expanding cleanly on hover.', snippet: '.trio-card { flex: 1; transition: flex 380ms var(--ease-out); }\n.trio-card:hover { flex: 1.7; }' },
  { id: 'drawer', cat: 'Overlays', title: 'Right-Side Drawer', desc: 'Portaled mobile-first drawer with Escape and backdrop dismissal.', snippet: 'transition: transform 320ms var(--ease-drawer);' },
  { id: 'reveal', cat: 'Hero', title: 'Bold Typography Reveal', desc: 'Masked line-by-line upward rise synced to --ease-out.', snippet: '.reveal-line { animation: riseLine 680ms var(--ease-out) both; }' },
  { id: 'fade', cat: 'Transitions', title: 'Sticky-Safe Fade Entry', desc: 'Opacity crossfade with zero transform on sticky ancestors.', snippet: '@keyframes page-enter { from { opacity: 0; } to { opacity: 1; } }' },
  { id: 'clip', cat: 'Transitions', title: 'Clip Reveal Curtain', desc: 'Sharp clip-path inset transition for editorial pages.', snippet: '@keyframes clip-in { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } }' },
  { id: 'segmented', cat: 'Buttons', title: 'Segmented Pill Switch', desc: 'Sliding GPU-translated thumb moving between active modes.', snippet: '.thumb { transform: translateX(calc(var(--idx) * 100%)); transition: transform 220ms var(--ease-out); }' },
  { id: 'press', cat: 'Buttons', title: 'Tactile Press Scale', desc: 'Instant scale-down response on pointer press with crisp rebound.', snippet: '.btn:active { transform: scale(0.97); transition: transform 140ms var(--ease-out); }' },
  { id: 'stagger', cat: 'Transitions', title: 'Staggered List Entry', desc: 'Sequential row entrance using small 45ms animation delays.', snippet: '.item { animation: rise 360ms var(--ease-out) both; animation-delay: calc(var(--i) * 45ms); }' },
  { id: 'progress', cat: 'Scroll', title: 'Reading Progress Rail', desc: 'Zero-layout hairline bar driven purely by transform scaleX.', snippet: '.rail { transform-origin: left; transform: scaleX(var(--progress)); }' },
];

const CATS: Cat[] = ['All', 'Transitions', 'Hero', 'Buttons', 'Scroll', 'Overlays'];

export function PatternBrowser() {
  const [cat, setCat] = useState<Cat>('All');
  const [active, setActive] = useState<PatternItem | null>(null);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openAcc, setOpenAcc] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active]);

  const filtered = ITEMS.filter((i) => cat === 'All' || i.cat === cat);

  return (
    <section id="catalog" className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Interactive pattern catalog
        </h2>
        <p className="mt-2.5 max-w-xl text-sm text-[var(--ink-muted)] sm:text-base">
          Click any pattern to open a live working demo in a portaled stage.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                cat === c
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActive(item);
                setShowCode(false);
                setCopied(false);
                setOpenAcc(false);
                setReplayKey((k) => k + 1);
              }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-left transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
            >
              {/* Live visual miniature stage */}
              <div className="flex h-24 w-full items-center justify-center border-b border-[var(--border)] bg-[var(--bg)] px-4">
                {item.id === 'rollover' && (
                  <span className="inline-flex h-8 items-center rounded-full bg-[var(--accent)] px-4 text-[11px] font-semibold text-white transition-transform duration-200 group-hover:scale-105">
                    Rollover CTA
                  </span>
                )}
                {item.id === 'sweep' && (
                  <span className="editorial-link text-xs font-semibold text-[var(--ink)]">
                    Hover sweep link
                  </span>
                )}
                {item.id === 'accordion' && (
                  <div className="w-full space-y-1.5">
                    <div className="flex items-center justify-between rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1.5 text-[10px] font-semibold">
                      <span>FAQ row</span>
                      <Plus size={10} weight="bold" className="text-[var(--accent)] transition-transform duration-200 group-hover:rotate-45" />
                    </div>
                    <div className="h-1.5 w-full origin-left scale-x-75 rounded-full bg-[var(--border-strong)] transition-transform duration-300 group-hover:scale-x-100" />
                  </div>
                )}
                {item.id === 'trio' && (
                  <div className="flex h-12 w-full gap-1.5">
                    <div className="flex-[1.5] rounded-md bg-[var(--accent)] transition-[flex] duration-300 group-hover:flex-[1]" />
                    <div className="flex-1 rounded-md bg-[var(--border-strong)] transition-[flex] duration-300 group-hover:flex-[1.8]" />
                    <div className="flex-1 rounded-md bg-[var(--border-strong)]" />
                  </div>
                )}
                {item.id === 'drawer' && (
                  <div className="relative h-14 w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                    <div className="absolute inset-y-0 right-0 w-10 border-l border-[var(--accent)]/50 bg-[var(--accent-soft)] transition-transform duration-300 translate-x-2 group-hover:translate-x-0" />
                    <div className="p-2.5">
                      <div className="h-1.5 w-10 rounded-full bg-[var(--border-strong)]" />
                      <div className="mt-1.5 h-1.5 w-14 rounded-full bg-[var(--border)]" />
                    </div>
                  </div>
                )}
                {item.id === 'reveal' && (
                  <span className="font-display text-lg font-extrabold tracking-tight text-[var(--ink)] transition-transform duration-300 group-hover:-translate-y-0.5">
                    Aa Bb Cc
                  </span>
                )}
                {item.id === 'fade' && (
                  <div className="flex items-center gap-2">
                    <span className="h-6 w-6 rounded-md bg-[var(--border)] transition-opacity duration-300 group-hover:opacity-40" />
                    <span className="h-6 w-6 rounded-md bg-[var(--accent)]/60" />
                    <span className="h-6 w-6 rounded-md bg-[var(--accent)]" />
                  </div>
                )}
                {item.id === 'clip' && (
                  <div className="relative h-12 w-24 overflow-hidden rounded-md border border-[var(--border-strong)] bg-[var(--surface)]">
                    <div className="absolute inset-0 origin-left scale-x-50 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-x-75" />
                  </div>
                )}
                {item.id === 'segmented' && (
                  <div className="relative flex w-32 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1">
                    <div className="h-5 w-1/2 rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:translate-x-full" />
                  </div>
                )}
                {item.id === 'press' && (
                  <span className="inline-flex h-8 items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-[11px] font-semibold transition-transform duration-150 group-hover:scale-95">
                    Press 0.97
                  </span>
                )}
                {item.id === 'stagger' && (
                  <div className="flex w-28 flex-col gap-1.5">
                    <div className="h-2 w-full rounded-full bg-[var(--accent)] transition-transform duration-200 group-hover:translate-x-1" />
                    <div className="h-2 w-4/5 rounded-full bg-[var(--border-strong)] transition-transform delay-75 duration-200 group-hover:translate-x-1" />
                    <div className="h-2 w-3/5 rounded-full bg-[var(--border-strong)] transition-transform delay-150 duration-200 group-hover:translate-x-1" />
                  </div>
                )}
                {item.id === 'progress' && (
                  <div className="w-32 rounded-md border border-[var(--border)] bg-[var(--surface)] p-2">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--border)]">
                      <div className="h-full w-full origin-left scale-x-[0.38] bg-[var(--accent)] transition-transform duration-500 group-hover:scale-x-95" />
                    </div>
                    <div className="mt-2 h-1.5 w-3/4 rounded-full bg-[var(--border)]" />
                    <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[var(--border)]" />
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="font-display text-sm font-bold text-[var(--ink)]">{item.title}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[var(--ink-muted)]">{item.desc}</p>
                </div>
                <p className="mt-3 font-mono text-[10px] font-medium text-[var(--accent)]">
                  Open live demo
                </p>
              </div>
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
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          >
            <div
              role="dialog"
              aria-modal="true"
              className="w-full max-w-xl rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] font-semibold text-[var(--accent)]">
                    {active.cat.toUpperCase()}
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-bold">{active.title}</h3>
                </div>
                <button
                  type="button"
                  aria-label="Close demo"
                  onClick={() => setActive(null)}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <X size={15} weight="bold" />
                </button>
              </div>
              <p className="mt-2 text-xs text-[var(--ink-muted)]">{active.desc}</p>

              <div className="mt-5 flex min-h-[160px] flex-col items-center justify-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6">
                {active.id === 'rollover' && (
                  <button
                    type="button"
                    className="btn-roll h-11 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
                  >
                    <span className="roll-mask">
                      <span className="roll-a">Hover and press me</span>
                      <span className="roll-b" aria-hidden="true">Hover and press me</span>
                    </span>
                  </button>
                )}
                {active.id === 'sweep' && (
                  <a
                    href="#catalog"
                    onClick={(e) => e.preventDefault()}
                    className="editorial-link text-lg font-medium text-[var(--ink)]"
                  >
                    Hover across this link
                  </a>
                )}
                {active.id === 'accordion' && (
                  <div className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4">
                    <button
                      type="button"
                      onClick={() => setOpenAcc((v) => !v)}
                      className="flex w-full cursor-pointer items-center justify-between py-3.5 text-left text-sm font-semibold"
                    >
                      <span>Click to expand smoothly</span>
                      <Plus
                        size={15}
                        weight="bold"
                        className={`transition-transform duration-200 ${openAcc ? 'rotate-45 text-[var(--accent)]' : ''}`}
                      />
                    </button>
                    <div className="fold-content" data-open={openAcc ? 'true' : 'false'}>
                      <div className="fold-inner">
                        <p className="pb-4 text-xs leading-relaxed text-[var(--ink-muted)]">
                          Pure CSS Grid 0fr to 1fr transition. Zero JavaScript height measurement.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                {active.id === 'trio' && (
                  <div className="flex h-28 w-full gap-2">
                    {['One', 'Two', 'Three'].map((label) => (
                      <div
                        key={label}
                        className="flex flex-1 cursor-pointer items-end rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-[flex,border-color] duration-300 hover:flex-[1.8] hover:border-[var(--accent)]"
                      >
                        <span className="font-display text-sm font-bold">{label}</span>
                      </div>
                    ))}
                  </div>
                )}
                {active.id === 'drawer' && (
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="btn-roll h-10 rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white"
                  >
                    Open right-side drawer
                  </button>
                )}
                {active.id === 'segmented' && (
                  <div className="relative grid w-52 grid-cols-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1">
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-[var(--accent)] transition-transform duration-200 ${
                        openAcc ? 'translate-x-full' : 'translate-x-0'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setOpenAcc(false)}
                      className={`relative z-10 h-8 cursor-pointer text-xs font-semibold transition-colors ${!openAcc ? 'text-white' : 'text-[var(--ink-muted)]'}`}
                    >
                      Split
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpenAcc(true)}
                      className={`relative z-10 h-8 cursor-pointer text-xs font-semibold transition-colors ${openAcc ? 'text-white' : 'text-[var(--ink-muted)]'}`}
                    >
                      Curtain
                    </button>
                  </div>
                )}
                {active.id === 'press' && (
                  <button
                    type="button"
                    className="h-11 cursor-pointer rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-white transition-transform duration-150 active:scale-[0.95]"
                  >
                    Press and hold me
                  </button>
                )}
                {active.id === 'stagger' && (
                  <div key={replayKey} className="flex w-full max-w-xs flex-col gap-2">
                    {['GPU properties only', 'Custom easing tokens', 'Zero AI-slop copy'].map((label, idx) => (
                      <div
                        key={label}
                        style={{ animationDelay: `${idx * 70}ms` }}
                        className="reveal-line rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold"
                      >
                        {label}
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => setReplayKey((k) => k + 1)}
                      className="mt-1 self-center cursor-pointer rounded-full border border-[var(--border-strong)] px-4 py-1 text-[11px] font-medium"
                    >
                      Replay stagger
                    </button>
                  </div>
                )}
                {active.id === 'progress' && (
                  <div className="flex w-full max-w-xs flex-col gap-3">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-strong)]">
                      <div
                        className={`h-full w-full origin-left bg-[var(--accent)] transition-transform duration-500 ${
                          openAcc ? 'scale-x-100' : 'scale-x-[0.28]'
                        }`}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenAcc((v) => !v)}
                      className="self-center cursor-pointer rounded-full border border-[var(--border-strong)] px-4 py-1 text-[11px] font-medium"
                    >
                      {openAcc ? 'Reset to 28%' : 'Simulate scroll to 100%'}
                    </button>
                  </div>
                )}
                {(active.id === 'reveal' || active.id === 'fade' || active.id === 'clip') && (
                  <div className="flex flex-col items-center gap-3">
                    <div key={replayKey} className="-mb-[0.14em] overflow-hidden pb-[0.14em]">
                      <p className="reveal-line font-display text-2xl leading-[1.1] font-extrabold text-[var(--ink)]">
                        {active.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReplayKey((k) => k + 1)}
                      className="cursor-pointer rounded-full border border-[var(--border-strong)] px-4 py-1.5 text-xs font-medium"
                    >
                      Replay
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowCode((v) => !v)}
                  className="cursor-pointer rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  {showCode ? 'Hide code' : 'Show code'}
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await navigator.clipboard.writeText(active.snippet);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1400);
                  }}
                  className="cursor-pointer rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-white"
                >
                  {copied ? 'Copied' : 'Copy snippet'}
                </button>
              </div>
              {showCode && (
                <pre className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-[11px] leading-relaxed">
                  {active.snippet}
                </pre>
              )}
            </div>
          </div>,
          document.body,
        )}

      {drawerOpen &&
        createPortal(
          <div
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setDrawerOpen(false);
            }}
            className="fixed inset-0 z-[110] flex justify-end bg-black/45 backdrop-blur-xs"
          >
            <aside className="flex h-full w-72 flex-col justify-between border-l border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-base font-bold">Mobile drawer</span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)]"
                  >
                    <X size={14} weight="bold" />
                  </button>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[var(--ink-muted)]">
                  Portaled straight to document.body with backdrop blur and Escape dismissal.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="w-full cursor-pointer rounded-full bg-[var(--accent)] py-2 text-xs font-semibold text-white"
              >
                Close drawer
              </button>
            </aside>
          </div>,
          document.body,
        )}
    </section>
  );
}
