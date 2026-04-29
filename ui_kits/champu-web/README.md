# ChampU / ridelikeachampion.com — UI Kit

A high-fidelity recreation of the marketing + course-purchase surface at https://ridelikeachampion.com.

## Components

- `Header.jsx` — sticky nav with primary menu and red CTA
- `Hero.jsx` — full-bleed dark hero with display headline, eyebrow, sub, CTAs, sponsor row
- `CourseCard.jsx` — portrait photo card with protection gradient, price, enroll button
- `BundleCard.jsx` — wide combo card for course bundles
- `StatStrip.jsx` — "30K+ Students · 60+ Videos · 10+ Instructors · 5.0 ★"
- `Testimonial.jsx` — student quote with attribution
- `FAQ.jsx` — collapsible question/answer rows
- `Footer.jsx` — dark footer with legal + social

## Demo

Open `index.html` to see all the components composed into a marketing-page recreation.

## How to use

```jsx
import Header from "./Header.jsx";
import Hero from "./Hero.jsx";
// etc.
```

All components consume tokens from `../../colors_and_type.css`. They are intentionally cosmetic — they don't ship real e-commerce or auth.
