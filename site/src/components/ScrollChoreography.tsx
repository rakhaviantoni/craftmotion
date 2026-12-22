import { useEffect, useRef, useState } from 'react';

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function ScrollChoreography() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setP(1);
      return;
    }

    let rafId = 0;
    const measure = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // 0 when top enters bottom of viewport, 1 when bottom leaves near center
      const raw = (vh - rect.top) / (vh + rect.height * 0.65);
      setP(clamp(raw, 0, 1));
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

  // 1. Expanding / decreasing frame (peaks smoothly at p = 0.55)
  const expandT = p < 0.55 ? p / 0.55 : 1 - (p - 0.55) / 0.45;
  const frameScale = 0.88 + clamp(expandT, 0, 1) * 0.12;
  const clipInset = (1 - clamp(expandT, 0, 1)) * 5.5;

  // 2. Parallax offsets (GPU translate3d only)
  const bgY = (p - 0.5) * -60;
  const midY = (p - 0.5) * 34;
  const fgY = (p - 0.5) * -22;

  // 3. SVG stroke path draw
  const pathLength = 560;
  const drawProgress = clamp((p - 0.15) / 0.72, 0, 1);
  const dashOffset = pathLength * (1 - drawProgress);

  const milestones = [
    { label: '01 Audit', active: drawProgress > 0.12, note: 'Remove slop & layout jitter' },
    { label: '02 Choreograph', active: drawProgress > 0.5, note: 'GPU scale, parallax, stroke' },
    { label: '03 Verify', active: drawProgress > 0.85, note: 'PASS/FAIL delivery gate' },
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
              Keep scrolling through this section to drive the expanding frame, multi-layer parallax, and SVG stroke path on the GPU.
            </p>
          </div>
          <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-1.5 font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
            {Math.round(p * 100)}% scroll
          </span>
        </div>

        {/* 1. Expanding / Contracting Section Frame */}
        <div className="mt-10">
          <div
            style={{
              transform: `scale(${frameScale.toFixed(4)})`,
              clipPath: `inset(${clipInset.toFixed(2)}% round 24px)`,
              transformOrigin: 'center center',
            }}
            className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[#0f0f11] p-7 text-[#f4f3ee] will-change-transform sm:p-12"
          >
            {/* Parallax background stroke */}
            <svg
              viewBox="0 0 600 220"
              fill="none"
              aria-hidden="true"
              style={{ transform: `translate3d(0, ${bgY.toFixed(1)}px, 0)` }}
              className="pointer-events-none absolute -right-10 -bottom-6 h-56 w-[520px] opacity-25 will-change-transform"
            >
              <path
                d="M10 190 C 160 20, 260 20, 590 40"
                stroke="#ff5941"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div
                style={{ transform: `translate3d(0, ${fgY.toFixed(1)}px, 0)` }}
                className="will-change-transform"
              >
                <span className="font-mono text-[11px] font-semibold text-[#ff5941]">
                  EXPANDING FRAME + PARALLAX
                </span>
                <h3 className="font-display mt-3 text-3xl leading-[1.06] font-extrabold tracking-tight sm:text-4xl">
                  Scale, depth, and rhythm tied cleanly to scroll.
                </h3>
                <p className="mt-3 max-w-md text-xs leading-relaxed text-[#a1a09a] sm:text-sm">
                  Driven by one requestAnimationFrame loop using only transform and clip-path, with automatic reduced-motion fallback.
                </p>
              </div>

              <div
                style={{ transform: `translate3d(0, ${midY.toFixed(1)}px, 0)` }}
                className="grid grid-cols-2 gap-3 will-change-transform"
              >
                {[
                  { k: 'Frame scale', v: `${frameScale.toFixed(2)}x` },
                  { k: 'Clip inset', v: `${clipInset.toFixed(1)}%` },
                  { k: 'Bg parallax', v: `${Math.round(bgY)}px` },
                  { k: 'Stroke draw', v: `${Math.round(drawProgress * 100)}%` },
                ].map((m) => (
                  <div
                    key={m.k}
                    className="rounded-2xl border border-white/12 bg-white/[0.04] p-4"
                  >
                    <p className="font-mono text-[10px] text-[#a1a09a]">{m.k}</p>
                    <p className="font-display mt-1 text-2xl font-extrabold tabular-nums text-[#f4f3ee]">
                      {m.v}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Scroll-Linked SVG Stroke Path */}
        <div className="mt-10 rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold">Scroll stroke path</h3>
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">
              stroke-dashoffset: {Math.round(dashOffset)}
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
              <circle cx="16" cy="74" r="6" fill={drawProgress > 0.02 ? 'var(--accent)' : 'var(--border-strong)'} />
              <circle cx="290" cy="20" r="6" fill={drawProgress > 0.5 ? 'var(--accent)' : 'var(--border-strong)'} />
              <circle cx="584" cy="22" r="6" fill={drawProgress > 0.92 ? 'var(--accent)' : 'var(--border-strong)'} />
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
