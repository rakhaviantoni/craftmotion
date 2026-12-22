import { ArrowUpRight, Check, Code, Copy, FileCode, GitBranch } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';
import { CompareCurtain } from './CompareCurtain';

const SCROLL_SNIPPET = `// Medium rounded square expanding to full-bleed viewport width on scroll
const peak = p < 0.5 ? p / 0.5 : 1 - (p - 0.5) / 0.5;
const insetX = (1 - peak) * 24; // 24% -> 0% -> 24%
const insetY = (1 - peak) * 14; // 14% -> 0% -> 14%
const radius = (1 - peak) * 32; // 32px -> 0px -> 32px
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

      // 1. Medium rounded square expanding to full-bleed background and contracting back
      if (expandBandRef.current && expandBgRef.current) {
        const r = expandBandRef.current.getBoundingClientRect();
        const raw = clamp((vh - r.top) / (vh + r.height), 0, 1);
        curExpand += (raw - curExpand) * 0.14;
        // Peak cleanly at 0.5 (center of viewport)
        const peak = clamp(1 - Math.abs(curExpand - 0.5) / 0.32, 0, 1);
        const insetX = (1 - peak) * 22;
        const insetY = (1 - peak) * 14;
        const radius = (1 - peak) * 30;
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
              Scroll to expand a centered frame into a full-screen canvas, then drag left and right below to compare flat vs layered scrolling.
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

      {/* 2. Draggable Left / Right comparison for scroll behavior */}
      <div className="relative z-10 mx-auto max-w-[1220px] px-5 pt-14 pb-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <h3 className="font-display text-2xl font-bold">
            Compare scroll behavior
          </h3>
          <span className="font-mono text-[11px] text-[var(--ink-faint)]">
            Drag left and right to compare
          </span>
        </div>

        <CompareCurtain
          heightClass="h-[290px] sm:h-[310px]"
          beforeLabel="Before (Flat)"
          afterLabel="After (Layered)"
          ariaLabel="Drag to compare flat static scroll against layered parallax scroll"
          before={
            <div className="flex h-full flex-col justify-center bg-[var(--surface)]/90 p-7 backdrop-blur-sm sm:p-10">
              <div className="mx-auto w-full max-w-xl space-y-3">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
                  <p className="font-mono text-[10px] text-red-500">BROKEN: STATIC BLOCK</p>
                  <p className="font-display mt-1 text-lg font-bold text-[var(--ink)]">
                    Build pipeline scrolls away immediately
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 opacity-80">
                  <p className="font-mono text-[10px] text-[var(--ink-faint)]">NEXT SECTION</p>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    No overlap, no depth, and abrupt hard edges between sections.
                  </p>
                </div>
              </div>
            </div>
          }
          after={
            <div className="relative flex h-full flex-col justify-center bg-[#0f0f11]/88 p-7 text-[#f4f3ee] backdrop-blur-md sm:p-10">
              <div className="mx-auto w-full max-w-xl">
                <div className="translate-y-2 scale-[0.94] rounded-2xl border border-white/10 bg-white/[0.04] p-4 opacity-60">
                  <p className="font-mono text-[10px] text-[#a1a09a]">BUILD PIPELINE (PINNED BASE)</p>
                  <p className="font-display mt-1 text-base font-bold">Services queued for release</p>
                </div>
                <div className="relative z-10 -mt-5 rounded-2xl border border-[#ff5941]/50 bg-[#17171b] p-5 shadow-2xl">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold text-[#ff5941]">
                      PRODUCTION (GLIDES OVER)
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                      Healthy
                    </span>
                  </div>
                  <p className="font-display mt-1.5 text-xl font-extrabold">Release v2.4.0 live</p>
                  <p className="mt-1 text-xs text-[#a1a09a]">
                    Solid surface glides cleanly over the receding base layer.
                  </p>
                </div>
              </div>
            </div>
          }
        />
      </div>
    </section>
  );
}
