import { useEffect, useRef, useState } from 'react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { THEME_IDS, THEME_REGISTRY } from '../design-system/themes/registry';
import { Button } from '../design-system/primitives/Primitives';

export function AppearanceBar() {
  const { mode, toggleMode, theme, setTheme, lang, toggleLang } = useDesignSystem();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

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
      <Button variant="ghost" onClick={toggleLang} title="Switch Language (EN / CN)">
        {lang === 'en' ? 'CN' : 'EN'}
      </Button>

      <span className="ds-debug-divider" />

      <Button variant="ghost" onClick={toggleMode} title="Toggle Light / Dark mode">
        {mode === 'dark' ? 'Light' : 'Dark'}
      </Button>

      <span className="ds-debug-divider" />

      <div className="ds-dropup" ref={menuRef}>
        {menuOpen && (
          <div className="ds-dropup-menu" role="menu" aria-label="Select Theme">
            {THEME_IDS.map((id) => {
              const def = THEME_REGISTRY[id];
              const isSelected = id === theme;
              return (
                <button
                  key={id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  data-active={isSelected || undefined}
                  className="ds-dropup-item"
                  onClick={() => {
                    setTheme(id);
                    setMenuOpen(false);
                  }}
                >
                  <span>{def.name}</span>
                  {isSelected && <span className="ds-dropup-dot" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        )}

        <Button
          variant={menuOpen ? 'primary' : 'ghost'}
          onClick={() => setMenuOpen((o) => !o)}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          title="Switch brand theme"
        >
          {THEME_REGISTRY[theme].name} ▴
        </Button>
      </div>
    </aside>
  );
}
