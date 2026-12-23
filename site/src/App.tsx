import {
  ArrowRight,
  ArrowsLeftRight,
  BezierCurve,
  Check,
  Copy,
  FileText,
  GithubLogo,
  List,
  MagnifyingGlass,
  Moon,
  Path,
  Plus,
  Robot,
  SlidersHorizontal,
  SquaresFour,
  Sun,
  TerminalWindow,
  X,
} from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AllInOneCoverage } from './components/AllInOneCoverage';
import { BeforeAfterPillars } from './components/BeforeAfterPillars';
import { BrandMark } from './components/BrandMark';
import { CommandPalette } from './components/CommandPalette';
import { CommunityStage } from './components/CommunityStage';
import { DeliveryGate } from './components/DeliveryGate';
import { DesignGenerator } from './components/DesignGenerator';
import { EasingVisualizer } from './components/EasingVisualizer';
import { InstallView } from './components/InstallView';
import { NavDropdown } from './components/NavDropdown';
import { PatternBrowser } from './components/PatternBrowser';
import { SaasProView } from './components/SaasProView';
import { ScrollChoreography } from './components/ScrollChoreography';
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

function parseInstallTab(search: string): 'installers' | 'agents' | 'single' {
  if (search.includes('tab=agents')) return 'agents';
  if (search.includes('tab=single')) return 'single';
  return 'installers';
}

function getRouteFromLocation(): 'home' | 'install' | 'saas-pro' {
  if (window.location.pathname.startsWith('/install')) return 'install';
  if (window.location.pathname.startsWith('/saas-pro')) return 'saas-pro';
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<'home' | 'install' | 'saas-pro'>(() => getRouteFromLocation());
  const [installTab, setInstallTab] = useState<'installers' | 'agents' | 'single'>(() =>
    parseInstallTab(window.location.search),
  );
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  function navigate(nextRoute: 'home' | 'install' | 'saas-pro', tab?: 'installers' | 'agents' | 'single', hash?: string) {
    if (nextRoute === 'install') {
      const nextTab = tab ?? 'installers';
      const url = nextTab === 'installers' ? '/install' : `/install?tab=${nextTab}`;
      if (window.location.pathname + window.location.search !== url) {
        window.history.pushState({}, '', url);
      }
      setInstallTab(nextTab);
      setRoute('install');
      window.scrollTo({ top: 0 });
      return;
    }
    if (nextRoute === 'saas-pro') {
      if (window.location.pathname !== '/saas-pro') {
        window.history.pushState({}, '', '/saas-pro');
      }
      setRoute('saas-pro');
      window.scrollTo({ top: 0 });
      return;
    }
    const url = hash ? `/${hash}` : '/';
    if (window.location.pathname !== '/' || window.location.search) {
      window.history.pushState({}, '', url);
    }
    setRoute('home');
  }

  useEffect(() => {
    const onPop = () => {
      const next = getRouteFromLocation();
      setRoute(next);
      if (next === 'install') {
        setInstallTab(parseInstallTab(window.location.search));
        window.scrollTo({ top: 0 });
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0);
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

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

      <header
        className={`sticky z-40 transition-[top,padding] duration-300 ${
          scrolled ? 'top-3 px-3 sm:px-5' : 'top-0 px-0'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-4 border-[var(--border)] bg-[var(--surface-translucent)] backdrop-blur-md transition-[max-width,height,border-radius,border-color,box-shadow,padding] duration-300 ${
            scrolled
              ? 'h-12 max-w-[960px] rounded-full border border-[var(--border-strong)] px-4 shadow-xl sm:px-5'
              : 'h-14 max-w-[1220px] rounded-none border-b px-5 sm:border-x sm:px-10 lg:px-14'
          }`}
        >
          <a
            href="#/"
            onClick={() => setRoute('home')}
            className="font-display inline-flex items-center gap-2 text-base font-extrabold"
          >
            <BrandMark size={24} />
            craftmotion
          </a>

          <nav className="hidden items-center gap-6 text-[13px] font-medium text-[var(--ink-muted)] md:flex">
            <NavDropdown
              label="Showcase"
              items={[
                {
                  label: 'Drag Showcases',
                  desc: 'Slide left and right on real UI diffs',
                  href: '#showcases',
                  icon: <ArrowsLeftRight size={14} weight="bold" />,
                  onSelect: () => setRoute('home'),
                },
                {
                  label: 'Live Sandbox',
                  desc: 'Interact with before and after states',
                  href: '#sandbox',
                  icon: <SlidersHorizontal size={14} weight="bold" />,
                  onSelect: () => setRoute('home'),
                },
                {
                  label: 'Easing Curves',
                  desc: 'Inspect cubic-bezier graphs and timing',
                  href: '#easing',
                  icon: <BezierCurve size={14} weight="bold" />,
                  onSelect: () => setRoute('home'),
                },
                {
                  label: 'Scroll Motion',
                  desc: 'Expanding frame, parallax, stroke path',
                  href: '#scroll',
                  icon: <Path size={14} weight="bold" />,
                  onSelect: () => setRoute('home'),
                },
                {
                  label: 'Pattern Catalog',
                  desc: 'Live mini demos and copyable snippets',
                  href: '#catalog',
                  icon: <SquaresFour size={14} weight="bold" />,
                  onSelect: () => setRoute('home'),
                },
              ]}
            />
            <a href="#generator" onClick={() => setRoute('home')} className="editorial-link hover:text-[var(--ink)]">
              DESIGN.md
            </a>
            <a href="#faq" onClick={() => setRoute('home')} className="editorial-link hover:text-[var(--ink)]">
              FAQ
            </a>
            <a
              href="/saas-pro"
              onClick={(e) => {
                e.preventDefault();
                navigate('saas-pro');
              }}
              className="editorial-link hover:text-[var(--ink)]"
            >
              SaaS Pro
            </a>
            <NavDropdown
              label="Install"
              items={[
                {
                  label: 'Installers',
                  desc: 'One-command CLI and skills.sh setup',
                  href: '/install?tab=installers',
                  icon: <TerminalWindow size={14} weight="bold" />,
                  onSelect: () => navigate('install', 'installers'),
                },
                {
                  label: 'By Agent',
                  desc: 'Claude Code, Codex, Cursor, Gemini CLI',
                  href: '/install?tab=agents',
                  icon: <Robot size={14} weight="bold" />,
                  onSelect: () => navigate('install', 'agents'),
                },
                {
                  label: 'Single File',
                  desc: 'Paste SKILL.md straight into any chat',
                  href: '/install?tab=single',
                  icon: <FileText size={14} weight="bold" />,
                  onSelect: () => navigate('install', 'single'),
                },
              ]}
            />
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Open quick jump command palette"
              onClick={() => setCmdOpen(true)}
              className="hidden h-8.5 cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 text-xs text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)] sm:inline-flex"
            >
              <MagnifyingGlass size={13} weight="bold" />
              <span className="hidden lg:inline">Jump</span>
              <kbd className="rounded border border-[var(--border)] px-1 font-mono text-[10px]">
                K
              </kbd>
            </button>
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
          <InstallView initialTab={installTab} />
        </main>
      ) : route === 'saas-pro' ? (
        <div className="border-b border-[var(--border)]">
          <SaasProView onBackHome={() => navigate('home')} />
        </div>
      ) : (
        <main>
          {/* HERO + DRAGGABLE SPLIT CURTAIN */}
          <section className="border-b border-[var(--border)] bg-[var(--surface)]">
            <div className="mx-auto max-w-[1220px] px-5 pt-20 pb-16 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
              <h1 className="font-display text-5xl leading-[1.04] font-extrabold tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem]">
                <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                  <span className="reveal-line">Motion you can feel.</span>
                </span>
                <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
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
                  href="/install"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('install', 'installers');
                  }}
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
                <a
                  href="/install"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('install', 'installers');
                  }}
                  className="editorial-link font-semibold text-[var(--ink)]"
                >
                  Install craftmotion
                </a>
              </p>

              <SplitCurtain />
            </div>
          </section>

          <AllInOneCoverage />

          <ShowcaseGallery />

          <BeforeAfterPillars />

          <EasingVisualizer />

          <ScrollChoreography />

          <PatternBrowser />

          <DesignGenerator />

          <DeliveryGate />

          <CommunityStage />

          {/* FAQ */}
          <section id="faq" className="border-b border-[var(--border)] bg-[var(--surface)]">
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
        </main>
      )}

      <footer className="bg-[#09090b] pt-16 pb-10 text-[#f4f3ee]">
        <div className="mx-auto max-w-[1220px] px-5 sm:border-x sm:border-white/10 sm:px-10 lg:px-14">
          <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <a
                href="#/"
                onClick={() => setRoute('home')}
                className="font-display inline-flex items-center gap-2.5 text-lg font-extrabold text-[#f4f3ee]"
              >
                <BrandMark size={26} />
                craftmotion
              </a>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#a1a09a]">
                GPU-composited motion patterns, custom easing curves, and strict quality gates for AI coding agents.
              </p>
              <div className="mt-5 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] py-1.5 pr-1.5 pl-4 text-[11px]">
                <code className="truncate font-mono text-[#e7e5df]">npx skills add rakhaviantoni/craftmotion</code>
                <button
                  type="button"
                  onClick={copyInstall}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#ff5941] px-3 py-1 text-[10px] font-semibold text-white transition-colors hover:bg-[#ff6e59]"
                >
                  {copiedCmd ? <Check size={11} weight="bold" /> : <Copy size={11} />}
                  {copiedCmd ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <p className="font-mono text-[10px] font-medium tracking-[0.08em] text-[#7a7973]">SHOWCASE</p>
              <a href="#showcases" onClick={() => setRoute('home')} className="block text-[#b4b2ab] transition-colors hover:text-white">Drag Showcases</a>
              <a href="#sandbox" onClick={() => setRoute('home')} className="block text-[#b4b2ab] transition-colors hover:text-white">Live Sandbox</a>
              <a href="#easing" onClick={() => setRoute('home')} className="block text-[#b4b2ab] transition-colors hover:text-white">Easing Curves</a>
              <a href="#scroll" onClick={() => setRoute('home')} className="block text-[#b4b2ab] transition-colors hover:text-white">Scroll Motion</a>
              <a href="#catalog" onClick={() => setRoute('home')} className="block text-[#b4b2ab] transition-colors hover:text-white">Pattern Catalog</a>
              <a href="#generator" onClick={() => setRoute('home')} className="block text-[#b4b2ab] transition-colors hover:text-white">DESIGN.md</a>
            </div>

            <div className="space-y-3 text-xs">
              <p className="font-mono text-[10px] font-medium tracking-[0.08em] text-[#7a7973]">INSTALL</p>
              <a href="/install?tab=installers" onClick={(e) => { e.preventDefault(); navigate('install', 'installers'); }} className="block text-[#b4b2ab] transition-colors hover:text-white">Installers</a>
              <a href="/install?tab=agents" onClick={(e) => { e.preventDefault(); navigate('install', 'agents'); }} className="block text-[#b4b2ab] transition-colors hover:text-white">By Agent</a>
              <a href="/install?tab=single" onClick={(e) => { e.preventDefault(); navigate('install', 'single'); }} className="block text-[#b4b2ab] transition-colors hover:text-white">Single file</a>
              <a href="#faq" onClick={() => navigate('home', undefined, '#faq')} className="block text-[#b4b2ab] transition-colors hover:text-white">FAQ</a>
            </div>

            <div className="space-y-3 text-xs">
              <p className="font-mono text-[10px] font-medium tracking-[0.08em] text-[#7a7973]">RESOURCES</p>
              <a href="https://github.com/rakhaviantoni/craftmotion" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[#f4f3ee] transition-colors hover:text-[#ff5941]">
                <GithubLogo size={14} weight="fill" />
                GitHub
              </a>
              <a href="https://www.skills.sh/rakhaviantoni/craftmotion" target="_blank" rel="noreferrer" className="block text-[#b4b2ab] transition-colors hover:text-white">skills.sh</a>
              <a href="https://github.com/rakhaviantoni/craftmotion/issues" target="_blank" rel="noreferrer" className="block text-[#b4b2ab] transition-colors hover:text-white">Submit a pattern</a>
              <a href="https://github.com/rakhaviantoni/craftmotion/blob/main/LICENSE" target="_blank" rel="noreferrer" className="block text-[#b4b2ab] transition-colors hover:text-white">MIT License</a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-6 text-[11px] text-[#7a7973]">
            <span>Built by Rakha Viantoni. Open source under MIT.</span>
            <span className="font-mono">GPU-only motion. Zero AI slop.</span>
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
                    { label: 'Install', href: '/install', nextRoute: 'install' as const },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => {
                        if (item.nextRoute === 'install') {
                          e.preventDefault();
                          navigate('install', 'installers');
                        } else {
                          navigate('home', undefined, item.href);
                        }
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
                href="/install"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('install', 'installers');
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

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={(nextRoute, tab) => navigate(nextRoute, tab)}
      />
    </div>
  );
}
