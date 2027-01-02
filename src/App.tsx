import { useState } from 'react';
import { DesignSystemProvider, useDesignSystem } from './design-system/motion/MotionContext';
import { Button } from './design-system/primitives/Primitives';
import { HomePage } from './features/HomePage';
import { PortfolioCatalog } from './features/PortfolioCatalog';
import { ThinkingPage } from './features/ThinkingPage';
import { PlaygroundPage } from './features/PlaygroundPage';
import { AboutPage } from './features/AboutPage';
import { AppearanceBar } from './features/AppearanceBar';
import { StudioWorkbench } from './studio/StudioWorkbench';
import { getSiteProfile } from './content/profile';
import './App.css';

const NAV_COPY = {
  en: {
    work: 'Work',
    thinking: 'Thinking',
    playground: 'Playground',
    about: 'About',
    backToPlayground: '← Back to Playground',
    labTag: 'Playground · Designing the System Behind the Experience',
    copiedWechat: 'WeChat ID copied',
  },
  zh: {
    work: '作品',
    thinking: '思考',
    playground: '实验场',
    about: '关于',
    backToPlayground: '← 返回 Playground',
    labTag: 'Playground · Designing the System Behind the Experience',
    copiedWechat: '已复制微信号',
  },
} as const;

function SocialDock({
  github,
  instagram,
  linkedin,
  wechat,
  email,
  copiedLabel,
}: {
  github: string;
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
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="ds-social-icon-btn"
            aria-label="GitHub"
            title="GitHub"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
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
  const { view, setView, setActiveCaseId, lang } = useDesignSystem();
  const profile = getSiteProfile(lang);
  const nav = NAV_COPY[lang];

  const navigate = (next: 'home' | 'work' | 'thinking' | 'playground' | 'about') => {
    setActiveCaseId(null);
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isPlaygroundActive = view === 'playground' || view === 'studio';

  return (
    <div className={`ds-shell ${view === 'studio' ? 'ds-shell-studio' : ''}`}>
      <header className="ds-nav no-print">
        <a
          href="#top"
          className="ds-brand"
          onClick={(e) => {
            e.preventDefault();
            navigate('home');
          }}
        >
          <span>ryanwzy.</span>
        </a>

        <nav className="ds-nav-links" aria-label="Primary navigation">
          <button
            type="button"
            className="ds-nav-item"
            data-active={view === 'work' || undefined}
            onClick={() => navigate('work')}
          >
            {view === 'work' && <span className="ds-nav-dot" aria-hidden="true" />}
            <span>{nav.work}</span>
          </button>

          <button
            type="button"
            className="ds-nav-item"
            data-active={view === 'thinking' || undefined}
            onClick={() => navigate('thinking')}
          >
            {view === 'thinking' && <span className="ds-nav-dot" aria-hidden="true" />}
            <span>{nav.thinking}</span>
          </button>

          <button
            type="button"
            className="ds-nav-item"
            data-active={isPlaygroundActive || undefined}
            onClick={() => navigate('playground')}
          >
            {isPlaygroundActive && <span className="ds-nav-dot" aria-hidden="true" />}
            <span>{nav.playground}</span>
          </button>

          <button
            type="button"
            className="ds-nav-item"
            data-active={view === 'about' || undefined}
            onClick={() => navigate('about')}
          >
            {view === 'about' && <span className="ds-nav-dot" aria-hidden="true" />}
            <span>{nav.about}</span>
          </button>

          <span className="ds-nav-sep" aria-hidden="true" />

          <SocialDock
            github={profile.github}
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
          <div className="ds-studio-return-bar no-print">
            <Button variant="ghost" onClick={() => navigate('playground')}>
              {nav.backToPlayground}
            </Button>
            <span className="ds-muted">{nav.labTag}</span>
          </div>
          <StudioWorkbench />
        </main>
      ) : view === 'work' ? (
        <main id="work-root">
          <PortfolioCatalog />
        </main>
      ) : view === 'thinking' ? (
        <main id="thinking">
          <ThinkingPage />
        </main>
      ) : view === 'playground' ? (
        <main id="playground">
          <PlaygroundPage />
        </main>
      ) : view === 'about' ? (
        <main id="about">
          <AboutPage />
        </main>
      ) : (
        <main id="top">
          <HomePage />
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
