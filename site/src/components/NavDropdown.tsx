import { CaretDown } from '@phosphor-icons/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export interface NavDropdownItem {
  label: string;
  desc: string;
  href: string;
  icon: ReactNode;
  onSelect: () => void;
}

interface NavDropdownProps {
  label: string;
  items: NavDropdownItem[];
}

export function NavDropdown({ label, items }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  function updatePosition() {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const width = 264;
    const left = Math.max(12, Math.min(rect.left - 8, window.innerWidth - width - 12));
    setPos({ top: rect.bottom + 10, left });
  }

  useEffect(() => {
    if (!open) return;
    updatePosition();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onScrollOrResize = () => setOpen(false);

    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => {
          if (!open) updatePosition();
          setOpen((v) => !v);
        }}
        className={`inline-flex cursor-pointer items-center gap-1 py-1 text-[13px] font-medium transition-colors ${
          open ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
        }`}
      >
        {label}
        <CaretDown
          size={12}
          weight="bold"
          className={`transition-transform duration-200 ${open ? 'rotate-180 text-[var(--accent)]' : ''}`}
        />
      </button>

      {open &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            style={{ position: 'fixed', top: pos.top, left: pos.left, width: 264 }}
            className="menu-panel z-[120] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-1.5 shadow-2xl"
          >
            {items.map((item) => (
              <a
                key={item.label}
                role="menuitem"
                href={item.href}
                onClick={(e) => {
                  if (item.href.startsWith('/install')) e.preventDefault();
                  item.onSelect();
                  setOpen(false);
                }}
                className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[var(--surface-subtle)]"
              >
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] transition-colors group-hover:border-[var(--accent)]/40 group-hover:text-[var(--accent)]">
                  {item.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-[var(--ink)]">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-[var(--ink-muted)]">
                    {item.desc}
                  </span>
                </span>
              </a>
            ))}
          </div>,
          document.body,
        )}
    </>
  );
}
