import { ArrowsHorizontal } from '@phosphor-icons/react';
import { useRef, useState } from 'react';

export function SplitCurtain() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [pct, setPct] = useState(50);
  const draggingRef = useRef(false);

  function updateFromClientX(clientX: number) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    setPct(next);
  }

  return (
    <div className="mt-10">
      <div
        ref={stageRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="relative h-[340px] cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-[var(--border-strong)] sm:h-[380px]"
      >
        {/* AFTER: Crafted editorial UI */}
        <div className="absolute inset-0 flex flex-col justify-between bg-[#0f0f11] p-7 text-[#f4f3ee] sm:p-10">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="font-display text-base font-extrabold">Handoffly</span>
            <span className="rounded-full border border-emerald-400/35 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
              WITH CRAFTMOTION
            </span>
          </div>
          <div className="max-w-lg">
            <h2 className="font-display text-2xl leading-[1.02] font-extrabold sm:text-4xl">
              One link for clients. One workspace for agencies.
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[#a1a09a] sm:text-sm">
              Version-locked approvals, direct uploads, and payment-gated handoffs without forcing client logins.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 items-center rounded-full bg-[#ff5941] px-4 text-xs font-semibold text-white">
              Start free
            </span>
            <span className="inline-flex h-9 items-center rounded-full border border-white/20 px-4 text-xs font-medium text-[#f4f3ee]">
              Try live demo
            </span>
          </div>
        </div>

        {/* BEFORE: Generic AI-slop UI */}
        <div
          style={{
            clipPath: `inset(0 ${100 - pct}% 0 0)`,
            background: 'linear-gradient(135deg, #1e1040 0%, #3b1d75 48%, #0f4c75 100%)',
          }}
          className="absolute inset-0 flex flex-col justify-between p-7 text-white sm:p-10"
        >
          <div className="flex items-center justify-between border-b border-white/20 pb-4">
            <span className="bg-gradient-to-r from-violet-300 to-sky-300 bg-clip-text text-base font-extrabold text-transparent">
              SuperFlow AI
            </span>
            <span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[10px]">
              DEFAULT OUTPUT
            </span>
          </div>
          <div className="mx-auto max-w-lg text-center">
            <span className="mb-3 inline-block rounded-full border border-violet-300/40 bg-violet-400/25 px-3 py-1 text-[10px] font-bold tracking-widest">
              NEXT-GEN AI 2.0 BETA
            </span>
            <h2 className="bg-gradient-to-r from-white to-sky-200 bg-clip-text text-2xl leading-[1.08] font-extrabold text-transparent sm:text-4xl">
              Revolutionize Your Workflow With Seamless AI Synergy
            </h2>
            <p className="mt-2.5 text-xs text-white/75">
              Trusted by 10,000+ hyper-growth teams achieving 10x ROI
            </p>
          </div>
          <div className="flex items-center justify-center gap-2.5">
            <span className="inline-flex h-9 items-center rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-4 text-xs font-bold">
              Get Started Now
            </span>
            <span className="inline-flex h-9 items-center rounded-lg border border-white/25 bg-white/10 px-4 text-xs">
              Watch Demo
            </span>
          </div>
        </div>

        {/* Handle */}
        <div
          style={{ left: `${pct}%` }}
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 -translate-x-px bg-[#ff5941]"
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff5941] text-white shadow-xl">
            <ArrowsHorizontal size={16} weight="bold" />
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-[var(--ink-faint)]">
        Drag the handle left and right to compare default generated output against craftmotion.
      </p>
    </div>
  );
}
