# VYRAAA — Coming Soon

A pixel-refined, luxury "Coming Soon" landing page for VYRAAA (Fashion · Beauty ·
Lifestyle), built with **React + Vite**, **Tailwind CSS**, and **Framer Motion**.

## Stack

- React 18 + Vite
- Tailwind CSS (custom "blush / copper" luxury palette + type scale)
- Framer Motion (staggered reveal, parallax, floating/glow micro-motion)
- Zero extra image assets beyond the two supplied backgrounds — logo mark,
  ornaments, and feature icons are all hand-drawn inline SVG so they stay
  crisp at any size and inherit brand color via `currentColor`.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Project structure

```
public/
  desktop-bg.jpg        # background photograph, no text (desktop/tablet)
  mobile-bg.jpg          # background photograph, no text (mobile)
src/
  components/
    BackgroundLayer.jsx  # responsive bg-image swap + parallax + scrim
    ComingSoonPage.jsx    # page composition & animation orchestration
    FeatureIcons.jsx      # "Exclusive Offers / Luxury Curated / Early Access"
    Header.jsx             # hamburger (mobile), nav, logo — reorders per breakpoint
    HeroCopy.jsx            # "Coming Soon…" heading + supporting paragraph
    Logo.jsx                 # inline SVG brand mark + wordmark
    NotifyButton.jsx          # CTA pill button w/ spring hover
    Petal.jsx                  # single decorative petal SVG
    PetalField.jsx              # layer of ambient drifting petals
    SectionDivider.jsx           # ornamental rule beneath the headline
  hooks/
    usePrefersReducedMotion.js    # gates/softens motion per OS setting
  App.jsx
  main.jsx
  index.css
```

## Design notes

- **Backgrounds**: the two "without text" reference photographs are used as
  true responsive backgrounds (`mobile-bg.jpg` below the `md` breakpoint,
  `desktop-bg.jpg` at `md` and above) via Tailwind's responsive
  `bg-[url(...)]` utilities — `bg-cover` + `bg-center` guarantee no
  stretching, distortion, or white edges at any viewport.
- **Layout**: composition intentionally differs by breakpoint rather than
  simply scaling down — mobile stacks header → heading → (space that reveals
  the bottle in the photo) → feature icons → CTA, all centered; desktop
  places a left-aligned copy block against the generous negative space on
  the left of the photograph, with the bottle occupying the right third.
- **Motion**: a single orchestrated entrance (fade + gentle upward drift,
  staggered per element) plus restrained ambient motion — slow background
  parallax, breathing icon glow, and softly drifting petals. All transforms
  use GPU-accelerated `transform`/`opacity`; nothing animates `top`/`left`.
  `usePrefersReducedMotion` disables ambient motion and the entrance
  animation is limited to a fast, minimal fade when the OS requests reduced
  motion.
- **Typography**: Cormorant Garamond (display/italic) for the headline and
  wordmark, Jost (light, wide letter-spacing) for nav/body copy — an
  editorial serif + minimal sans pairing common to premium fragrance
  branding, standing in for the exact reference typeface.

## Wiring up the CTA

`NotifyButton` calls an `onSubmit` handler passed down from
`ComingSoonPage`. Replace the placeholder `console.log` in
`handleNotifyClick` with a real email-capture call (e.g. a fetch to your
waitlist API or a form modal) when ready.
