import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { BEZIER_TOKENS, scaledBezier } from '../design-system/motion/tokens';
import { getContrastRatio, THEME_IDS, THEME_REGISTRY } from '../design-system/themes/registry';

function TranslateIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 8l6 6" />
      <path d="M4 14l6-6 2-3" />
      <path d="M2 5h12" />
      <path d="M7 2h1" />
      <path d="M22 22l-5-10-5 10" />
      <path d="M14 18h6" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="M4.93 4.93l1.41 1.41" />
      <path d="M17.66 17.66l1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="M6.34 17.66l-1.41 1.41" />
      <path d="M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function AppearanceBar() {
  const { mode, toggleMode, theme, setTheme, lang, toggleLang, speed } = useDesignSystem();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const activeLevers = THEME_REGISTRY[theme].modes[mode];

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <aside className="ds-debug-bar no-print" aria-label="Appearance Switcher">
      <button
        type="button"
        className="ds-dock-icon-btn"
        onClick={toggleLang}
        aria-label={lang === 'en' ? 'Switch to Chinese (中文)' : 'Switch to English'}
        title={lang === 'en' ? 'Language: EN → 中文' : '语言：中文 → EN'}
      >
        <TranslateIcon />
      </button>

      <span className="ds-debug-divider" />

      <button
        type="button"
        className="ds-dock-icon-btn"
        onClick={toggleMode}
        aria-label={mode === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'}
        title={mode === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={mode}
            className="ds-dock-icon-swap"
            initial={{ rotate: -35, scale: 0.72, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 35, scale: 0.72, opacity: 0 }}
            transition={scaledBezier(BEZIER_TOKENS.snappy, speed)}
          >
            {mode === 'dark' ? <SunIcon /> : <MoonIcon />}
          </motion.span>
        </AnimatePresence>
      </button>

      <span className="ds-debug-divider" />

      <div className="ds-spectrum-dropup" ref={menuRef}>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="spectrum-menu"
              className="ds-spectrum-menu"
              role="menu"
              aria-label="Accent color spectrum"
              initial={{ opacity: 0, y: 8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.95 }}
              transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
            >
              <div className="ds-spectrum-rows">
                {THEME_IDS.map((id, idx) => {
                  const def = THEME_REGISTRY[id];
                  const levers = def.modes[mode];
                  const ratio = getContrastRatio(levers.accentText, levers.accent).toFixed(1);
                  const isSelected = id === theme;
                  return (
                    <motion.button
                      key={id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isSelected}
                      data-active={isSelected || undefined}
                      className="ds-spectrum-row"
                      title={`${def.name} (${levers.accent}) · WCAG ${ratio}:1`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        ...scaledBezier(BEZIER_TOKENS.snappy, speed),
                        delay: (THEME_IDS.length - 1 - idx) * (0.016 / speed),
                      }}
                      onClick={() => {
                        setTheme(id);
                        setMenuOpen(false);
                      }}
                    >
                      <span className="ds-spectrum-row-label">{def.name}</span>
                      <span
                        className="ds-spectrum-row-dot"
                        data-active={isSelected || undefined}
                        style={{ backgroundColor: levers.accent }}
                        aria-hidden="true"
                      />
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          className="ds-dock-icon-btn ds-spectrum-trigger"
          data-open={menuOpen || undefined}
          onClick={() => setMenuOpen((o) => !o)}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-label={`Accent color: ${THEME_REGISTRY[theme].name}`}
          title={`Accent: ${THEME_REGISTRY[theme].name} (${activeLevers.accent})`}
        >
          <span
            className="ds-spectrum-trigger-dot"
            style={{ backgroundColor: activeLevers.accent }}
          />
        </button>
      </div>
    </aside>
  );
}
