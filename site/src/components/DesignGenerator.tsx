import { ArrowCounterClockwise, Check, Copy, DownloadSimple, Moon, Play, Sun } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';
import { SelectDropdown } from './SelectDropdown';

const FONT_OPTIONS = [
  'Cabinet Grotesk + Switzer + JetBrains Mono',
  'Clash Display + Satoshi + JetBrains Mono',
  'Bricolage Grotesque + Geist + IBM Plex Mono',
];

const HERO_OPTIONS = [
  'Bold Typography Reveal + Expanding Card',
  'Minimal Hero Reveal',
  'Shrinking Hero',
];

const NAV_OPTIONS = [
  'Floating morph navbar + Cmd+K',
  'Sticky hairline bar',
  'Minimal single row',
];

const SCROLL_OPTIONS = [
  'Expanding full-bleed panel + sticky stack',
  'Curling background ribbon + glass cards',
  'Subtle fade reveals only',
];

const ACCENT_SWATCHES = [
  { label: '#ff5941 (coral terracotta)', hex: '#ff5941' },
  { label: '#10b981 (studio emerald)', hex: '#10b981' },
  { label: '#2563eb (editorial cobalt)', hex: '#2563eb' },
  { label: '#f59e0b (warm amber)', hex: '#f59e0b' },
  { label: '#e11d48 (signal crimson)', hex: '#e11d48' },
];

function getFontFamilies(pairing: string) {
  if (pairing.startsWith('Clash Display')) {
    return {
      display: "'Clash Display', -apple-system, sans-serif",
      body: "'Satoshi', -apple-system, sans-serif",
      mono: "'JetBrains Mono', ui-monospace, monospace",
      displayWeight: 700,
      displayScale: 'text-2xl sm:text-[2.2rem] leading-[1.05]',
    };
  }
  if (pairing.startsWith('Bricolage Grotesque')) {
    return {
      display: "'Bricolage Grotesque', -apple-system, sans-serif",
      body: "'Geist', -apple-system, sans-serif",
      mono: "'IBM Plex Mono', ui-monospace, monospace",
      displayWeight: 800,
      displayScale: 'text-2xl sm:text-[2.1rem] leading-[1.06]',
    };
  }
  return {
    display: "'Cabinet Grotesk', -apple-system, sans-serif",
    body: "'Switzer', -apple-system, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, monospace",
    displayWeight: 800,
    displayScale: 'text-2xl sm:text-[2.15rem] leading-[1.06]',
  };
}

export function DesignGenerator() {
  const [genName, setGenName] = useState('My Studio');
  const [genAccent, setGenAccent] = useState('#ff5941 (coral terracotta)');
  const [genFont, setGenFont] = useState(FONT_OPTIONS[0]);
  const [genHero, setGenHero] = useState(HERO_OPTIONS[0]);
  const [genNav, setGenNav] = useState(NAV_OPTIONS[0]);
  const [genScroll, setGenScroll] = useState(SCROLL_OPTIONS[0]);
  const [genTab, setGenTab] = useState<'preview' | 'markdown'>('preview');
  const [previewDark, setPreviewDark] = useState(true);
  const [replayKey, setReplayKey] = useState(0);
  const [copiedDesign, setCopiedDesign] = useState(false);
  const [scrollPos, setScrollPos] = useState(0.62);
  const [autoScrolling, setAutoScrolling] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!autoScrolling) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }
    const start = performance.now();
    const duration = 2200;
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease in-out sweep 0 -> 1
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setScrollPos(eased);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setAutoScrolling(false);
      }
    };
    setScrollPos(0);
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [autoScrolling]);

  const accentHex = genAccent.match(/#[0-9a-fA-F]{3,6}/)?.[0] ?? '#ff5941';
  const fonts = getFontFamilies(genFont);
  const isFloatingNav = genNav === NAV_OPTIONS[0];
  const isStickyNav = genNav === NAV_OPTIONS[1];
  const isMinimalNav = genNav === NAV_OPTIONS[2];
  const isExpandScroll = genScroll === SCROLL_OPTIONS[0];
  const isRibbonScroll = genScroll === SCROLL_OPTIONS[1];
  const isFadeScroll = genScroll === SCROLL_OPTIONS[2];

  const designMd = `# DESIGN.md

## Brand
- Product: ${genName || 'My Studio'}
- Typography: ${genFont}
- Accent: ${genAccent}

## Signature Motion
- Navigation: ${genNav}
- Hero: ${genHero}
- Scroll: ${genScroll}
- Buttons: Rollover and Arrow Shift
- Accordions: CSS Grid 0fr -> 1fr
- Overlays and dropdowns: Portaled to document.body

## Measured CSS Tokens
\`\`\`css
:root {
  --bg: #f6f5f1;
  --surface: #ffffff;
  --ink: #0f0f10;
  --ink-muted: #585753;
  --border: rgba(15, 15, 16, 0.1);
  --accent: ${accentHex};
  --radius-card: 16px;
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
}
\`\`\`

## Rules
- GPU-only motion (transform, opacity, clip-path)
- Descender-safe masked reveals and in-flow badges
- No placebo controls, nested boxes, or changelog comments
- Light and dark parity + prefers-reduced-motion
- Zero fake metrics or unprompted gradients`;

  function downloadDesignMd() {
    const blob = new Blob([designMd], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'DESIGN.md';
    a.click();
    URL.revokeObjectURL(url);
  }

  const bgClass = previewDark ? 'bg-[#0e0e10] text-[#f4f3ee]' : 'bg-[#f6f5f1] text-[#0f0f10]';
  const mutedClass = previewDark ? 'text-[#a1a09a]' : 'text-[#585753]';
  const borderClass = previewDark ? 'border-white/12' : 'border-black/12';
  const cardBg = previewDark ? 'bg-[#17171a]' : 'bg-white';

  return (
    <section id="generator" className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              DESIGN.md Generator
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
              Change fonts, accent, or hero layout to watch the live preview transform in real time.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={downloadDesignMd}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              <DownloadSimple size={14} weight="bold" />
              Download
            </button>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(designMd);
                setCopiedDesign(true);
                setTimeout(() => setCopiedDesign(false), 1500);
              }}
              className="btn-roll h-10 rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              {copiedDesign ? <Check size={14} weight="bold" /> : <Copy size={14} />}
              {copiedDesign ? 'Copied' : 'Copy DESIGN.md'}
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Controls */}
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]">
                Product name
              </label>
              <input
                value={genName}
                onChange={(e) => setGenName(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]">
                Typography pairing
              </label>
              <SelectDropdown
                ariaLabel="Typography pairing"
                value={genFont}
                onChange={(v) => {
                  setGenFont(v);
                  setReplayKey((k) => k + 1);
                }}
                options={FONT_OPTIONS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]">
                Single signature accent
              </label>
              <div className="flex items-center gap-2">
                <label
                  title="Pick any accent color"
                  className="relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-[var(--border-strong)]"
                  style={{ backgroundColor: accentHex }}
                >
                  <input
                    type="color"
                    aria-label="Pick custom accent color"
                    value={/^#[0-9a-fA-F]{6}$/.test(accentHex) ? accentHex : '#ff5941'}
                    onChange={(e) => setGenAccent(`${e.target.value} (custom)`)}
                    className="h-14 w-14 cursor-pointer opacity-0"
                  />
                </label>
                <input
                  value={genAccent}
                  onChange={(e) => setGenAccent(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {ACCENT_SWATCHES.map((s) => {
                  const active = accentHex.toLowerCase() === s.hex;
                  return (
                    <button
                      key={s.hex}
                      type="button"
                      title={s.label}
                      aria-label={`Select accent ${s.label}`}
                      onClick={() => setGenAccent(s.label)}
                      className={`h-6 w-6 cursor-pointer rounded-full border-2 transition-transform hover:scale-110 ${
                        active ? 'border-[var(--ink)] scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: s.hex }}
                    />
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]">
                Hero reveal pattern
              </label>
              <SelectDropdown
                ariaLabel="Hero reveal pattern"
                value={genHero}
                onChange={(v) => {
                  setGenHero(v);
                  setReplayKey((k) => k + 1);
                }}
                options={HERO_OPTIONS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]">
                Navigation style
              </label>
              <SelectDropdown
                ariaLabel="Navigation style"
                value={genNav}
                onChange={setGenNav}
                options={NAV_OPTIONS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]">
                Scroll choreography
              </label>
              <SelectDropdown
                ariaLabel="Scroll choreography"
                value={genScroll}
                onChange={(v) => {
                  setGenScroll(v);
                  setAutoScrolling(true);
                }}
                options={SCROLL_OPTIONS}
              />
            </div>
          </div>

          {/* Real interactive preview vs markdown */}
          <div className="flex min-h-[395px] flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-2.5">
              <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5">
                {(['preview', 'markdown'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setGenTab(t)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold capitalize transition-colors ${
                      genTab === t
                        ? 'bg-[var(--accent)] text-white'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {genTab === 'preview' && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setReplayKey((k) => k + 1)}
                    aria-label="Replay reveal animation"
                    className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  >
                    <ArrowCounterClockwise size={12} weight="bold" />
                    Replay
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDark((d) => !d)}
                    aria-label="Toggle preview theme"
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]"
                  >
                    {previewDark ? <Sun size={13} weight="bold" /> : <Moon size={13} weight="bold" />}
                  </button>
                </div>
              )}
            </div>

            {genTab === 'preview' ? (
              <div
                key={`${genHero}-${replayKey}`}
                style={{ fontFamily: fonts.body }}
                className={`relative flex flex-1 flex-col justify-between overflow-hidden p-6 transition-colors duration-200 sm:p-7 ${bgClass}`}
              >
                {/* Live curling SVG ribbon drawn dynamically by scrollPos */}
                {isRibbonScroll && (
                  <svg
                    viewBox="0 0 600 400"
                    preserveAspectRatio="none"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <path
                      d="M -20 55 C 160 65, 130 215, 315 195 C 485 175, 515 335, 620 345"
                      stroke={previewDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}
                      strokeWidth="18"
                      strokeLinecap="round"
                    />
                    <path
                      d="M -20 55 C 160 65, 130 215, 315 195 C 485 175, 515 335, 620 345"
                      stroke={accentHex}
                      strokeOpacity="0.6"
                      strokeWidth="18"
                      strokeLinecap="round"
                      strokeDasharray="820"
                      strokeDashoffset={Math.round(820 * (1 - scrollPos))}
                    />
                  </svg>
                )}

                {/* Live mini navbar reflecting selected Navigation style */}
                <div
                  className={`relative z-10 flex items-center justify-between transition-[border-radius,background-color,box-shadow,padding,width] duration-200 ${
                    isFloatingNav
                      ? `mx-auto w-[92%] rounded-full border px-4 py-2 shadow-lg backdrop-blur-md ${borderClass} ${cardBg}`
                      : isStickyNav
                        ? `-mx-6 -mt-6 mb-1 border-b px-6 py-3.5 sm:-mx-7 sm:-mt-7 sm:px-7 ${borderClass} ${previewDark ? 'bg-[#121215]/90' : 'bg-white/90'}`
                        : 'py-1'
                  }`}
                >
                  <span
                    className={`flex items-center gap-2 tracking-tight ${isMinimalNav ? 'text-xs font-medium uppercase tracking-[0.12em]' : 'text-sm'}`}
                    style={{
                      fontFamily: fonts.display,
                      fontWeight: isMinimalNav ? 600 : fonts.displayWeight,
                    }}
                  >
                    {!isMinimalNav && (
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: accentHex }}
                      />
                    )}
                    {genName || 'My Studio'}
                  </span>
                  <div className={`flex items-center ${isMinimalNav ? 'gap-5 text-[11px]' : 'gap-3 text-[11px]'} ${mutedClass}`}>
                    <span>Work</span>
                    <span>Pricing</span>
                    {isFloatingNav && (
                      <kbd className={`rounded border px-1.5 py-0.5 text-[9px] ${borderClass}`} style={{ fontFamily: fonts.mono }}>
                        ⌘K
                      </kbd>
                    )}
                    {isMinimalNav ? (
                      <span
                        className="border-b pb-0.5 font-semibold"
                        style={{ borderColor: accentHex, color: previewDark ? '#f4f3ee' : '#0f0f10' }}
                      >
                        Start
                      </span>
                    ) : (
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white"
                        style={{ backgroundColor: accentHex }}
                      >
                        Start
                      </span>
                    )}
                  </div>
                </div>

                {/* Layout 1: Bold Typography Reveal + Expanding Card */}
                {genHero === HERO_OPTIONS[0] && (
                  <div className="relative z-10 mt-5 flex flex-1 flex-col justify-between gap-5">
                    <div>
                      <div className="-mb-[0.16em] overflow-hidden pb-[0.16em]">
                        <h3
                          className={`reveal-line tracking-tight ${fonts.displayScale}`}
                          style={{ fontFamily: fonts.display, fontWeight: fonts.displayWeight }}
                        >
                          Sharp work for{' '}
                          <span style={{ color: accentHex }}>
                            {genName || 'your studio'}.
                          </span>
                        </h3>
                      </div>
                      <p className={`mt-2.5 max-w-sm text-xs leading-relaxed ${mutedClass}`}>
                        High-contrast editorial hierarchy paired with hover-expanding showcase panels.
                      </p>
                    </div>
                    <div className="flex h-20 gap-2">
                      {['Brand', 'Web', 'Motion'].map((label, idx) => (
                        <div
                          key={label}
                          className={`flex flex-1 cursor-pointer items-end rounded-xl border p-3 transition-[flex,border-color] duration-300 hover:flex-[1.9] ${borderClass} ${isRibbonScroll ? (previewDark ? 'bg-white/6 backdrop-blur-md' : 'bg-white/75 backdrop-blur-md') : cardBg}`}
                          style={idx === 0 ? { borderColor: accentHex } : undefined}
                        >
                          <span
                            className="text-[11px] font-semibold"
                            style={{ fontFamily: fonts.mono, color: idx === 0 ? accentHex : undefined }}
                          >
                            {label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Layout 2: Minimal Hero Reveal (no decorative bar/line) */}
                {genHero === HERO_OPTIONS[1] && (
                  <div className="relative z-10 my-auto flex flex-col items-center py-6 text-center">
                    <div className="-mb-[0.16em] overflow-hidden pb-[0.16em]">
                      <h3
                        className={`reveal-line max-w-sm tracking-tight ${fonts.displayScale}`}
                        style={{ fontFamily: fonts.display, fontWeight: fonts.displayWeight }}
                      >
                        Less noise. More {genName || 'clarity'}.
                      </h3>
                    </div>
                    <p className={`mt-3 max-w-xs text-xs leading-relaxed ${mutedClass}`}>
                      Calm centered layout built around typography and one clear call to action.
                    </p>
                    <div className="mt-5 flex items-center gap-2.5">
                      <span
                        className="inline-flex h-9 items-center rounded-full px-5 text-xs font-semibold text-white"
                        style={{ backgroundColor: accentHex }}
                      >
                        Get started
                      </span>
                      <span
                        className={`inline-flex h-9 items-center rounded-full border px-4 text-xs font-medium ${borderClass}`}
                      >
                        Read guide
                      </span>
                    </div>
                  </div>
                )}

                {/* Layout 3: Shrinking Hero (framed canvas that shrinks smoothly as you scrub scroll) */}
                {genHero === HERO_OPTIONS[2] && (
                  <div className="relative z-10 mt-5 flex flex-1 flex-col justify-center">
                    <div
                      className={`reveal-line flex h-44 flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-[border-radius] duration-150 ${borderClass} ${previewDark ? 'bg-[#17171b]' : 'bg-white'}`}
                      style={{
                        transform: `scale(${(1 - scrollPos * 0.1).toFixed(3)})`,
                        borderRadius: `${Math.round(8 + scrollPos * 20)}px`,
                      }}
                    >
                      <div className="flex items-center justify-between text-[10px]" style={{ fontFamily: fonts.mono }}>
                        <span className={mutedClass}>Framed canvas</span>
                        <span style={{ color: accentHex }}>{Math.round((1 - scrollPos * 0.1) * 100)}% width</span>
                      </div>
                      <div>
                        <h3
                          className={`tracking-tight ${fonts.displayScale}`}
                          style={{ fontFamily: fonts.display, fontWeight: fonts.displayWeight }}
                        >
                          {genName || 'My Studio'}
                        </h3>
                        <p className={`mt-1.5 max-w-sm text-xs leading-relaxed ${mutedClass}`}>
                          Scales smoothly inside soft rounded margins as you scroll down the page.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Interactive scroll choreography stage + scrubber */}
                <div className={`relative z-10 mt-4 border-t pt-3 ${borderClass}`}>
                  <div className="mb-2.5 h-16 overflow-hidden rounded-xl border border-current/10 bg-current/[0.02] p-2">
                    {isExpandScroll && (
                      <div className="relative flex h-full items-center justify-center">
                        <div
                          className="h-full rounded-lg transition-none"
                          style={{
                            width: `${Math.round(42 + scrollPos * 58)}%`,
                            borderRadius: `${Math.round(14 - scrollPos * 10)}px`,
                            backgroundColor: previewDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                            border: `1px solid ${accentHex}66`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            paddingInline: '10px',
                          }}
                        >
                          <span className="text-[10px] font-medium" style={{ fontFamily: fonts.mono, color: accentHex }}>
                            Expanding panel
                          </span>
                          <span className={`text-[10px] tabular-nums ${mutedClass}`} style={{ fontFamily: fonts.mono }}>
                            {Math.round(42 + scrollPos * 58)}%
                          </span>
                        </div>
                      </div>
                    )}
                    {isRibbonScroll && (
                      <div className="grid h-full grid-cols-3 gap-2">
                        {[0, 1, 2].map((i) => {
                          const active = scrollPos >= i * 0.3;
                          return (
                            <div
                              key={i}
                              className={`flex items-center justify-center rounded-lg border text-[10px] backdrop-blur-md transition-[opacity,transform] duration-150 ${borderClass}`}
                              style={{
                                opacity: active ? 1 : 0.32,
                                transform: `translateY(${active ? 0 : 6}px)`,
                                backgroundColor: previewDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.75)',
                                fontFamily: fonts.mono,
                              }}
                            >
                              Card {i + 1}
                            </div>
                          );
                        })}
                      </div>
                    )}
                    {isFadeScroll && (
                      <div className="flex h-full flex-col justify-center gap-1.5 px-1">
                        {[0, 1, 2].map((i) => {
                          const local = Math.max(0, Math.min(1, (scrollPos - i * 0.22) / 0.35));
                          return (
                            <div
                              key={i}
                              className="h-2 rounded-full"
                              style={{
                                width: `${[82, 64, 46][i]}%`,
                                opacity: 0.15 + local * 0.85,
                                transform: `translateY(${(1 - local) * 5}px)`,
                                backgroundColor: i === 0 ? accentHex : previewDark ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.35)',
                              }}
                            />
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setAutoScrolling(true)}
                      aria-label="Play scroll choreography preview"
                      className={`inline-flex h-6 shrink-0 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-[10px] font-semibold transition-colors hover:border-[var(--accent)] ${borderClass} ${cardBg}`}
                    >
                      <Play size={9} weight="fill" />
                      Test
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(scrollPos * 100)}
                      onChange={(e) => {
                        setAutoScrolling(false);
                        setScrollPos(Number(e.target.value) / 100);
                      }}
                      aria-label="Scroll progress preview"
                      className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-current/15 accent-[var(--accent)]"
                    />
                    <span className={`w-8 text-right text-[10px] tabular-nums ${mutedClass}`} style={{ fontFamily: fonts.mono }}>
                      {Math.round(scrollPos * 100)}%
                    </span>
                  </div>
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
  );
}
