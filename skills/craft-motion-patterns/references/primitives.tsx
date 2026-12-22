import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

/**
 * Triggers once when an element enters the viewport.
 * Pair with `.scroll-reveal` in references/motion.css.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.14,
) {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown, threshold]);

  return { ref, shown };
}

export function ScrollReveal({
  children,
  variant = 'up',
  delayMs = 0,
  className = '',
}: {
  children: ReactNode;
  variant?: 'up' | 'clip' | 'diagonal';
  delayMs?: number;
  className?: string;
}) {
  const { ref, shown } = useScrollReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-variant={variant}
      data-shown={shown ? 'true' : 'false'}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`scroll-reveal ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Safe body-portal wrapper so fixed overlays never get trapped inside
 * sticky headers using backdrop-filter or transformed ancestors.
 */
export function BodyPortal({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted || typeof document === 'undefined') return null;
  return createPortal(children, document.body);
}

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

/**
 * Tactile sliding-thumb segmented control for 2..N options.
 * Uses GPU transform only (zero layout animation).
 */
export function SegmentedSwitch<T extends string>({
  options,
  value,
  onChange,
}: {
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onChange: (next: T) => void;
}) {
  const activeIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );
  const count = Math.max(1, options.length);

  return (
    <div
      role="tablist"
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
      className="relative inline-grid rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] p-1"
    >
      <span
        aria-hidden="true"
        style={{
          width: `calc((100% - 8px) / ${count})`,
          transform: `translateX(${activeIndex * 100}%)`,
          transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)',
        }}
        className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-[var(--surface)] shadow-xs transition-transform duration-200"
      />
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`relative z-10 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
              active
                ? 'text-[var(--ink)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
