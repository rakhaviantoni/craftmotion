import { Check, Lock, Sparkle } from '@phosphor-icons/react';
import { useState } from 'react';
import { CompareCurtain } from './CompareCurtain';

type SceneId = 'hero' | 'pricing' | 'dashboard' | 'signin';

const SCENES: Array<{ id: SceneId; label: string }> = [
  { id: 'hero', label: 'Landing Hero' },
  { id: 'pricing', label: 'Pricing Cards' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'signin', label: 'Sign-in Form' },
];

export function SplitCurtain() {
  const [scene, setScene] = useState<SceneId>('hero');

  return (
    <div className="mt-10">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {SCENES.map((s) => {
            const active = scene === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setScene(s.id)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                    : 'border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[11px] text-[var(--ink-faint)]">
          Drag left and right to inspect
        </span>
      </div>

      {scene === 'hero' && (
        <CompareCurtain
          key="hero"
          beforeLabel="Default AI"
          afterLabel="craftmotion"
          ariaLabel="Drag to compare default AI landing hero against craftmotion"
          before={
            <div
              style={{ background: 'linear-gradient(135deg, #1e1040 0%, #3b1d75 48%, #0f4c75 100%)' }}
              className="flex h-full flex-col justify-between p-7 text-white sm:p-10"
            >
              <div className="flex items-center justify-between border-b border-white/20 pt-6 pb-3 sm:pt-0">
                <span className="flex items-center gap-1.5 bg-gradient-to-r from-violet-300 to-sky-300 bg-clip-text text-base font-extrabold text-transparent">
                  <Sparkle size={16} weight="fill" className="text-violet-300" />
                  SuperFlow AI
                </span>
                <span className="hidden rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] sm:inline">
                  Features Pricing Enterprise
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
                <span className="inline-flex h-9 items-center rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-4 text-xs font-bold shadow-lg shadow-violet-900/50">
                  Get Started Now
                </span>
                <span className="inline-flex h-9 items-center rounded-lg border border-white/25 bg-white/10 px-4 text-xs">
                  Watch Demo
                </span>
              </div>
            </div>
          }
          after={
            <div className="flex h-full flex-col justify-between bg-[#0f0f11] p-7 text-[#f4f3ee] sm:p-10">
              <div className="flex items-center justify-between border-b border-white/10 pt-6 pb-3 sm:pt-0">
                <span className="font-display text-base font-extrabold">Handoffly</span>
                <div className="hidden items-center gap-4 text-[11px] text-[#a1a09a] sm:flex">
                  <span>Workflow</span>
                  <span>Pricing</span>
                  <span>Sign in</span>
                </div>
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
          }
        />
      )}

      {scene === 'pricing' && (
        <CompareCurtain
          key="pricing"
          beforeLabel="Default AI"
          afterLabel="craftmotion"
          ariaLabel="Drag to compare default AI pricing cards against craftmotion"
          before={
            <div
              style={{ background: 'linear-gradient(160deg, #120826 0%, #24124a 100%)' }}
              className="flex h-full items-center justify-center p-6 text-white sm:p-10"
            >
              <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { name: 'Starter', price: '$9', glow: false },
                  { name: 'PRO MAX AI', price: '$29', glow: true },
                  { name: 'Enterprise', price: '$99', glow: false },
                ].map((tier) => (
                  <div
                    key={tier.name}
                    className={`rounded-xl p-4 text-center ${
                      tier.glow
                        ? 'scale-[1.03] border-2 border-violet-400 bg-gradient-to-b from-violet-600/40 to-cyan-600/20 shadow-[0_0_28px_rgba(139,92,246,0.45)]'
                        : 'border border-white/15 bg-white/5'
                    }`}
                  >
                    {tier.glow && (
                      <span className="mb-1.5 inline-block rounded-full bg-gradient-to-r from-pink-500 to-violet-500 px-2 py-0.5 text-[9px] font-bold">
                        MOST POPULAR
                      </span>
                    )}
                    <p className="text-xs font-bold">{tier.name}</p>
                    <p className="mt-1 bg-gradient-to-r from-white to-sky-300 bg-clip-text text-2xl font-extrabold text-transparent">
                      {tier.price}
                    </p>
                    <p className="mt-2 text-[10px] text-white/60">Unlimited AI Magic</p>
                    <p className="text-[10px] text-white/60">10x Synergy Support</p>
                    <div className="mt-3 rounded-lg bg-gradient-to-r from-violet-500 to-cyan-400 py-1.5 text-[10px] font-bold">
                      Unlock Now
                    </div>
                  </div>
                ))}
              </div>
            </div>
          }
          after={
            <div className="flex h-full items-center justify-center bg-[#0f0f11] p-6 text-[#f4f3ee] sm:p-10">
              <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { name: 'Free', price: '$0', note: '2 active projects', accent: false },
                  { name: 'Pro', price: '$15', note: '10 active projects', accent: true },
                  { name: 'Agency', price: '$39', note: 'Unlimited projects', accent: false },
                ].map((tier) => (
                  <div
                    key={tier.name}
                    className={`flex flex-col justify-between rounded-2xl border p-4 ${
                      tier.accent
                        ? 'border-[#ff5941] bg-[#171212]'
                        : 'border-white/10 bg-[#141417]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="font-display text-sm font-bold">{tier.name}</p>
                        {tier.accent && (
                          <span className="font-mono text-[9px] font-semibold text-[#ff5941]">
                            Popular
                          </span>
                        )}
                      </div>
                      <p className="font-display mt-2 text-3xl font-extrabold tabular-nums">
                        {tier.price}
                        <span className="font-sans text-[11px] font-normal text-[#a1a09a]">/mo</span>
                      </p>
                      <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#a1a09a]">
                        <Check size={12} weight="bold" className="text-[#ff5941]" />
                        {tier.note}
                      </p>
                    </div>
                    <div
                      className={`mt-4 rounded-full py-2 text-center text-[11px] font-semibold ${
                        tier.accent
                          ? 'bg-[#ff5941] text-white'
                          : 'border border-white/15 text-[#f4f3ee]'
                      }`}
                    >
                      Choose {tier.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          }
        />
      )}

      {scene === 'dashboard' && (
        <CompareCurtain
          key="dashboard"
          beforeLabel="Default AI"
          afterLabel="craftmotion"
          ariaLabel="Drag to compare default AI dashboard against craftmotion"
          before={
            <div className="flex h-full flex-col justify-center bg-[#0f1024] p-6 text-white sm:p-10">
              <div className="mx-auto w-full max-w-2xl space-y-3">
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { k: 'AI Synergy Score', v: '10,000%' },
                    { k: 'Hyper Growth', v: '99.99x' },
                    { k: 'Latency', v: '0.0001ms' },
                  ].map((m) => (
                    <div
                      key={m.k}
                      className="rounded-xl border border-violet-400/30 bg-gradient-to-br from-violet-600/30 to-cyan-500/20 p-3.5"
                    >
                      <p className="text-[10px] text-violet-200">{m.k}</p>
                      <p className="mt-1 bg-gradient-to-r from-cyan-300 to-pink-300 bg-clip-text text-xl font-extrabold text-transparent sm:text-2xl">
                        {m.v}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                  <p className="text-[11px] font-semibold text-sky-300">Magic Activity Stream</p>
                  <div className="mt-2.5 flex items-end gap-2">
                    {[35, 62, 48, 84, 70, 95, 88, 100].map((h, i) => (
                      <div
                        key={i}
                        style={{ height: `${h}px` }}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-violet-600 to-cyan-400"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          }
          after={
            <div className="flex h-full flex-col justify-center bg-[#0f0f11] p-6 text-[#f4f3ee] sm:p-10">
              <div className="mx-auto w-full max-w-2xl space-y-3">
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { k: 'Active projects', v: '6' },
                    { k: 'Awaiting review', v: '2' },
                    { k: 'Approved & paid', v: '4' },
                  ].map((m) => (
                    <div
                      key={m.k}
                      className="rounded-xl border border-white/10 bg-[#151518] p-3.5"
                    >
                      <p className="text-[11px] text-[#a1a09a]">{m.k}</p>
                      <p className="font-display mt-1 text-2xl font-extrabold tabular-nums">
                        {m.v}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-white/10 bg-[#151518] p-4">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#f4f3ee]">Project stages</span>
                    <span className="font-mono text-[#a1a09a] tabular-nums">6 total</span>
                  </div>
                  <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-white/10">
                    <div className="w-[33%] bg-amber-400" />
                    <div className="w-[17%] bg-[#ff5941]" />
                    <div className="w-[50%] bg-emerald-400" />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-4 text-[10px] text-[#a1a09a]">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-amber-400" /> In review (2)
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#ff5941]" /> Revision (1)
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" /> Approved (3)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          }
        />
      )}

      {scene === 'signin' && (
        <CompareCurtain
          key="signin"
          beforeLabel="Default AI"
          afterLabel="craftmotion"
          ariaLabel="Drag to compare default AI sign-in form against craftmotion"
          before={
            <div className="flex h-full items-center justify-center bg-[#f1f5f9] p-6">
              <div className="w-full max-w-xs rounded-2xl bg-white p-6 shadow-md">
                <p className="text-center text-base font-bold text-slate-400">Welcome Back!</p>
                <p className="mt-1 text-center text-[10px] text-slate-300">Login to continue</p>
                <div className="mt-4 space-y-2.5">
                  <div className="rounded-lg border border-slate-200 px-3 py-2 text-[11px] text-slate-300">
                    Enter email...
                  </div>
                  <div className="rounded-lg border border-slate-200 px-3 py-2 text-[11px] text-slate-300">
                    Password...
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-blue-300">
                    <span>Remember</span>
                    <span>Forgot?</span>
                  </div>
                  <div className="rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 py-2 text-center text-[11px] font-bold text-white">
                    Submit
                  </div>
                </div>
              </div>
            </div>
          }
          after={
            <div className="flex h-full items-center justify-center bg-[#0f0f11] p-6 text-[#f4f3ee]">
              <div className="w-full max-w-xs rounded-2xl border border-white/12 bg-[#161619] p-6">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#ff5941] text-white">
                    <Lock size={12} weight="bold" />
                  </span>
                  <p className="font-display text-base font-extrabold">Sign in</p>
                </div>
                <div className="mt-4 space-y-3">
                  <div>
                    <p className="mb-1 text-[11px] font-medium text-[#d4d3cd]">Work email</p>
                    <div className="rounded-lg border border-white/20 bg-[#0f0f11] px-3 py-2 text-xs text-[#f4f3ee]">
                      alex@northlight.co
                    </div>
                  </div>
                  <div>
                    <p className="mb-1 text-[11px] font-medium text-[#d4d3cd]">Password</p>
                    <div className="rounded-lg border border-white/20 bg-[#0f0f11] px-3 py-2 text-xs text-[#a1a09a]">
                      ••••••••••
                    </div>
                  </div>
                  <div className="rounded-full bg-[#ff5941] py-2.5 text-center text-xs font-semibold text-white">
                    Continue to workspace
                  </div>
                </div>
              </div>
            </div>
          }
        />
      )}
    </div>
  );
}
