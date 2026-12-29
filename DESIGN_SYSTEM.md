# DESIGN_SYSTEM.md — Ryanwzy Motion & Engineering Foundation

> Written once in code, for both humans and AI agents to work from (inspired by ATOM63's *Design with Agents*).

## 1. Three-Layer Token Architecture
Never hardcode raw hex/rgb/opacity percentages or arbitrary millisecond numbers inside components. Always consume **Layer 2 (Semantic)** or **Layer 3 (Component)** tokens.

1. **Layer 1 — Raw Values (`src/design-system/tokens/raw.css`)**:
   - Curated neutral scale (12 steps, no "47 random greys"), brand accent scale (Firefly Lime / Electric Cyan), spacing scale (`4px` base), radii, raw cubic-bezier curves, and raw durations.
2. **Layer 2 — Semantic Purpose (`src/design-system/tokens/semantic.css`)**:
   - Named strictly **by purpose, not by number** (`--surface-page`, `--surface-raised`, `--text-primary`, `--action-primary`, `--border-subtle`).
   - Switching `data-mode="dark"` / `data-mode="light"` controls luminance, while `data-theme="kinetic|paper|firefly|tiktok"` swaps brand character orthogonally—supporting both global reskinning and per-project local scoping (`<section data-theme="firefly">`).
   - All themes are registered in a single source of truth: `src/design-system/themes/registry.ts` (6 core levers per theme).
3. **Layer 3 — Component Shared Rules (`src/design-system/tokens/components.css`)**:
   - Shared structural recipes across component families (`--card-*`, `--control-*`, `--tag-*`, `--section-*`, `--frame-*`, `--reel-*`, `--tile-*`, `--stage-*`, `--case-*`, `--grid-*`).

## 2. Named Component Inventory (11 Components)
### Core Primitives (`src/components/Primitives.tsx`)
1. **`Card`** (`--card-*`): One-edge surface container.
2. **`Button`** (`--control-*`): Primary / Subtle / Ghost interactive button with 44px hit-area rule.
3. **`Badge`** (`--control-*`): Compact uppercase status/identity pill.
4. **`Tag`** (`--tag-*`): Semantic metadata & filterable tag pill (`neutral | accent | info | warn`).

### Content Containers & Carriers (`src/components/Containers.tsx`)
5. **`SectionHeader`** (`--section-*`): Unified section heading (`Badge` + `h2` + subtitle + action slot).
6. **`MediaFrame`** (`--frame-*`): Unified Image / GIF / MP4 carrier (`16/9`, `4/3`, `1/1`, `9/19.5`, `auto`) with hover-play & global motion speed sync.
7. **`ReelStage`** (`--reel-*`): Screening-room 16:9 Showreel player with Play/Pause, Replay, Mute, and speed sync.
8. **`ProjectTile`** (`--tile-*`): Index card combining optional `MediaFrame` cover, metadata, `Tag` set, and link/open trigger.
9. **`DeviceStage`** (`--stage-*`): Unified-width, per-scene height/crop mobile stage with optional status bar & home bar overlays.
10. **`CaseShell`** (`--case-*`): On-demand case study wrapper with local `data-theme` scoping and `Esc` / Close-to-Index behavior.
11. **`MediaGrid`** (`--grid-*`): Multi-asset 2-col / 3-col gallery & A/B comparison layout.

## 3. Core Design & Interaction Rules
1. **One Edge Rule**: A card or panel gets *one* edge (either a subtle border OR a surface elevation difference—never stacked borders + heavy drop shadows).
2. **Hit-Area Rule**: Touch/mobile friendliness expands the *interactive hit area* (`min 44px`), not the visual size of compact buttons.
3. **Paired Exit & Enter Rule**: Whenever one view replaces another, what leaves needs an intentional exit transition as much as what arrives needs an entrance.
4. **Motion-First Purpose Naming**: Motion curves are named by physical intent (`bezier.snappy`, `bezier.breath`, `bezier.exit`, `spring.tactile`, `spring.gentle`), never `ease1` or `fast2`.
5. **Reduced Motion**: Always honor `prefers-reduced-motion: reduce` and support the global Motion Debug Speed multiplier (`1x / 0.5x / 0.25x`).
6. **Single-Owner Vertical Rhythm (Layer 3 `--section-gap-y`)**: Never stack bottom padding of a preceding section with top margin of the next section. Section spacing is owned by `--section-gap-y`.
7. **Single-Line Meta Baseline Rule (Layer 3 `--card-meta-height`)**: Card meta headers (category + year) must stay single-line (`nowrap` + ellipsis on category, `flex-shrink: 0` on year) so all card titles in a grid row share one horizontal baseline.
8. **Floating Chrome Clearance Rule (Layer 3 `--shell-bottom-clearance`)**: Any page hosting a fixed floating bar reserves bottom clearance via `--shell-bottom-clearance` so scrolled content is never occluded.

## 3. Agent Guardrails & Visual Workbench
- Run `npm run check:ds` before finishing any UI or theme change. It runs 3 automated checks:
  1. `check:tokens`: zero raw hex/rgb leaks in `src/components/` and `src/studio/`.
  2. `check:themes`: 1:1 sync between `registry.ts` and `semantic.css`, and all 6 required levers present in dark & light modes.
  3. `check:contrast`: WCAG 2.1 AA contrast (`>= 4.5:1`) across all theme &times; mode combinations.
- Use the in-repo `/studio` workbench (`#studio` or the **Studio** button in the nav/debug bar) to inspect all components and tune/export new themes live.
- Keep all copy and project metadata in `src/content/` (pure data/Markdown), separated from UI components.
