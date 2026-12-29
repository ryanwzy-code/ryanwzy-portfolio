# DECISIONS.md — Design & Engineering Decision Log

Record every explicit taste/architecture decision here so future iterations and AI agents inherit them without guessing.

- **2026-12-28 | Stack**: Chose Vite + React + TypeScript + `motion` for zero-bloat, fast HMR, and full control over CSS custom properties & physics-based motion.
- **2026-12-28 | Theme Default**: Dark-first (`data-theme="dark"`) with full Light mode parity (`data-theme="light"`), reflecting a motion/film screening room aesthetic while keeping high-contrast editorial legibility.
- **2026-12-28 | Accent Identity**: Primary accent uses a luminous chartreuse/lime (`--raw-lime-400` / `#C8FF4D` in dark, deep forest-lime `#3D7A00` in light) echoing NIO Firefly / kinetic energy, cleanly swappable via Layer 2 semantic tokens.
- **2026-12-28 | Built-in Debug Tool**: Included `Cmd+Shift+D` / `Ctrl+Shift+D` Debug Mode with non-shifting CSS `outline` box inspection AND a live global Motion Speed controller (`1x` / `0.5x` / `0.25x` slow-mo) so reviewers can inspect every keyframe curve in real time.
- **2026-12-28 | Orthogonal Mode x Theme & Studio Workbench**: Separated `data-mode` (`dark` | `light`) from `data-theme` (`kinetic` | `paper` | `firefly` | `tiktok`) backed by `src/design-system/themes/registry.ts`, added an in-repo `#studio` Visual Component & Theme Workbench with live CSS overrides and JSON/CSS export, and enforced integrity via `npm run check:ds` (`check-tokens` + `check-themes` + `check-contrast`).
