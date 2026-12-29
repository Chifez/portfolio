# Portfolio — Emmanuel Nwosu

Scroll-driven software engineering portfolio built with **TanStack Start**, **React 19**, **GSAP + ScrollTrigger**, and **Lenis**.

## Scripts

```bash
pnpm install
pnpm dev        # Vite + TanStack Start dev server on http://localhost:3000
pnpm typecheck  # TypeScript check
pnpm build      # Production SSR build (.output/)
pnpm start      # Run production server
```

## Structure

```
public/
  images/                  Personal photography
  assets/                  Project media (MotionSlides video, PulseRide map, OG previews)
src/
  router.tsx               TanStack Router factory
  styles/app.css           Red Pen design system (paper, ink, darkroom, red pen marks)
  data/
    site.ts                Bio, index entries, review rules, links
    projects.ts            Featured reels & full ADR-backed case studies
  components/
    Nav.tsx                Hide-on-scroll nav, live Lagos WAT clock, chapter progress
    CustomCursor.tsx       Magnetic contextual cursor
    CaseFileSheet.tsx      Tilted ruled-paper case file sheet
    RedPenMarks.tsx        Inline SVG red-pen circle, tick, and arrow primitives
  routes/
    __root.tsx             HTML shell, fonts, favicon, grain, cursor
    index.tsx              Homepage (loader, hero, intro, 4 pinned reels, kernel demo, index, method, about, contact)
    work.$slug.tsx         Deep-dive case-study route (/work/meetlite, /work/motionslides, etc.)
```
