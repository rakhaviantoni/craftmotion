import {
  ArrowRight,
  Check,
  Copy,
  GithubLogo,
  Moon,
  Plus,
  Sun,
} from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { BeforeAfterPillars } from './components/BeforeAfterPillars';
import { InstallView } from './components/InstallView';
import { PatternBrowser } from './components/PatternBrowser';
import { SelectDropdown } from './components/SelectDropdown';
import { ShowcaseGallery } from './components/ShowcaseGallery';
import { SplitCurtain } from './components/SplitCurtain';

const EASINGS = [
  { label: '--ease-out (0.23, 1, 0.32, 1)', curve: 'cubic-bezier(0.23, 1, 0.32, 1)', muted: false },
  { label: '--ease-in-out (0.77, 0, 0.175, 1)', curve: 'cubic-bezier(0.77, 0, 0.175, 1)', muted: false },
  { label: '--ease-drawer (0.32, 0.72, 0, 1)', curve: 'cubic-bezier(0.32, 0.72, 0, 1)', muted: false },
  { label: 'default CSS ease', curve: 'ease', muted: true },
];

const FAQS = [
  {
    q: 'Why pure CSS Grid 0fr to 1fr for accordions?',
    a: 'No JavaScript height measurement, no arbitrary max-height hacks, and consistent frame timing when web fonts load or text wraps on mobile.',
  },
  {
    q: 'Does craftmotion work without React?',
    a: 'Yes. SKILL.md, references/motion.css, and references/anti-patterns.md are pure CSS and framework-agnostic. references/primitives.tsx is optional.',
  },
  {
    q: 'Does it force a specific palette or font?',
    a: 'Never. Copy DESIGN.example.md into your repo as DESIGN.md and bring your own typography, color tokens, and signature motion picks.',
  },
];

export function App() {
  const [route, setRoute] = useState<'home' | 'install'>(() =>
    window.location.hash.startsWith('#/install') ? 'install' : 'home',
  );
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [reduced, setReduced] = useState(false);
  const [easingDir, setEasingDir] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedTokens, setCopiedTokens] = useState(false);
  const [copiedDesign, setCopiedDesign] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [progress, setProgress] = useState(0);

  // DESIGN.md generator state
  const [genName, setGenName] = useState('My Studio');
  const [genAccent, setGenAccent] = useState('#ff5941 (coral terracotta)');
  const [genFont, setGenFont] = useState('Cabinet Grotesk + Switzer + JetBrains Mono');
  const [genHero, setGenHero] = useState('Bold Typography Reveal + Expanding Card');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onHash = () => {
      const next = window.location.hash.startsWith('#/install') ? 'install' : 'home';
      setRoute(next);
      if (next === 'install') window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const designMd = `# DESIGN.md

## Brand
- Product: ${genName || 'My Studio'}
- Typography: ${genFont}
- Accent: ${genAccent}

## Signature Motion
- Hero: ${genHero}
- Buttons: Rollover and Arrow Shift
- Accordions: CSS Grid 0fr -> 1fr
- Overlays and dropdowns: Portaled to document.body

## Rules
- GPU-only motion (transform, opacity, clip-path)
- Light and dark parity + prefers-reduced-motion
- Zero fake metrics or unprompted gradients`;

  async function copyInstall() {
    await navigator.clipboard.writeText('npx skills add rakhaviantoni/craftmotion');
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1500);
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <div
        style={{ transform: `scaleX(${progress})` }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-[var(--accent)]"
      />

      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface-translucent)] backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1220px] items-center justify-between gap-4 px-5 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
          <a
            href="#/"
            onClick={() => setRoute('home')}
            className="font-display inline-flex items-center gap-2 text-base font-extrabold"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[var(--accent)]">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <path d="M2 10 C4 2, 6 2, 10 2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
            craftmotion
          </a>

          <nav className="hidden items-center gap-6 text-[13px] font-medium text-[var(--ink-muted)] md:flex">
            <a href="#showcases" onClick={() => setRoute('home')} className="editorial-link hover:text-[var(--ink)]">
              Showcases
            </a>
            <a href="#sandbox" onClick={() => setRoute('home')} className="editorial-link hover:text-[var(--ink)]">
              Sandbox
            </a>
            <a href="#easing" onClick={() => setRoute('home')} className="editorial-link hover:text-[var(--ink)]">
              Easing
            </a>
            <a href="#catalog" onClick={() => setRoute('home')} className="editorial-link hover:text-[var(--ink)]">
              Patterns
            </a>
            <a href="#generator" onClick={() => setRoute('home')} className="editorial-link hover:text-[var(--ink)]">
              DESIGN.md
            </a>
            <a href="#/install" className="editorial-link hover:text-[var(--ink)]">
              Install
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              className="inline-flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
            >
              {theme === 'dark' ? <Sun size={15} weight="bold" /> : <Moon size={15} weight="bold" />}
            </button>
            <a
              href="https://github.com/rakhaviantoni/craftmotion"
              target="_blank"
              rel="noreferrer"
              aria-label="craftmotion on GitHub"
              className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
            >
              <GithubLogo size={16} weight="fill" />
            </a>
          </div>
        </div>
      </header>

      {route === 'install' ? (
        <main className="border-b border-[var(--border)]">
          <InstallView />
        </main>
      ) : (
        <main>
          {/* HERO + DRAGGABLE SPLIT CURTAIN */}
          <section className="border-b border-[var(--border)] bg-[var(--surface)]">
            <div className="mx-auto max-w-[1220px] px-5 pt-20 pb-16 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
              <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem]">
                <span className="block overflow-hidden">
                  <span className="reveal-line">Motion you can feel.</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="reveal-line" style={{ animationDelay: '90ms' }}>
                    Rules agents <span className="text-[var(--accent)]">actually obey.</span>
                  </span>
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-muted)]">
                GPU-composited interaction patterns, custom easing curves, real before and after UI demos, and copy-paste CSS and React primitives for AI coding agents.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#generator"
                  className="btn-roll h-11 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
                >
                  <span className="roll-mask">
                    <span className="roll-a">Build your DESIGN.md</span>
                    <span className="roll-b" aria-hidden="true">Build your DESIGN.md</span>
                  </span>
                  <ArrowRight size={14} weight="bold" />
                </a>
                <a
                  href="#/install"
                  className="btn-roll h-11 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 text-sm font-semibold text-[var(--ink)]"
                >
                  Install craftmotion
                </a>
              </div>

              <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] py-2 pr-2 pl-4 text-xs">
                <code className="font-mono">npx skills add rakhaviantoni/craftmotion</code>
                <button
                  type="button"
                  onClick={copyInstall}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-[11px] font-semibold text-white"
                >
                  {copiedCmd ? <Check size={12} weight="bold" /> : <Copy size={12} />}
                  {copiedCmd ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="mt-3 text-xs text-[var(--ink-muted)]">
                Need plugins or other agents?{' '}
                <a href="#/install" className="editorial-link font-semibold text-[var(--ink)]">
                  Install craftmotion
                </a>
              </p>

              <SplitCurtain />
            </div>
          </section>

          <ShowcaseGallery />

          <BeforeAfterPillars />

          {/* EASING VISUALIZER */}
          <section id="easing" className="border-b border-[var(--border)] bg-[var(--surface)]">
            <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Custom cubic-bezier easing
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
                    Same distance and duration. Hit Replay to compare custom curves against default CSS ease.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setReduced((v) => !v)}
                    className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                      reduced ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]' : 'border-[var(--border)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {reduced ? 'Reduced motion: ON' : 'Simulate reduced motion'}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await navigator.clipboard.writeText(
                        `:root {\n  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);\n  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);\n  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);\n}`,
                      );
                      setCopiedTokens(true);
                      setTimeout(() => setCopiedTokens(false), 1500);
                    }}
                    className="cursor-pointer rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold"
                  >
                    {copiedTokens ? 'Copied' : 'Copy CSS tokens'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEasingDir((v) => !v)}
                    className="btn-roll h-9 rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-white"
                  >
                    Replay curves
                  </button>
                </div>
              </div>

              <div className="mt-8 space-y-3.5">
                {EASINGS.map((e) => (
                  <div key={e.label} className="grid items-center gap-3 sm:grid-cols-[240px_1fr]">
                    <span className={`font-mono text-xs ${e.muted ? 'text-[var(--ink-faint)]' : 'text-[var(--ink)]'}`}>
                      {e.label}
                    </span>
                    <div className="h-10 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] p-1.5">
                      <div
                        style={{
                          transform: easingDir ? 'translateX(min(520px, calc(100cqw - 42px)))' : 'translateX(0)',
                          transition: reduced ? 'none' : `transform 760ms ${e.curve}`,
                        }}
                        className={`h-7 w-7 rounded-full ${e.muted ? 'bg-[var(--ink-faint)]' : 'bg-[var(--accent)]'}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <PatternBrowser />

          {/* DESIGN.MD GENERATOR */}
          <section id="generator" className="border-b border-[var(--border)] bg-[var(--surface)]">
            <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                    DESIGN.md Generator
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
                    Define your brand taste once. craftmotion enforces the motion engineering and quality gates.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await navigator.clipboard.writeText(designMd);
                    setCopiedDesign(true);
                    setTimeout(() => setCopiedDesign(false), 1500);
                  }}
                  className="btn-roll h-10 rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white"
                >
                  {copiedDesign ? 'Copied' : 'Copy DESIGN.md'}
                </button>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]">Product name</label>
                    <input
                      value={genName}
                      onChange={(e) => setGenName(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-xs text-[var(--ink)]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]">Typography pairing</label>
                    <SelectDropdown
                      ariaLabel="Typography pairing"
                      value={genFont}
                      onChange={setGenFont}
                      options={[
                        'Cabinet Grotesk + Switzer + JetBrains Mono',
                        'Instrument Serif + General Sans + JetBrains Mono',
                        'Fraunces + Geist + IBM Plex Mono',
                      ]}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]">Single signature accent</label>
                    <input
                      value={genAccent}
                      onChange={(e) => setGenAccent(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-xs text-[var(--ink)]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]">Hero reveal pattern</label>
                    <SelectDropdown
                      ariaLabel="Hero reveal pattern"
                      value={genHero}
                      onChange={setGenHero}
                      options={[
                        'Bold Typography Reveal + Expanding Card',
                        'Minimal Hero Reveal',
                        'Shrinking Hero',
                      ]}
                    />
                  </div>
                </div>
                <pre className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 font-mono text-xs leading-relaxed">
                  {designMd}
                </pre>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="border-b border-[var(--border)] bg-[var(--bg)]">
            <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Frequently asked questions
              </h2>
              <div className="mt-8 max-w-3xl divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {FAQS.map((f, i) => {
                  const open = openFaq === i;
                  return (
                    <div key={f.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? null : i)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                      >
                        <span className="font-display text-base font-bold">{f.q}</span>
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)] transition-transform duration-200 ${
                            open ? 'rotate-45 border-[var(--accent)] bg-[var(--accent)] text-white' : ''
                          }`}
                        >
                          <Plus size={13} weight="bold" />
                        </span>
                      </button>
                      <div className="fold-content" data-open={open ? 'true' : 'false'}>
                        <div className="fold-inner">
                          <p className="pb-5 text-sm leading-relaxed text-[var(--ink-muted)]">{f.a}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* COMMUNITY STAGE */}
          <section className="border-b border-[var(--border)] bg-[var(--surface)]">
            <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
              <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg)] p-8 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-6">
                  <div className="max-w-lg">
                    <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                      Built for modern coding agents
                    </h2>
                    <p className="mt-2 text-sm text-[var(--ink-muted)]">
                      Install once in any agent that reads SKILL.md, or paste the single markdown file into any chat.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <a href="#/install" className="btn-roll h-10 rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white">
                      Browse agents
                    </a>
                    <a
                      href="https://github.com/rakhaviantoni/craftmotion/issues"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-roll h-10 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-xs font-semibold"
                    >
                      Contribute
                    </a>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {['Claude Code', 'Codex', 'Antigravity', 'Cursor', 'Gemini CLI', 'OpenCode'].map((agent) => (
                    <a
                      key={agent}
                      href="#/install"
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
                    >
                      {agent}
                    </a>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-6 sm:grid-cols-4">
                  {[
                    { v: '11', l: 'Pattern categories' },
                    { v: '3', l: 'Quality gate tiers' },
                    { v: '6', l: 'Supported agents' },
                    { v: 'MIT', l: 'Open source license' },
                  ].map((s) => (
                    <div key={s.l}>
                      <p className="font-display text-2xl font-extrabold">{s.v}</p>
                      <p className="text-xs text-[var(--ink-muted)]">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      <footer className="bg-[#09090b] pt-16 pb-10 text-[#f4f3ee]">
        <div className="mx-auto max-w-[1220px] px-5 sm:border-x sm:border-white/10 sm:px-10 lg:px-14">
          <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <p className="font-display text-lg font-extrabold">craftmotion</p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#a1a09a]">
                Motion and layout craft for AI coding agents. MIT licensed.
              </p>
              <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-1.5 pr-1.5 pl-3.5 text-[11px]">
                <code className="font-mono">npx skills add rakhaviantoni/craftmotion</code>
                <button
                  type="button"
                  onClick={copyInstall}
                  className="cursor-pointer rounded-full bg-[#ff5941] px-2.5 py-1 text-[10px] font-semibold text-white"
                >
                  {copiedCmd ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
            <div className="space-y-2.5 text-xs">
              <p className="font-mono text-[10px] text-[#6f6e69]">PLAYGROUND</p>
              <a href="#showcases" className="block text-[#a1a09a] hover:text-white">Drag Showcases</a>
              <a href="#sandbox" className="block text-[#a1a09a] hover:text-white">Live Sandbox</a>
              <a href="#easing" className="block text-[#a1a09a] hover:text-white">Easing Curves</a>
              <a href="#catalog" className="block text-[#a1a09a] hover:text-white">Pattern Catalog</a>
              <a href="#generator" className="block text-[#a1a09a] hover:text-white">DESIGN.md</a>
            </div>
            <div className="space-y-2.5 text-xs">
              <p className="font-mono text-[10px] text-[#6f6e69]">INSTALL</p>
              <a href="#/install" className="block text-[#a1a09a] hover:text-white">Installers</a>
              <a href="#/install" className="block text-[#a1a09a] hover:text-white">Agents</a>
              <a href="#/install" className="block text-[#a1a09a] hover:text-white">Single file</a>
            </div>
            <div className="space-y-2.5 text-xs">
              <p className="font-mono text-[10px] text-[#6f6e69]">RESOURCES</p>
              <a href="https://github.com/rakhaviantoni/craftmotion" target="_blank" rel="noreferrer" className="block text-[#f4f3ee] hover:text-white">GitHub</a>
              <a href="https://skills.sh/rakhaviantoni/craftmotion" target="_blank" rel="noreferrer" className="block text-[#a1a09a] hover:text-white">skills.sh</a>
              <a href="https://github.com/rakhaviantoni/craftmotion/issues" target="_blank" rel="noreferrer" className="block text-[#a1a09a] hover:text-white">Issues</a>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="font-display mt-10 select-none text-center font-extrabold tracking-[0.08em] text-white/15 transition-[letter-spacing,color] duration-500 hover:tracking-[0.14em] hover:text-white/30"
            style={{ fontSize: 'clamp(2.6rem, 11vw, 9rem)', lineHeight: 0.88 }}
          >
            CRAFTMOTION
          </div>
        </div>
      </footer>
    </div>
  );
}
