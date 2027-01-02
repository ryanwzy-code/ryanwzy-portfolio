export type ThemeMode = 'dark' | 'light';
export type ThemeId =
  | 'lime'
  | 'emerald'
  | 'cyan'
  | 'cobalt'
  | 'violet'
  | 'magenta'
  | 'vermilion'
  | 'amber'
  | 'mono';
export type CardEdgeStyle = 'crisp' | 'hairline' | 'accent';

export interface ThemeLevers {
  /* Core Brand & Page Levers (required & verified by check:themes + check:contrast) */
  accent: string;
  accentHover: string;
  accentText: string;
  /** Readable accent ink for text/links on page/raised surfaces (decoupled from vivid highlight fill) */
  accentInk?: string;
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
  accentInk: string;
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
  lime: {
    id: 'lime',
    name: 'Lime',
    tagline: 'Electric lime accent · WCAG 2.1 AA verified',
    modes: {
      dark: {
        accent: '#c8ff4d',
        accentHover: '#d9ff80',
        accentText: '#0c0c0b',
        accentInk: '#c8ff4d',
        surfaceTint: '#0c0c0b',
        cardRadius: '12px',
        cardEdgeStyle: 'accent',
      },
      light: {
        accent: '#c8ff4d',
        accentHover: '#b8f235',
        accentText: '#0c0c0b',
        accentInk: '#3d6b00',
        surfaceTint: '#f8f8f7',
        cardRadius: '12px',
        cardEdgeStyle: 'crisp',
      },
    },
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald',
    tagline: 'Signal emerald accent · WCAG 2.1 AA verified',
    modes: {
      dark: {
        accent: '#34e89e',
        accentHover: '#66f0b6',
        accentText: '#0c0c0b',
        accentInk: '#34e89e',
        surfaceTint: '#0c0c0b',
        cardRadius: '12px',
        cardEdgeStyle: 'accent',
      },
      light: {
        accent: '#34e89e',
        accentHover: '#1fd98d',
        accentText: '#0c0c0b',
        accentInk: '#0d6e52',
        surfaceTint: '#f8f8f7',
        cardRadius: '12px',
        cardEdgeStyle: 'crisp',
      },
    },
  },
  cyan: {
    id: 'cyan',
    name: 'Cyan',
    tagline: 'Kinetic cyan accent · WCAG 2.1 AA verified',
    modes: {
      dark: {
        accent: '#4de8ff',
        accentHover: '#80efff',
        accentText: '#0c0c0b',
        accentInk: '#4de8ff',
        surfaceTint: '#0c0c0b',
        cardRadius: '12px',
        cardEdgeStyle: 'accent',
      },
      light: {
        accent: '#4de8ff',
        accentHover: '#26dcfa',
        accentText: '#0c0c0b',
        accentInk: '#00687a',
        surfaceTint: '#f8f8f7',
        cardRadius: '12px',
        cardEdgeStyle: 'crisp',
      },
    },
  },
  cobalt: {
    id: 'cobalt',
    name: 'Cobalt',
    tagline: 'Precision cobalt accent · WCAG 2.1 AA verified',
    modes: {
      dark: {
        accent: '#7aa8ff',
        accentHover: '#9ec0ff',
        accentText: '#0c0c0b',
        accentInk: '#7aa8ff',
        surfaceTint: '#0c0c0b',
        cardRadius: '12px',
        cardEdgeStyle: 'accent',
      },
      light: {
        accent: '#7aa8ff',
        accentHover: '#5e94ff',
        accentText: '#0c0c0b',
        accentInk: '#1d4ed8',
        surfaceTint: '#f8f8f7',
        cardRadius: '12px',
        cardEdgeStyle: 'crisp',
      },
    },
  },
  violet: {
    id: 'violet',
    name: 'Violet',
    tagline: 'Studio violet accent · WCAG 2.1 AA verified',
    modes: {
      dark: {
        accent: '#b794ff',
        accentHover: '#ccb3ff',
        accentText: '#0c0c0b',
        accentInk: '#b794ff',
        surfaceTint: '#0c0c0b',
        cardRadius: '12px',
        cardEdgeStyle: 'accent',
      },
      light: {
        accent: '#b794ff',
        accentHover: '#a278ff',
        accentText: '#0c0c0b',
        accentInk: '#6d28d9',
        surfaceTint: '#f8f8f7',
        cardRadius: '12px',
        cardEdgeStyle: 'crisp',
      },
    },
  },
  magenta: {
    id: 'magenta',
    name: 'Magenta',
    tagline: 'Vivid magenta accent · WCAG 2.1 AA verified',
    modes: {
      dark: {
        accent: '#ff7ad9',
        accentHover: '#ff9ee3',
        accentText: '#0c0c0b',
        accentInk: '#ff7ad9',
        surfaceTint: '#0c0c0b',
        cardRadius: '12px',
        cardEdgeStyle: 'accent',
      },
      light: {
        accent: '#ff7ad9',
        accentHover: '#ff5ccf',
        accentText: '#0c0c0b',
        accentInk: '#be185d',
        surfaceTint: '#f8f8f7',
        cardRadius: '12px',
        cardEdgeStyle: 'crisp',
      },
    },
  },
  vermilion: {
    id: 'vermilion',
    name: 'Vermilion',
    tagline: 'Editorial vermilion accent · WCAG 2.1 AA verified',
    modes: {
      dark: {
        accent: '#ff7043',
        accentHover: '#ff8f6b',
        accentText: '#0c0c0b',
        accentInk: '#ff7043',
        surfaceTint: '#0c0c0b',
        cardRadius: '12px',
        cardEdgeStyle: 'accent',
      },
      light: {
        accent: '#ff7043',
        accentHover: '#ff5722',
        accentText: '#0c0c0b',
        accentInk: '#c22f0a',
        surfaceTint: '#f8f8f7',
        cardRadius: '12px',
        cardEdgeStyle: 'crisp',
      },
    },
  },
  amber: {
    id: 'amber',
    name: 'Amber',
    tagline: 'Warm amber accent · WCAG 2.1 AA verified',
    modes: {
      dark: {
        accent: '#ffc43d',
        accentHover: '#ffd36b',
        accentText: '#0c0c0b',
        accentInk: '#ffc43d',
        surfaceTint: '#0c0c0b',
        cardRadius: '12px',
        cardEdgeStyle: 'accent',
      },
      light: {
        accent: '#ffc43d',
        accentHover: '#ffb619',
        accentText: '#0c0c0b',
        accentInk: '#9a5800',
        surfaceTint: '#f8f8f7',
        cardRadius: '12px',
        cardEdgeStyle: 'crisp',
      },
    },
  },
  mono: {
    id: 'mono',
    name: 'Mono',
    tagline: 'Achromatic black & white gallery · WCAG 2.1 AA verified',
    modes: {
      dark: {
        accent: '#f8f8f7',
        accentHover: '#ffffff',
        accentText: '#0c0c0b',
        accentInk: '#f8f8f7',
        surfaceTint: '#0c0c0b',
        cardRadius: '12px',
        cardEdgeStyle: 'hairline',
      },
      light: {
        accent: '#0c0c0b',
        accentHover: '#232320',
        accentText: '#ffffff',
        accentInk: '#0c0c0b',
        surfaceTint: '#f8f8f7',
        cardRadius: '12px',
        cardEdgeStyle: 'crisp',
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
    accentInk: levers.accentInk ?? levers.accent,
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
