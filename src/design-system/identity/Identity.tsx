import { getBrandAsset } from '../../data/brandAssets';
import type { ThemeId } from '../themes/registry';
import './Identity.css';

/* ============================================================================
 * 1. ProjectMark — Coherent custom SVG mark family for Ryan's own tools
 * Unified 24×24 geometry, 1.5px stroke, monochrome adaptive + optional accent point
 * ============================================================================ */
export type ProjectMarkId = 'chamferrig' | 'chamfergrid' | 'glassfx' | 'gridwarp' | 'cosmic';

export function ProjectMark({
  id,
  size = 20,
}: {
  id: ProjectMarkId;
  size?: 16 | 18 | 20 | 24 | 32;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className="ds-project-mark"
    >
      {id === 'chamferrig' && (
        <>
          <path d="M7 3H17L21 7V17L17 21H7L3 17V7L7 3Z" />
          <circle cx="7" cy="3" r="1.4" fill="currentColor" stroke="none" className="ds-mark-accent" />
          <circle cx="21" cy="7" r="1.4" fill="currentColor" stroke="none" className="ds-mark-accent" />
          <path d="M9 12H15M12 9V15" />
        </>
      )}
      {id === 'chamfergrid' && (
        <>
          <path d="M5 3H11V11H3V5L5 3Z" />
          <path d="M13 3H19L21 5V11H13V3Z" />
          <path d="M3 13H11V21H5L3 19V13Z" />
          <path d="M13 13H21V19L19 21H13V13Z" className="ds-mark-accent-stroke" />
        </>
      )}
      {id === 'glassfx' && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M9 4V20" className="ds-mark-accent-stroke" />
          <path d="M14 4V20" />
          <path d="M4 12H20" strokeOpacity="0.45" />
        </>
      )}
      {id === 'gridwarp' && (
        <>
          <path d="M4 5C9 3.5 15 6.5 20 5V19C15 20.5 9 17.5 4 19V5Z" />
          <path d="M4 12C9 10.5 15 13.5 20 12" className="ds-mark-accent-stroke" />
          <path d="M12 4.8V19.2" />
        </>
      )}
      {id === 'cosmic' && (
        <>
          <circle cx="12" cy="12" r="8" />
          <ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(-28 12 12)" />
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" className="ds-mark-accent" />
        </>
      )}
    </svg>
  );
}

/* ============================================================================
 * 2. BrandLogo — Official verified brand SVGs/images OR restrained monogram
 * Fixed square footprint, zero distortion, aligns with first line of text
 * ============================================================================ */
export type LogoSize = 16 | 18 | 20 | 24 | 32;

const PROJECT_MARK_IDS = new Set<string>([
  'chamferrig',
  'chamfergrid',
  'glassfx',
  'gridwarp',
  'cosmic',
]);

export function BrandLogo({
  id,
  size = 24,
  framed = true,
  className = '',
}: {
  id: string;
  size?: LogoSize;
  framed?: boolean;
  className?: string;
}) {
  const entry = getBrandAsset(id);

  if (entry.type === 'project-mark' && PROJECT_MARK_IDS.has(entry.id)) {
    return (
      <span
        className={`ds-brand-logo ${framed ? 'is-framed' : ''} ${className}`}
        data-size={size}
        title={entry.name}
        aria-hidden="true"
      >
        <ProjectMark id={entry.id as ProjectMarkId} size={size >= 24 ? 18 : 16} />
      </span>
    );
  }

  if (entry.type === 'official-svg-mask' && entry.assetPath) {
    return (
      <span
        className={`ds-brand-logo ${framed ? 'is-framed' : ''} ${className}`}
        data-size={size}
        title={entry.name}
        aria-hidden="true"
      >
        <span
          className="ds-brand-logo-mask"
          style={{
            WebkitMaskImage: `url(${entry.assetPath})`,
            maskImage: `url(${entry.assetPath})`,
          }}
        />
      </span>
    );
  }

  if (entry.type === 'official-image' && entry.assetPath) {
    return (
      <span
        className={`ds-brand-logo ${framed ? 'is-framed' : ''} ${className}`}
        data-size={size}
        title={entry.name}
        aria-hidden="true"
      >
        <img src={entry.assetPath} alt="" className="ds-brand-logo-img" />
      </span>
    );
  }

  return (
    <span
      className={`ds-brand-logo is-monogram ${framed ? 'is-framed' : ''} ${className}`}
      data-size={size}
      title={entry.name}
      aria-hidden="true"
    >
      <span className="ds-brand-logo-text">{entry.fallbackText}</span>
    </span>
  );
}

/* ============================================================================
 * 3. CategorySymbol — 15 compact unified custom SVGs (16×16, 1.5px stroke)
 * ============================================================================ */
export type CategorySymbolId =
  | 'work'
  | 'product'
  | 'motion'
  | 'creative-tech'
  | 'brand'
  | 'thinking'
  | 'essays'
  | 'notes'
  | 'logs'
  | 'playground'
  | 'experiments'
  | 'tools'
  | 'systems'
  | 'collections'
  | 'about';

export function CategorySymbol({
  id,
  size = 15,
  className = '',
}: {
  id: CategorySymbolId;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={`ds-cat-symbol ${className}`}
    >
      {id === 'work' && (
        <>
          <path d="M2 5V2H5M11 2H14V5M14 11V14H11M5 14H2V11" />
          <rect x="6" y="6" width="4" height="4" />
        </>
      )}
      {id === 'product' && (
        <>
          <rect x="2" y="2.5" width="12" height="11" />
          <path d="M2 6H14M6.5 6V13.5" />
        </>
      )}
      {id === 'motion' && (
        <>
          <path d="M2 12L6.5 4L10 9.5L14 4" />
          <circle cx="14" cy="4" r="1.2" fill="currentColor" stroke="none" />
        </>
      )}
      {id === 'creative-tech' && (
        <>
          <circle cx="3.5" cy="4" r="1.5" />
          <circle cx="12.5" cy="4" r="1.5" />
          <circle cx="8" cy="12" r="1.5" />
          <path d="M5 4H11M4.3 5.3L7.2 10.6M11.7 5.3L8.8 10.6" />
        </>
      )}
      {id === 'brand' && (
        <>
          <path d="M8 2L14 8L8 14L2 8L8 2Z" />
          <circle cx="8" cy="8" r="1.6" />
        </>
      )}
      {id === 'thinking' && (
        <>
          <path d="M3 2.5H13V13.5H3V2.5Z" />
          <path d="M5.5 6H10.5M5.5 9H8.5" />
          <path d="M10.5 9V11.5" />
        </>
      )}
      {id === 'essays' && (
        <>
          <path d="M2.5 3.5H13.5M2.5 6.8H13.5M2.5 10.1H11M2.5 13H8.5" />
        </>
      )}
      {id === 'notes' && (
        <>
          <path d="M3 2.5H13V10L9.5 13.5H3V2.5Z" />
          <path d="M9.5 10H13" />
        </>
      )}
      {id === 'logs' && (
        <>
          <path d="M4 2.5V13.5" />
          <circle cx="4" cy="4.5" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="4" cy="8.5" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="4" cy="12" r="1.3" fill="currentColor" stroke="none" />
          <path d="M7.5 4.5H13.5M7.5 8.5H12M7.5 12H10.5" />
        </>
      )}
      {id === 'playground' && (
        <>
          <path d="M8 1.8V14.2M1.8 8H14.2M3.8 3.8L12.2 12.2M12.2 3.8L3.8 12.2" />
        </>
      )}
      {id === 'experiments' && (
        <>
          <path d="M5 2.5H11L13.5 5V11L11 13.5H5L2.5 11V5L5 2.5Z" />
          <path d="M6 8H10M8 6V10" />
        </>
      )}
      {id === 'tools' && (
        <>
          <path d="M3 13L11.5 4.5M9 3L13 7" />
          <rect x="2.5" y="10.5" width="3" height="3" />
        </>
      )}
      {id === 'systems' && (
        <>
          <rect x="2" y="2" width="5" height="5" />
          <rect x="9" y="2" width="5" height="5" />
          <rect x="2" y="9" width="5" height="5" />
          <rect x="9" y="9" width="5" height="5" />
        </>
      )}
      {id === 'collections' && (
        <>
          <rect x="2" y="4.5" width="9.5" height="9" />
          <path d="M4.5 2.5H14V11.5" />
        </>
      )}
      {id === 'about' && (
        <>
          <circle cx="8" cy="5.2" r="2.5" />
          <path d="M3 13.5C3.6 10.8 5.5 9.6 8 9.6C10.5 9.6 12.4 10.8 13 13.5" />
        </>
      )}
    </svg>
  );
}

/* ============================================================================
 * 4. ThemeMotif — Subtle 14px graphic signature per color theme (Section 2.4)
 * ============================================================================ */
export function ThemeMotif({
  theme,
  size = 14,
}: {
  theme: ThemeId;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className="ds-theme-motif"
    >
      {theme === 'lime' && <path d="M2 12L7 2L12 5" />}
      {theme === 'emerald' && <circle cx="7" cy="7" r="4.5" />}
      {theme === 'cyan' && (
        <>
          <path d="M1.5 7H4.5L6 3.5L8 10.5L9.5 7H12.5" />
        </>
      )}
      {theme === 'cobalt' && (
        <>
          <path d="M7 1.5V12.5M1.5 7H12.5" />
          <rect x="5" y="5" width="4" height="4" />
        </>
      )}
      {theme === 'violet' && (
        <>
          <rect x="2.5" y="2.5" width="6.5" height="6.5" />
          <rect x="5" y="5" width="6.5" height="6.5" />
        </>
      )}
      {theme === 'magenta' && (
        <>
          <circle cx="5.2" cy="5.2" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="9.6" cy="9.2" r="2.2" />
        </>
      )}
      {theme === 'vermilion' && <path d="M1.5 5H12.5M1.5 9H9" strokeWidth="2" />}
      {theme === 'amber' && <path d="M7 1.8L12 7L7 12.2L2 7L7 1.8Z" />}
      {theme === 'mono' && <rect x="3" y="3" width="8" height="8" fill="currentColor" stroke="none" />}
    </svg>
  );
}
