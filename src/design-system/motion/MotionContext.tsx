import React, { createContext, useContext, useEffect, useState } from 'react';
import type { MotionSpeed } from './tokens';

export type ThemeMode = 'dark' | 'light';

interface DesignSystemState {
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  toggleTheme: () => void;
  speed: MotionSpeed;
  setSpeed: (s: MotionSpeed) => void;
  debug: boolean;
  toggleDebug: () => void;
}

const DesignSystemContext = createContext<DesignSystemState | null>(null);

export function DesignSystemProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [speed, setSpeed] = useState<MotionSpeed>(1);
  const [debug, setDebug] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    // CSS durations scale inversely with playback speed (0.25x speed => 4x duration)
    document.documentElement.style.setProperty('--motion-speed-scale', String(1 / speed));
  }, [speed]);

  useEffect(() => {
    document.documentElement.setAttribute('data-debug', String(debug));
  }, [debug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setDebug((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <DesignSystemContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
        speed,
        setSpeed,
        debug,
        toggleDebug: () => setDebug((d) => !d),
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
