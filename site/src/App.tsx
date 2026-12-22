import {
  ArrowRight,
  Check,
  Copy,
  GithubLogo,
  List,
  Moon,
  Plus,
  Sun,
  X,
} from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { BeforeAfterPillars } from './components/BeforeAfterPillars';
import { CommunityStage } from './components/CommunityStage';
import { EasingVisualizer } from './components/EasingVisualizer';
import { InstallView } from './components/InstallView';
import { PatternBrowser } from './components/PatternBrowser';
import { SelectDropdown } from './components/SelectDropdown';
import { ShowcaseGallery } from './components/ShowcaseGallery';
import { SplitCurtain } from './components/SplitCurtain';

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
  {
    q: 'What does the mandatory delivery gate check?',
    a: 'Before finishing any UI task, the agent audits GPU-only transitions, prefers-reduced-motion support, keyboard and focus states, dark/light parity, and zero fake metrics.',
  },
  {
    q: 'Can I use it inside chat apps without a CLI?',
    a: 'Yes. Download or paste SKILL.md directly into any chat window and pair it with your DESIGN.md for immediate rule enforcement.',
  },
  {
    q: 'How does it prevent clipped dropdowns and broken sticky sidebars?',
    a: 'It enforces portaling overlays and menus to document.body and forbids transform, filter, or overflow-hidden on ancestors of position: sticky elements.',
  },
];

export function App() {
  const [route, setRoute] = useState<'home' | 'install'>(() =>
    window.location.hash.startsWith('#/install') ? 'install' : 'home',
  );
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedDesign, setCopiedDesign] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [progress, setProgress] = useState(0);

  // DESIGN.md generator state
  const [genName, setGenName] = useState('My Studio');
  const [genAccent, setGenAccent] = useState('#ff5941 (coral terracotta)');
  const [genFont, setGenFont] = useState('Cabinet Grotesk + Switzer + JetBrains Mono');
  const [genHero, setGenHero] = useState('Bold Typography Reveal + Expanding Card');
  const [genTab, setGenTab] = useState<'preview' | 'markdown'>('preview');

  const accentHex = genAccent.match(/#[0-9a-fA-F]{3,6}/)?.[0] ?? '#ff5941';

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

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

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
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] md:hidden"
            >
              <List size={16} weight="bold" />
            </button>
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

          <EasingVisualizer />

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
                <div className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)]">
                  <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2.5">
                    <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5">
                      {(['preview', 'markdown'] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setGenTab(t)}
                          className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold capitalize transition-colors ${
                            genTab === t ? 'bg-[var(--accent)] text-white' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    <span className="font-mono text-[10px] text-[var(--ink-faint)]">
                      {genTab === 'preview' ? 'Live output' : 'DESIGN.md'}
                    </span>
                  </div>

                  {genTab === 'preview' ? (
                    <div className="flex flex-1 flex-col justify-between bg-[#0f0f11] p-6 text-[#f4f3ee] sm:p-7">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                        <span className="font-display flex items-center gap-2 text-sm font-extrabold">
                          <span
                            className="inline-block h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: accentHex }}
                          />
                          {genName || 'My Studio'}
                        </span>
                        <span className="font-mono text-[10px] text-[#a1a09a]">
                          {genFont.split('+')[0].trim()}
                        </span>
                      </div>

                      <div className="my-6">
                        <p className="font-display text-2xl leading-[1.05] font-extrabold tracking-tight sm:text-3xl">
                          Crafted interfaces for{' '}
                          <span style={{ color: accentHex }}>
                            {genName || 'your product'}.
                          </span>
                        </p>
                        <p className="mt-2.5 text-xs leading-relaxed text-[#a1a09a]">
                          Hero pattern: {genHero}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className="inline-flex h-9 items-center rounded-full px-4 text-xs font-semibold text-white"
                          style={{ backgroundColor: accentHex }}
                        >
                          Get started
                        </span>
                        <span className="inline-flex h-9 items-center rounded-full border border-white/20 px-4 text-xs font-medium text-[#f4f3ee]">
                          View specs
                        </span>
                      </div>
                    </div>
                  ) : (
                    <pre className="flex-1 overflow-x-auto p-6 font-mono text-xs leading-relaxed">
                      {designMd}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="border-b border-[var(--border)] bg-[var(--bg)]">
            <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
              <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                <div className="lg:sticky lg:top-24">
                  <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Frequently asked questions
                  </h2>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
                    Practical answers about how craftmotion runs across agents, frameworks, and design systems.
                  </p>
                  <a
                    href="https://github.com/rakhaviantoni/craftmotion/issues"
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]"
                  >
                    Ask a question on GitHub
                    <ArrowRight size={12} weight="bold" />
                  </a>
                </div>

                <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  {FAQS.map((f, i) => {
                    const open = openFaq === i;
                    return (
                      <div key={f.q}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(open ? null : i)}
                          aria-expanded={open}
                          className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                        >
                          <span className="font-display text-base font-bold transition-colors group-hover:text-[var(--accent)]">
                            {f.q}
                          </span>
                          <span
                            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)] transition-[transform,background-color,border-color,color] duration-200 ${
                              open
                                ? 'rotate-45 border-[var(--accent)] bg-[var(--accent)] text-white'
                                : 'group-hover:border-[var(--border-strong)]'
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
            </div>
          </section>

          <CommunityStage />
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
            className="footer-wordmark font-display mt-10 text-center font-extrabold tracking-[0.06em]"
            style={{ fontSize: 'clamp(2.4rem, 10.5vw, 8.8rem)', lineHeight: 0.9 }}
          >
            {'CRAFTMOTION'.split('').map((char, i) => (
              <span key={i} className="footer-wordmark-char">
                {char}
              </span>
            ))}
          </div>
        </div>
      </footer>

      {mobileMenuOpen &&
        createPortal(
          <div
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setMobileMenuOpen(false);
            }}
            className="fixed inset-0 z-[110] flex justify-end bg-black/50 backdrop-blur-xs md:hidden"
          >
            <aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="drawer-panel flex h-full w-72 flex-col justify-between border-l border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                  <span className="font-display text-base font-extrabold">craftmotion</span>
                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)]"
                  >
                    <X size={14} weight="bold" />
                  </button>
                </div>
                <nav className="mt-5 flex flex-col gap-1">
                  {[
                    { label: 'Showcases', href: '#showcases', nextRoute: 'home' as const },
                    { label: 'Sandbox', href: '#sandbox', nextRoute: 'home' as const },
                    { label: 'Easing', href: '#easing', nextRoute: 'home' as const },
                    { label: 'Patterns', href: '#catalog', nextRoute: 'home' as const },
                    { label: 'DESIGN.md', href: '#generator', nextRoute: 'home' as const },
                    { label: 'FAQ', href: '#faq', nextRoute: 'home' as const },
                    { label: 'Install', href: '#/install', nextRoute: 'install' as const },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => {
                        setRoute(item.nextRoute);
                        setMobileMenuOpen(false);
                      }}
                      className="rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--accent)]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
              <a
                href="#/install"
                onClick={() => {
                  setRoute('install');
                  setMobileMenuOpen(false);
                }}
                className="btn-roll h-10 w-full rounded-full bg-[var(--accent)] text-xs font-semibold text-white"
              >
                Install craftmotion
              </a>
            </aside>
          </div>,
          document.body,
        )}
    </div>
  );
}
