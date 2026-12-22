import { ArrowRight, Check, Copy, Terminal } from '@phosphor-icons/react';
import { useState } from 'react';
import { AgentIcon } from './AgentIcon';

interface AgentOption {
  id: string;
  name: string;
  command: string;
  note: string;
}

const AGENTS: AgentOption[] = [
  {
    id: 'skills',
    name: 'All Agents (CLI)',
    command: 'npx skills add rakhaviantoni/craftmotion',
    note: 'Installs SKILL.md and reference primitives via skills.sh.',
  },
  {
    id: 'claude',
    name: 'Claude Code',
    command: 'npx skills add rakhaviantoni/craftmotion -a claude-code',
    note: 'Loads automatically during UI, layout, and motion tasks.',
  },
  {
    id: 'codex',
    name: 'Codex',
    command: 'npx skills add rakhaviantoni/craftmotion -a codex',
    note: 'Copies the skill folder into your project skills directory.',
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    command: 'npx skills add rakhaviantoni/craftmotion -a antigravity',
    note: 'Reads craftmotion rules and runs the delivery gate check.',
  },
  {
    id: 'cursor',
    name: 'Cursor',
    command: 'npx skills add rakhaviantoni/craftmotion -a cursor',
    note: 'Available inside Agent mode alongside your DESIGN.md.',
  },
  {
    id: 'gemini-cli',
    name: 'Gemini CLI',
    command: 'npx skills add rakhaviantoni/craftmotion -a gemini-cli',
    note: 'Enforces GPU-only motion and zero-slop copy hygiene.',
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    command: 'npx skills add rakhaviantoni/craftmotion -a opencode',
    note: 'Works inside terminal coding sessions with SKILL.md.',
  },
];

export function CommunityStage() {
  const [selected, setSelected] = useState<AgentOption>(AGENTS[0]);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(selected.command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <section className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-[1220px] px-5 py-20 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
        <div className="overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg)]">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left: Agent picker + live command */}
            <div className="p-7 sm:p-10">
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Install once in any coding agent
              </h2>
              <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[var(--ink-muted)]">
                Pick your agent below to copy the exact command, or open the full guide for single-file and manual setups.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {AGENTS.map((agent) => {
                  const active = selected.id === agent.id;
                  return (
                    <button
                      key={agent.id}
                      type="button"
                      onClick={() => {
                        setSelected(agent);
                        setCopied(false);
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <AgentIcon id={agent.id} size={13} />
                      {agent.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Terminal size={16} weight="bold" className="shrink-0 text-[var(--accent)]" />
                    <code className="truncate font-mono text-xs text-[var(--ink)]">
                      {selected.command}
                    </code>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    {copied ? <Check size={12} weight="bold" /> : <Copy size={12} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p className="mt-2.5 text-xs text-[var(--ink-muted)]">{selected.note}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#/install"
                  className="btn-roll h-10 rounded-full bg-[var(--btn-primary-bg)] px-5 text-xs font-semibold text-[var(--btn-primary-ink)]"
                >
                  Full install guide
                  <ArrowRight size={13} weight="bold" />
                </a>
                <a
                  href="https://github.com/rakhaviantoni/craftmotion/issues"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-roll h-10 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-xs font-semibold text-[var(--ink)]"
                >
                  Submit a pattern
                </a>
              </div>
            </div>

            {/* Right: Honest spec grid */}
            <div className="grid grid-cols-2 border-t border-[var(--border)] bg-[var(--surface)] lg:border-t-0 lg:border-l">
              {[
                { value: '8', label: 'Drag showcases', sub: 'Before vs after curtains' },
                { value: '8', label: 'Live patterns', sub: 'Interactive mini demos' },
                { value: '3', label: 'Gate tiers', sub: 'GPU, a11y, zero-slop' },
                { value: 'MIT', label: 'Open source', sub: 'Zero lock-in' },
              ].map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex flex-col justify-between p-6 sm:p-7 ${
                    idx % 2 === 0 ? 'border-r border-[var(--border)]' : ''
                  } ${idx < 2 ? 'border-b border-[var(--border)]' : ''}`}
                >
                  <p className="font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] tabular-nums sm:text-4xl">
                    {stat.value}
                  </p>
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-[var(--ink)]">{stat.label}</p>
                    <p className="mt-0.5 text-[11px] text-[var(--ink-muted)]">{stat.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
