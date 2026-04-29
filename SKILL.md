---
name: champu-design
description: Use this skill to generate well-branded interfaces and assets for ChampU / Yamaha Champions Riding School (ridelikeachampion.com), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick start

1. Read `README.md` for brand context, content fundamentals, visual foundations, and iconography rules.
2. Link `colors_and_type.css` from any HTML you produce — it ships every color, type, spacing, and shadow token plus the ChampU button system.
3. Pull logos from `assets/` (do not redraw). The favicon, ChampSchool wordmark, ChampU wordmark, and YCRS lockup are all on-dark variants except `logo-ycrs-on-light.svg`.
4. For full pages, study `ui_kits/champu-web/` — JSX components for header, hero, course cards, testimonials, FAQ, and footer composed in `index.html`.

## Non-negotiables

- **Display type is uppercase, condensed, italic** — Saira Condensed (700–900). Headlines never go sentence case.
- **Red is the only accent.** `#E10600` for CTAs, eyebrows, sashes (4px red bar above section titles), hover states. No purple, no blue gradients, no rainbow.
- **Dark is the home key.** Default surfaces are black/near-black; light sections are punctuation, not the rule.
- **No rounded chiclets.** Buttons are sharp or 4px max. Cards are 12px. Pills are 999px (rare).
- **No emoji**, no AI-slop iconography, no hand-drawn SVGs. Use real photos as placeholders if you don't have art.
- **Voice is direct, second-person, blunt.** "Ride safer, faster." "Cut through the noise." Never marketing-fluffy.
