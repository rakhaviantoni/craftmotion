import { ArrowUpRight, Check, Code, Copy, FileCode, GitBranch } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';

const SCROLL_SNIPPET = `// One-way scroll expand: rounded square -> full-bleed (reverses only when scrolling back up)
const t = clamp((vh * 0.85 - rect.top) / (vh * 0.55), 0, 1);
const insetX = (1 - t) * 22; // 22% -> 0%
const insetY = (1 - t) * 14; // 14% -> 0%
const radius = (1 - t) * 30; // 30px -> 0px
bgEl.style.clipPath = \`inset(\${insetY}% \${insetX}% round \${radius}px)\`;`;

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function ScrollChoreography() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const expandBandRef = useRef<HTMLDivElement | null>(null);
  const expandBgRef = useRef<HTMLDivElement | null>(null);
  const strokePathRef = useRef<SVGPathElement | null>(null);

  const [showRibbon, setShowRibbon] = useState(true);
  const [scrollMode, setScrollMode] = useState<'after' | 'before'>('after');
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pathEl = strokePathRef.current;
    const pathLen = pathEl ? pathEl.getTotalLength() : 1400;

    if (pathEl) {
      pathEl.style.strokeDasharray = `${pathLen}`;
      pathEl.style.strokeDashoffset = `${pathLen}`;
    }

    if (mq.matches) {
      if (expandBgRef.current) {
        expandBgRef.current.style.clipPath = 'inset(0% 0% round 0px)';
      }
      if (pathEl) {
        pathEl.style.strokeDashoffset = '0';
      }
      return;
    }

    let curExpand = 0;
    let curStroke = 0;
    let rafId = 0;
    let running = true;

    const tick = () => {
      if (!running) return;
      const vh = window.innerHeight || 1;

      // 1. One-way expand: rounded square -> full-bleed on scroll down, reverses on scroll back up
      if (expandBandRef.current && expandBgRef.current) {
        const r = expandBandRef.current.getBoundingClientRect();
        const raw = clamp((vh * 0.85 - r.top) / (vh * 0.55), 0, 1);
        curExpand += (raw - curExpand) * 0.14;
        const insetX = (1 - curExpand) * 22;
        const insetY = (1 - curExpand) * 14;
        const radius = (1 - curExpand) * 30;
        expandBgRef.current.style.clipPath = `inset(${insetY.toFixed(2)}% ${insetX.toFixed(2)}% round ${radius.toFixed(1)}px)`;
      }

      // 2. Full-section curling background SVG stroke path aligned to viewport center
      if (sectionRef.current && pathEl) {
        const r = sectionRef.current.getBoundingClientRect();
        const traveled = vh * 0.5 - r.top;
        const span = Math.max(1, r.height - vh * 0.15);
        const raw = clamp(traveled / span, 0, 1);
        curStroke += (raw - curStroke) * 0.14;
        const dash = pathLen * (1 - curStroke);
        pathEl.style.strokeDashoffset = dash.toFixed(1);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="scroll"
      ref={sectionRef}
      className="relative border-b border-[var(--border)] bg-[var(--bg)]"
    >
      {/* Full-section curling background SVG stroke path */}
      <svg
        viewBox="0 0 1440 1200"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 h-full w-full transition-opacity duration-300 ${
          showRibbon ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <path
          d="M -40 40 C 320 40, 260 280, 720 260 C 1180 240, 1380 420, 1080 560 C 740 720, 120 620, 260 880 C 380 1090, 960 1120, 1480 1140"
          stroke="var(--border-strong)"
          strokeOpacity="0.4"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          ref={strokePathRef}
          d="M -40 40 C 320 40, 260 280, 720 260 C 1180 240, 1380 420, 1080 560 C 740 720, 120 620, 260 880 C 380 1090, 960 1120, 1480 1140"
          stroke="#ff5941"
          strokeOpacity="0.6"
          strokeWidth="26"
          strokeLinecap="round"
        />
      </svg>

      {/* Header */}
      <div className="relative z-10 mx-auto max-w-[1220px] px-5 pt-20 pb-10 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Scroll-driven UI scenarios
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
              Scroll to expand a centered frame into a full-screen canvas, then switch tabs below to feel flat vs layered stacking.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowRibbon((v) => !v)}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                showRibbon
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)]'
              }`}
            >
              {showRibbon ? 'Ribbon: ON' : 'Ribbon: OFF'}
            </button>
            <button
              type="button"
              onClick={() => setShowCode((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              <Code size={14} weight="bold" />
              {showCode ? 'Hide snippet' : 'View snippet'}
            </button>
          </div>
        </div>

        {showCode && (
          <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2">
              <span className="font-mono text-[10px] text-[var(--ink-faint)]">Full-bleed scroll expand</span>
              <button
                type="button"
                onClick={async () => {
                  await navigator.clipboard.writeText(SCROLL_SNIPPET);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--accent)] px-3 py-1 text-[10px] font-semibold text-white"
              >
                {copied ? <Check size={11} weight="bold" /> : <Copy size={11} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-[var(--ink)]">
              {SCROLL_SNIPPET}
            </pre>
          </div>
        )}
      </div>

      {/* 1. Medium rounded square expanding to FULL-SCREEN background on scroll */}
      <div
        ref={expandBandRef}
        className="relative z-10 flex min-h-[78vh] w-full items-center justify-center py-16"
      >
        <div
          ref={expandBgRef}
          style={{ clipPath: 'inset(14% 22% round 30px)' }}
          className="absolute inset-0 bg-[#0f0f11]/88 backdrop-blur-md will-change-[clip-path]"
        />
        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center text-[#f4f3ee]">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#ff5941]">
            <GitBranch size={13} weight="bold" />
            Design System v2.4
          </span>
          <h3 className="font-display mt-5 text-3xl leading-[1.04] font-extrabold tracking-tight sm:text-5xl">
            From a focused frame to full-bleed immersion.
          </h3>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#a1a09a]">
            Starts as a centered rounded square, expands smoothly edge to edge as you scroll in, and contracts cleanly as you scroll past.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#ff5941] px-5 text-xs font-semibold text-white">
              View changelog
              <ArrowUpRight size={13} weight="bold" />
            </span>
            <span className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 px-5 font-mono text-xs text-[#e7e5df]">
              <FileCode size={14} className="text-[#ff5941]" />
              tokens.css
            </span>
          </div>
        </div>
      </div>

      {/* 2. Single frosted scrollable pane with crisp After / Before tab switcher */}
      <div className="relative z-10 mx-auto max-w-[1220px] px-5 pt-14 pb-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-bold">Compare scroll behavior</h3>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              Switch tabs and scroll the page to feel the difference.
            </p>
          </div>
          <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] p-1">
            {([
              { id: 'after', label: 'After (Sticky stack)' },
              { id: 'before', label: 'Before (Flat)' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setScrollMode(tab.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  scrollMode === tab.id
                    ? tab.id === 'after'
                      ? 'bg-[var(--accent)] text-white shadow-xs'
                      : 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`flex flex-col rounded-2xl border transition-colors ${
            scrollMode === 'after'
              ? 'border-[var(--accent)]/45 bg-[#0f0f11]/65 text-[#f4f3ee]'
              : 'border-red-500/30 bg-[var(--surface)]/65 text-[var(--ink)]'
          }`}
        >
          <div
            className={`flex items-center justify-between border-b px-5 py-3 ${
              scrollMode === 'after' ? 'border-white/10' : 'border-[var(--border)]'
            }`}
          >
            <span
              className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                scrollMode === 'after'
                  ? 'bg-emerald-500/15 text-emerald-400'
                  : 'bg-red-500/15 text-red-600 dark:text-red-400'
              }`}
            >
              {scrollMode === 'after' ? 'After (Sticky stack)' : 'Before (Flat)'}
            </span>
            <span className="font-mono text-[10px] opacity-65">Scroll the page ↓</span>
          </div>

          {scrollMode === 'after' ? (
            <div key="after" className="space-y-6 p-5 sm:p-8">
              <div className="sticky top-20 z-10 rounded-2xl border border-white/12 bg-[#16161a]/95 p-6 shadow-md backdrop-blur-md">
                <p className="font-mono text-[10px] font-semibold text-[#ff5941]">SECTION 01 (PINNED)</p>
                <p className="font-display mt-1.5 text-xl font-bold sm:text-2xl">Build pipeline stays pinned</p>
                <p className="mt-2 max-w-lg text-xs leading-relaxed text-[#a1a09a] sm:text-sm">
                  Zero transformed ancestors, so position: sticky locks smoothly as you scroll the page.
                </p>
              </div>
              <div className="sticky top-28 z-20 rounded-2xl border border-[#ff5941]/45 bg-[#1d1c20]/95 p-6 shadow-2xl backdrop-blur-md">
                <p className="font-mono text-[10px] font-semibold text-emerald-400">SECTION 02 (SLIDES OVER)</p>
                <p className="font-display mt-1.5 text-xl font-bold sm:text-2xl">Release v2.4.0 live</p>
                <p className="mt-2 max-w-lg text-xs leading-relaxed text-[#a1a09a] sm:text-sm">
                  Glides directly over Section 01 with clean surface separation and depth.
                </p>
              </div>
              <div className="sticky top-36 z-30 rounded-2xl border border-white/20 bg-[#232227]/95 p-6 shadow-2xl backdrop-blur-md">
                <p className="font-mono text-[10px] font-semibold text-[#f4f3ee]">SECTION 03 (TOP SHEET)</p>
                <p className="font-display mt-1.5 text-xl font-bold sm:text-2xl">Edge monitoring healthy</p>
                <p className="mt-2 max-w-lg text-xs leading-relaxed text-[#a1a09a] sm:text-sm">
                  Three layered sheets aligned cleanly with natural page scroll.
                </p>
              </div>
            </div>
          ) : (
            <div key="before" className="space-y-6 p-5 sm:p-8">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/85 p-6">
                <p className="font-mono text-[10px] font-semibold text-red-500">SECTION 01</p>
                <p className="font-display mt-1.5 text-xl font-bold sm:text-2xl">Build pipeline scrolls straight away</p>
                <p className="mt-2 max-w-lg text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                  No pinning, no depth, and abrupt hard breaks between bands.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/85 p-6">
                <p className="font-mono text-[10px] text-[var(--ink-faint)]">SECTION 02</p>
                <p className="font-display mt-1.5 text-xl font-bold sm:text-2xl">Release v2.4.0 live</p>
                <p className="mt-2 max-w-lg text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                  Pushes Section 01 off screen with no visual continuity.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/85 p-6">
                <p className="font-mono text-[10px] text-[var(--ink-faint)]">SECTION 03</p>
                <p className="font-display mt-1.5 text-xl font-bold sm:text-2xl">Edge monitoring healthy</p>
                <p className="mt-2 max-w-lg text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                  Flat vertical stack with zero scroll rhythm.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
