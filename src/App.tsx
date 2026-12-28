import { motion } from 'motion/react';
import { DesignSystemProvider, useDesignSystem } from './design-system/motion/MotionContext';
import { BEZIER_TOKENS, scaledBezier } from './design-system/motion/tokens';
import { Badge, Card } from './components/Primitives';
import { MotionPlayground } from './components/MotionPlayground';
import { DebugToolbar } from './components/DebugToolbar';
import { PROFILE, TOKEN_LAYERS } from './content/profile';
import './App.css';

function PortfolioFoundation() {
  const { speed } = useDesignSystem();

  return (
    <div className="ds-shell">
      <header className="ds-nav">
        <a href="#top" className="ds-brand">
          ryanwzy.
        </a>
        <nav className="ds-nav-links">
          <a href="#motion">Motion System</a>
          <a href="#tokens">3-Layer Tokens</a>
          <a href="#work">Selected Work</a>
          <a href={`mailto:${PROFILE.email}`}>Contact</a>
        </nav>
      </header>

      <main id="top">
        <motion.section
          className="ds-hero"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
        >
          <Badge>{PROFILE.role}</Badge>
          <h1>{PROFILE.headline}</h1>
          <p>{PROFILE.subhead}</p>
        </motion.section>

        <div id="motion">
          <MotionPlayground />
        </div>

        <section id="tokens" className="ds-section">
          <div className="ds-section-header">
            <Badge>Architecture</Badge>
            <h2>3-Layer Design System Foundation</h2>
            <p className="ds-muted">
              Press <code>Cmd+Shift+D</code> to toggle non-shifting box outlines, or toggle
              Dark/Light to watch Layer 2 semantic pointers reskin every component automatically.
            </p>
          </div>
          <div className="ds-grid-3">
            {TOKEN_LAYERS.map((item) => (
              <Card key={item.layer}>
                <strong>{item.layer}</strong>
                <p className="ds-muted" style={{ marginTop: '6px' }}>
                  {item.description}
                </p>
                <div className="ds-token-list">
                  {item.examples.map((ex) => (
                    <span key={ex} className="ds-token-chip">
                      {ex}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section id="work" className="ds-section">
          <div className="ds-section-header">
            <Badge>Next Up · Case Studies</Badge>
            <h2>Selected Work Queue</h2>
            <p className="ds-muted">
              Ready to hydrate from <code>/Users/ryan.ziyuan.wang/ryanwzy_assets/</code> with
              interactive components &amp; WebM/MP4 motion assets.
            </p>
          </div>
          <div className="ds-grid-2">
            {PROFILE.featuredProjects.map((proj) => (
              <Card key={proj.slug}>
                <div className="ds-project-meta">
                  <span>{proj.category}</span>
                  <span>{proj.year}</span>
                </div>
                <h3 className="ds-project-title">{proj.title}</h3>
                <p className="ds-muted">{proj.summary}</p>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <DebugToolbar />
    </div>
  );
}

export default function App() {
  return (
    <DesignSystemProvider>
      <PortfolioFoundation />
    </DesignSystemProvider>
  );
}
