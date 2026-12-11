# KURO TOKYO — Interactive 2.5D Sushi Omakase Experience

![KURO TOKYO — 2.5D Interactive Sushi Omakase Preview](./screenshot.png)

**KURO TOKYO** is an Awwwards-style luxury desktop interactive sushi omakase web prototype built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP** (`ScrollTrigger` + `Draggable`), and **Lenis** smooth scrolling.

Every depth cue, orbital rotation, and atmospheric layer is achieved **without Three.js or WebGL** — relying purely on 2.5D DOM layering, mathematical elliptical orbits, GPU-composited transforms, CSS drop-shadows, optical depth-of-field blur, and a lightweight 2D HTML5 Canvas particle field.

---

## Key Architectural Principles

### Pure 2.5D Depth Sandwich (No WebGL)

In the hero section (`OrbitalHero.tsx`), physical spatial depth is created through a strict Z-index sandwich where foreground plates overlap monumental display typography while rear plates recede behind the letters:

| Layer | Z-Index | Role |
| :---: | :---: | :--- |
| **Layer 0** | `z-0` | Full-bleed radial gradient backdrop smoothly interpolated in RGB via GSAP on every course change, paired with an organic SVG film grain overlay. |
| **Layer 1** | `z-[2]` | Lightweight 2D `<canvas>` (`AmbientCanvas.tsx`) rendering ~80 slow-drifting soft bokeh lights and toasted sesame motes tinted dynamically toward the active course's accent color. |
| **Layer 3** | `z-[3]` | Two concentric tilted SVG orbital guide ellipses reinforcing the rotational path. |
| **Layer 2** | `z-[35]` | Monumental uppercase `Syne` display typography (`SALMON`, `CRIMSON`, `EMERALD`, `GOLDEN`, `MIDNIGHT`, `TOKYO`) animated with vertical masked `clip-path` reveals. |
| **Layer 4** | `z: 5–100` | All 6 sushi platters positioned along a mathematical ellipse driven by a single GSAP `orbitProgress` scalar. Front plates (`zIndex: 100`) physically overlap the title; rear plates (`zIndex < 35`) tuck behind the letters with subtle optical blur. |
| **Layer 5** | `z-[110]` | Five floating garnishes (`FloatingGarnishes.tsx`) driven by mouse parallax via `gsap.quickTo`, with faster foreground items carrying `blur(2px)` depth-of-field. |
| **Layer 6** | `z-[120]` | Minimal editorial HUD: `KURO TOKYO` wordmark, smooth-scroll navigation, clickable `01–06` vertical index rail, active tasting notes, and drag cue pill. |

### Elliptical Orbit Math

All 6 plates share a single GSAP-animated `progress` value (`SLOT_STEP = 2π / 6`):

```ts
const angle = Math.PI / 2 + index * SLOT_STEP + progress;
const x = Math.cos(angle) * radiusX;           // ~36vw on desktop
const y = Math.sin(angle) * radiusY;           // ~11.5vh on desktop
const depth = (Math.sin(angle) + 1) / 2;       // 0 = back, 1 = front
const scale = 0.45 + depth * 0.55;
const zIndex = Math.max(5, Math.round(depth * 100));
const opacity = 0.35 + depth * 0.65;
const blurPx = depth < 0.25 ? ((0.25 - depth) / 0.25) * 4.5 : 0;
```

---

## Section-by-Section Overview

1. **2.5D Orbital Hero (`100vh`)** — [`src/components/OrbitalHero.tsx`](./src/components/OrbitalHero.tsx)
   - Drag horizontally anywhere across the stage using GSAP `Draggable` (proxy element) with exponential velocity tracking, smooth inertia projection, and magnetic snapping to the nearest `2π / 6` slot.
   - Click any side plate, click any `01–06` right-rail index, or press `←` / `→` arrow keys to rotate along the shortest angular path.
2. **Editorial Transition Curtain (`60vh`)** — [`src/components/TransitionCurtain.tsx`](./src/components/TransitionCurtain.tsx)
   - Obsidian `#070709` breather section featuring centered vertical Japanese calligraphy (`寿司`), tracked `Space Mono` label (`THE COLLECTION`), and a scroll-triggered horizontal hairline reveal.
3. **Stacking Cards Menu (`6 × 100vh`)** — [`src/components/StackingMenu.tsx`](./src/components/StackingMenu.tsx)
   - Six sticky (`position: sticky; top: 0`) full-viewport course cards with alternating left/right split layouts, giant translucent watermark typography, dish specs (portion, origin, price, *itamae* note), and a ScrollTrigger **Physical Deck Effect** that scales Card `N` (`1 → 0.93`) and dims it (`brightness(0.7)`) as Card `N+1` rises over it.
4. **The Dining Room & Reservation Modal (`100vh`)** — [`src/components/DiningRoom.tsx`](./src/components/DiningRoom.tsx) & [`src/components/ReservationModal.tsx`](./src/components/ReservationModal.tsx)
   - Architectural moody showcase of the twelve-seat Kiso *hinoki* cypress counter with subtle ScrollTrigger zoom parallax, warm amber overhead spotlighting, location/seating hours in `Space Mono`, and an interactive dark glassmorphic reservation modal with course pre-selection and booking confirmation reference.
5. **Closing Circular Showcase (`100vh`)** — [`src/components/ClosingShowcase.tsx`](./src/components/ClosingShowcase.tsx)
   - Monumental centered `EVERY BITE` title surrounded by all 6 platters orbiting smoothly in a continuous circular GSAP loop, entering with a staggered ScrollTrigger scale/fade reveal above a minimalist footer.

---

## Asset Architecture & Automatic Fallbacks

All visual data is centralized in:
- [`src/data/plates.ts`](./src/data/plates.ts) — 6 signature platters (`01`–`06`), gradients, tasting metadata, and `/images/plates/*.webp` paths.
- [`src/data/garnishes.ts`](./src/data/garnishes.ts) — 5 floating depth-of-field garnishes and `/images/garnishes/*.webp` paths.

Both [`PlateVisual.tsx`](./src/components/PlateVisual.tsx) and [`FloatingGarnishes.tsx`](./src/components/FloatingGarnishes.tsx) render transparent `.webp`/`.png` studio cutouts with dynamic CSS drop-shadows (`drop-shadow(0 30px 35px rgba(0,0,0,0.55))`) and automatically fall back to custom, dish-specific vector artwork if an image path is omitted or fails to load.

```text
public/
├── favicon.svg
├── og-preview.png
└── images/
    ├── plates/         # 6 transparent 35° top-angled ceramic platter renders (.webp)
    ├── garnishes/      # 5 transparent floating garnish cutouts (.webp)
    └── dining-room/    # Architectural hinoki counter backdrop (.webp)
```

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Typography:** Google Fonts (`Syne`, `Cormorant Garamond`, `Plus Jakarta Sans`, `Space Mono`, `Noto Serif JP`)
- **Animation & Physics:** GSAP 3 (`ScrollTrigger`, `Draggable`, `gsap.quickTo`, `gsap.context`)
- **Smooth Scrolling:** Lenis synced to `gsap.ticker` and `ScrollTrigger.update` (with graceful native scroll fallback)
- **Icons:** Lucide React

---

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### Installation & Local Development

```bash
# Install dependencies
npm install

# Start local development server (http://localhost:5173)
npm run dev
```

### Type Checking & Production Build

```bash
# Run strict TypeScript check
npm run typecheck

# Build optimized production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Engineering Notes

- All GSAP timelines, `ScrollTrigger` instances, `Draggable` controllers, window listeners, and 2D `<canvas>` `requestAnimationFrame` loops are properly disposed inside React `useEffect` cleanups via `gsap.context()`.
- Animations exclusively target GPU-composited properties (`x`, `y`, `scale`, `opacity`, `rotation`) for smooth 60fps desktop performance across `1280px–1920px+` viewports.
