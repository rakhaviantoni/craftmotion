import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CreditCard,
  DeviceMobile,
  Layout,
  Moon,
  Sun,
  TerminalWindow,
} from '@phosphor-icons/react';
import { useState } from 'react';

const PRESETS = [
  {
    id: 'studio-grotesk',
    name: 'Studio Grotesk',
    audience: 'Client Portals & Studios',
    fontsLabel: 'Cabinet Grotesk + Switzer',
    light: { bg: '#faf9f6', surface: '#ffffff', subtle: '#f2efe9', ink: '#141413', muted: '#575651', border: 'rgba(20,20,19,0.1)', accent: '#e04a33', accentInk: '#ffffff' },
    dark: { bg: '#0c0c0b', surface: '#141413', subtle: '#1d1d1b', ink: '#faf9f6', muted: '#a1a09a', border: 'rgba(250,249,246,0.1)', accent: '#ff5941', accentInk: '#ffffff' },
    displayFont: "'Cabinet Grotesk', system-ui, sans-serif",
    bodyFont: "'Switzer', system-ui, sans-serif",
    radius: '16px',
    controlRadius: '10px',
  },
  {
    id: 'swiss-ledger',
    name: 'Swiss Ledger',
    audience: 'Fintech & B2B Ops',
    fontsLabel: 'Bricolage Grotesque + Geist',
    light: { bg: '#f8fafc', surface: '#ffffff', subtle: '#f1f5f9', ink: '#0f172a', muted: '#475569', border: '#e2e8f0', accent: '#1d4ed8', accentInk: '#ffffff' },
    dark: { bg: '#090d16', surface: '#111827', subtle: '#1e293b', ink: '#f8fafc', muted: '#94a3b8', border: '#1e293b', accent: '#3b82f6', accentInk: '#ffffff' },
    displayFont: "'Bricolage Grotesque', system-ui, sans-serif",
    bodyFont: "'Geist', system-ui, sans-serif",
    radius: '10px',
    controlRadius: '8px',
  },
  {
    id: 'clash-studio',
    name: 'Clash Studio',
    audience: 'Product Launches & SaaS',
    fontsLabel: 'Clash Display + Satoshi',
    light: { bg: '#f6f6f2', surface: '#ffffff', subtle: '#ecece5', ink: '#121c16', muted: '#4b5c52', border: 'rgba(18,28,22,0.1)', accent: '#15803d', accentInk: '#ffffff' },
    dark: { bg: '#0b110e', surface: '#121b16', subtle: '#1a2720', ink: '#f3f4f0', muted: '#9eb0a5', border: 'rgba(243,244,240,0.1)', accent: '#22c55e', accentInk: '#052e16' },
    displayFont: "'Clash Display', system-ui, sans-serif",
    bodyFont: "'Satoshi', system-ui, sans-serif",
    radius: '16px',
    controlRadius: '12px',
  },
  {
    id: 'monochrome-terminal',
    name: 'Monochrome Terminal',
    audience: 'Developer Tools & APIs',
    fontsLabel: 'General Sans + Geist',
    light: { bg: '#ffffff', surface: '#fafafa', subtle: '#f4f4f5', ink: '#09090b', muted: '#52525b', border: '#e4e4e7', accent: '#18181b', accentInk: '#ffffff' },
    dark: { bg: '#09090b', surface: '#111113', subtle: '#18181b', ink: '#fafafa', muted: '#a1a1aa', border: '#27272a', accent: '#fafafa', accentInk: '#09090b' },
    displayFont: "'General Sans', system-ui, sans-serif",
    bodyFont: "'Geist', system-ui, sans-serif",
    radius: '8px',
    controlRadius: '6px',
  },
] as const;

export function SaasProView({ onBackHome }: { onBackHome: () => void }) {
  const [presetId, setPresetId] = useState<(typeof PRESETS)[number]['id']>('studio-grotesk');
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [presetDark, setPresetDark] = useState(false);
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const palette = presetDark ? preset.dark : preset.light;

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
            Four production DESIGN.md presets, transparent monthly and annual pricing sections, mobile bottom sheets, and an automated viewport and touch-target audit workflow for SaaS teams.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <a
            href="https://www.agensi.io/r/RAKHAVIANTONI?to=/skills/saas-landing-pricing-and-responsive-ui-kit&utm_source=craftmotion_site"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-roll h-11 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            <span className="roll-mask">
              <span className="roll-a">Get on Agensi ($8.49)</span>
              <span className="roll-b" aria-hidden="true">Get on Agensi ($8.49)</span>
            </span>
            <ArrowUpRight size={15} weight="bold" />
          </a>
        </div>
      </div>

      {/* Live 4-Preset Interactive Preview */}
      <section className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold">Four Curated DESIGN.md Presets</h2>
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
            backgroundColor: palette.bg,
            color: palette.ink,
            borderColor: palette.border,
            borderRadius: preset.radius,
            fontFamily: preset.bodyFont,
          }}
          className="mt-6 border p-6 transition-colors duration-200 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4" style={{ borderColor: palette.border }}>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold tracking-wide uppercase" style={{ color: palette.muted }}>
                {preset.audience}
              </span>
              <span
                className="rounded-full border px-2.5 py-0.5 font-mono text-[10px]"
                style={{ borderColor: palette.border, color: palette.muted, backgroundColor: palette.subtle }}
              >
                {preset.fontsLabel}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Toggle preset preview theme"
                onClick={() => setPresetDark((v) => !v)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border"
                style={{ borderColor: palette.border, backgroundColor: palette.surface, color: palette.ink }}
              >
                {presetDark ? <Sun size={14} weight="bold" /> : <Moon size={14} weight="bold" />}
              </button>
              <div className="inline-flex rounded-full border p-0.5 text-xs" style={{ borderColor: palette.border }}>
                <button
                  type="button"
                  onClick={() => setBilling('monthly')}
                  className="cursor-pointer rounded-full px-3 py-1 font-medium"
                  style={{
                    backgroundColor: billing === 'monthly' ? palette.accent : 'transparent',
                    color: billing === 'monthly' ? palette.accentInk : palette.muted,
                  }}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBilling('annual')}
                  className="cursor-pointer rounded-full px-3 py-1 font-medium"
                  style={{
                    backgroundColor: billing === 'annual' ? palette.accent : 'transparent',
                    color: billing === 'annual' ? palette.accentInk : palette.muted,
                  }}
                >
                  Annual (20% off)
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h3
                style={{ fontFamily: preset.displayFont }}
                className="text-3xl leading-[1.06] font-bold tracking-tight sm:text-4xl"
              >
                Ship client approvals without account friction.
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed" style={{ color: palette.muted }}>
                Light and dark CSS custom properties, tabular pricing numbers, and crisp single-accent hierarchy ready to paste.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <span
                  className="inline-flex min-h-[40px] items-center px-4 text-xs font-semibold"
                  style={{ backgroundColor: palette.accent, color: palette.accentInk, borderRadius: preset.controlRadius }}
                >
                  Start free workspace
                </span>
                <span
                  className="inline-flex min-h-[40px] items-center border px-4 text-xs font-semibold"
                  style={{ borderColor: palette.border, backgroundColor: palette.surface, color: palette.ink, borderRadius: preset.controlRadius }}
                >
                  View live portal
                </span>
              </div>
            </div>

            <div
              style={{
                backgroundColor: palette.surface,
                borderColor: palette.accent,
                borderRadius: preset.radius,
              }}
              className="border-[1.5px] p-5 lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Pro Plan</span>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                  style={{
                    backgroundColor: palette.accent,
                    color: palette.accentInk,
                  }}
                >
                  Recommended
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-1 font-mono tabular-nums">
                <span className="text-3xl font-bold">${billing === 'annual' ? 12 : 15}</span>
                <span className="text-xs" style={{ color: palette.muted }}>/month</span>
              </div>
              {billing === 'annual' && (
                <p className="mt-1 font-mono text-[11px] tabular-nums" style={{ color: palette.muted }}>
                  Billed $144/year
                </p>
              )}
              <ul className="mt-4 space-y-1.5 text-xs" style={{ color: palette.muted }}>
                <li className="flex items-center gap-2"><Check size={12} weight="bold" style={{ color: palette.accent }} /> 10 active client portals</li>
                <li className="flex items-center gap-2"><Check size={12} weight="bold" style={{ color: palette.accent }} /> Custom portal branding</li>
                <li className="flex items-center gap-2"><Check size={12} weight="bold" style={{ color: palette.accent }} /> Automated webhook file unlock</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside */}
      <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <Layout size={20} weight="bold" className="text-[var(--accent)]" />
          <h3 className="font-display mt-3 text-base font-bold">Pricing & Conversion Kit</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
            Monthly and annual billing toggles with clear annual totals and sticky-column mobile comparison tables.
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <CreditCard size={20} weight="bold" className="text-[var(--accent)]" />
          <h3 className="font-display mt-3 text-base font-bold">Billing & State Matrix</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
            Blueprints for trial, canceling, past-due, over-quota preservation, and upfront plan gating without surprise errors.
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <DeviceMobile size={20} weight="bold" className="text-[var(--accent)]" />
          <h3 className="font-display mt-3 text-base font-bold">Mobile Bottom Sheets</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
            Accessible bottom sheets on small screens with safe-area padding, Escape dismissal, and 44px touch targets.
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <TerminalWindow size={20} weight="bold" className="text-[var(--accent)]" />
          <h3 className="font-display mt-3 text-base font-bold">Viewport & Touch Audit</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
            Checks 375px, 768px, and 1440px viewports for horizontal overflow, undersized tap targets, broken images, and console errors.
          </p>
        </div>
      </section>
    </main>
  );
}
