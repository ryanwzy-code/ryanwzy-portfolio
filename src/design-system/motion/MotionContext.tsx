import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { MotionSpeed } from './tokens';
import type { CardEdgeStyle, ThemeId, ThemeMode } from '../themes/registry';

export type AppView = 'portfolio' | 'studio' | 'resume';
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
  speed: MotionSpeed;
  setSpeed: (s: MotionSpeed) => void;
  debug: boolean;
  toggleDebug: () => void;
  view: AppView;
  setView: (v: AppView) => void;
  activeCaseId: string | null;
  setActiveCaseId: (id: string | null) => void;
  jumpToUsage: (targetView: AppView, caseId?: string | null) => void;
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
    if (window.location.hash === '#studio') return 'studio';
    if (window.location.hash === '#resume') return 'resume';
  }
  return 'portfolio';
}

const DEBUG_STORAGE_KEY = 'ryanwzy-ds-debug';
const LANG_STORAGE_KEY = 'ryanwzy-ds-lang';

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
  const [theme, setTheme] = useState<ThemeId>('kinetic');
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
      const nextHash = next === 'studio' ? '#studio' : next === 'resume' ? '#resume' : '#top';
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#studio') setViewState('studio');
      else if (window.location.hash === '#resume') setViewState('resume');
      else setViewState('portfolio');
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
    (targetView: AppView, caseId?: string | null) => {
      setView(targetView);
      if (targetView === 'portfolio') {
        setActiveCaseId(caseId ?? null);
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
