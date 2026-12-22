import { ArrowRight, CheckCircle, WarningCircle } from '@phosphor-icons/react';
import { CompareCurtain } from './CompareCurtain';

export function ShowcaseGallery() {
  return (
    <section id="showcases" className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Drag to see the craft difference
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
              Every card below is a live draggable comparison. Slide left for default output, right for craftmotion.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* 1. Navigation & Link Craft */}
          <div>
            <div className="mb-2.5 flex items-baseline justify-between">
              <h3 className="font-display text-lg font-bold">Navigation &amp; hierarchy</h3>
              <span className="font-mono text-[10px] text-[var(--ink-faint)]">Header</span>
            </div>
            <CompareCurtain
              heightClass="h-[220px]"
              beforeLabel="Cluttered"
              afterLabel="Clear"
              ariaLabel="Drag to compare navigation bar hierarchy"
              before={
                <div className="flex h-full items-center justify-center bg-[#191528] p-5">
                  <div className="w-full rounded-xl border border-violet-400/30 bg-white/10 p-3 backdrop-blur-md">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-white/80">
                      <span className="font-bold text-cyan-300">BRAND</span>
                      <span>Home</span>
                      <span>About</span>
                      <span>AI Tools</span>
                      <span>Blog</span>
                      <span>Docs</span>
                      <span className="rounded bg-gradient-to-r from-pink-500 to-violet-500 px-2 py-0.5 font-bold text-white">
                        BETA
                      </span>
                    </div>
                  </div>
                </div>
              }
              after={
                <div className="flex h-full items-center justify-center bg-[#0f0f11] p-5">
                  <div className="flex w-full items-center justify-between rounded-xl border border-white/12 bg-[#161619] px-4 py-3 text-xs text-[#f4f3ee]">
                    <span className="font-display font-extrabold">Studio</span>
                    <div className="flex items-center gap-4 text-[11px] text-[#a1a09a]">
                      <span>Work</span>
                      <span>Pricing</span>
                    </div>
                    <span className="rounded-full bg-[#ff5941] px-3 py-1 text-[11px] font-semibold text-white">
                      Start
                    </span>
                  </div>
                </div>
              }
            />
          </div>

          {/* 2. Card Copy & Contrast */}
          <div>
            <div className="mb-2.5 flex items-baseline justify-between">
              <h3 className="font-display text-lg font-bold">Empty states &amp; copy</h3>
              <span className="font-mono text-[10px] text-[var(--ink-faint)]">Onboarding</span>
            </div>
            <CompareCurtain
              heightClass="h-[220px]"
              beforeLabel="Generic"
              afterLabel="Actionable"
              ariaLabel="Drag to compare empty state copy and affordance"
              before={
                <div className="flex h-full flex-col items-center justify-center bg-[#1e1b2e] p-6 text-center text-white">
                  <span className="rounded-full bg-violet-500/30 px-2.5 py-0.5 text-[9px] font-bold tracking-widest">
                    OOPS!
                  </span>
                  <p className="mt-2 text-sm font-bold text-violet-200">Nothing to see here yet!</p>
                  <p className="mt-1 text-[11px] text-white/50">
                    Supercharge your journey by adding data.
                  </p>
                </div>
              }
              after={
                <div className="flex h-full flex-col items-center justify-center bg-[#0f0f11] p-6 text-center text-[#f4f3ee]">
                  <p className="font-display text-base font-bold">No environments yet</p>
                  <p className="mt-1 max-w-xs text-xs text-[#a1a09a]">
                    Connect a repository or import a config file to trigger your first preview build.
                  </p>
                  <span className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#ff5941] px-3.5 py-1.5 text-[11px] font-semibold text-white">
                    Create environment <ArrowRight size={12} weight="bold" />
                  </span>
                </div>
              }
            />
          </div>

          {/* 3. Status & Feedback Alerts */}
          <div>
            <div className="mb-2.5 flex items-baseline justify-between">
              <h3 className="font-display text-lg font-bold">Feedback &amp; status</h3>
              <span className="font-mono text-[10px] text-[var(--ink-faint)]">Alerts</span>
            </div>
            <CompareCurtain
              heightClass="h-[220px]"
              beforeLabel="Vague"
              afterLabel="Specific"
              ariaLabel="Drag to compare vague error message against specific recovery alert"
              before={
                <div className="flex h-full items-center justify-center bg-[#23121a] p-6">
                  <div className="w-full max-w-sm rounded-xl border border-pink-500/40 bg-pink-500/15 p-4 text-pink-200">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <WarningCircle size={15} weight="fill" />
                      Something went wrong!
                    </div>
                    <p className="mt-1 text-[11px] text-pink-200/70">
                      Error 500 occurred. Please try again later.
                    </p>
                  </div>
                </div>
              }
              after={
                <div className="flex h-full items-center justify-center bg-[#0f0f11] p-6">
                  <div className="w-full max-w-sm rounded-xl border border-amber-400/35 bg-[#161513] p-4 text-[#f4f3ee]">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                      <WarningCircle size={15} weight="bold" />
                      Payment method expired
                    </div>
                    <p className="mt-1 text-[11px] text-[#a1a09a]">
                      Update your card in Billing settings to keep automated backups running without interruption.
                    </p>
                  </div>
                </div>
              }
            />
          </div>

          {/* 4. Data Density & Confirmation */}
          <div>
            <div className="mb-2.5 flex items-baseline justify-between">
              <h3 className="font-display text-lg font-bold">Approval receipts</h3>
              <span className="font-mono text-[10px] text-[var(--ink-faint)]">Review</span>
            </div>
            <CompareCurtain
              heightClass="h-[220px]"
              beforeLabel="Noisy"
              afterLabel="Calm"
              ariaLabel="Drag to compare noisy approval card against calm receipt"
              before={
                <div className="flex h-full items-center justify-center bg-[#0c1e2e] p-6">
                  <div className="w-full max-w-sm rounded-xl border border-cyan-400/40 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 p-4 text-white">
                    <p className="text-[10px] font-bold tracking-widest text-cyan-300">
                      AWESOME JOB!!!
                    </p>
                    <p className="mt-1 text-sm font-extrabold">
                      Your asset is 100% approved &amp; ready to shine!
                    </p>
                    <div className="mt-3 h-2 w-full rounded-full bg-white/15">
                      <div className="h-full w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
                    </div>
                  </div>
                </div>
              }
              after={
                <div className="flex h-full items-center justify-center bg-[#0f0f11] p-6">
                  <div className="w-full max-w-sm rounded-xl border border-white/12 bg-[#151518] p-4 text-[#f4f3ee]">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                        <CheckCircle size={15} weight="fill" />
                        Deployed
                      </span>
                      <span className="font-mono text-[10px] text-[#a1a09a]">v2.4.0</span>
                    </div>
                    <p className="font-display mt-2 text-sm font-bold">Production web app</p>
                    <p className="mt-1 text-[11px] text-[#a1a09a]">
                      Verified healthy across edge regions on Dec 22, 11:40 AM
                    </p>
                  </div>
                </div>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
