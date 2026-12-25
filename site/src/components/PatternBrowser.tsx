import { MagnifyingGlass, Plus, X } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

type Cat = 'All' | 'Transitions' | 'Hero' | 'Buttons' | 'Scroll' | 'Overlays' | 'Craft';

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
  { id: 'sticky-list', cat: 'Scroll', title: 'Sticky Narrative List', desc: 'Locked left heading column paired with scrolling numbered steps.', snippet: '.rail { position: sticky; top: 2rem; align-self: start; }' },
  { id: 'hover-list', cat: 'Hero', title: 'Masked Hover List', desc: 'Clean rows swapping a live visual frame cleanly on hover.', snippet: '.preview { opacity: 0; transform: scale(0.98); }\n.row:hover .preview { opacity: 1; transform: scale(1); }' },
  { id: 'expanding-media', cat: 'Hero', title: 'Expanding Media Frame', desc: 'Product canvas unfolds smoothly from scale(0.94) to full width.', snippet: '.frame { transform: scale(0.94); transition: transform 420ms var(--ease-out); }\n.frame[data-open="true"] { transform: scale(1); }' },
  { id: 'curtain-preloader', cat: 'Transitions', title: 'Curtain Lift Preloader', desc: 'On-demand sliced curtain lifting cleanly with clip-path inset.', snippet: '.curtain { clip-path: inset(0 0 100% 0); transition: clip-path 520ms var(--ease-in-out); }' },
  { id: 'cmd-k', cat: 'Overlays', title: 'Command Palette (Cmd+K)', desc: 'Portaled quick-jump dialog with live search and Escape dismissal.', snippet: 'createPortal(<CommandDialog onKeyDown={e => e.key === "Escape" && close()} />, document.body);' },
  { id: 'toast', cat: 'Overlays', title: 'Toast Stack', desc: 'Portaled bottom-right status notification with manual dismiss.', snippet: '.toast { transform: translateY(0); transition: transform 220ms var(--ease-out), opacity 180ms; }' },
  { id: 'tilt', cat: 'Hero', title: '3D Tilt Media Card', desc: 'Subtle pointer-tracked perspective rotation with smooth reset.', snippet: 'el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;' },
  { id: 'concentric-radius', cat: 'Craft', title: 'Concentric Border Radius', desc: 'Nested surfaces match outer = inner + padding + border.', snippet: '/* padding: 8px, inner: 10px, border: 1px */\n.outer { border-radius: 19px; padding: 8px; }\n.inner { border-radius: 10px; }' },
  { id: 'image-outline', cat: 'Craft', title: 'Pure B/W Image Outline', desc: 'Inset 1px pure black/white outline prevents tinted edge fringe.', snippet: '.photo {\n  outline: 1px solid oklch(0 0 0 / 0.1);\n  outline-offset: -1px;\n}\n[data-theme="dark"] .photo {\n  outline-color: oklch(1 0 0 / 0.1);\n}' },
  { id: 'optical-align', cat: 'Craft', title: 'Optical Icon Alignment', desc: 'Icon buttons take 2px less padding on the icon side.', snippet: '.btn-icon { padding: 8px 16px 8px 14px; }' },
  { id: 'interrupt-toggle', cat: 'Transitions', title: 'Interruptible State Toggle', desc: 'Transitions retarget smoothly when clicked rapidly mid-flight.', snippet: '.panel {\n  transition: transform 320ms cubic-bezier(0.23, 1, 0.32, 1), opacity 200ms;\n}' },
  { id: 'asymmetric-exit', cat: 'Overlays', title: 'Asymmetric Enter / Exit', desc: 'Menus enter at 250ms and exit faster at 140ms.', snippet: '.menu[data-open="true"] { transition-duration: 250ms; }\n.menu[data-open="false"] { transition-duration: 140ms; }' },
  { id: 'hover-gate', cat: 'Buttons', title: 'Touch-Safe Hover Gate', desc: 'Hovers run inside @media (hover: hover) with no tap flash.', snippet: 'button { -webkit-tap-highlight-color: transparent; }\n@media (hover: hover) { button:hover { transform: translateY(-1px); } }' },
  { id: 'tabular-cls', cat: 'Scroll', title: 'Zero-Shift Tabular Digits', desc: 'tabular-nums prevents width jitter when live numbers update.', snippet: '.counter { font-variant-numeric: tabular-nums; }' },
  { id: 'worst-case', cat: 'Craft', title: 'Worst-Case Data Toggle', desc: 'Stress-test flex rows with long names using min-width: 0.', snippet: '.row-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }' },
];

const CATS: Cat[] = ['All', 'Transitions', 'Hero', 'Buttons', 'Scroll', 'Overlays', 'Craft'];

export function PatternBrowser() {
  const [cat, setCat] = useState<Cat>('All');
  const [active, setActive] = useState<PatternItem | null>(null);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openAcc, setOpenAcc] = useState(false);
  const [hoverIdx, setHoverIdx] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [toasts, setToasts] = useState<Array<{ id: number; text: string }>>([]);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [replayKey, setReplayKey] = useState(0);
  const [outerPad, setOuterPad] = useState(10);
  const [interruptOn, setInterruptOn] = useState(false);
  const [asymOpen, setAsymOpen] = useState(false);
  const [liveCount, setLiveCount] = useState(1111);
  const [worstMode, setWorstMode] = useState(false);

  useEffect(() => {
    if (!active && !cmdOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (cmdOpen) setCmdOpen(false);
        else setActive(null);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active, cmdOpen]);

  const filtered = ITEMS.filter((i) => cat === 'All' || i.cat === cat);

  return (
    <section id="catalog" className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Interactive pattern catalog
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-[var(--ink-muted)] sm:text-base">
              27 live interactive demos covering motion physics, interruptibility, surface geometry, and mobile polish. Click any card to test it and copy the snippet.
            </p>
          </div>
          <a
            href="https://github.com/rakhaviantoni/craftmotion/blob/main/skills/craftmotion/SKILL.md#pattern-catalog--best-fit-guide"
            target="_blank"
            rel="noreferrer"
            className="editorial-link inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]"
          >
            View all 11 categories in SKILL.md
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {CATS.map((c) => {
            const count = c === 'All' ? ITEMS.length : ITEMS.filter((i) => i.cat === c).length;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  cat === c
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {c}
                <span className="font-mono text-[10px] opacity-70 tabular-nums">{count}</span>
              </button>
            );
          })}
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
                {item.id === 'sticky-list' && (
                  <div className="grid w-32 grid-cols-[1fr_1.4fr] gap-2">
                    <div className="h-8 rounded-md bg-[var(--accent)]" />
                    <div className="space-y-1.5">
                      <div className="h-3.5 rounded-sm bg-[var(--border-strong)] transition-transform duration-300 group-hover:-translate-y-1" />
                      <div className="h-3.5 rounded-sm bg-[var(--border-strong)] transition-transform duration-300 group-hover:-translate-y-1" />
                    </div>
                  </div>
                )}
                {item.id === 'hover-list' && (
                  <div className="flex w-32 items-center gap-2">
                    <div className="flex-1 space-y-1.5">
                      <div className="h-1.5 w-full rounded-full bg-[var(--accent)]" />
                      <div className="h-1.5 w-4/5 rounded-full bg-[var(--border-strong)]" />
                      <div className="h-1.5 w-3/5 rounded-full bg-[var(--border-strong)]" />
                    </div>
                    <div className="h-10 w-10 rounded-lg border border-[var(--accent)]/50 bg-[var(--accent-soft)] transition-transform duration-300 group-hover:scale-105" />
                  </div>
                )}
                {item.id === 'expanding-media' && (
                  <div className="h-11 w-28 scale-90 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-2 transition-transform duration-300 group-hover:scale-100 group-hover:border-[var(--accent)]">
                    <div className="h-full w-full rounded-sm bg-[var(--accent-soft)]" />
                  </div>
                )}
                {item.id === 'curtain-preloader' && (
                  <div className="relative h-12 w-28 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--surface)]">
                    <div
                      className="absolute inset-0 bg-[var(--accent)] transition-transform duration-500 group-hover:-translate-y-full"
                    />
                    <span className="flex h-full items-center justify-center font-mono text-[9px] font-semibold text-[var(--ink)]">
                      REVEALED
                    </span>
                  </div>
                )}
                {item.id === 'cmd-k' && (
                  <div className="flex w-32 items-center justify-between rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-2 text-[10px] text-[var(--ink-muted)] transition-colors group-hover:border-[var(--accent)]">
                    <span className="inline-flex items-center gap-1">
                      <MagnifyingGlass size={11} weight="bold" />
                      Jump...
                    </span>
                    <kbd className="rounded border border-[var(--border)] px-1 font-mono text-[9px]">K</kbd>
                  </div>
                )}
                {item.id === 'toast' && (
                  <div className="flex w-32 flex-col gap-1">
                    <div className="h-2.5 w-24 self-end rounded-md border border-[var(--border-strong)] bg-[var(--surface)] opacity-60" />
                    <div className="flex items-center gap-1.5 rounded-md border border-[var(--accent)]/50 bg-[var(--surface)] px-2 py-1.5 text-[9px] font-semibold transition-transform duration-200 group-hover:-translate-y-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Saved changes
                    </div>
                  </div>
                )}
                {item.id === 'tilt' && (
                  <div className="h-12 w-24 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-2 shadow-sm transition-transform duration-300 group-hover:[transform:perspective(400px)_rotateX(8deg)_rotateY(-12deg)]">
                    <div className="h-2 w-10 rounded-full bg-[var(--accent)]" />
                    <div className="mt-1.5 h-1.5 w-14 rounded-full bg-[var(--border-strong)]" />
                  </div>
                )}
                {item.id === 'concentric-radius' && (
                  <div className="rounded-[18px] border border-[var(--border-strong)] bg-[var(--surface)] p-2">
                    <div className="h-8 w-16 rounded-[9px] bg-[var(--accent-soft)]" />
                  </div>
                )}
                {item.id === 'image-outline' && (
                  <div className="img-outline h-12 w-24 rounded-lg bg-gradient-to-br from-zinc-300 via-zinc-100 to-zinc-400 dark:from-zinc-700 dark:via-zinc-800 dark:to-zinc-600" />
                )}
                {item.id === 'optical-align' && (
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] py-1.5 pl-2.5 pr-3.5 text-[10px] font-semibold text-white">
                    <Plus size={11} weight="bold" />
                    New
                  </div>
                )}
                {item.id === 'interrupt-toggle' && (
                  <div className="h-3 w-24 overflow-hidden rounded-full bg-[var(--border)] p-0.5">
                    <div className="h-2 w-10 rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:translate-x-12" />
                  </div>
                )}
                {item.id === 'asymmetric-exit' && (
                  <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-[9px] font-mono text-[var(--ink-muted)] shadow-xs">
                    250ms / 140ms
                  </div>
                )}
                {item.id === 'hover-gate' && (
                  <div className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-[10px] font-semibold text-[var(--ink)]">
                    @media (hover)
                  </div>
                )}
                {item.id === 'tabular-cls' && (
                  <span className="font-mono text-sm font-bold tabular-nums text-[var(--ink)]">
                    $1,248.00
                  </span>
                )}
                {item.id === 'worst-case' && (
                  <div className="w-28 truncate rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1.5 text-[10px] font-medium text-[var(--ink)]">
                    Alexandria-Maximilian
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="font-mono text-[9px] font-semibold tracking-[0.06em] text-[var(--ink-faint)] uppercase">
                    {item.cat}
                  </span>
                  <p className="font-display mt-1 text-sm font-bold text-[var(--ink)]">{item.title}</p>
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
                {active.id === 'sticky-list' && (
                  <div className="h-40 w-full overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                    <div className="grid grid-cols-[110px_1fr] gap-3">
                      <div className="sticky top-0 h-fit rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] p-2.5">
                        <p className="font-display text-xs font-bold text-[var(--ink)]">Pinned rail</p>
                        <p className="mt-0.5 text-[10px] text-[var(--ink-muted)]">Stays locked</p>
                      </div>
                      <div className="space-y-2">
                        {['01 Audit transitions', '02 Portal overlays', '03 Lock sticky ancestors', '04 Verify contrast'].map((step) => (
                          <div key={step} className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-xs font-medium">
                            {step}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {active.id === 'hover-list' && (
                  <div className="grid w-full gap-4 sm:grid-cols-[1fr_160px]">
                    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                      {[
                        { label: 'Hero reveal', detail: 'Descender-safe masked rise', tint: '#ff5941' },
                        { label: 'Drag curtain', detail: 'Keyboard + pointer clip-path', tint: '#10b981' },
                        { label: 'Portaled menu', detail: 'Zero table/header clipping', tint: '#2563eb' },
                      ].map((row, idx) => (
                        <button
                          key={row.label}
                          type="button"
                          onMouseEnter={() => setHoverIdx(idx)}
                          onClick={() => setHoverIdx(idx)}
                          className={`flex w-full cursor-pointer items-center justify-between py-2.5 text-left text-xs font-semibold transition-colors ${
                            hoverIdx === idx ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                          }`}
                        >
                          <span>{row.label}</span>
                          <span className="font-mono text-[10px] text-[var(--ink-faint)]">0{idx + 1}</span>
                        </button>
                      ))}
                    </div>
                    <div
                      key={hoverIdx}
                      className="flex flex-col justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-4"
                      style={{
                        borderColor: ['#ff5941', '#10b981', '#2563eb'][hoverIdx],
                      }}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: ['#ff5941', '#10b981', '#2563eb'][hoverIdx] }}
                      />
                      <p className="text-xs font-bold text-[var(--ink)]">
                        {['Hero reveal', 'Drag curtain', 'Portaled menu'][hoverIdx]}
                      </p>
                      <p className="text-[10px] text-[var(--ink-muted)]">
                        {['Descender-safe masked rise', 'Keyboard + pointer clip-path', 'Zero table/header clipping'][hoverIdx]}
                      </p>
                    </div>
                  </div>
                )}
                {active.id === 'expanding-media' && (
                  <div className="flex w-full flex-col items-center gap-3">
                    <div
                      className={`w-full rounded-2xl border border-[var(--accent)]/60 bg-[var(--surface)] p-6 text-center transition-transform duration-500 ${
                        openAcc ? 'scale-100' : 'scale-[0.86]'
                      }`}
                    >
                      <p className="font-display text-lg font-extrabold">Full-width reveal frame</p>
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">
                        Unfolds smoothly with transform scale only
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenAcc((v) => !v)}
                      className="cursor-pointer rounded-full border border-[var(--border-strong)] px-4 py-1 text-[11px] font-medium"
                    >
                      {openAcc ? 'Collapse to 0.86' : 'Expand to 1.00'}
                    </button>
                  </div>
                )}
                {active.id === 'curtain-preloader' && (
                  <div className="flex w-full flex-col items-center gap-3">
                    <div className="relative h-28 w-full max-w-sm overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]">
                      <div className="flex h-full items-center justify-center">
                        <span className="font-display text-2xl font-extrabold text-[var(--ink)]">
                          craftmotion
                        </span>
                      </div>
                      <div
                        style={{
                          clipPath: openAcc ? 'inset(0 0 100% 0)' : 'inset(0 0 0 0)',
                          transition: 'clip-path 560ms cubic-bezier(0.77, 0, 0.175, 1)',
                        }}
                        className="absolute inset-0 flex items-center justify-center bg-[var(--accent)] font-mono text-xs font-semibold text-white"
                      >
                        LOADING CURTAIN
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenAcc((v) => !v)}
                      className="cursor-pointer rounded-full border border-[var(--border-strong)] px-4 py-1 text-[11px] font-medium"
                    >
                      {openAcc ? 'Reset curtain' : 'Lift curtain'}
                    </button>
                  </div>
                )}
                {active.id === 'cmd-k' && (
                  <button
                    type="button"
                    onClick={() => {
                      setCmdQuery('');
                      setCmdOpen(true);
                    }}
                    className="btn-roll h-10 rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white"
                  >
                    <MagnifyingGlass size={14} weight="bold" />
                    Open Command Palette
                  </button>
                )}
                {active.id === 'toast' && (
                  <button
                    type="button"
                    onClick={() => {
                      const id = Date.now();
                      setToasts((prev) => [...prev.slice(-2), { id, text: 'Changes saved to production' }]);
                      setTimeout(() => {
                        setToasts((prev) => prev.filter((t) => t.id !== id));
                      }, 3200);
                    }}
                    className="btn-roll h-10 rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white"
                  >
                    Trigger toast notification
                  </button>
                )}
                {active.id === 'tilt' && (
                  <div
                    onMouseMove={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      const px = (e.clientX - r.left) / r.width - 0.5;
                      const py = (e.clientY - r.top) / r.height - 0.5;
                      setTilt({ rx: -py * 16, ry: px * 18 });
                    }}
                    onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
                    style={{
                      transform: `perspective(800px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                      transition: tilt.rx === 0 && tilt.ry === 0 ? 'transform 320ms cubic-bezier(0.23, 1, 0.32, 1)' : 'none',
                    }}
                    className="flex h-36 w-full max-w-xs cursor-move flex-col justify-between rounded-2xl border border-[var(--accent)]/50 bg-[var(--surface)] p-5 shadow-xl will-change-transform"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                    <div>
                      <p className="font-display text-lg font-bold">Move cursor across</p>
                      <p className="text-xs text-[var(--ink-muted)]">GPU perspective rotation</p>
                    </div>
                  </div>
                )}
                {active.id === 'concentric-radius' && (
                  <div className="flex flex-col items-center gap-4">
                    <div
                      style={{ padding: `${outerPad}px`, borderRadius: `${10 + outerPad + 1}px` }}
                      className="border border-[var(--border-strong)] bg-[var(--surface)] transition-[padding,border-radius] duration-200"
                    >
                      <div className="flex h-20 w-44 items-center justify-center rounded-[10px] bg-[var(--accent-soft)] font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
                        outer {11 + outerPad}px
                      </div>
                    </div>
                    <label className="flex items-center gap-3 text-xs text-[var(--ink-muted)]">
                      <span>Padding</span>
                      <input
                        type="range"
                        min={4}
                        max={22}
                        value={outerPad}
                        onChange={(e) => setOuterPad(Number(e.target.value))}
                        className="accent-[var(--accent)]"
                      />
                      <span className="font-mono tabular-nums">{outerPad}px</span>
                    </label>
                  </div>
                )}
                {active.id === 'image-outline' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="h-20 w-32 rounded-xl border-2 border-[var(--accent)]/40 bg-gradient-to-br from-zinc-200 to-zinc-400 dark:from-zinc-700 dark:to-zinc-900" />
                      <p className="mt-2 font-mono text-[10px] text-[var(--ink-faint)]">Tinted fringe</p>
                    </div>
                    <div className="text-center">
                      <div className="img-outline h-20 w-32 rounded-xl bg-gradient-to-br from-zinc-200 to-zinc-400 dark:from-zinc-700 dark:to-zinc-900" />
                      <p className="mt-2 font-mono text-[10px] text-[var(--accent)]">oklch 0/1 @ 0.1</p>
                    </div>
                  </div>
                )}
                {active.id === 'optical-align' && (
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <div className="text-center">
                      <button type="button" className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-xs font-semibold border border-[var(--border-strong)]">
                        <Plus size={13} weight="bold" />
                        Add step
                      </button>
                      <p className="mt-1.5 font-mono text-[10px] text-[var(--ink-faint)]">Equal 16 / 16px</p>
                    </div>
                    <div className="text-center">
                      <button type="button" className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] py-2 pl-3.5 pr-4 text-xs font-semibold text-white">
                        <Plus size={13} weight="bold" />
                        Add step
                      </button>
                      <p className="mt-1.5 font-mono text-[10px] text-[var(--accent)]">Optical 14 / 16px</p>
                    </div>
                  </div>
                )}
                {active.id === 'interrupt-toggle' && (
                  <div className="flex flex-col items-center gap-4">
                    <div className="h-10 w-64 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1">
                      <div
                        className={`h-full w-24 rounded-full bg-[var(--accent)] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                          interruptOn ? 'translate-x-[150px]' : 'translate-x-0'
                        }`}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setInterruptOn((v) => !v)}
                      className="cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-1.5 text-xs font-semibold active:scale-[0.96]"
                    >
                      Toggle rapidly (retargets mid-flight)
                    </button>
                  </div>
                )}
                {active.id === 'asymmetric-exit' && (
                  <div className="flex flex-col items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAsymOpen((v) => !v)}
                      className="cursor-pointer rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white active:scale-[0.96]"
                    >
                      {asymOpen ? 'Close menu (140ms)' : 'Open menu (250ms)'}
                    </button>
                    <div
                      className={`w-52 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 text-xs shadow-lg transition-[opacity,transform] ${
                        asymOpen
                          ? 'translate-y-0 scale-100 opacity-100 duration-[250ms]'
                          : 'pointer-events-none -translate-y-2 scale-95 opacity-0 duration-[140ms]'
                      }`}
                    >
                      Fast exits feel responsive.
                    </div>
                  </div>
                )}
                {active.id === 'hover-gate' && (
                  <button
                    type="button"
                    className="rounded-full bg-[var(--accent)] px-6 py-2.5 text-xs font-semibold text-white transition-transform duration-150 active:scale-[0.96] [@media(hover:hover)]:hover:-translate-y-0.5"
                  >
                    Touch-safe hover button
                  </button>
                )}
                {active.id === 'tabular-cls' && (
                  <div className="flex flex-col items-center gap-4">
                    <div className="grid grid-cols-2 gap-6 text-center">
                      <div>
                        <p className="font-mono text-xl font-bold text-[var(--ink-muted)]" style={{ fontVariantNumeric: 'proportional-nums' }}>
                          ${liveCount.toLocaleString()}
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-[var(--ink-faint)]">Proportional (jumps)</p>
                      </div>
                      <div>
                        <p className="font-mono text-xl font-bold tabular-nums text-[var(--accent)]">
                          ${liveCount.toLocaleString()}
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-[var(--accent)]">tabular-nums (locked)</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLiveCount((n) => (n === 1111 ? 8888 : 1111))}
                      className="cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-1.5 text-xs font-semibold"
                    >
                      Toggle 1111 / 8888
                    </button>
                  </div>
                )}
                {active.id === 'worst-case' && (
                  <div className="flex w-full max-w-sm flex-col gap-3">
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => setWorstMode((v) => !v)}
                        className="cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1 text-[11px] font-semibold"
                      >
                        {worstMode ? 'Showing: Worst-case data' : 'Showing: Demo data'}
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[var(--ink)]">
                          {worstMode ? 'Alexandria-Maximilian Bartholomew III' : 'Alex Rivera'}
                        </p>
                        <p className="truncate font-mono text-[10px] text-[var(--ink-faint)]">
                          {worstMode ? 'very.long.email.address+testing@international-studio.co.uk' : 'alex@studio.com'}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[var(--accent)]">
                        {worstMode ? '99,482' : '12'}
                      </span>
                    </div>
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

      {cmdOpen &&
        createPortal(
          <div
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setCmdOpen(false);
            }}
            className="fixed inset-0 z-[120] flex items-start justify-center bg-black/50 p-4 pt-24 backdrop-blur-xs"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              className="w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
            >
              <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
                <MagnifyingGlass size={15} className="text-[var(--ink-muted)]" />
                <input
                  autoFocus
                  value={cmdQuery}
                  onChange={(e) => setCmdQuery(e.target.value)}
                  placeholder="Jump to a pattern..."
                  className="w-full bg-transparent text-xs text-[var(--ink)] outline-none placeholder:text-[var(--ink-faint)]"
                />
                <button
                  type="button"
                  onClick={() => setCmdOpen(false)}
                  className="cursor-pointer rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]"
                >
                  Esc
                </button>
              </div>
              <div className="max-h-60 overflow-y-auto p-1.5">
                {ITEMS.filter((i) => i.title.toLowerCase().includes(cmdQuery.toLowerCase())).map((i) => (
                  <button
                    key={i.id}
                    type="button"
                    onClick={() => {
                      setActive(i);
                      setCmdOpen(false);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors hover:bg-[var(--surface-subtle)]"
                  >
                    <span className="font-medium text-[var(--ink)]">{i.title}</span>
                    <span className="font-mono text-[10px] text-[var(--ink-faint)]">{i.cat}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>,
          document.body,
        )}

      {toasts.length > 0 &&
        createPortal(
          <div className="fixed right-5 bottom-5 z-[130] flex flex-col gap-2">
            {toasts.map((t) => (
              <div
                key={t.id}
                role="status"
                className="flex items-center gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 text-xs font-medium text-[var(--ink)] shadow-xl"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>{t.text}</span>
                <button
                  type="button"
                  aria-label="Dismiss notification"
                  onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
                  className="cursor-pointer text-[var(--ink-faint)] hover:text-[var(--ink)]"
                >
                  <X size={13} weight="bold" />
                </button>
              </div>
            ))}
          </div>,
          document.body,
        )}
    </section>
  );
}
