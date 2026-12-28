import { useDesignSystem } from '../design-system/motion/MotionContext';
import type { MotionSpeed } from '../design-system/motion/tokens';
import { Button } from './Primitives';

const SPEEDS: MotionSpeed[] = [1, 0.5, 0.25];

export function DebugToolbar() {
  const { theme, toggleTheme, speed, setSpeed, debug, toggleDebug } = useDesignSystem();

  return (
    <aside className="ds-debug-bar" aria-label="Design Engineer Debug Toolbar">
      <div className="ds-debug-group">
        <span className="ds-debug-label">Speed</span>
        {SPEEDS.map((s) => (
          <Button
            key={s}
            variant={speed === s ? 'primary' : 'ghost'}
            onClick={() => setSpeed(s)}
          >
            {s}x
          </Button>
        ))}
      </div>

      <span className="ds-debug-divider" />

      <Button variant="ghost" onClick={toggleTheme} title="Toggle Light / Dark theme">
        {theme === 'dark' ? 'Light' : 'Dark'}
      </Button>

      <Button
        variant={debug ? 'primary' : 'ghost'}
        onClick={toggleDebug}
        title="Toggle Layout Debug Outlines (Cmd+Shift+D)"
      >
        Debug {debug ? 'ON' : 'OFF'}
      </Button>
    </aside>
  );
}
