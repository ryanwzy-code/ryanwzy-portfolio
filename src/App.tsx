import { useState } from 'react';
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
    copiedWechat: 'WeChat ID copied',
  },
  zh: {
    work: '作品',
    system: '系统',
    cv: '简历',
    copiedWechat: '已复制微信号',
  },
} as const;

function SocialDock({
  instagram,
  linkedin,
  wechat,
  email,
  copiedLabel,
}: {
  instagram: string;
  linkedin: string;
  wechat: string;
  email: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const copyWechat = () => {
    if (!wechat) return;
    navigator.clipboard?.writeText(wechat).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="ds-social-dock" aria-label="Social links">
      <span className="ds-social-trigger" aria-hidden="true" title="Social">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
        </svg>
      </span>

      <div className="ds-social-icons">
        {instagram && (
          <a
            href={instagram}
            target="_blank"
            rel="noreferrer"
            className="ds-social-icon-btn"
            aria-label="Instagram"
            title="Instagram"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        )}

        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="ds-social-icon-btn"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
        )}

        {wechat && (
          <button
            type="button"
            className="ds-social-icon-btn"
            onClick={copyWechat}
            aria-label={`WeChat: ${wechat}`}
            title={copied ? `${copiedLabel}: ${wechat}` : `WeChat: ${wechat}`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9.5 4C5.36 4 2 6.69 2 10c0 1.89 1.09 3.57 2.8 4.68L4 17.5l3.02-1.21c.78.2 1.61.31 2.48.31.34 0 .67-.02 1-.05" />
              <path d="M15.5 9.5c-3.59 0-6.5 2.35-6.5 5.25S11.91 20 15.5 20c.74 0 1.45-.1 2.11-.29L20.5 21l-.74-2.34C21.14 17.72 22 16.32 22 14.75c0-2.9-2.91-5.25-6.5-5.25z" />
              <circle cx="13.5" cy="14.2" r="0.7" fill="currentColor" stroke="none" />
              <circle cx="17.5" cy="14.2" r="0.7" fill="currentColor" stroke="none" />
            </svg>
          </button>
        )}

        {email && (
          <a
            href={`mailto:${email}`}
            className="ds-social-icon-btn"
            aria-label="Email"
            title={email}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
          </a>
        )}
      </div>

      {copied && <span className="ds-social-toast">{copiedLabel}</span>}
    </div>
  );
}

function PortfolioFoundation() {
  const { speed, view, setView, setActiveCaseId, lang } = useDesignSystem();
  const profile = getSiteProfile(lang);
  const nav = NAV_COPY[lang];

  const goHome = () => {
    setActiveCaseId(null);
    setView('portfolio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`ds-shell ${view === 'studio' ? 'ds-shell-studio' : ''}`}>
      <header className="ds-nav no-print">
        <a
          href="#top"
          className="ds-brand"
          onClick={(e) => {
            e.preventDefault();
            goHome();
          }}
        >
          <span>ryanwzy.</span>
        </a>

        <nav className="ds-nav-links" aria-label="Primary navigation">
          <button
            type="button"
            className="ds-nav-item"
            data-active={view === 'portfolio' || undefined}
            onClick={goHome}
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

          <SocialDock
            instagram={profile.instagram}
            linkedin={profile.linkedin}
            wechat={profile.wechat}
            email={profile.email}
            copiedLabel={nav.copiedWechat}
          />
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
