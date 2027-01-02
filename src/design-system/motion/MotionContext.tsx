import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { MotionSpeed } from './tokens';
import type { CardEdgeStyle, ThemeId, ThemeMode } from '../themes/registry';
import { resolveThemeElements } from '../themes/registry';
import { STYLE_IDS, type StyleId } from '../themes/styles';
import {
  buildChamferClipShape,
  buildChamferStrokeDataUri,
} from '../themes/chamferGeometry';

export type AppView = 'home' | 'work' | 'thinking' | 'playground' | 'about' | 'studio';
export type AppLang = 'en' | 'zh';

export interface LiveTokenOverrides {
  accent?: string;
  accentHover?: string;
  accentText?: string;
  surfaceTint?: string;
  surfaceRaised?: string;
  surfaceSubtle?: string;
  borderSubtle?: string;
  borderStrong?: string;
  cardRadius?: string;
  cardEdgeStyle?: CardEdgeStyle;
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

interface DesignSystemState {
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
  toggleMode: () => void;
  theme: ThemeId;
  setTheme: (t: ThemeId) => void;
  style: StyleId;
  setStyle: (s: StyleId) => void;
  chamferSize: number;
  setChamferSize: (px: number) => void;
  chamferRoundness: number;
  setChamferRoundness: (px: number) => void;
  speed: MotionSpeed;
  setSpeed: (s: MotionSpeed) => void;
  debug: boolean;
  toggleDebug: () => void;
  view: AppView;
  setView: (v: AppView) => void;
  activeCaseId: string | null;
  setActiveCaseId: (id: string | null) => void;
  jumpToUsage: (targetView: AppView | 'portfolio' | 'resume', caseId?: string | null) => void;
  lang: AppLang;
  setLang: (l: AppLang) => void;
  toggleLang: () => void;
  overrides: LiveTokenOverrides;
  setOverride: <K extends keyof LiveTokenOverrides>(key: K, value: LiveTokenOverrides[K]) => void;
  resetOverrides: () => void;
}

const DesignSystemContext = createContext<DesignSystemState | null>(null);

function getInitialView(): AppView {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash;
    if (hash === '#work') return 'work';
    if (hash === '#thinking' || hash === '#archive') return 'thinking';
    if (hash === '#playground') return 'playground';
    if (hash === '#studio') return 'studio';
    if (hash === '#about' || hash === '#resume') return 'about';
  }
  return 'home';
}

const DEBUG_STORAGE_KEY = 'ryanwzy-ds-debug';
const LANG_STORAGE_KEY = 'ryanwzy-ds-lang';
const STYLE_STORAGE_KEY = 'ryanwzy-ds-style';

function getInitialStyle(): StyleId {
  if (typeof window === 'undefined') return 'editorial';
  try {
    const saved = window.localStorage.getItem(STYLE_STORAGE_KEY);
    if (saved && (STYLE_IDS as string[]).includes(saved)) return saved as StyleId;
  } catch {
    // ignore storage errors
  }
  return 'editorial';
}

function getInitialLang(): AppLang {
  if (typeof window === 'undefined') return 'en';
  try {
    return window.localStorage.getItem(LANG_STORAGE_KEY) === 'zh' ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

function getInitialDebug(): boolean {
  if (!import.meta.env.DEV || typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(DEBUG_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

const DIRECT_VAR_MAP: Array<[keyof LiveTokenOverrides, string]> = [
  ['accentText', '--action-primary-text'],
  ['surfaceTint', '--surface-page'],
  ['surfaceRaised', '--surface-raised'],
  ['surfaceSubtle', '--surface-subtle'],
  ['borderSubtle', '--border-subtle'],
  ['borderStrong', '--border-strong'],
  ['cardRadius', '--card-radius'],
  ['cardPadding', '--card-padding'],
  ['controlRadius', '--control-radius'],
  ['tagRadius', '--tag-radius'],
  ['tagPaddingX', '--tag-padding-x'],
  ['badgeRadius', '--badge-radius'],
  ['frameRadius', '--frame-radius'],
  ['casePadding', '--case-padding'],
  ['gridGap', '--grid-gap'],
  ['typeHeadingSize', '--type-heading-size'],
  ['typeTitleSize', '--type-title-size'],
  ['typeBodySize', '--type-body-size'],
];

export function DesignSystemProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('dark');
  const [theme, setTheme] = useState<ThemeId>('lime');
  const [style, setStyle] = useState<StyleId>(getInitialStyle);
  const [chamferSize, setChamferSize] = useState<number>(14);
  const [chamferRoundness, setChamferRoundness] = useState<number>(6);
  const [speed, setSpeed] = useState<MotionSpeed>(1);
  const [debug, setDebug] = useState<boolean>(getInitialDebug);
  const [view, setViewState] = useState<AppView>(getInitialView);
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [lang, setLang] = useState<AppLang>(getInitialLang);
  const [overrides, setOverrides] = useState<LiveTokenOverrides>({});

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setView = useCallback((next: AppView) => {
    setViewState(next);
    if (typeof window !== 'undefined') {
      const hashMap: Record<AppView, string> = {
        home: '#top',
        work: '#work',
        thinking: '#thinking',
        playground: '#playground',
        about: '#about',
        studio: '#studio',
      };
      const nextHash = hashMap[next];
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#work') setViewState('work');
      else if (hash === '#thinking' || hash === '#archive') setViewState('thinking');
      else if (hash === '#playground') setViewState('playground');
      else if (hash === '#studio') setViewState('studio');
      else if (hash === '#about' || hash === '#resume') setViewState('about');
      else setViewState('home');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
  }, [mode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-style', style);
    try {
      window.localStorage.setItem(STYLE_STORAGE_KEY, style);
    } catch {
      // ignore storage errors
    }
  }, [style]);

  // Compute ChamferRig geometry + 9-slice SVG stroke data-URIs once on :root
  useEffect(() => {
    const root = document.documentElement;
    const vars = [
      '--clip-card',
      '--clip-control',
      '--clip-badge',
      '--chamfer-stroke-img',
      '--chamfer-stroke-hover-img',
      '--chamfer-slice',
      '--chamfer-slice-px',
      '--chamfer-ctrl-stroke-img',
      '--chamfer-ctrl-stroke-hover-img',
      '--chamfer-ctrl-slice',
      '--chamfer-ctrl-slice-px',
      '--chamfer-badge-stroke-img',
      '--chamfer-badge-stroke-hover-img',
      '--chamfer-badge-slice',
      '--chamfer-badge-slice-px',
    ];
    if (style !== 'chamfer') {
      vars.forEach((v) => root.style.removeProperty(v));
      return;
    }

    const resolved = resolveThemeElements(theme, mode);
    const restCardStroke = overrides.borderSubtle ?? resolved.borderSubtle;
    const restCtrlStroke = overrides.borderStrong ?? resolved.borderStrong;
    // In light mode, vivid chromatic fills can be bright on white, so use accentInk for crisp 1px perimeter strokes
    // (in dark mode and mono light mode, accentInk === accent).
    const hoverStroke =
      overrides.accent ?? (mode === 'light' ? resolved.accentInk : resolved.accent);

    // Proportional scaling across card -> control -> badge/tag, honoring 0 cleanly
    // and staying safely within control (~36px) & tag (~24-32px) heights at max slider values
    const ctrlSize = Math.min(12, chamferSize * 0.35);
    const ctrlRound = Math.min(24, chamferRoundness * 0.35);
    const badgeSize = Math.min(7, chamferSize * 0.22);
    const badgeRound = Math.min(14, chamferRoundness * 0.22);

    const cardRest = buildChamferStrokeDataUri(chamferSize, chamferRoundness, restCardStroke, 1);
    const cardHover = buildChamferStrokeDataUri(chamferSize, chamferRoundness, hoverStroke, 1);
    const ctrlRest = buildChamferStrokeDataUri(ctrlSize, ctrlRound, restCtrlStroke, 1);
    const ctrlHover = buildChamferStrokeDataUri(ctrlSize, ctrlRound, hoverStroke, 1);
    const badgeRest = buildChamferStrokeDataUri(badgeSize, badgeRound, restCtrlStroke, 1);
    const badgeHover = buildChamferStrokeDataUri(badgeSize, badgeRound, hoverStroke, 1);

    root.style.setProperty('--clip-card', buildChamferClipShape(chamferSize, chamferRoundness));
    root.style.setProperty('--clip-control', buildChamferClipShape(ctrlSize, ctrlRound));
    root.style.setProperty('--clip-badge', buildChamferClipShape(badgeSize, badgeRound));

    root.style.setProperty('--chamfer-stroke-img', cardRest.uri);
    root.style.setProperty('--chamfer-stroke-hover-img', cardHover.uri);
    root.style.setProperty('--chamfer-slice', String(cardRest.slice));
    root.style.setProperty('--chamfer-slice-px', `${cardRest.slice}px`);

    root.style.setProperty('--chamfer-ctrl-stroke-img', ctrlRest.uri);
    root.style.setProperty('--chamfer-ctrl-stroke-hover-img', ctrlHover.uri);
    root.style.setProperty('--chamfer-ctrl-slice', String(ctrlRest.slice));
    root.style.setProperty('--chamfer-ctrl-slice-px', `${ctrlRest.slice}px`);

    root.style.setProperty('--chamfer-badge-stroke-img', badgeRest.uri);
    root.style.setProperty('--chamfer-badge-stroke-hover-img', badgeHover.uri);
    root.style.setProperty('--chamfer-badge-slice', String(badgeRest.slice));
    root.style.setProperty('--chamfer-badge-slice-px', `${badgeRest.slice}px`);
  }, [style, theme, mode, overrides.borderSubtle, overrides.borderStrong, overrides.accent, chamferSize, chamferRoundness]);

  useEffect(() => {
    document.documentElement.style.setProperty('--motion-speed-scale', String(1 / speed));
  }, [speed]);

  useEffect(() => {
    if (!import.meta.env.DEV) {
      document.documentElement.removeAttribute('data-debug');
      return;
    }

    document.documentElement.setAttribute('data-debug', String(debug));
    try {
      window.localStorage.setItem(DEBUG_STORAGE_KEY, String(debug));
    } catch {
      // ignore storage errors
    }

    const tagLayoutContainers = () => {
      const elements = document.body.querySelectorAll<HTMLElement>('*');
      elements.forEach((el) => {
        if (!debug) {
          if (el.hasAttribute('data-debug-layout')) {
            el.removeAttribute('data-debug-layout');
          }
          return;
        }
        const display = window.getComputedStyle(el).display;
        if (display === 'flex' || display === 'inline-flex') {
          el.setAttribute('data-debug-layout', 'flex');
        } else if (display === 'grid' || display === 'inline-grid') {
          el.setAttribute('data-debug-layout', 'grid');
        } else if (el.hasAttribute('data-debug-layout')) {
          el.removeAttribute('data-debug-layout');
        }
      });
    };

    tagLayoutContainers();
    if (!debug) return;

    const observer = new MutationObserver(() => {
      window.requestAnimationFrame(tagLayoutContainers);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [debug, view]);

  useEffect(() => {
    const root = document.documentElement;
    if (overrides.accent) {
      root.style.setProperty('--action-primary', overrides.accent);
      root.style.setProperty('--action-accent-text', overrides.accent);
      root.style.setProperty('--focus-ring-color', overrides.accent);
    } else {
      root.style.removeProperty('--action-primary');
      root.style.removeProperty('--action-accent-text');
      root.style.removeProperty('--focus-ring-color');
    }

    if (overrides.accentHover) {
      root.style.setProperty('--action-primary-hover', overrides.accentHover);
    } else if (overrides.accent) {
      root.style.setProperty('--action-primary-hover', overrides.accent);
    } else {
      root.style.removeProperty('--action-primary-hover');
    }

    for (const [key, cssVar] of DIRECT_VAR_MAP) {
      const val = overrides[key];
      if (typeof val === 'string' && val) {
        root.style.setProperty(cssVar, val);
      } else {
        root.style.removeProperty(cssVar);
      }
    }

    if (overrides.cardEdgeStyle) {
      const edgeMap: Record<CardEdgeStyle, string> = {
        crisp: '1px solid var(--border-subtle)',
        hairline: '1px solid var(--border-strong)',
        accent: '1px solid var(--border-accent-subtle)',
      };
      root.style.setProperty('--card-edge', edgeMap[overrides.cardEdgeStyle]);
    } else {
      root.style.removeProperty('--card-edge');
    }
  }, [overrides]);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setDebug((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const setOverride = useCallback(
    <K extends keyof LiveTokenOverrides>(key: K, value: LiveTokenOverrides[K]) => {
      setOverrides((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const resetOverrides = useCallback(() => {
    setOverrides({});
  }, []);

  const jumpToUsage = useCallback(
    (targetView: AppView | 'portfolio' | 'resume', caseId?: string | null) => {
      const normalized: AppView =
        targetView === 'portfolio' ? 'work' : targetView === 'resume' ? 'about' : targetView;
      setView(normalized);
      if (normalized === 'work') {
        setActiveCaseId(caseId ?? null);
      } else {
        setActiveCaseId(null);
      }
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    },
    [setView]
  );

  return (
    <DesignSystemContext.Provider
      value={{
        mode,
        setMode,
        toggleMode: () => setMode((m) => (m === 'dark' ? 'light' : 'dark')),
        theme,
        setTheme,
        style,
        setStyle,
        chamferSize,
        setChamferSize,
        chamferRoundness,
        setChamferRoundness,
        speed,
        setSpeed,
        debug,
        toggleDebug: () => setDebug((d) => !d),
        view,
        setView,
        activeCaseId,
        setActiveCaseId,
        jumpToUsage,
        lang,
        setLang,
        toggleLang: () => setLang((l) => (l === 'en' ? 'zh' : 'en')),
        overrides,
        setOverride,
        resetOverrides,
      }}
    >
      {children}
    </DesignSystemContext.Provider>
  );
}

export function useDesignSystem() {
  const ctx = useContext(DesignSystemContext);
  if (!ctx) throw new Error('useDesignSystem must be used inside DesignSystemProvider');
  return ctx;
}
