import { motion } from 'motion/react';
import { DesignSystemProvider, useDesignSystem } from './design-system/motion/MotionContext';
import { BEZIER_TOKENS, scaledBezier } from './design-system/motion/tokens';
import { Badge } from './design-system/primitives/Primitives';
import { PortfolioCatalog } from './features/PortfolioCatalog';
import { ResumePage } from './features/ResumePage';
import { AppearanceBar } from './features/AppearanceBar';
import { StudioWorkbench } from './studio/StudioWorkbench';
import { getSiteProfile } from './content/profile';
import './App.css';

const NAV_COPY = {
  en: {
    work: 'Work',
    system: 'System',
    cv: 'CV',
    contact: 'Email',
  },
  zh: {
    work: '作品',
    system: '系统',
    cv: '简历',
    contact: '联系',
  },
} as const;

function PortfolioFoundation() {
  const { speed, view, setView, lang } = useDesignSystem();
  const profile = getSiteProfile(lang);
  const nav = NAV_COPY[lang];

  return (
    <div className={`ds-shell ${view === 'studio' ? 'ds-shell-studio' : ''}`}>
      <header className="ds-nav no-print">
        <a
          href="#top"
          className="ds-brand"
          onClick={(e) => {
            e.preventDefault();
            setView('portfolio');
          }}
        >
          <span>ryanwzy.</span>
        </a>

        <nav className="ds-nav-links" aria-label="Primary navigation">
          <button
            type="button"
            className="ds-nav-item"
            data-active={view === 'portfolio' || undefined}
            onClick={() => setView('portfolio')}
          >
            {view === 'portfolio' && <span className="ds-nav-dot" aria-hidden="true" />}
            <span>{nav.work}</span>
          </button>

          <button
            type="button"
            className="ds-nav-item"
            data-active={view === 'studio' || undefined}
            onClick={() => setView('studio')}
          >
            {view === 'studio' && <span className="ds-nav-dot" aria-hidden="true" />}
            <span>{nav.system}</span>
          </button>

          <button
            type="button"
            className="ds-nav-item"
            data-active={view === 'resume' || undefined}
            onClick={() => setView('resume')}
          >
            {view === 'resume' && <span className="ds-nav-dot" aria-hidden="true" />}
            <span>{nav.cv}</span>
          </button>

          <span className="ds-nav-sep" aria-hidden="true" />

          <a href={`mailto:${profile.email}`} className="ds-nav-item ds-nav-external">
            <span>{nav.contact}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      {view === 'studio' ? (
        <main id="studio">
          <StudioWorkbench />
        </main>
      ) : view === 'resume' ? (
        <main id="resume">
          <ResumePage />
        </main>
      ) : (
        <main id="top">
          <motion.section
            className="ds-hero"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
          >
            <Badge emphasis="accent">{profile.role}</Badge>
            <h1>{profile.headline}</h1>
            <p>{profile.subhead}</p>
          </motion.section>

          <PortfolioCatalog />
        </main>
      )}

      <AppearanceBar />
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
