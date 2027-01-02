export type StudioDocChapter =
  | 'overview'
  | 'foundations'
  | 'themes'
  | 'components'
  | 'patterns'
  | 'matrix';

export interface StudioDocNavItem {
  id: StudioDocChapter;
  index: string;
  label: string;
  summary: string;
}

export const STUDIO_DOC_NAV: StudioDocNavItem[] = [
  {
    id: 'overview',
    index: '01',
    label: 'Overview & ADRs',
    summary: '3-layer architecture, guardrail pipeline, and decision records',
  },
  {
    id: 'foundations',
    index: '02',
    label: 'Foundations',
    summary: 'Color restraint, typography scale, and Bezier motion physics',
  },
  {
    id: 'themes',
    index: '03',
    label: 'Themes & Surfaces',
    summary: 'Orthogonal mode × theme axes and per-project reskin scoping',
  },
  {
    id: 'components',
    index: '04',
    label: 'Components & Usage',
    summary: 'Live usage inspector, primitives, containers, widgets, and carriers',
  },
  {
    id: 'patterns',
    index: '05',
    label: 'Patterns & Governance',
    summary: 'Portfolio media carriers, Notion CMS pipeline, and agent routing',
  },
  {
    id: 'matrix',
    index: '06',
    label: 'Visual Matrix',
    summary: '9 themes × 3 material styles × dark/light side-by-side comparison',
  },
];

export interface ArchitectureDecision {
  id: string;
  title: string;
  decision: string;
  why: string;
  enforcedBy: string;
}

export const PORTFOLIO_ADRS: ArchitectureDecision[] = [
  {
    id: 'ADR-001',
    title: 'Strict 3-Layer Token Pipeline (Raw -> Semantic -> Component)',
    decision:
      'Foundation scales live in raw.css, brand/mode purpose lives in registry.ts -> semantic.css, and component geometry lives in components.css.',
    why: 'Prevents raw hex or --raw-* leakage into feature pages so any theme or mode swap propagates automatically.',
    enforcedBy: 'npm run check:tokens',
  },
  {
    id: 'ADR-002',
    title: '3 Orthogonal Axes (Mode × Theme × Material Style)',
    decision:
      'data-mode (dark | light), data-theme (8 vivid chromatic themes + mono achromatic gallery), and data-style (editorial | tactile | chamfer) compose independently, including locally on <CaseShell data-theme="...">.',
    why: 'Each motion case study and live showcase can combine luminance, brand hue, and physical material without duplicating component CSS.',
    enforcedBy: 'npm run sync:themes && npm run check:themes',
  },
  {
    id: 'ADR-003',
    title: 'Vivid Highlight Fill vs. Decoupled Accent Ink + Mono Mode',
    decision:
      '90% of UI structure uses neutral surfaces; --action-primary stays vivid with dark ink in both dark and light modes (no muddy light darkening or forced white text inversion), while --action-accent-text uses a separate AA-verified ink for colored text on light surfaces. Mono theme stays strictly black/white.',
    why: 'Preserves brand energy across modes while guaranteeing readable text and crisp 1px edges on bright fills.',
    enforcedBy: 'npm run check:contrast (144 WCAG 2.1 AA pairs)',
  },
  {
    id: 'ADR-004',
    title: 'One-Edge Card Rule & 44px Hit-Area Contract',
    decision:
      'Cards use a single clean border (--card-edge) with zero stacked drop shadows; interactive controls keep compact visuals with expanded touch targets.',
    why: 'Delivers crisp editorial precision while staying accessible across desktop and touch devices.',
    enforcedBy: 'AGENTS.md + Primitives.css',
  },
  {
    id: 'ADR-005',
    title: 'Adaptive-Resolution Media Carriers (Zero Forced Cropping)',
    decision:
      'ReelStage, ChapterReel, ComparisonSplit, and ShowcaseGallery (auto/masonry) adapt to intrinsic landscape, 9:16 mobile, 1:1 square, and 2:3 poster ratios.',
    why: 'Motion portfolios mix mobile UI prototypes, widescreen brand films, square trailers, and e-commerce GIF strips.',
    enforcedBy: 'CaseCarriers.css + Containers.css',
  },
  {
    id: 'ADR-006',
    title: 'Notion CMS as Single Source of Truth for Case Assets',
    decision:
      'Every case cover, preview video, chapter clip, comparison pair, and gallery item is indexed in Notion and synced to src/content/notion-cms.json.',
    why: 'Non-destructive curation: reorder, hide, or add case media in Notion without touching React component code.',
    enforcedBy: 'npm run sync:notion',
  },
  {
    id: 'ADR-007',
    title: 'ChamferRig 4-Corner Vertex-Rounded Geometry & 9-Slice SVG Stroke',
    decision:
      'Under data-style="chamfer", roundness fillets the 8 chamfer vertices (135° junctions) with circular arcs while keeping 45° bevel segments straight; clip-path uses native CSS shape() and full-perimeter strokes use a single :root 9-slice SVG border-image.',
    why: 'Matches ChamferRig v1.1 math with zero ResizeObserver, zero per-card SVG DOM nodes, and zero GPU filter overhead.',
    enforcedBy: 'chamferGeometry.ts + chamfer-stroke.css',
  },
];

export interface PortfolioPatternSpec {
  id: string;
  name: string;
  carrier: string;
  usedIn: string;
  rule: string;
}

export const PORTFOLIO_PATTERNS: PortfolioPatternSpec[] = [
  {
    id: 'P-01',
    name: 'Hover-Zoom Highlight Video Cards',
    carrier: 'ProjectTile',
    usedIn: 'Portfolio Index (11 Motion Cases)',
    rule: 'Resting state renders only the crisp 16:9 static cover; hover/focus triggers a subtle 1.045x zoom and crossfades in a lightweight muted highlight MP4.',
  },
  {
    id: 'P-02',
    name: 'Organic Masonry Showcase Window',
    carrier: 'ShowcaseGallery (layout="masonry")',
    usedIn: 'Jollying (24 E-Commerce GIFs)',
    rule: 'Mixed aspect ratios (1:1 to 2.38:1) flow in a tight 3-column masonry window without per-card padding or repetitive text captions.',
  },
  {
    id: 'P-03',
    name: 'Multi-Chapter Reel Switcher',
    carrier: 'ChapterReel',
    usedIn: 'TikTok · Creative Repo · CA22 · GTN9',
    rule: 'Grouped video chapters with paired enter/exit motion transitions and adaptive native-aspect video staging.',
  },
  {
    id: 'P-04',
    name: 'A/B Brand Direction Split',
    carrier: 'ComparisonSplit',
    usedIn: 'Bestar · FlipOS',
    rule: 'Side-by-side comparison panes for Textured vs Clean or Long vs Short cuts with synchronized mono labels.',
  },
  {
    id: 'P-05',
    name: 'Unified Two-Row Catalog Card Footer',
    carrier: 'ProjectTile & CatalogCard',
    usedIn: 'Motion & Code/Tools Index',
    rule: 'Row 1 holds functional tags aligned left; Row 2 holds hairline-separated mono action links aligned right (Open Case / Documentation / GitHub).',
  },
  {
    id: 'P-06',
    name: 'Agent Natural-Language Layer Routing',
    carrier: 'AGENTS.md + npm run check:ds',
    usedIn: 'Every AI-assisted UI change',
    rule: 'Diagnose owning layer before editing: Global scale -> L1 raw.css, Brand/Mode -> L2 registry.ts, Component family -> L3 components.css, Single instance -> Feature.',
  },
];
