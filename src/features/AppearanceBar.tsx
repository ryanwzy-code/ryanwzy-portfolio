import { useDesignSystem } from '../design-system/motion/MotionContext';
import { getContrastRatio, THEME_IDS, THEME_REGISTRY } from '../design-system/themes/registry';
import { Button } from '../design-system/primitives/Primitives';

export function AppearanceBar() {
  const { mode, toggleMode, theme, setTheme, lang, toggleLang } = useDesignSystem();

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

      <div className="ds-spectrum-dots" role="radiogroup" aria-label="Accent color spectrum">
        {THEME_IDS.map((id) => {
          const levers = THEME_REGISTRY[id].modes[mode];
          const ratio = getContrastRatio(levers.accentText, levers.accent).toFixed(1);
          const isSelected = id === theme;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`${THEME_REGISTRY[id].name} (${levers.accent}, WCAG ${ratio}:1)`}
              title={`${levers.accent} · WCAG ${ratio}:1`}
              data-active={isSelected || undefined}
              className="ds-spectrum-dot"
              style={{ backgroundColor: levers.accent }}
              onClick={() => setTheme(id)}
            />
          );
        })}
      </div>
    </aside>
  );
}
