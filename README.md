![craft-motion-patterns](assets/cover.svg)

# craft-motion-patterns

An agent skill for high-craft, non-AI-slop web motion and layout patterns, paired with copy-paste GPU-composited CSS references.

Works with **Antigravity, Claude Code, Cursor, Codex, and Gemini CLI**.

## Install

```bash
npx skills add rakhaviantoni/craft-motion-patterns
```

## Included

- **[skills/craft-motion-patterns/SKILL.md](skills/craft-motion-patterns/SKILL.md)**
  - When-to-use and when-to-skip triggers
  - GPU-composited rules (`transform`, `opacity`, `clip-path`, no `transition: all`)
  - Custom easing curves (`--ease-out`, `--ease-in-out`, `--ease-drawer`)
  - Sticky and fixed overlay safety rules (portal modals out of `backdrop-filter` headers)
  - Anti-slop typography, layout, and copy guardrails
  - 11-category pattern catalog (page transitions, navigations, hero reveals, buttons, features, how-it-works, scroll animations, image sections, comparisons, preloaders, footers)
  - Pre-ship verification checklist
- **[skills/craft-motion-patterns/references/motion.css](skills/craft-motion-patterns/references/motion.css)**
  - Copy-paste keyframes, dual-layer rollover buttons, arrow shifts, CSS Grid accordions (`0fr -> 1fr`), scroll reveals, image zoom/swap, hover sweep underlines, pause-on-hover marquees, and `prefers-reduced-motion` fallbacks

## License

MIT
