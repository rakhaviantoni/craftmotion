import { ArrowsHorizontal } from '@phosphor-icons/react';
import { type ReactNode, useRef, useState } from 'react';

interface CompareCurtainProps {
  before: ReactNode;
  after: ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  initialPct?: number;
  heightClass?: string;
  ariaLabel?: string;
}

export function CompareCurtain({
  before,
  after,
  beforeLabel = 'Before',
  afterLabel = 'After',
  initialPct = 50,
  heightClass = 'h-[360px] sm:h-[400px]',
  ariaLabel = 'Drag left and right to compare before and after',
}: CompareCurtainProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [pct, setPct] = useState(initialPct);
  const [dragging, setDragging] = useState(false);

  function updateFromClientX(clientX: number) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = Math.max(3, Math.min(97, ((clientX - rect.left) / rect.width) * 100));
    setPct(next);
  }

  return (
    <div
      ref={stageRef}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setPct((p) => Math.max(3, p - 6));
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setPct((p) => Math.min(97, p + 6));
        } else if (e.key === 'Home') {
          e.preventDefault();
          setPct(3);
        } else if (e.key === 'End') {
          e.preventDefault();
          setPct(97);
        }
      }}
      onPointerDown={(e) => {
        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging) updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className={`group relative ${heightClass} cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-[var(--border-strong)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]`}
    >
      {/* AFTER layer */}
      <div className="absolute inset-0">{after}</div>

      {/* BEFORE layer clipped by handle */}
      <div
        style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        className="absolute inset-0"
      >
        {before}
      </div>

      {/* Corner pill labels */}
      <span
        className={`pointer-events-none absolute top-3.5 left-3.5 z-10 rounded-full bg-black/70 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white/90 backdrop-blur-xs transition-opacity duration-200 ${
          pct < 16 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {beforeLabel}
      </span>
      <span
        className={`pointer-events-none absolute top-3.5 right-3.5 z-10 rounded-full bg-[#ff5941] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white shadow-sm transition-opacity duration-200 ${
          pct > 84 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {afterLabel}
      </span>

      {/* Divider handle */}
      <div
        style={{ left: `${pct}%` }}
        className="pointer-events-none absolute top-0 bottom-0 z-20 w-0.5 -translate-x-px bg-[#ff5941]"
      >
        <div
          className={`absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff5941] text-white shadow-xl transition-transform duration-150 ${
            dragging ? 'scale-110' : 'group-hover:scale-105'
          }`}
        >
          <ArrowsHorizontal size={16} weight="bold" />
        </div>
      </div>
    </div>
  );
}
