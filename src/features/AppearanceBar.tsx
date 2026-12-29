import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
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

const ROW_HEIGHT = 32;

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

  const springTransition = {
    type: 'spring' as const,
    stiffness: 340 * speed,
    damping: 24,
    mass: 0.75,
  };

  return (
    <aside className="ds-debug-bar no-print" aria-label="Appearance Switcher">
      {/* Hidden SVG Gooey Metaball Filter */}
      <svg className="ds-goo-defs" aria-hidden="true">
        <defs>
          <filter id="ds-spectrum-goo" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4.5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Language Icon Button */}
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

      {/* Light / Dark Mode Icon Button */}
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
            initial={{ rotate: -40, scale: 0.7, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 40, scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.18 / speed }}
          >
            {mode === 'dark' ? <SunIcon /> : <MoonIcon />}
          </motion.span>
        </AnimatePresence>
      </button>

      <span className="ds-debug-divider" />

      {/* Single-Dot Spectrum Trigger + Gooey Metaball Drop-Up Menu */}
      <div className="ds-spectrum-dropup" ref={menuRef}>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="spectrum-menu"
              className="ds-spectrum-menu"
              role="menu"
              aria-label="Accent color spectrum"
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.22 / speed }}
            >
              {/* Layer 1: Gooey Metaball Dot Track */}
              <div className="ds-spectrum-goo-layer" aria-hidden="true">
                {THEME_IDS.map((id, idx) => {
                  const levers = THEME_REGISTRY[id].modes[mode];
                  const originOffset = (THEME_IDS.length - idx) * ROW_HEIGHT;
                  return (
                    <motion.span
                      key={id}
                      className="ds-spectrum-goo-ball"
                      style={{
                        top: idx * ROW_HEIGHT + 9,
                        backgroundColor: levers.accent,
                      }}
                      initial={{ y: originOffset, scale: 0.55 }}
                      animate={{ y: 0, scale: id === theme ? 1.15 : 1 }}
                      exit={{ y: originOffset, scale: 0.45 }}
                      transition={{
                        ...springTransition,
                        delay: (THEME_IDS.length - 1 - idx) * (0.022 / speed),
                      }}
                    />
                  );
                })}
                {/* Anchor droplet at bottom edge so emerging balls stretch & separate organically */}
                <motion.span
                  className="ds-spectrum-goo-anchor"
                  style={{ backgroundColor: activeLevers.accent }}
                  initial={{ scale: 1.25, opacity: 1 }}
                  animate={{ scale: 0.4, opacity: 0 }}
                  exit={{ scale: 1.15, opacity: 1 }}
                  transition={{ duration: 0.26 / speed }}
                />
              </div>

              {/* Layer 2: Crisp Interactive Rows & Labels */}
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
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 6 }}
                      transition={{
                        duration: 0.18 / speed,
                        delay: (THEME_IDS.length - 1 - idx) * (0.02 / speed),
                      }}
                      onClick={() => {
                        setTheme(id);
                        setMenuOpen(false);
                      }}
                    >
                      <span className="ds-spectrum-row-label">{def.name}</span>
                      <span
                        className="ds-spectrum-row-ring"
                        data-active={isSelected || undefined}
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
          <motion.span
            className="ds-spectrum-trigger-dot"
            style={{ backgroundColor: activeLevers.accent }}
            animate={{ scale: menuOpen ? 0.86 : 1 }}
            transition={springTransition}
          />
        </button>
      </div>
    </aside>
  );
}
