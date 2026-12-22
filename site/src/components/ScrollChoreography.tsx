import { Check, Code, Copy } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';

const SCROLL_SNIPPET = `// 1. Expanding / contracting frame (GPU only)
style={{ transform: \`scale(\${frameScale})\`, clipPath: \`inset(\${clipInset}% round 24px)\` }}

// 2. Section-over-section sticky stack (NO overflow-hidden or transform on parent!)
<div className="space-y-6">
  <div className="sticky top-20 z-10" style={{ transform: \`scale(\${baseScale})\` }}>Layer 01</div>
  <div className="relative z-20">Layer 02 slides up over Layer 01</div>
</div>

// 3. Scroll-linked SVG stroke path
<path strokeDasharray={560} strokeDashoffset={560 * (1 - strokeProgress)} />`;

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function ScrollChoreography() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stackRef = useRef<HTMLDivElement | null>(null);
  const strokeRef = useRef<HTMLDivElement | null>(null);

  const [expandP, setExpandP] = useState(0);
  const [stackP, setStackP] = useState(0);
  const [strokeP, setStrokeP] = useState(0);
  const [brokenStack, setBrokenStack] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setExpandP(0.55);
      setStackP(1);
      setStrokeP(1);
      return;
    }

    let rafId = 0;
    const measure = () => {
      const vh = window.innerHeight || 1;

      if (sectionRef.current) {
        const r = sectionRef.current.getBoundingClientRect();
        setExpandP(clamp((vh - r.top) / (vh + r.height * 0.4), 0, 1));
      }
      if (stackRef.current) {
        const r = stackRef.current.getBoundingClientRect();
        setStackP(clamp((-r.top + vh * 0.15) / Math.max(1, r.height - vh * 0.65), 0, 1));
      }
      if (strokeRef.current) {
        const r = strokeRef.current.getBoundingClientRect();
        setStrokeP(clamp((vh * 0.9 - r.top) / (vh * 0.65), 0, 1));
      }
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // 1. Expanding / contracting frame (peaks cleanly at center of viewport)
  const expandT = expandP < 0.55 ? expandP / 0.55 : 1 - (expandP - 0.55) / 0.45;
  const frameScale = 0.88 + clamp(expandT, 0, 1) * 0.12;
  const clipInset = (1 - clamp(expandT, 0, 1)) * 5;

  // 2. Section-over-section depth recession as next card slides over
  const baseScale = 1 - stackP * 0.05;
  const baseOpacity = 1 - stackP * 0.25;

  // 3. Dedicated SVG stroke path draw
  const pathLength = 560;
  const dashOffset = pathLength * (1 - strokeP);

  const milestones = [
    { label: '01 Audit', active: strokeP > 0.15, note: 'Remove slop & layout jitter' },
    { label: '02 Choreograph', active: strokeP > 0.52, note: 'Section stack, scale, stroke' },
    { label: '03 Verify', active: strokeP > 0.86, note: 'PASS/FAIL delivery gate' },
  ];

  return (
    <section
      id="scroll"
      ref={sectionRef}
      className="border-b border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Scroll-driven choreography
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
              Scroll through to see an expanding frame, a real section-over-section parallax stack, and a dedicated SVG stroke draw.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCode((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            <Code size={14} weight="bold" />
            {showCode ? 'Hide snippet' : 'View snippet'}
          </button>
        </div>

        {showCode && (
          <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)]">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2">
              <span className="font-mono text-[10px] text-[var(--ink-faint)]">ScrollChoreography.tsx</span>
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

        {/* 1. Expanding / Contracting Section Frame (Before vs After) */}
        <div className="mt-10 grid gap-5 lg:grid-cols-[0.75fr_1.25fr] lg:items-stretch">
          <div className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-7">
            <div>
              <span className="inline-flex rounded-full bg-red-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-red-600 dark:text-red-400">
                Before (Static)
              </span>
              <h3 className="font-display mt-3 text-xl font-bold">
                Flat box with no scroll rhythm.
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                Animating width or margin forces layout recalculation on every scroll frame. Leaving it static feels lifeless.
              </p>
            </div>
            <div className="mt-5 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 font-mono text-[11px] text-[var(--ink-faint)]">
              width: 88% -&gt; 100% (layout thrash)
            </div>
          </div>

          <div
            style={{
              transform: `scale(${frameScale.toFixed(4)})`,
              clipPath: `inset(${clipInset.toFixed(2)}% round 24px)`,
            }}
            className="rounded-3xl border border-[var(--border-strong)] bg-[#0f0f11] p-7 text-[#f4f3ee] will-change-transform sm:p-9"
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <span className="inline-flex rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
                  After (GPU scroll)
                </span>
                <h3 className="font-display mt-3 text-2xl leading-[1.06] font-extrabold tracking-tight sm:text-3xl">
                  Scales smoothly as you enter and leave the band.
                </h3>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-[#a1a09a]">
                  Driven purely by GPU transform scale and clip-path inset inside one requestAnimationFrame loop.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-3.5">
                  <p className="font-mono text-[10px] text-[#a1a09a]">Frame scale</p>
                  <p className="font-display mt-1 text-2xl font-extrabold tabular-nums">
                    {frameScale.toFixed(2)}x
                  </p>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-3.5">
                  <p className="font-mono text-[10px] text-[#a1a09a]">Clip inset</p>
                  <p className="font-display mt-1 text-2xl font-extrabold tabular-nums">
                    {clipInset.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. REAL Section-Over-Section Sticky Parallax Stack (with Broken vs Fixed toggle) */}
        <div className="mt-14">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              Compare how an ancestor transform silently breaks sticky stacking:
            </span>
            <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] p-1">
              <button
                type="button"
                onClick={() => setBrokenStack(false)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  !brokenStack ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs' : 'text-[var(--ink-muted)]'
                }`}
              >
                Fixed (sticky holds)
              </button>
              <button
                type="button"
                onClick={() => setBrokenStack(true)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  brokenStack ? 'bg-red-600 text-white shadow-xs' : 'text-[var(--ink-muted)]'
                }`}
              >
                Broken (transform parent)
              </button>
            </div>
          </div>

          <div
            ref={stackRef}
            style={brokenStack ? { transform: 'translateZ(0)' } : undefined}
            className="space-y-6 pb-4"
          >
            <div
              style={{
                transform: brokenStack ? 'none' : `scale(${baseScale.toFixed(4)})`,
                opacity: brokenStack ? 1 : baseOpacity.toFixed(3),
                transformOrigin: 'top center',
              }}
              className={`rounded-3xl border p-7 shadow-lg will-change-transform sm:p-11 ${
                brokenStack
                  ? 'relative border-red-500/45 bg-[var(--bg)]'
                  : 'sticky top-20 z-10 border-[var(--border-strong)] bg-[var(--bg)]'
              }`}
            >
              <p className={`font-mono text-[11px] font-semibold ${brokenStack ? 'text-red-500' : 'text-[var(--accent)]'}`}>
                {brokenStack ? 'LAYER 01 (BROKEN: PARENT HAS TRANSFORM)' : 'LAYER 01 (PINNED BASE)'}
              </p>
              <h3 className="font-display mt-2.5 text-2xl leading-[1.08] font-extrabold tracking-tight sm:text-4xl">
                {brokenStack
                  ? 'Scrolls away instead of pinning cleanly.'
                  : 'This section stays pinned while the next slides up over it.'}
              </h3>
              <p className="mt-3 max-w-lg text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                {brokenStack
                  ? 'Because the wrapper applies transform: translateZ(0), position: sticky breaks silently and Layer 02 never overlaps it.'
                  : 'Zero transform or overflow-hidden on its parent container, so position: sticky holds cleanly while it gently scales back for depth.'}
              </p>
            </div>

            <div className="relative z-20 rounded-3xl border border-[var(--accent)]/50 bg-[#0f0f11] p-7 text-[#f4f3ee] shadow-2xl sm:p-11">
              <p className="font-mono text-[11px] font-semibold text-[#ff5941]">
                LAYER 02 (SLIDING SHEET)
              </p>
              <h3 className="font-display mt-2.5 text-2xl leading-[1.08] font-extrabold tracking-tight sm:text-4xl">
                Real section-over-section parallax stacking.
              </h3>
              <p className="mt-3 max-w-lg text-xs leading-relaxed text-[#a1a09a] sm:text-sm">
                Same editorial rhythm you see on flagship marketing sites: crisp solid surface, hairline rim, and real physical overlap as you scroll.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Dedicated Scroll-Linked SVG Stroke Path */}
        <div
          ref={strokeRef}
          className="mt-12 rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-7 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                After (Scroll-linked draw)
              </span>
              <h3 className="font-display mt-2 text-2xl font-bold">Continuous SVG stroke path</h3>
            </div>
            <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
              {Math.round(strokeP * 100)}% drawn
            </span>
          </div>

          <div className="mt-5 overflow-hidden">
            <svg
              viewBox="0 0 600 96"
              fill="none"
              className="h-20 w-full sm:h-24"
              aria-hidden="true"
            >
              <path
                d="M16 74 C 120 74, 150 20, 290 20 C 420 20, 460 74, 584 22"
                stroke="var(--border-strong)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M16 74 C 120 74, 150 20, 290 20 C 420 20, 460 74, 584 22"
                stroke="var(--accent)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray={pathLength}
                strokeDashoffset={dashOffset}
              />
              <circle cx="16" cy="74" r="6" fill={strokeP > 0.04 ? 'var(--accent)' : 'var(--border-strong)'} />
              <circle cx="290" cy="20" r="6" fill={strokeP > 0.5 ? 'var(--accent)' : 'var(--border-strong)'} />
              <circle cx="584" cy="22" r="6" fill={strokeP > 0.9 ? 'var(--accent)' : 'var(--border-strong)'} />
            </svg>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {milestones.map((m) => (
              <div
                key={m.label}
                className={`rounded-xl border p-3.5 transition-colors duration-200 ${
                  m.active
                    ? 'border-[var(--accent)]/60 bg-[var(--accent-soft)]'
                    : 'border-[var(--border)] bg-[var(--surface)]'
                }`}
              >
                <p className={`font-mono text-xs font-semibold ${m.active ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'}`}>
                  {m.label}
                </p>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
