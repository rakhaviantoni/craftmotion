import { Check, Copy } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { AgentIcon } from './AgentIcon';

const AGENTS = [
  { id: 'antigravity', name: 'Antigravity', sub: 'Google DeepMind IDE', projectPath: './.agents/skills/craftmotion', globalPath: '~/.gemini/config/skills/craftmotion', projectCmd: 'npx skills add rakhaviantoni/craftmotion -a antigravity', globalCmd: 'npx skills add rakhaviantoni/craftmotion -a antigravity -g' },
  { id: 'claude-code', name: 'Claude Code', sub: 'Anthropic CLI', projectPath: './.claude/skills/craftmotion', globalPath: '~/.claude/skills/craftmotion', projectCmd: 'npx skills add rakhaviantoni/craftmotion -a claude-code', globalCmd: 'npx skills add rakhaviantoni/craftmotion -a claude-code -g' },
  { id: 'cursor', name: 'Cursor', sub: 'AI code editor', projectPath: './.cursor/skills/craftmotion', globalPath: '~/.cursor/skills/craftmotion', projectCmd: 'npx skills add rakhaviantoni/craftmotion -a cursor', globalCmd: 'npx skills add rakhaviantoni/craftmotion -a cursor -g' },
  { id: 'codex', name: 'Codex', sub: 'OpenAI CLI', projectPath: './.codex/skills/craftmotion', globalPath: '~/.codex/skills/craftmotion', projectCmd: 'npx skills add rakhaviantoni/craftmotion -a codex', globalCmd: 'npx skills add rakhaviantoni/craftmotion -a codex -g' },
  { id: 'gemini-cli', name: 'Gemini CLI', sub: 'Google CLI', projectPath: './.gemini/skills/craftmotion', globalPath: '~/.gemini/skills/craftmotion', projectCmd: 'npx skills add rakhaviantoni/craftmotion -a gemini-cli', globalCmd: 'npx skills add rakhaviantoni/craftmotion -a gemini-cli -g' },
  { id: 'opencode', name: 'OpenCode', sub: 'Terminal coding agent', projectPath: './.agents/skills/craftmotion', globalPath: '~/.config/opencode/skills/craftmotion', projectCmd: 'npx skills add rakhaviantoni/craftmotion -a opencode', globalCmd: 'npx skills add rakhaviantoni/craftmotion -a opencode -g' },
];

export function InstallView({ initialTab = 'installers' }: { initialTab?: 'installers' | 'agents' | 'single' }) {
  const [tab, setTab] = useState<'installers' | 'agents' | 'single'>(initialTab);
  const [agentId, setAgentId] = useState(AGENTS[0].id);
  const [scope, setScope] = useState<'project' | 'global'>('project');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const agent = AGENTS.find((a) => a.id === agentId) ?? AGENTS[0];
  const cmd = scope === 'project' ? agent.projectCmd : agent.globalCmd;

  async function copy(text: string) {
    await navigator.clipboard.writeText(text);
    setCopiedCmd(text);
    setTimeout(() => setCopiedCmd(null), 1500);
  }

  return (
    <div className="mx-auto max-w-[1220px] px-5 py-16 sm:border-x sm:border-[var(--border)] sm:px-10 lg:px-14">
      <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
        Install craftmotion
      </h1>
      <p className="mt-3 max-w-xl text-sm text-[var(--ink-muted)] sm:text-base">
        Pick your agent and copy the exact install command, target folder, and DESIGN.md setup.
      </p>

      <div className="mt-7 inline-flex rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] p-1">
        {(['installers', 'agents', 'single'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-colors ${
              tab === t ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs' : 'text-[var(--ink-muted)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'installers' && (
        <div className="mt-6 space-y-4">
          {[
            { title: 'skills.sh (recommended)', desc: 'Installs cleanly across Antigravity, Claude Code, Cursor, Codex, Gemini CLI, and OpenCode.', command: 'npx skills add rakhaviantoni/craftmotion' },
            { title: 'Global install', desc: 'Make craftmotion available across every repository on your machine.', command: 'npx skills add rakhaviantoni/craftmotion -g' },
            { title: 'Starter DESIGN.md', desc: 'Download the brand-direction template into your repo root.', command: 'curl -o DESIGN.md https://raw.githubusercontent.com/rakhaviantoni/craftmotion/main/skills/craftmotion/references/DESIGN.example.md' },
          ].map((row) => (
            <div key={row.command} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="font-display text-lg font-bold">{row.title}</h2>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">{row.desc}</p>
              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2.5">
                <code className="overflow-x-auto font-mono text-xs">{row.command}</code>
                <button
                  type="button"
                  onClick={() => copy(row.command)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[var(--accent)] px-3 py-1 text-[11px] font-semibold text-white"
                >
                  {copiedCmd === row.command ? <Check size={12} weight="bold" /> : <Copy size={12} />}
                  {copiedCmd === row.command ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'agents' && (
        <div className="mt-6 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {AGENTS.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setAgentId(a.id)}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 text-left transition-colors ${
                  a.id === agentId
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                    a.id === agentId
                      ? 'border-[var(--accent)]/40 bg-[var(--accent)] text-white'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]'
                  }`}
                >
                  <AgentIcon id={a.id} size={17} />
                </span>
                <div>
                  <p className="font-display text-sm font-bold">{a.name}</p>
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{a.sub}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]">
                  <AgentIcon id={agent.id} size={20} />
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold">{agent.name}</h2>
                  <code className="mt-0.5 block font-mono text-xs text-[var(--accent)]">
                    {scope === 'project' ? agent.projectPath : agent.globalPath}
                  </code>
                </div>
              </div>
              <div className="inline-flex gap-1.5">
                {(['project', 'global'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setScope(s)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold capitalize ${
                      scope === s ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]' : 'border-[var(--border)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2.5">
              <code className="overflow-x-auto font-mono text-xs">{cmd}</code>
              <button
                type="button"
                onClick={() => copy(cmd)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[var(--accent)] px-3 py-1 text-[11px] font-semibold text-white"
              >
                {copiedCmd === cmd ? <Check size={12} weight="bold" /> : <Copy size={12} />}
                {copiedCmd === cmd ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'single' && (
        <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="font-display text-lg font-bold">Single markdown file</h2>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            No CLI or folders needed. Download SKILL.md and paste it straight into any chat window.
          </p>
          <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2.5">
            <code className="overflow-x-auto font-mono text-xs">
              curl -o craftmotion.md https://raw.githubusercontent.com/rakhaviantoni/craftmotion/main/skills/craftmotion/SKILL.md
            </code>
            <button
              type="button"
              onClick={() => copy('curl -o craftmotion.md https://raw.githubusercontent.com/rakhaviantoni/craftmotion/main/skills/craftmotion/SKILL.md')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[var(--accent)] px-3 py-1 text-[11px] font-semibold text-white"
            >
              {copiedCmd?.startsWith('curl') ? <Check size={12} weight="bold" /> : <Copy size={12} />}
              {copiedCmd?.startsWith('curl') ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
