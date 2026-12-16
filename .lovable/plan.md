# D4S: restore motion and fix five UI issues

Everything stays on the single home page, in the existing neon/AI style. No sections are added, removed or reworded, and no new packages are added.

## What I confirmed in the current page

- All 13 sections render; the imported cards carry frozen "finished" styles (opacity 1, no transform), so nothing fades in, counts up or tilts.
- Numbers (hero panel, four stats, dashboard total, score ring, case study metrics) are static text; the score ring stroke is a fixed value.
- Cards already have the pointer glow hooks (`--mx`/`--my`), and the hero dashboard sheen already reads `--hx`/`--hy`, but nothing sets them.
- The active menu underline and the active dashboard tab pill appear in place; they do not slide.
- The dashboard metric buttons sit in a wrapping row, so they can break onto two lines on a phone.
- The big step number sits bottom-right of the pinned process card, behind the stat, and that card is hidden on phones, so phones show no step number.
- Chart hover picks the month from the full chart width, ignoring the 10-unit inset at each side; the tooltip flips at the midpoint only.
- The menu sweep holds for a fixed 620 ms and then jumps, regardless of whether the strips have finished covering the screen.

## Part A: restore motion

1. **Section fade-in.** Each section starts 16px lower and transparent, then fades and rises over 0.6s the first time it enters view, once. The hero is exempt so the first screen is never empty.
2. **Count-up.** Stats, hero panel figures, dashboard total, score ring value and case study metrics count from 0 to their value in about 1.2s (ease-out) on first view. The score ring stroke fills in step with its number. Switching the dashboard metric recounts the total. Screen readers get the final value only.
3. **Card tilt.** The six Services cards and three case study cards tilt up to 6deg toward the pointer and spring back on leave; the pointer glow follows.
4. **Magnetic buttons.** Primary gradient CTAs (header, hero, pricing, contact submit) and desktop menu links pull up to 8px toward the pointer and spring back.
5. **Sliding highlight.** One pill per group: the menu underline and the dashboard tab pill are each a single element that measures the active item and slides to it; re-measured on resize and font load.

All five show the final state immediately under reduced motion. Tilt, magnetic pull and the pointer glow are off on touch devices.

## Part B: UI fixes

1. **Phone metric toggles.** One row, equal-width pills, 44px minimum height, fully rounded, no wrapping. Under 420px: smaller text and padding. With more than three options the row scrolls sideways with snapping and a hidden scrollbar. Desktop look unchanged.
2. **Step number.** Desktop: moved to the top-left of the pinned card with spacing, the "STEP 0X · Week" label beside it, clear of the rings and the stat. Phone: shown inline above each step heading. No overlap at any width.
3. **Hero dashboard panel tilt.** Up to 8deg toward the pointer with spring return; the sheen moves with the tilt. Off on touch and reduced motion. The panel is kept inside its column so nothing clips or adds scroll.
4. **Chart hover.** Month is picked from the nearest plotted point, so January and December are reachable at the edges. The tooltip flips side near the left and right edges and drops below the dot near the top.
5. **Menu sweep.** The jump happens only after the last strip has fully covered the screen, then the sweep lifts; no flash of the old or new position. Clicks during a sweep are ignored, and the lock releases only when the sweep has fully finished.

## Part C: verify

- Browser checks at 375, 768 and 1440 wide: no sideways scroll; each motion item present; each off with reduced motion; metric row single-line with 44px targets at 375; step number bounds never intersect rings or text; tilt angles within limits; first/last month hover; sweep order and rapid-click guard.
- Re-run the earlier desktop and phone section/control checks to confirm nothing regressed.
- Small tests for the two pieces of pure logic: nearest-month selection and count-up value formatting.
- Changes are saved automatically by the platform. The closing message will list anything not confirmed in a browser.

## Technical details

- All code stays in `src/routes/index.tsx` (project rule); new CSS appended to `src/styles/site.css`.
- Helpers added at the bottom of the route file:
  - `Reveal` wrapper or `useReveal` ref: IntersectionObserver, `once`, toggles a `data-revealed` attribute; CSS handles opacity/translate. Applied to each `main > section` inner container except `#top`.
  - `CountUp({ value, decimals, prefix, suffix })`: rAF loop with ease-out cubic, started by IntersectionObserver; renders `aria-hidden` animated span plus `sr-only` final value (matches existing markup). Score ring takes the same progress to set `strokeDashoffset`.
  - `useSpring2D` tiny rAF spring (stiffness/damping) writing CSS variables (`--rx`, `--ry`, `--tx`, `--ty`, `--mx`, `--my`, `--hx`, `--hy`) directly on the element ref, so pointer moves cause no React re-renders.
  - `TiltCard` (max 6deg) for Services and case study cards; hero panel uses the same hook with max 8deg and sheen variables.
  - `Magnetic` wrapper (max 8px) for CTAs and nav links.
  - `useSlidingPill(containerRef, activeKey)`: measures `offsetLeft/offsetWidth` of the active child, sets transform + width on one absolutely positioned pill; ResizeObserver + `document.fonts.ready`.
- Gating: `matchMedia("(prefers-reduced-motion: reduce)")` and `matchMedia("(hover: hover) and (pointer: fine)")`, read in effects (no hydration mismatch). Server render shows final state for numbers; reveal's hidden start state is applied only after hydration via a class on the root so no-JS and reduced-motion users see content.
- Metric toggles: `grid grid-flow-col auto-cols-fr` for up to 3, switching to `flex overflow-x-auto snap-x` with `min-w` pills when more; `min-h-11 rounded-full whitespace-nowrap`; `max-[419px]:text-[0.7rem] max-[419px]:px-2`.
- Chart: index = argmin over `chart.points` of `|x - pointerX|` in viewBox units; tooltip side from point x ratio (<0.15 right of dot, >0.85 left), vertical flip when y ratio <0.2.
- Sweep: jump on `animationend` of the last strip (with a timeout fallback), `busy` released after the exit animation ends; `scroll-behavior` forced to instant for the jump.
- Tests in `src/test/`: pure functions exported from a small plain module only if needed for testing; otherwise kept in the route and tested through render.

## Optional ideas

- Apply the tilt to pricing and "why" cards too (not requested).
