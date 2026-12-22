![craft-motion-patterns](assets/cover.svg)

# craft-motion-patterns

An agent skill for high-craft, non-AI-slop web motion and layout patterns. It combines a curated catalog of 70+ named interaction patterns with **3-tier anti-slop rule gates**, copy-paste GPU-composited CSS/React primitives, real broken-vs-fixed production patterns, and a **mandatory `PASS / FAIL` delivery gate**.

Works with **Antigravity, Claude Code, Cursor, Codex, and Gemini CLI**.

## Install

```bash
npx skills add rakhaviantoni/craft-motion-patterns
```

## What's Inside (v2)

| File | Purpose |
|---|---|
| [skills/craft-motion-patterns/SKILL.md](skills/craft-motion-patterns/SKILL.md) | 3-tier rule gates (*Hard Gates*, *Purpose Gates*, *Quality Locks*), 11-category pattern catalog, and mandatory `PASS / FAIL` delivery gate |
| [skills/craft-motion-patterns/references/motion.css](skills/craft-motion-patterns/references/motion.css) | Copy-paste keyframes, custom easing curves, rollover buttons, arrow shifts, CSS Grid `0fr -> 1fr` accordions, scroll reveals, image zoom/swap, hover underlines, marquees, and `prefers-reduced-motion` fallbacks |
| [skills/craft-motion-patterns/references/primitives.tsx](skills/craft-motion-patterns/references/primitives.tsx) | Ready-to-use React primitives (`useScrollReveal`, `ScrollReveal`, `BodyPortal`, `SegmentedSwitch`) |
| [skills/craft-motion-patterns/references/anti-patterns.md](skills/craft-motion-patterns/references/anti-patterns.md) | Real broken-vs-fixed snippets (`transition: all`, `backdrop-filter` fixed trapping, clipped table dropdowns, sticky/transform bugs, `window.confirm`, AI-slop tells) |
| [skills/craft-motion-patterns/references/DESIGN.example.md](skills/craft-motion-patterns/references/DESIGN.example.md) | Starter template to pair your own brand taste alongside the skill |

## Philosophy

Negative anti-slop filters strip away bad defaults, but they cannot invent motion craft. `craft-motion-patterns` gives agents both: strict rules to block generic clichés and concrete, GPU-composited patterns worth shipping.

## License

MIT
