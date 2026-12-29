export type ThemeMode = 'dark' | 'light';
export type ThemeId = 'kinetic' | 'paper' | 'firefly' | 'tiktok';
export type CardEdgeStyle = 'crisp' | 'hairline' | 'accent';

export interface ThemeLevers {
  /* Core Brand & Page Levers (required & verified by check:themes + check:contrast) */
  accent: string;
  accentHover: string;
  accentText: string;
  surfaceTint: string;
  cardRadius: string;
  cardEdgeStyle: CardEdgeStyle;

  /* Extended Neutral Hierarchy & Component Element Levers (per-theme customizable & saved) */
  surfaceRaised?: string;
  surfaceSubtle?: string;
  borderSubtle?: string;
  borderStrong?: string;
  cardPadding?: string;
  controlRadius?: string;
  tagRadius?: string;
  tagPaddingX?: string;
  badgeRadius?: string;
  frameRadius?: string;
  casePadding?: string;
  gridGap?: string;
  typeHeadingSize?: string;
  typeTitleSize?: string;
  typeBodySize?: string;
}

export interface ResolvedThemeElements {
  accent: string;
  accentHover: string;
  accentText: string;
  surfaceTint: string;
  surfaceRaised: string;
  surfaceSubtle: string;
  borderSubtle: string;
  borderStrong: string;
  cardRadius: string;
  cardEdgeStyle: CardEdgeStyle;
  cardPadding: string;
  controlRadius: string;
  tagRadius: string;
  tagPaddingX: string;
  badgeRadius: string;
  frameRadius: string;
  casePadding: string;
  gridGap: string;
  typeHeadingSize: string;
  typeTitleSize: string;
  typeBodySize: string;
}

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  tagline: string;
  modes: Record<ThemeMode, ThemeLevers>;
}

export const MODE_BASE_COLORS: Record<
  ThemeMode,
  {
    textPrimary: string;
    textSecondary: string;
    surfaceRaised: string;
    surfaceSubtle: string;
    borderSubtle: string;
    borderStrong: string;
  }
> = {
  dark: {
    textPrimary: '#f8f8f7',
    textSecondary: '#c9c9c3',
    surfaceRaised: '#151513',
    surfaceSubtle: '#1e1e1b',
    borderSubtle: '#1e1e1b',
    borderStrong: '#2c2c28',
  },
  light: {
    textPrimary: '#0c0c0b',
    textSecondary: '#383834',
    surfaceRaised: '#ffffff',
    surfaceSubtle: '#f0f0ed',
    borderSubtle: '#e2e2dd',
    borderStrong: '#c9c9c3',
  },
};

export const DEFAULT_COMPONENT_ELEMENTS = {
  cardPadding: '24px',
  controlRadius: '6px',
  tagRadius: '999px',
  tagPaddingX: '10px',
  badgeRadius: '6px',
  frameRadius: '12px',
  casePadding: '32px',
  gridGap: '16px',
  typeHeadingSize: '24px',
  typeTitleSize: '18px',
  typeBodySize: '16px',
} as const;

/**
 * Single Source of Truth for Orthogonal Themes (data-mode x data-theme).
 * Inspired by ATOM63: neutral hierarchy establishes structure; a single brand accent
 * highlights primary action, active selection, and focus ring.
 */
export const THEME_REGISTRY: Record<ThemeId, ThemeDefinition> = {
  kinetic: {
    id: 'kinetic',
    name: 'Kinetic Lime',
    tagline: 'Signature motion-first darkroom & crisp editorial contrast',
    modes: {
      dark: {
        accent: '#c8ff4d',
        accentHover: '#d9ff80',
        accentText: '#0c0c0b',
        surfaceTint: '#0c0c0b',
        cardRadius: '12px',
        cardEdgeStyle: 'crisp',
      },
      light: {
        accent: '#dc3004',
        accentHover: '#bd2600',
        accentText: '#ffffff',
        surfaceTint: '#f8f8f7',
        cardRadius: '12px',
        cardEdgeStyle: 'crisp',
      },
    },
  },
  paper: {
    id: 'paper',
    name: 'Editorial Paper',
    tagline: 'Print-inspired vermilion accent with tighter architectural corners',
    modes: {
      dark: {
        accent: '#ff7043',
        accentHover: '#ff8a65',
        accentText: '#0c0c0b',
        surfaceTint: '#11100f',
        cardRadius: '6px',
        cardEdgeStyle: 'hairline',
      },
      light: {
        accent: '#b83214',
        accentHover: '#96270e',
        accentText: '#ffffff',
        surfaceTint: '#f7f4ee',
        cardRadius: '6px',
        cardEdgeStyle: 'hairline',
      },
    },
  },
  firefly: {
    id: 'firefly',
    name: 'Firefly Showcase',
    tagline: 'Automotive warm signal with soft sculptural card edges',
    modes: {
      dark: {
        accent: '#c8ff4d',
        accentHover: '#d9ff80',
        accentText: '#0c0c0b',
        surfaceTint: '#0e0f0d',
        cardRadius: '16px',
        cardEdgeStyle: 'accent',
      },
      light: {
        accent: '#2c816c',
        accentHover: '#537f74',
        accentText: '#ffffff',
        surfaceTint: '#faf8f2',
        cardRadius: '16px',
        cardEdgeStyle: 'accent',
      },
    },
  },
  tiktok: {
    id: 'tiktok',
    name: 'TikTok Kinetic',
    tagline: 'High-energy commercial signal for live motion pieces',
    modes: {
      dark: {
        accent: '#4de8ff',
        accentHover: '#80efff',
        accentText: '#0c0c0b',
        surfaceTint: '#0b0d10',
        cardRadius: '18px',
        cardEdgeStyle: 'accent',
      },
      light: {
        accent: '#00687a',
        accentHover: '#005160',
        accentText: '#ffffff',
        surfaceTint: '#f5f9fa',
        cardRadius: '18px',
        cardEdgeStyle: 'accent',
      },
    },
  },
};

export const THEME_IDS = Object.keys(THEME_REGISTRY) as ThemeId[];

export function resolveThemeElements(theme: ThemeId, mode: ThemeMode): ResolvedThemeElements {
  const levers = THEME_REGISTRY[theme].modes[mode];
  const base = MODE_BASE_COLORS[mode];
  return {
    accent: levers.accent,
    accentHover: levers.accentHover,
    accentText: levers.accentText,
    surfaceTint: levers.surfaceTint,
    surfaceRaised: levers.surfaceRaised ?? base.surfaceRaised,
    surfaceSubtle: levers.surfaceSubtle ?? base.surfaceSubtle,
    borderSubtle: levers.borderSubtle ?? base.borderSubtle,
    borderStrong: levers.borderStrong ?? base.borderStrong,
    cardRadius: levers.cardRadius,
    cardEdgeStyle: levers.cardEdgeStyle,
    cardPadding: levers.cardPadding ?? DEFAULT_COMPONENT_ELEMENTS.cardPadding,
    controlRadius: levers.controlRadius ?? DEFAULT_COMPONENT_ELEMENTS.controlRadius,
    tagRadius: levers.tagRadius ?? DEFAULT_COMPONENT_ELEMENTS.tagRadius,
    tagPaddingX: levers.tagPaddingX ?? DEFAULT_COMPONENT_ELEMENTS.tagPaddingX,
    badgeRadius: levers.badgeRadius ?? DEFAULT_COMPONENT_ELEMENTS.badgeRadius,
    frameRadius: levers.frameRadius ?? DEFAULT_COMPONENT_ELEMENTS.frameRadius,
    casePadding: levers.casePadding ?? DEFAULT_COMPONENT_ELEMENTS.casePadding,
    gridGap: levers.gridGap ?? DEFAULT_COMPONENT_ELEMENTS.gridGap,
    typeHeadingSize: levers.typeHeadingSize ?? DEFAULT_COMPONENT_ELEMENTS.typeHeadingSize,
    typeTitleSize: levers.typeTitleSize ?? DEFAULT_COMPONENT_ELEMENTS.typeTitleSize,
    typeBodySize: levers.typeBodySize ?? DEFAULT_COMPONENT_ELEMENTS.typeBodySize,
  };
}

/**
 * Normalizes pasted/typed hex inputs like "c8ff4d", "#C8FF4D", "fff", or "#0f0"
 * into lowercase 6-digit "#rrggbb". Returns null if invalid.
 */
export function normalizeHex(input: string): string | null {
  const trimmed = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(trimmed)) {
    const expanded = trimmed
      .split('')
      .map((ch) => ch + ch)
      .join('');
    return `#${expanded.toLowerCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(trimmed)) {
    return `#${trimmed.toLowerCase()}`;
  }
  return null;
}

function relativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const rgb = [
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255,
  ].map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}
