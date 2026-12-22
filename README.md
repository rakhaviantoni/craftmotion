![craft-motion-patterns](assets/cover.svg)

# craft-motion-patterns

An agent skill for high-craft, non-AI-slop web motion and layout patterns.

It gives AI coding agents both sides of the equation:
- **Positive craft:** 70+ named interaction patterns, custom easing curves, and copy-paste GPU-composited CSS and React primitives.
- **Negative filter:** 3-tier anti-slop rule gates, real broken-vs-fixed snippets, and a mandatory `PASS / FAIL` delivery gate.

Works with **Antigravity, Claude Code, Cursor, Codex, and Gemini CLI**.

## Install

```bash
npx skills add rakhaviantoni/craft-motion-patterns
```

## Bring Your Own Taste

This skill enforces motion engineering and filters out generic defaults. It does not force a single visual brand. Copy [DESIGN.example.md](skills/craft-motion-patterns/references/DESIGN.example.md) to your project root as `DESIGN.md` and define your typography, palette, and motion picks.

## Contents

| File | What it provides |
|---|---|
| [SKILL.md](skills/craft-motion-patterns/SKILL.md) | 3-tier rule gates (*Hard Gates*, *Purpose Gates*, *Quality Locks*), 11-category pattern catalog, and mandatory `PASS / FAIL` delivery gate |
| [references/motion.css](skills/craft-motion-patterns/references/motion.css) | GPU-composited tokens, easing curves, rollover buttons, arrow shifts, CSS Grid `0fr -> 1fr` accordions, scroll reveals, image zoom/swap, hover underlines, marquees, and `prefers-reduced-motion` fallbacks |
| [references/primitives.tsx](skills/craft-motion-patterns/references/primitives.tsx) | React primitives (`useScrollReveal`, `ScrollReveal`, `BodyPortal`, `SegmentedSwitch`) |
| [references/anti-patterns.md](skills/craft-motion-patterns/references/anti-patterns.md) | Broken-vs-fixed production patterns (`transition: all`, `backdrop-filter` fixed trapping, clipped table dropdowns, sticky/transform breakage, `window.confirm`, visual and copy tells) |
| [references/DESIGN.example.md](skills/craft-motion-patterns/references/DESIGN.example.md) | Starter `DESIGN.md` template |

## License

MIT
