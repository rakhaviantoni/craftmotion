import { TerminalWindow } from '@phosphor-icons/react';

export function AgentIcon({ id, size = 16 }: { id: string; size?: number }) {
  switch (id) {
    case 'claude':
    case 'claude-code':
      // Claude starburst mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l1.45 6.4 5.2-4.1-2.4 6.1 6.55.9-5.9 2.7 4.45 4.9-6.35-1.75L14 23l-2-6.1-2 6.1-1-5.85-6.35 1.75 4.45-4.9L1.2 11.3l6.55-.9-2.4-6.1 5.2 4.1L12 2z" />
        </svg>
      );
    case 'codex':
      // OpenAI Codex hexagonal knot mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3.2c2.3 0 4.3 1.4 5.1 3.4 2.1.4 3.7 2.2 3.7 4.5 0 1.4-.6 2.7-1.7 3.5.3 2.1-.9 4.3-3 5.1-1.3.5-2.8.4-4-.2-1.2.6-2.7.7-4 .2-2.1-.8-3.3-3-3-5.1-1.1-.8-1.7-2.1-1.7-3.5 0-2.3 1.6-4.1 3.7-4.5.8-2 2.8-3.4 5.1-3.4z" />
          <path d="M12 8.2v7.6M8.7 10.1l6.6 3.8M15.3 10.1l-6.6 3.8" />
        </svg>
      );
    case 'cursor':
      // Cursor isometric cube mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2L3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2zm0 2.3l6.2 3.6-6.2 3.6-6.2-3.6L12 4.3zm1 14.9v-6.1l5.5-3.2v6.1L13 19.2z" />
        </svg>
      );
    case 'gemini-cli':
      // Gemini four-point star mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2c.6 5.6 4.4 9.4 10 10-5.6.6-9.4 4.4-10 10-.6-5.6-4.4-9.4-10-10 5.6-.6 9.4-4.4 10-10z" />
        </svg>
      );
    case 'antigravity':
      // Antigravity chevron-orbit mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 18.5L12 4.5l7 14" />
          <path d="M7.5 14.5c2.8-1.8 6.2-1.8 9 0" />
        </svg>
      );
    case 'opencode':
      // OpenCode prompt mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 7l-4.5 5L8 17" />
          <path d="M16 7l4.5 5L16 17" />
          <path d="M13.5 5l-3 14" />
        </svg>
      );
    default:
      return <TerminalWindow size={size} weight="bold" aria-hidden="true" />;
  }
}
