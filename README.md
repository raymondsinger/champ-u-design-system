# ChampU / YCRS Design System

A reusable design system for **Yamaha Champions Riding School (YCRS)** and its flagship online product, **Champ U** — derived from the live brand at https://ridelikeachampion.com.

## Who they are

Yamaha Champions Riding School is the premier motorcycle training program in the United States, founded by Nick Ienatsch and Chris Peris and operating since 2008. Their mission, in their own words, is to "grow the sport of motorcycling by improving motorcycle training." They teach **Champions Habits** — the techniques, approaches, skills, and mindsets of the best riders in the world — and apply them across multiple programs:

- **ChampSchool** — flagship 2-day in-person program at racetracks. 4:1 student-to-instructor ratio. The on-bike experience.
- **ChampU** — the online digital curriculum (Core Curriculum, Track Day, New Rider, Traffic Survival, ChampBody). Video + drills + quizzes. The online product.
- **ChampStreet, ChampPrecision, ChampGrad, ChampTour, ChampPD** — ancillary programs.
- **Bike Sales / Swag / Gift Cards** — commerce surfaces.

Tagline: **"Ride Like A Champion."** Sub-tagline: **"Ride Safer, Faster."**

## Sources

- **Live site (primary):** https://ridelikeachampion.com — the WordPress/Divi-built marketing + course-purchase site. All design context in this system was extracted from this site.
- **Champ U course portal:** https://ridelikeachampion.com/courses-page/ — gated student dashboard.
- **Swag store:** https://shop.ridelikeachampion.com / https://alphao.com/pages/brand-page-champ-school
- **Social:** Instagram @champ_school, Facebook /ridelikeachampion, YouTube /user/ridelikeachampion, X @champ_school
- **Email:** info@champschool.com / teachme@ridelikeachampion.com

> No codebase or Figma file was provided for this project — the system was built from the live site's HTML, screenshots, and copy. If you have access to the actual brand kit, Figma, or a codebase, attach it and we'll re-derive precise values.

## Index

```
README.md                — this file
SKILL.md                 — agent skill definition (use with Claude Code)
colors_and_type.css      — CSS variables for colors and type (the source of truth)
fonts/                   — webfont files (.woff2)
assets/                  — logos, marks, icons, photo placeholders
preview/                 — design-system review cards (rendered in the Design System tab)
ui_kits/
  champu-web/            — UI kit recreating the ridelikeachampion.com / Champ U marketing surface
    README.md
    index.html           — interactive demo of the kit
    *.jsx                — component files
slides/                  — (not provided — no slide template was attached)
```

See `SKILL.md` for the agent-skill manifest if you want to use this folder as a Claude Code skill.
```

## Brand at a glance

- **Identity:** racetrack-grade, championship-driven, no-BS. The voice of a pit-lane coach with three world titles.
- **Audience:** motorcyclists from absolute beginners ("nuggets") to lifetime veterans ("grey-beard salty-dogs"). Primarily men 25–65, riding sport bikes, ADVs, cruisers, and supermotos.
- **Palette:** racing-flag black + championship red, with white type and a yellow accent for caution/attention beats.
- **Type:** condensed industrial sans for headlines (BIG, ALL CAPS, slanted feel), humanist sans for body. Inspired by Yamaha and motorsport livery typography.
- **Vibe:** confident, expert, plain-spoken. Treats riders as adults. Slightly contrarian ("There is a big difference between 'opinion' and 'technique'").

---

## CONTENT FUNDAMENTALS

How copy is written across YCRS surfaces.

### Voice

Direct, expert, plain-spoken — the voice of a coach who has been on the podium and is now standing next to your bike in pit lane. Confident without being arrogant. Treats the reader as a peer who is about to get smarter. There is a healthy strand of myth-busting and a respect for **technique over opinion**.

> "There is a big difference between 'opinion' and 'technique.' Everyone has opinions, and that's totally okay when we are asking whether this color combination goes well with our motorcycle, but when it comes to how to ride well, we look for technique."

### Tone

- **Authoritative but warm.** They've coached 30,000+ students; they know what works. But the page also addresses you as "we" — instructors and students together on two wheels.
- **Plain-spoken.** Short, declarative sentences. Active voice. Almost no marketing fluff.
- **Slightly mythic.** Concepts get capitalized: **Champions Habits**, **Umbrella of Direction**, **100 Points of Grip**, **R=MPH**, **Pointy End of the Cone**. These are doctrines, not tips.
- **Insider but not gatekept.** Uses motorcycle vocabulary (trail-braking, lean-angle, turn-in) without translating, but always explains what to *do* with it.
- **Occasionally playful.** "Brakes slow me down." "But wait…there's more!" "those silly cars."

### Pronouns

- "**We**" — the coaches and the school. Used heavily. ("We aim to change your riding life.")
- "**You**" — the rider, addressed directly. ("This is the course for you.")
- "**Our**" — implies shared ownership of the practice. ("Our tires have a finite amount of traction.")

### Casing

- **Headlines and product names: Title Case** ("Online Courses to Help You Ride Safer on the Street, and Faster on the Track").
- **Doctrinal concepts: Title Case + capitalized as proper nouns** (Champions Habits, Core Curriculum, Umbrella of Direction).
- **Buttons: Title Case** ("Get Started", "Enroll Now", "Book a School", "Learn More", "Watch Preview").
- **Eyebrow / utility labels: Sentence case or "Trusted by"-style title case.**
- **No SCREAMING ALL CAPS** in body — but the wordmark and many display headlines are uppercase by design.

### Vocabulary

- Riders are **riders** (sometimes "nuggets" for new ones, "veterans" or "grey-beards" for experienced).
- Lessons are **drills**, **classes**, **lessons**.
- Bikes are **motorcycles**, **bikes**, occasionally **two-wheelers**.
- Programs use the **Champ-** prefix religiously: ChampSchool, ChampU, ChampStreet, ChampGrad, ChampPrecision, ChampTour, ChampPD, ChampBody, ChampMilitary.

### Emoji & punctuation

- **No emoji.** Not in headers, body, buttons, or marketing copy.
- Em-dashes (—) used freely for asides.
- Curly quotes (" ") in body copy.
- Numbered lists with `1-`, `2-`, `3-` style (no period). E.g. "1-We quit scanning. 2-We quit using our brakes. 3-We quit moving our bodies."
- Ellipses ("…") used for dramatic-pause continuations: "Cut through the noise…and get on the right line."

### Examples to imitate

- Hero h1: "Online Courses to Help You Ride Safer on the Street, and Faster on the Track."
- Sub-hero: "Build your confidence and maximize fun. Learn the proven techniques of the best riders in the world."
- Product blurb: "Any Bike, Any Rider, Any Road. This online, immersive two-wheeled vehicle dynamics course is the foundation of our 2-Day ChampSchool curriculum."
- Section CTA: "Ride Safer, Faster with Champ U."
- Nav CTA: "Book a School", "Get Started", "Enroll Now".
- Trust line: "30K+ Students • 60+ Videos • 10+ Instructors • 5.0 Average Rating."

### Examples to avoid

- ❌ Emoji in any UI ("🏍️ Ride faster!")
- ❌ Startup-speak ("Unlock your riding potential", "10x your skills")
- ❌ Cutesy punny names that don't fit the Champ- system
- ❌ Hedging language ("might help you possibly improve…")

---

## VISUAL FOUNDATIONS

### Color

The palette is a tight racing kit: **black, white, championship red,** with **Yamaha racing blue** as a secondary brand link, and **safety yellow** as an attention/caution accent.

- **Track Black `#0B0B0C`** — the dominant background. Pages are mostly black or near-black, with full-bleed black-and-photo hero sections.
- **Pure White `#FFFFFF`** — primary text on black, primary surface on light pages. High contrast is the rule.
- **Champion Red `#E10600`** — the action/brand red. Used for buttons, links on dark backgrounds, hover underlines, accent dividers, alert highlights. Close to Yamaha's racing red.
- **Pit Yellow `#FFCD00`** — caution-flag yellow used sparingly for warnings, "live" badges, small accent strokes.
- **Yamaha Blue `#0033A0`** — secondary nod to the Yamaha partnership. Used in sponsor lockups; **not** used as a primary UI color.
- **Asphalt grays** — a neutral scale from off-white `#F5F5F5` down through `#1A1A1B`. Used for cards on light backgrounds, dividers, secondary text, and subtle surfaces.

See `colors_and_type.css` for the full token set, and `preview/colors-*.html` for swatch cards.

### Type

Two families do all the work:

- **Display / Headlines:** an industrial condensed sans, all-caps, tight tracking, heavy weight. The site uses something close to **Bebas Neue** / **Oswald** for big numbers and headers; we use **Bebas Neue** as the open substitute.
- **Body / UI:** a clean humanist sans for paragraphs, navigation, and forms. The site uses what reads as a Divi-default sans (close to **Open Sans** or **Roboto**); we standardize on **Inter** for legibility on screens.

> **Substitution flagged.** The live site embeds licensed/Divi-default fonts we don't have files for. We've matched with the closest open-source families (Bebas Neue + Inter) loaded from Google Fonts. **If you have the original brand fonts (e.g. Yamaha's licensed display face, the Divi default), drop them in `fonts/` and we'll swap them in.**

Type roles:
- **H1 (Hero display):** Bebas Neue, 72–120px, tight letter-spacing, uppercase.
- **H2 (Section title):** Bebas Neue, 48–72px, uppercase.
- **H3 (Subsection / card title):** Inter Bold, 24–32px, tight tracking.
- **H4 (Eyebrow / category):** Inter SemiBold, 12–14px, uppercase, +0.12em tracking.
- **Body:** Inter Regular, 16–18px, line-height 1.55–1.7.
- **Small / meta:** Inter Medium, 13–14px.
- **Mono (rare):** JetBrains Mono — not native to the brand, used only for specs/code in design-system tooling.

### Spacing

Generous. Marketing pages have lots of vertical breathing room; sections breathe at 80–160px on desktop. Inside cards, padding sits around 24–40px.

Token scale (4px base):
`0, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160, 200`

### Backgrounds & imagery

- **Photo-led.** Every hero, every program tile, every instructor: real photography. Gritty, on-track, in-helmet, leaning into corners. Photos are warm-toned (track sun, asphalt warmth) but not heavily filtered — they look like real bikes, not stock.
- **Full-bleed video** for the homepage hero — looping on-track footage.
- **Almost no illustration.** No mascots, no hand-drawn flourishes, no isometric tech illustrations. The brand trusts its photography.
- **No gradients as backgrounds** other than dark **protection gradients** (`linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.85) 100%)`) overlaid on photos so white text reads cleanly.
- **No repeating patterns or textures** — no carbon fiber, no checkered flag wallpaper. (Checkered flag is referenced via a single discrete element, never as a tile background.)
- **Sponsor lockups** appear on a black row with white logos at consistent height — Yamaha, Dainese, Arai, Bridgestone, etc.

### Cards

- **Tile cards (course cards):** rectangular, very soft corner radius (8–12px). Tall portrait aspect. Photo on top, dark caption block below. Often the entire card is a photo with a dark protection-gradient and white text on top. Hover lifts the card subtly with a stronger shadow.
- **Light info cards** (FAQs, feature lists): white surface, 12–16px radius, 1px `#E5E5E5` border, no heavy shadow.
- **Pricing/program cards:** dark surface (`#0B0B0C` or `#1A1A1B`), white type, red CTA button.

### Borders & radii

- **Radius scale:** 0, 4, 8, 12, 16, 999 (pill).
- **Default button radius:** 4–6px (slightly rectangular, not pill — more "industrial" than "consumer-app").
- **Default card radius:** 8–12px.
- **Pill / chip radius:** 999px for tags, badges, status pills.
- **Borders:** 1–2px, mostly `#E5E5E5` on light, `rgba(255,255,255,0.12)` on dark. Buttons use a 2px border for outline variant. Accent dividers under section titles are a 4–6px tall red bar (like a sash).

### Shadows

The brand is mostly flat. When elevation is needed, shadows are subtle and warm-shifted toward black:

- `--shadow-sm`: `0 1px 2px rgba(0,0,0,0.08)`
- `--shadow-md`: `0 6px 16px rgba(0,0,0,0.12)`
- `--shadow-lg`: `0 20px 48px rgba(0,0,0,0.24)`
- `--shadow-glow-red`: `0 0 0 4px rgba(225,6,0,0.18)` for focus rings on red buttons.

Inner shadows are not used.

### Buttons

Three variants, in order of frequency:

1. **Primary (Red):** `background: #E10600`, white text, ~16px Inter SemiBold, uppercase, 12–14px vertical / 24–28px horizontal padding, 4–6px radius. On hover: darken to `#B80500`. On press: `#8C0400`, no scale shift.
2. **Outline (on dark):** transparent fill, 2px white border, white uppercase text. On hover: white fill + black text.
3. **Outline (on light):** transparent fill, 2px black border, black text. Same hover behavior inverted.
4. **Ghost / text link:** plain bold uppercase white-or-black text with a chevron arrow `→` or `»`. Underlined on hover.

Buttons are **uppercase**, **tracked +0.04em**, and almost always **left-or-center aligned within a section**, never floating with weird alignment.

### Hover & press states

- **Links:** color shift to red `#E10600` and/or 2px underline appears on hover.
- **Cards:** translate up 2–4px and increase shadow by one tier; image scales `1.02` inside its mask if it's a photo card.
- **Buttons:** background color darken by ~15%, no scale change. Active/press: darken further by ~10% and a 1px transform-down for tactile feedback. Focus ring is a 2–4px red glow.
- **Nav items:** white → red on hover, with a 2px red underline animating in from the left.

### Layout & rhythm

- 12-column grid, max content width ~1200px. Edge gutters 24–48px on desktop.
- Sections alternate dark/light to create rhythm — never two adjacent dark sections of the same shade.
- Section anatomy: small **eyebrow** (uppercase red label) → **giant headline** → 1–2 sentence subhead → content block → CTA. Repeated consistently.
- Sticky header on scroll: shrinks from ~96px tall to ~64px tall, gets a subtle background blur.

### Animation

Restrained. Motorcycling brand, not a SaaS landing page.

- **Easing:** mostly `cubic-bezier(0.4, 0, 0.2, 1)` (Material standard) at 200–300ms for hover/state changes.
- **Hero video** plays loop, no controls.
- **Photo carousels** auto-advance every 5–7s with a fade crossover.
- **No bounce springs**, no playful overshoots, no parallax-on-scroll for the marketing surface. Motion is functional.
- **Scroll reveals** are minimal: opacity 0 → 1 with a tiny `translateY(12px)` over 400ms when sections enter viewport.

### Transparency & blur

- Used sparingly. Only **sticky header** uses a `backdrop-filter: blur(12px)` over a `rgba(11,11,12,0.8)` fill.
- Course-card protection gradients are the main transparency case.

### Imagery color vibe

Warm-toned, sun-on-track. High contrast, mid-saturation. Helmets are reflective; leathers are vivid (Dainese reds, blacks, neons). Pavement is gray-warm. Skies trend bright. **Not** muted, not desaturated, not B&W. Slight grain is acceptable but never heavy filter.

### Iconography & ornamental elements

See **ICONOGRAPHY** below.

---

## ICONOGRAPHY

The brand is **photo-first, icon-light**. There is no proprietary icon set on the live site — most "icons" are actually small photographs (course tile thumbnails) or simple geometric marks.

What we do see:

- **Tiny social icons** in the footer: standard Facebook, Instagram, YouTube, Twitter/X, LinkedIn glyphs. Single-color, white-on-black.
- **Star ratings:** filled 5-star rows, gold or white, used in testimonials.
- **Checkmark `N` / arrow bullets** in feature lists ("Learn the techniques…"). Simple stroked checkmarks or right-arrows.
- **Play button overlays** on video cards: white outlined triangle in a circle.
- **Chevrons / arrows** for "Learn More →" CTAs.
- **No emoji used anywhere** in the brand surface.
- **No unicode pictograms** (no ★, ❯, etc.) — they use SVG/font equivalents.

### Substitution flagged

Since YCRS does not maintain a custom icon set, we substitute with **[Lucide](https://lucide.dev)** loaded from CDN. Lucide's stroke-only style fits the brand's photo-led, restrained aesthetic better than Heroicons (which are heavier) or Phosphor (which is more playful). Stroke weight: 2px. Default size: 20px.

```html
<script src="https://unpkg.com/lucide@0.344.0/dist/umd/lucide.min.js"></script>
<i data-lucide="chevron-right"></i>
```

### Logos

- **YCRS shield wordmark** — "YAMAHA CHAMPIONS RIDING SCHOOL" set in a chevron/shield. Used in formal/sponsor contexts.
- **Champ U logotype** — "champ U" with the U styled as a tach/dial mark. Used on the courses page and in product surfaces.
- **ChampSchool wordmark** — "CHAMP SCHOOL" stacked, condensed display sans. Used as the main marketing logo on dark.
- **Sponsor row** — Yamaha, Dainese, Arai, Bridgestone (and rotating partners) in white wordmarks, set on a black row.

We've recreated the wordmarks as SVG in `assets/`. **The official logo files were not provided** — these are visual approximations matched to the live site. If you have official SVG/PDF logo files, drop them in `assets/` and update `colors_and_type.css` references.

