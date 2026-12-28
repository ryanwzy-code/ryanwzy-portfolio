import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BEZIER_TOKENS,
  SPRING_TOKENS,
  createPairedViewVariants,
  scaledBezier,
  scaledSpring,
} from '../design-system/motion/tokens';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { Badge, Button, Card } from './Primitives';

type TokenKey = 'snappy' | 'breath' | 'exit' | 'tactile' | 'gentle' | 'playful';

const ALL_KEYS: TokenKey[] = ['snappy', 'breath', 'exit', 'tactile', 'gentle', 'playful'];

export function MotionPlayground() {
  const { speed } = useDesignSystem();
  const [selected, setSelected] = useState<TokenKey>('playful');
  const [toggled, setToggled] = useState(false);
  const [activeTab, setActiveTab] = useState<'ux' | 'brand' | 'code'>('ux');

  const isBezier = selected in BEZIER_TOKENS;
  const activeBezier = isBezier ? BEZIER_TOKENS[selected as keyof typeof BEZIER_TOKENS] : null;
  const activeSpring = !isBezier ? SPRING_TOKENS[selected as keyof typeof SPRING_TOKENS] : null;

  const transition = activeBezier
    ? scaledBezier(activeBezier, speed)
    : scaledSpring(activeSpring!, speed);

  const pairedVariants = createPairedViewVariants(speed);

  return (
    <section className="ds-section">
      <div className="ds-section-header">
        <div>
          <Badge>Motion-First System</Badge>
          <h2>Interactive Motion Token Playground</h2>
          <p className="ds-muted">
            Every curve is named by physical purpose. Switch speed in the bottom-right Debug Bar
            (<code>1x / 0.5x / 0.25x</code>) to inspect every frame.
          </p>
        </div>
      </div>

      <div className="ds-grid-2">
        {/* Left: Curve / Spring Tester */}
        <Card>
          <div className="ds-token-pills">
            {ALL_KEYS.map((key) => {
              const label =
                key in BEZIER_TOKENS
                  ? BEZIER_TOKENS[key as keyof typeof BEZIER_TOKENS].id
                  : SPRING_TOKENS[key as keyof typeof SPRING_TOKENS].id;
              return (
                <Button
                  key={key}
                  variant={selected === key ? 'primary' : 'subtle'}
                  onClick={() => {
                    setSelected(key);
                    setToggled((v) => !v);
                  }}
                >
                  <code>{label}</code>
                </Button>
              );
            })}
          </div>

          <div className="ds-stage" onClick={() => setToggled((v) => !v)}>
            <motion.div
              className="ds-puck"
              animate={{
                x: toggled ? 220 : 0,
                rotate: toggled ? 90 : 0,
                borderRadius: toggled ? '50%' : '12px',
              }}
              transition={transition}
            />
            <span className="ds-stage-hint">Click stage or token to trigger ({speed}x speed)</span>
          </div>

          <div className="ds-token-meta">
            <strong>{activeBezier ? activeBezier.label : activeSpring?.label}</strong>
            <p className="ds-muted">{activeBezier ? activeBezier.purpose : activeSpring?.purpose}</p>
            <code className="ds-code-line">
              {activeBezier
                ? `cubic-bezier(${activeBezier.curve.join(', ')}) · ${Math.round(
                    (activeBezier.durationSec / speed) * 1000
                  )}ms`
                : `spring(stiffness: ${activeSpring?.stiffness}, damping: ${activeSpring?.damping}, mass: ${activeSpring?.mass})`}
            </code>
          </div>
        </Card>

        {/* Right: Paired Enter / Exit Demo */}
        <Card>
          <div className="ds-card-head">
            <strong>Paired Enter &amp; Exit Rule</strong>
            <div className="ds-tab-row">
              {(['ux', 'brand', 'code'] as const).map((tab) => (
                <Button
                  key={tab}
                  variant={activeTab === tab ? 'primary' : 'ghost'}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === 'ux' ? 'UX Motion' : tab === 'brand' ? 'Brand Motion' : 'Engineering'}
                </Button>
              ))}
            </div>
          </div>

          <div className="ds-paired-box">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                variants={pairedVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                {activeTab === 'ux' && (
                  <div>
                    <h3>NIO Firefly · Lumo UX Motion</h3>
                    <p className="ds-muted">
                      Emotional state transitions across car-buying, vehicle control, and owner
                      journey — entering with <code>bezier.breath</code> and exiting cleanly with{' '}
                      <code>bezier.exit</code>.
                    </p>
                  </div>
                )}
                {activeTab === 'brand' && (
                  <div>
                    <h3>TikTok · Ant Fortune · Flipos</h3>
                    <p className="ds-muted">
                      2D branding systems &amp; onboarding choreography built around rhythmic easing
                      and cohesive visual language.
                    </p>
                  </div>
                )}
                {activeTab === 'code' && (
                  <div>
                    <h3>Design Engineering Foundation</h3>
                    <p className="ds-muted">
                      3-layer semantic CSS tokens, automated token linting, and live motion slow-mo
                      inspection built directly into the portfolio.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </Card>
      </div>
    </section>
  );
}
