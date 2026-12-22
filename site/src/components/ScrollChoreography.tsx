import { Check, Code, Copy, DownloadSimple, FileText, FolderSimple } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';

const SCROLL_SNIPPET = `// Zero React re-renders: mutate transform/clipPath directly in one rAF loop
let current = 0;
function tick() {
  const target = clamp((vh - rect.top) / (vh + rect.height * 0.4), 0, 1);
  current += (target - current) * 0.14; // subtle easing inertia
  frameEl.style.transform = \`scale(\${(0.9 + current * 0.1).toFixed(4)})\`;
  frameEl.style.clipPath = \`inset(\${((1 - current) * 4).toFixed(2)}% round 24px)\`;
  rafId = requestAnimationFrame(tick);
}`;

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function ScrollChoreography() {
  const expandRef = useRef<HTMLDivElement | null>(null);
  const expandCardRef = useRef<HTMLDivElement | null>(null);
  const stackWrapRef = useRef<HTMLDivElement | null>(null);
  const stackBaseRef = useRef<HTMLDivElement | null>(null);
  const strokeWrapRef = useRef<HTMLDivElement | null>(null);
  const strokePathRef = useRef<SVGPathElement | null>(null);
  const strokeLabelRef = useRef<HTMLSpanElement | null>(null);
  const nodeRefs = useRef<Array<SVGCircleElement | null>>([]);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

  const [brokenStack, setBrokenStack] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pathLen = 560;

    if (mq.matches) {
      if (expandCardRef.current) {
        expandCardRef.current.style.transform = 'scale(1)';
        expandCardRef.current.style.clipPath = 'inset(0% round 24px)';
      }
      if (strokePathRef.current) {
        strokePathRef.current.style.strokeDashoffset = '0';
      }
      if (strokeLabelRef.current) {
        strokeLabelRef.current.textContent = '100% complete';
      }
      return;
    }

    let curExpand = 0;
    let curStack = 0;
    let curStroke = 0;
    let rafId = 0;
    let running = true;

    const tick = () => {
      if (!running) return;
      const vh = window.innerHeight || 1;

      // 1. Expanding real UI card (lerped GPU scale + clip-path, zero React rerenders)
      if (expandRef.current && expandCardRef.current) {
        const r = expandRef.current.getBoundingClientRect();
        const raw = clamp((vh * 0.92 - r.top) / (vh * 0.55), 0, 1);
        curExpand += (raw - curExpand) * 0.14;
        const scale = 0.91 + curExpand * 0.09;
        const inset = (1 - curExpand) * 3.8;
        expandCardRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        expandCardRef.current.style.clipPath = `inset(${inset.toFixed(2)}% round 24px)`;
      }

      // 2. Section-over-section sticky parallax recession
      if (stackWrapRef.current && stackBaseRef.current) {
        if (brokenStack) {
          stackBaseRef.current.style.transform = 'none';
          stackBaseRef.current.style.opacity = '1';
        } else {
          const r = stackWrapRef.current.getBoundingClientRect();
          const raw = clamp((-r.top + vh * 0.15) / Math.max(1, r.height - vh * 0.5), 0, 1);
          curStack += (raw - curStack) * 0.14;
          const s = 1 - curStack * 0.045;
          const o = 1 - curStack * 0.22;
          stackBaseRef.current.style.transform = `scale(${s.toFixed(4)})`;
          stackBaseRef.current.style.opacity = o.toFixed(3);
        }
      }

      // 3. SVG stroke path draw along real delivery milestones
      if (strokeWrapRef.current && strokePathRef.current) {
        const r = strokeWrapRef.current.getBoundingClientRect();
        const raw = clamp((vh * 0.88 - r.top) / (vh * 0.55), 0, 1);
        curStroke += (raw - curStroke) * 0.12;
        const dash = pathLen * (1 - curStroke);
        strokePathRef.current.style.strokeDashoffset = dash.toFixed(1);
        if (strokeLabelRef.current) {
          strokeLabelRef.current.textContent = `${Math.round(curStroke * 100)}% complete`;
        }
        const thresholds = [0.05, 0.5, 0.9];
        thresholds.forEach((t, i) => {
          const active = curStroke >= t;
          const node = nodeRefs.current[i];
          if (node) node.setAttribute('fill', active ? '#ff5941' : 'var(--border-strong)');
          const step = stepRefs.current[i];
          if (step) step.dataset.active = active ? 'true' : 'false';
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(rafId);
    };
  }, [brokenStack]);

  return (
    <section id="scroll" className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Scroll-driven UI scenarios
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
              Zero React re-renders during scroll. Every transform, clip-path, and stroke update runs directly on DOM refs with smooth inertia.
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
              <span className="font-mono text-[10px] text-[var(--ink-faint)]">Direct DOM ref loop</span>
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

        {/* 1. REAL UI: Expanding Client Portal Frame (Before vs After) */}
        <div ref={expandRef} className="mt-10 grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-stretch">
          <div className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-7">
            <div>
              <span className="inline-flex rounded-full bg-red-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-red-600 dark:text-red-400">
                Before (Static)
              </span>
              <h3 className="font-display mt-3 text-xl font-bold">
                Flat screenshot with zero entry rhythm.
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                Most landing pages drop a stiff rectangle onto the page, or animate width and padding causing scroll jank.
              </p>
            </div>
            <div className="mt-5 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 font-mono text-[11px] text-[var(--ink-faint)]">
              setState(scrollY) on every frame
            </div>
          </div>

          <div
            ref={expandCardRef}
            style={{ transform: 'scale(0.91)', clipPath: 'inset(3.8% round 24px)' }}
            className="flex flex-col justify-between rounded-3xl border border-[var(--border-strong)] bg-[#0f0f11] p-6 text-[#f4f3ee] will-change-transform sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#ff5941] text-white">
                  <FolderSimple size={14} weight="fill" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold">Northlight Rebrand</p>
                  <p className="text-[11px] text-[#a1a09a]">Client portal / Final review</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
                Approved
              </span>
            </div>

            <div className="my-5 space-y-2.5">
              {[
                { name: 'Brand Guidelines.pdf', ver: 'v3 final', size: '18.4 MB' },
                { name: 'Homepage Hero Deck.fig', ver: 'v2 final', size: 'Figma link' },
              ].map((file) => (
                <div
                  key={file.name}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText size={15} className="text-[#ff5941]" />
                    <span className="text-xs font-medium">{file.name}</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[10px] text-[#a1a09a]">
                    <span>{file.ver}</span>
                    <span className="hidden sm:inline">{file.size}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#a1a09a]">Signed off by Daniel on Dec 22</span>
              <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#ff5941] px-4 text-xs font-semibold text-white">
                <DownloadSimple size={14} weight="bold" />
                Download package
              </span>
            </div>
          </div>
        </div>

        {/* 2. REAL UI: Section-Over-Section Sticky Stack */}
        <div className="mt-14">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              Scroll to watch the client handoff sheet glide over the pinned agency workspace:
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
            ref={stackWrapRef}
            style={brokenStack ? { transform: 'translateZ(0)' } : undefined}
            className="space-y-6 pb-4"
          >
            {/* Base sticky screen: Agency workspace */}
            <div
              ref={stackBaseRef}
              style={{ transformOrigin: 'top center' }}
              className={`rounded-3xl border p-6 shadow-lg will-change-transform sm:p-9 ${
                brokenStack
                  ? 'relative border-red-500/45 bg-[var(--bg)]'
                  : 'sticky top-20 z-10 border-[var(--border-strong)] bg-[var(--bg)]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                <div>
                  <span className={`font-mono text-[10px] font-semibold ${brokenStack ? 'text-red-500' : 'text-[var(--accent)]'}`}>
                    {brokenStack ? 'BROKEN: ANCESTOR HAS TRANSFORM' : 'AGENCY WORKSPACE (PINNED)'}
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-extrabold">Active client projects</h3>
                </div>
                <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[10px] text-[var(--ink-muted)]">
                  3 active
                </span>
              </div>
              <div className="mt-4 divide-y divide-[var(--border)]">
                {[
                  { name: 'Tax Lawyers Australia', stage: 'In review', dot: 'bg-amber-400' },
                  { name: 'Northlight Studio', stage: 'Approved', dot: 'bg-emerald-400' },
                  { name: 'Kopi Senja Launch', stage: 'Revision', dot: 'bg-[#ff5941]' },
                ].map((row) => (
                  <div key={row.name} className="flex items-center justify-between py-3.5 text-sm">
                    <span className="font-semibold text-[var(--ink)]">{row.name}</span>
                    <span className="inline-flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                      <span className={`h-2 w-2 rounded-full ${row.dot}`} />
                      {row.stage}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sliding top sheet: Final payment handoff */}
            <div className="relative z-20 rounded-3xl border border-[var(--accent)]/50 bg-[#0f0f11] p-6 text-[#f4f3ee] shadow-2xl sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-[10px] font-semibold text-[#ff5941]">
                    CLIENT PORTAL (SLIDES OVER)
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-extrabold">Final handoff unlocked</h3>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-400">
                  Paid via Stripe
                </span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  { label: 'Approved assets', val: '12 files' },
                  { label: 'Invoice status', val: 'Settled' },
                  { label: 'Share access', val: 'PIN active' },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-[11px] text-[#a1a09a]">{item.label}</p>
                    <p className="font-display mt-1 text-lg font-bold">{item.val}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. REAL UI: Scroll-Drawn Studio Delivery Flow */}
        <div
          ref={strokeWrapRef}
          className="mt-12 rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-9"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                After (Scroll-drawn flow)
              </span>
              <h3 className="font-display mt-2 text-2xl font-bold">From raw brief to paid handoff</h3>
            </div>
            <span
              ref={strokeLabelRef}
              className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums"
            >
              0% complete
            </span>
          </div>

          <div className="mt-5 overflow-hidden">
            <svg viewBox="0 0 600 84" fill="none" className="h-18 w-full sm:h-22" aria-hidden="true">
              <path
                d="M16 66 C 120 66, 150 18, 290 18 C 420 18, 460 66, 584 20"
                stroke="var(--border-strong)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                ref={strokePathRef}
                d="M16 66 C 120 66, 150 18, 290 18 C 420 18, 460 66, 584 20"
                stroke="#ff5941"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray="560"
                strokeDashoffset="560"
              />
              <circle ref={(el) => { nodeRefs.current[0] = el; }} cx="16" cy="66" r="6" fill="var(--border-strong)" />
              <circle ref={(el) => { nodeRefs.current[1] = el; }} cx="290" cy="18" r="6" fill="var(--border-strong)" />
              <circle ref={(el) => { nodeRefs.current[2] = el; }} cx="584" cy="20" r="6" fill="var(--border-strong)" />
            </svg>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { title: '01 Paste brief', note: 'Turn rough messages into structured deliverables.' },
              { title: '02 Client reviews', note: 'Version-locked approvals without forcing logins.' },
              { title: '03 Unlock & download', note: 'Webhook confirms payment and releases final files.' },
            ].map((m, idx) => (
              <div
                key={m.title}
                ref={(el) => { stepRefs.current[idx] = el; }}
                data-active="false"
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors duration-200 data-[active=true]:border-[var(--accent)]/60 data-[active=true]:bg-[var(--accent-soft)]"
              >
                <p className="font-mono text-xs font-semibold text-[var(--ink)]">{m.title}</p>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
