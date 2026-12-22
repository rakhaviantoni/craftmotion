import { useEffect, useRef, useState } from 'react';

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
          <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-1.5 font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
            {Math.round(stackP * 100)}% stack
          </span>
        </div>

        {/* 1. Expanding / Contracting Section Frame */}
        <div className="mt-10">
          <div
            style={{
              transform: `scale(${frameScale.toFixed(4)})`,
              clipPath: `inset(${clipInset.toFixed(2)}% round 24px)`,
            }}
            className="rounded-3xl border border-[var(--border-strong)] bg-[#0f0f11] p-7 text-[#f4f3ee] will-change-transform sm:p-11"
          >
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#ff5941]">
                  EXPANDING / CONTRACTING FRAME
                </p>
                <h3 className="font-display mt-2.5 text-3xl leading-[1.06] font-extrabold tracking-tight sm:text-4xl">
                  Scales smoothly as you enter and leave the band.
                </h3>
                <p className="mt-3 max-w-md text-xs leading-relaxed text-[#a1a09a] sm:text-sm">
                  Driven purely by GPU transform scale and clip-path inset inside one requestAnimationFrame loop.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                  <p className="font-mono text-[10px] text-[#a1a09a]">Frame scale</p>
                  <p className="font-display mt-1 text-2xl font-extrabold tabular-nums">
                    {frameScale.toFixed(2)}x
                  </p>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                  <p className="font-mono text-[10px] text-[#a1a09a]">Clip inset</p>
                  <p className="font-display mt-1 text-2xl font-extrabold tabular-nums">
                    {clipInset.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. REAL Section-Over-Section Sticky Parallax Stack (zero overflow/transform on parent) */}
        <div ref={stackRef} className="mt-14 space-y-6 pb-4">
          <div
            style={{
              transform: `scale(${baseScale.toFixed(4)})`,
              opacity: baseOpacity.toFixed(3),
              transformOrigin: 'top center',
            }}
            className="sticky top-20 z-10 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg)] p-7 shadow-lg will-change-transform sm:p-11"
          >
            <p className="font-mono text-[11px] font-semibold text-[var(--accent)]">
              LAYER 01 (PINNED BASE)
            </p>
            <h3 className="font-display mt-2.5 text-2xl leading-[1.08] font-extrabold tracking-tight sm:text-4xl">
              This section stays pinned while the next slides up over it.
            </h3>
            <p className="mt-3 max-w-lg text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
              Zero transform or overflow-hidden on its parent container, so position: sticky holds cleanly while it gently scales back for depth.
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

        {/* 3. Dedicated Scroll-Linked SVG Stroke Path */}
        <div
          ref={strokeRef}
          className="mt-12 rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-7 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                SCROLL STROKE PATH
              </p>
              <h3 className="font-display mt-1 text-2xl font-bold">Continuous SVG draw</h3>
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
