# ChampU / YCRS Design System

Brand kit + UI components for **Yamaha Champions Riding School** (ridelikeachampion.com) and its online product **Champ U**.

> Drop this repo into Claude Code, Cursor, or any agent that supports skills — `SKILL.md` is the entry point.

## What's inside

| File / folder | What it is |
|---|---|
| `README.md` | Brand context, content fundamentals, visual foundations, iconography rules |
| `SKILL.md` | Agent-skill manifest — read this first if you're an AI agent |
| `colors_and_type.css` | All design tokens (colors, type, spacing, shadows) + the Champ button system |
| `assets/` | Official logos (YCRS lockup, CHAMP wordmark, ChampSchool marks), sponsor SVGs, and rider/track photography |
| `preview/` | Static HTML cards for visual review of every token group |
| `ui_kits/champu-web/` | A full UI kit — header, hero, course cards, testimonials, FAQ, footer — composed into `index.html` |

## Quick start

1. Open `ui_kits/champu-web/index.html` in a browser to see the kit live.
2. Read `README.md` for brand voice and visual rules.
3. Pull `colors_and_type.css` into any new HTML you build.

## Non-negotiables

- **Display type is uppercase, condensed, italic** (Saira Condensed 700–900). Headlines never go sentence case.
- **Red is the only accent.** `#E10600` for CTAs, eyebrows, and the 4px sash bar above section titles.
- **Dark is the home key.** Default surfaces are black/near-black; light sections punctuate.
- **No emoji**, no hand-drawn SVGs, no AI-slop iconography. Use real photos as placeholders.
- **Voice is direct, second-person, blunt.** "Ride safer, faster." Never marketing-fluffy.

## License

MIT for code/tokens. Brand assets (`assets/`) are the property of their respective owners — see `LICENSE`.
