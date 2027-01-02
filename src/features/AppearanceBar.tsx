import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { BEZIER_TOKENS, scaledBezier } from '../design-system/motion/tokens';
import { getContrastRatio, THEME_IDS, THEME_REGISTRY } from '../design-system/themes/registry';
import { STYLE_IDS, STYLE_REGISTRY, type StyleId } from '../design-system/themes/styles';

function StyleGlyph({ id }: { id: StyleId }) {
  if (id === 'tactile') {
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
        <path d="M12 3l9 5-9 5-9-5 9-5z" />
        <path d="M3 13l9 5 9-5" />
        <path d="M3 17l9 5 9-5" />
      </svg>
    );
  }
  if (id === 'chamfer') {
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
        <polygon points="8 3 16 3 21 8 21 16 16 21 8 21 3 16 3 8 8 3" />
      </svg>
    );
  }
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
      <rect x="4" y="4" width="16" height="16" rx="3" />
    </svg>
  );
}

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
  const { mode, toggleMode, theme, setTheme, style, setStyle, lang, toggleLang, speed } =
    useDesignSystem();
  const [openMenu, setOpenMenu] = useState<'none' | 'style' | 'spectrum'>('none');
  const styleMenuRef = useRef<HTMLDivElement | null>(null);
  const spectrumMenuRef = useRef<HTMLDivElement | null>(null);

  const activeLevers = THEME_REGISTRY[theme].modes[mode];
  const activeStyle = STYLE_REGISTRY[style];

  useEffect(() => {
    if (openMenu === 'none') return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      const inStyle = styleMenuRef.current?.contains(target);
      const inSpectrum = spectrumMenuRef.current?.contains(target);
      if (!inStyle && !inSpectrum) {
        setOpenMenu('none');
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu('none');
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openMenu]);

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

      <div className="ds-spectrum-dropup" ref={styleMenuRef}>
        <AnimatePresence>
          {openMenu === 'style' && (
            <motion.div
              key="style-menu"
              className="ds-spectrum-menu"
              role="menu"
              aria-label="Material style"
              initial={{ opacity: 0, y: 8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.95 }}
              transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
            >
              <div className="ds-spectrum-rows">
                {STYLE_IDS.map((id, idx) => {
                  const def = STYLE_REGISTRY[id];
                  const isSelected = id === style;
                  return (
                    <motion.button
                      key={id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isSelected}
                      data-active={isSelected || undefined}
                      className="ds-spectrum-row"
                      title={lang === 'zh' ? def.taglineZh : def.tagline}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        ...scaledBezier(BEZIER_TOKENS.snappy, speed),
                        delay: (STYLE_IDS.length - 1 - idx) * (0.018 / speed),
                      }}
                      onClick={() => {
                        setStyle(id);
                        setOpenMenu('none');
                      }}
                    >
                      <span className="ds-spectrum-row-label">
                        {lang === 'zh' ? def.labelZh : def.name}
                      </span>
                      <span className="ds-style-row-glyph" aria-hidden="true">
                        <StyleGlyph id={id} />
                      </span>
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
          data-open={openMenu === 'style' || undefined}
          onClick={() => setOpenMenu((m) => (m === 'style' ? 'none' : 'style'))}
          aria-haspopup="menu"
          aria-expanded={openMenu === 'style'}
          aria-label={`Material style: ${activeStyle.name}`}
          title={`Style: ${lang === 'zh' ? activeStyle.labelZh : activeStyle.name}`}
        >
          <StyleGlyph id={style} />
        </button>
      </div>

      <span className="ds-debug-divider" />

      <div className="ds-spectrum-dropup" ref={spectrumMenuRef}>
        <AnimatePresence>
          {openMenu === 'spectrum' && (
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
                        setOpenMenu('none');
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
          data-open={openMenu === 'spectrum' || undefined}
          onClick={() => setOpenMenu((m) => (m === 'spectrum' ? 'none' : 'spectrum'))}
          aria-haspopup="menu"
          aria-expanded={openMenu === 'spectrum'}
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
