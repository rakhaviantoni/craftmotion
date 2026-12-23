import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  DeviceMobile,
  Layout,
  TerminalWindow,
} from '@phosphor-icons/react';
import { useState } from 'react';

const PRESETS = [
  {
    id: 'editorial-ink',
    name: 'Editorial Ink',
    audience: 'Client Portals & Studios',
    bg: '#faf9f6',
    surface: '#ffffff',
    ink: '#18181b',
    muted: '#52525b',
    border: '#e4e2dc',
    accent: '#c2410c',
    displayFont: '"Instrument Serif", Georgia, serif',
    bodyFont: '"Plus Jakarta Sans", system-ui, sans-serif',
    radius: '12px',
  },
  {
    id: 'swiss-ledger',
    name: 'Swiss Ledger',
    audience: 'Fintech & B2B Ops',
    bg: '#f8fafc',
    surface: '#ffffff',
    ink: '#0f172a',
    muted: '#475569',
    border: '#e2e8f0',
    accent: '#1d4ed8',
    displayFont: '"Space Grotesk", system-ui, sans-serif',
    bodyFont: '"IBM Plex Sans", system-ui, sans-serif',
    radius: '8px',
  },
  {
    id: 'forest-studio',
    name: 'Forest Studio',
    audience: 'Productivity & Indie SaaS',
    bg: '#f7f6f2',
    surface: '#ffffff',
    ink: '#14211a',
    muted: '#4b5e53',
    border: '#dedbd2',
    accent: '#15803d',
    displayFont: '"Fraunces", Georgia, serif',
    bodyFont: '"DM Sans", system-ui, sans-serif',
    radius: '16px',
  },
  {
    id: 'monochrome-terminal',
    name: 'Monochrome Terminal',
    audience: 'Developer Tools & APIs',
    bg: '#09090b',
    surface: '#111113',
    ink: '#fafafa',
    muted: '#a1a1aa',
    border: '#27272a',
    accent: '#fafafa',
    displayFont: 'system-ui, sans-serif',
    bodyFont: 'system-ui, sans-serif',
    radius: '6px',
  },
] as const;

export function SaasProView({ onBackHome }: { onBackHome: () => void }) {
  const [presetId, setPresetId] = useState<(typeof PRESETS)[number]['id']>('editorial-ink');
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const isDarkPreset = preset.id === 'monochrome-terminal';

  return (
    <main className="mx-auto max-w-[1220px] px-5 py-12 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
      >
        <ArrowLeft size={13} weight="bold" />
        Back to CraftMotion
      </button>

      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h1 className="font-display text-4xl leading-[1.04] font-extrabold tracking-[-0.035em] sm:text-6xl">
            CraftMotion <span className="text-[var(--accent)]">SaaS Pro</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)]">
            The commercial SaaS companion skill on Agensi. Ships 4 production DESIGN.md presets, an honest monthly/annual pricing architecture, portaled mobile bottom sheets, and a runnable Playwright viewport and touch-target audit script.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <a
            href="https://agensi.io/skills/saas-landing-pricing-and-responsive-ui-kit"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-roll h-11 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            <span className="roll-mask">
              <span className="roll-a">Get on Agensi ($8.99)</span>
              <span className="roll-b" aria-hidden="true">Get on Agensi ($8.99)</span>
            </span>
            <ArrowUpRight size={15} weight="bold" />
          </a>
        </div>
      </div>

      {/* Live 4-Preset Interactive Preview */}
      <section className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold">1. Four Curated DESIGN.md Presets</h2>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              Switch presets to preview real typography, surface contrast, border radius, and single-accent discipline.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => {
              const active = p.id === preset.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPresetId(p.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            backgroundColor: preset.bg,
            color: preset.ink,
            borderColor: preset.border,
            borderRadius: preset.radius,
            fontFamily: preset.bodyFont,
          }}
          className="mt-6 border p-6 transition-colors duration-200 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4" style={{ borderColor: preset.border }}>
            <span className="text-xs font-semibold tracking-wide uppercase" style={{ color: preset.muted }}>
              {preset.audience}
            </span>
            <div className="inline-flex rounded-full border p-0.5 text-xs" style={{ borderColor: preset.border }}>
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className="cursor-pointer rounded-full px-3 py-1 font-medium"
                style={{
                  backgroundColor: billing === 'monthly' ? preset.accent : 'transparent',
                  color: billing === 'monthly' ? (isDarkPreset ? '#09090b' : '#ffffff') : preset.muted,
                }}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className="cursor-pointer rounded-full px-3 py-1 font-medium"
                style={{
                  backgroundColor: billing === 'annual' ? preset.accent : 'transparent',
                  color: billing === 'annual' ? (isDarkPreset ? '#09090b' : '#ffffff') : preset.muted,
                }}
              >
                Annual (20% off)
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h3
                style={{ fontFamily: preset.displayFont }}
                className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl"
              >
                Ship client approvals without account friction.
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed" style={{ color: preset.muted }}>
                Single-accent hierarchy, zero decorative gradients, and honest annual billing math out of the box.
              </p>
            </div>

            <div
              style={{
                backgroundColor: preset.surface,
                borderColor: preset.border,
                borderRadius: preset.radius,
              }}
              className="border p-5 lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Pro Plan</span>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                  style={{
                    backgroundColor: preset.accent,
                    color: isDarkPreset ? '#09090b' : '#ffffff',
                  }}
                >
                  Recommended
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-1 font-mono tabular-nums">
                <span className="text-3xl font-bold">${billing === 'annual' ? 12 : 15}</span>
                <span className="text-xs" style={{ color: preset.muted }}>/month</span>
              </div>
              {billing === 'annual' && (
                <p className="mt-1 font-mono text-[11px] tabular-nums" style={{ color: preset.muted }}>
                  Billed $144/year
                </p>
              )}
              <ul className="mt-4 space-y-1.5 text-xs" style={{ color: preset.muted }}>
                <li className="flex items-center gap-2"><Check size={12} weight="bold" style={{ color: preset.accent }} /> 10 active client portals</li>
                <li className="flex items-center gap-2"><Check size={12} weight="bold" style={{ color: preset.accent }} /> Custom portal branding</li>
                <li className="flex items-center gap-2"><Check size={12} weight="bold" style={{ color: preset.accent }} /> Automated webhook file unlock</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside */}
      <section className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <Layout size={20} weight="bold" className="text-[var(--accent)]" />
          <h3 className="font-display mt-3 text-base font-bold">Pricing & Conversion Kit</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
            Copy-paste PricingSection.tsx with honest monthly/annual segmented switch, clear annual totals, and sticky-column mobile comparison tables.
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <DeviceMobile size={20} weight="bold" className="text-[var(--accent)]" />
          <h3 className="font-display mt-3 text-base font-bold">Portaled MobileSheet.tsx</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
            Accessible bottom sheet on mobile (&lt; 640px) with safe-area padding, Escape dismissal, body scroll lock, and 44px touch targets.
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <TerminalWindow size={20} weight="bold" className="text-[var(--accent)]" />
          <h3 className="font-display mt-3 text-base font-bold">Playwright Viewport Audit</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
            Runnable audit-viewports.js checks 375px, 768px, and 1440px for horizontal overflow, small touch targets, broken images, and console errors.
          </p>
        </div>
      </section>
    </main>
  );
}
