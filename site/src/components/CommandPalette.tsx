import { ArrowRight, MagnifyingGlass } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface JumpTarget {
  label: string;
  section: string;
  href: string;
  route: 'home' | 'install';
  tab?: 'installers' | 'agents' | 'single';
}

const TARGETS: JumpTarget[] = [
  { label: 'Drag Showcases (Before / After)', section: 'Showcase', href: '#showcases', route: 'home' },
  { label: 'Six Disciplines (All-in-One)', section: 'Overview', href: '#coverage', route: 'home' },
  { label: 'Live Interactive Sandbox', section: 'Showcase', href: '#sandbox', route: 'home' },
  { label: 'Cubic-Bezier Easing Visualizer', section: 'Motion', href: '#easing', route: 'home' },
  { label: 'Scroll-Driven UI Scenarios', section: 'Motion', href: '#scroll', route: 'home' },
  { label: 'Pattern Catalog (19 live demos)', section: 'Catalog', href: '#catalog', route: 'home' },
  { label: 'DESIGN.md Live Generator', section: 'Builder', href: '#generator', route: 'home' },
  { label: 'Mandatory Delivery Gate', section: 'Audit', href: '#gate', route: 'home' },
  { label: 'Frequently Asked Questions', section: 'Help', href: '#faq', route: 'home' },
  { label: 'Install via skills.sh CLI', section: 'Install', href: '/install?tab=installers', route: 'install', tab: 'installers' },
  { label: 'Install by Agent', section: 'Install', href: '/install?tab=agents', route: 'install', tab: 'agents' },
  { label: 'Single Markdown File', section: 'Install', href: '/install?tab=single', route: 'install', tab: 'single' },
];

export function CommandPalette({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: 'home' | 'install', tab?: 'installers' | 'agents' | 'single') => void;
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const filtered = TARGETS.filter(
    (t) =>
      t.label.toLowerCase().includes(query.toLowerCase()) ||
      t.section.toLowerCase().includes(query.toLowerCase()),
  );

  return createPortal(
    <div
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[140] flex items-start justify-center bg-black/50 p-4 pt-24 backdrop-blur-xs"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick jump command palette"
        className="menu-panel w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass size={16} weight="bold" className="text-[var(--ink-muted)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section or install tab..."
            className="w-full bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[var(--ink-faint)]"
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]"
          >
            Esc
          </button>
        </div>
        <div className="max-h-72 overflow-y-auto p-1.5">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs text-[var(--ink-muted)]">
              No matching sections for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((t) => (
              <a
                key={t.href}
                href={t.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(t.route, t.tab);
                  if (t.route === 'home' && t.href.startsWith('#')) {
                    const targetEl = document.querySelector(t.href);
                    if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
                  }
                  onClose();
                }}
                className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-xs transition-colors hover:bg-[var(--surface-subtle)]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[10px] text-[var(--ink-faint)]">{t.section}</span>
                  <span className="font-medium text-[var(--ink)]">{t.label}</span>
                </div>
                <ArrowRight
                  size={13}
                  weight="bold"
                  className="text-[var(--ink-faint)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                />
              </a>
            ))
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
