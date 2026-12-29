# ryanwzy-portfolio · Design System Rules for Agents

This repository enforces a strict 3-layer Design System inspired by ATOM63's foundation principles. Follow these rules on every UI or component change.

## 1. Strict 3-Layer Token Boundaries
- **Layer 1 (`src/design-system/tokens/raw.css`)**: Foundation scales only (`--raw-*`).
  - **NEVER** reference `var(--raw-*)` directly inside `src/components/`, `src/studio/`, `src/App.css`, or `src/App.tsx`.
- **Layer 2 (`src/design-system/tokens/semantic.css` & `src/design-system/themes/registry.ts`)**: Semantic purpose ("Jobs") + orthogonal `data-mode` × `data-theme`.
  - `src/design-system/themes/registry.ts` is the **Single Source of Truth** for brand themes. Run `npm run sync:themes` after editing `registry.ts` to regenerate `semantic.css`.
- **Layer 3 (`src/design-system/tokens/components.css`)**: Shared component recipes ("Parts") and purpose-named layout/type slots (`--space-*`, `--font-*`, `--type-*`, `--card-*`, `--tag-*`, `--control-*`).

## 2. Color Restraint & Hierarchy
- **Neutral hierarchy first**: Use `--surface-page`, `--surface-raised`, `--surface-subtle`, `--surface-hover`, `--border-subtle`, `--border-strong`, and `--text-primary` / `--text-secondary` / `--text-muted` for 90% of UI structure.
- **Single brand highlight**: Reserve `--action-primary` / `--action-accent-text` strictly for primary CTAs, active filter states, focus rings, and focal emphasis.
- **No per-category rainbow colors**: Component props must express tonal hierarchy (`subtle` | `default` | `emphasis`), never arbitrary color names (`yellow`, `cyan`, `blue`).
- **No magic percentages**: Never write ad-hoc `#hex`, `rgba()`, or `color-mix(... XX%)` inside component stylesheets. Use named semantic tokens like `--border-accent-subtle` and `--opacity-muted`.

## 3. Structural & Motion Principles
- **One-Edge Rule**: Cards and panels get ONE clean border (`--card-edge`), never stacked borders + drop shadows (`box-shadow` is reserved for `:focus-visible` focus rings).
- **Hit-Area Rule**: Interactive controls keep compact visual footprints while expanding touch targets via pseudo-elements (`::after`).
- **Paired Enter/Exit Motion**: Any view switch or panel reveal must define both entrance and exit animations using tokens from `src/design-system/motion/tokens.ts`.

## 4. Component Taxonomy, Widget Contract & Layer Routing
- **Directory ownership**:
  - `src/design-system/primitives/`: Pure UI primitives (`Card`, `Button`, `Badge`, `Tag`). `Badge` is strictly a non-interactive eyebrow; `Tag` is for metadata/filters.
  - `src/design-system/containers/`: Reusable layout & media carriers (`SectionHeader`, `MediaFrame`, `ReelStage`, `ProjectTile`, `DeviceStage`, `CaseShell`, `MediaGrid`, plus Bento widgets `WidgetGrid`, `WidgetShell`, `StatWidget`, `MediaWidget`). Feature pages must reuse these instead of duplicating shells.
  - `src/features/`: Domain pages & chrome (`PortfolioCatalog`, `FireflyCaseStudy`, `ResumePage`, `AppearanceBar`).
- **Bento Widget Contract**:
  - Every new Bento widget MUST compose `WidgetShell` inside `WidgetGrid` with discrete `colSpan` (`1..4`) and `rowSpan` (`1..2`), neutral `surface` (`raised` | `subtle`), and 3-zone grouping (`header` / `body` / `footer`).
- **Natural-Language Layer Routing Protocol (No Surface Patching)**:
  When the user gives natural-language design feedback, diagnose the true owning layer BEFORE editing:
  - Global scale / font family / base rhythm → **Layer 1 (`raw.css`)**
  - Brand accent / mode luminance / surface contrast / theme character → **Layer 2 (`registry.ts` → `npm run sync:themes`)**
  - Component family geometry / typography variants / widget grid spacing → **Layer 3 (`components.css` or `src/design-system/containers/`)**
  - Single-instance data, copy, or grid span (`colSpan`) → **Feature layer (`src/features/`)**
  - If feedback is ambiguous between Layer 3 (global component family) and Feature (single instance), ask **one brief clarifying question** before editing instead of adding ad-hoc overrides.
- Register every new Primitive or Container's **UI variants only** (never duplicated business content) in `src/studio/StudioWorkbench.tsx` so it can be inspected across all themes and light/dark modes.
- Before finishing any UI edit, run:
  ```bash
  npm run check:all
  ```
  (Runs `sync:themes` + `sync:notion` + `scan:usage` + `check:ds` + `build`.) All checks must exit `0` with zero token, layer-boundary, theme-sync, or WCAG 2.1 AA contrast violations.
- Before authoring new UI, inspect `src/studio/component-usage.json` to reuse existing Primitives, Containers, Widgets, and Case Carriers along with their extracted `props` contracts.
