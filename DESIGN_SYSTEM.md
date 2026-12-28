# DESIGN_SYSTEM.md — Ryanwzy Motion & Engineering Foundation

> Written once in code, for both humans and AI agents to work from (inspired by ATOM63's *Design with Agents*).

## 1. Three-Layer Token Architecture
Never hardcode raw hex/rgb/opacity percentages or arbitrary millisecond numbers inside components. Always consume **Layer 2 (Semantic)** or **Layer 3 (Component)** tokens.

1. **Layer 1 — Raw Values (`src/design-system/tokens/raw.css`)**:
   - Curated neutral scale (12 steps, no "47 random greys"), brand accent scale (Firefly Lime / Electric Cyan), spacing scale (`4px` base), radii, raw cubic-bezier curves, and raw durations.
2. **Layer 2 — Semantic Purpose (`src/design-system/tokens/semantic.css`)**:
   - Named strictly **by purpose, not by number** (`--surface-page`, `--surface-raised`, `--text-primary`, `--action-primary`, `--border-subtle`).
   - Switching `data-theme="dark"` / `data-theme="light"` or reskinning a project only changes Layer 2 mappings—components never change.
3. **Layer 3 — Component Shared Rules (`src/design-system/tokens/components.css`)**:
   - Shared structural recipes across component families (`--card-edge`, `--card-radius`, `--focus-ring`, `--control-hit-min`).

## 2. Core Design & Interaction Rules
1. **One Edge Rule**: A card or panel gets *one* edge (either a subtle border OR a surface elevation difference—never stacked borders + heavy drop shadows).
2. **Hit-Area Rule**: Touch/mobile friendliness expands the *interactive hit area* (`min 44px`), not the visual size of compact buttons.
3. **Paired Exit & Enter Rule**: Whenever one view replaces another, what leaves needs an intentional exit transition as much as what arrives needs an entrance.
4. **Motion-First Purpose Naming**: Motion curves are named by physical intent (`bezier.snappy`, `bezier.breath`, `bezier.exit`, `spring.tactile`, `spring.gentle`), never `ease1` or `fast2`.
5. **Reduced Motion**: Always honor `prefers-reduced-motion: reduce` and support the global Motion Debug Speed multiplier (`1x / 0.5x / 0.25x`).

## 3. Agent Guardrails
- Run `npm run check:tokens` before finishing any UI change to catch raw hex colors, ad-hoc `rgba()`, or unnamed transition durations inside `src/components/`.
- Keep all copy and project metadata in `src/content/` (pure data/Markdown), separated from UI components.
