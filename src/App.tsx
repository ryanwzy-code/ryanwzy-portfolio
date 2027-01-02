import { useEffect, useState } from 'react';
import { ArrowLeft, AtSign, Check, Mail } from 'lucide-react';
import {
  DesignSystemProvider,
  useDesignSystem,
  type AppView,
} from './design-system/motion/MotionContext';
import { Button } from './design-system/primitives/Primitives';
import { BrandLogo, ThemeMotif } from './design-system/identity/Identity';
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
    work: 'WORK',
    thinking: 'THINKING',
    playground: 'PLAYGROUND',
    about: 'ABOUT',
    backToPlayground: 'Back to Playground',
    labTag: 'PLAYGROUND · SYSTEMS · DESIGNING THE SYSTEM BEHIND THE EXPERIENCE',
    copiedWechat: 'WeChat ID copied',
  },
  zh: {
    work: '作品',
    thinking: '思考',
    playground: '实验场',
    about: '关于',
    backToPlayground: '返回 Playground',
    labTag: 'PLAYGROUND · SYSTEMS · 个人设计实验室',
    copiedWechat: '已复制微信号',
  },
} as const;

const PAGE_META: Record<AppView, { title: string; description: string }> = {
  home: {
    title: 'Ryan Wang — Creative Technologist & Designer',
    description:
      'Design, motion, technology and ideas — personal digital space of Ryan Wang, Creative Technologist & Designer.',
  },
  work: {
    title: 'Work — Ryan Wang',
    description: 'Selected product experiences, motion systems, brand work, and creative technology.',
  },
  thinking: {
    title: 'Thinking — Ryan Wang',
    description: 'Essays, notes, working logs, and personal collections on design, technology, and life.',
  },
  playground: {
    title: 'Playground — Ryan Wang',
    description: 'Interactive experiments, independent creative tools, and design systems.',
  },
  about: {
    title: 'About — Ryan Wang',
    description: 'Background, career experience, capabilities, and printable bilingual resume.',
  },
  studio: {
    title: 'Design System Lab — Ryan Wang',
    description: 'Three-layer token architecture, 9 color themes, 3 material styles, and visual comparison matrix.',
  },
};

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
      <span className="ds-social-trigger" aria-hidden="true" title="Contact & Social">
        <AtSign size={15} strokeWidth={1.6} />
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
            <BrandLogo id="github" size={16} framed={false} />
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
            <BrandLogo id="linkedin" size={16} framed={false} />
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
            <BrandLogo id="instagram" size={16} framed={false} />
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
            {copied ? (
              <Check size={14} strokeWidth={1.8} />
            ) : (
              <span className="ds-social-mono">WX</span>
            )}
          </button>
        )}

        {email && (
          <a
            href={`mailto:${email}`}
            className="ds-social-icon-btn"
            aria-label={`Email: ${email}`}
            title={email}
          >
            <Mail size={15} strokeWidth={1.6} />
          </a>
        )}
      </div>

      {copied && (
        <span className="ds-social-toast" role="status">
          {copiedLabel}: {wechat}
        </span>
      )}
    </div>
  );
}

function SiteFooter() {
  const { lang, theme } = useDesignSystem();
  const profile = getSiteProfile(lang);
  const year = new Date().getFullYear();

  return (
    <footer className="ds-site-footer no-print">
      <div className="ds-footer-left">
        <span className="ds-footer-brand">
          <ThemeMotif theme={theme} size={12} />
          <strong>{profile.name}</strong>
        </span>
        <span className="ds-footer-role">{profile.role}</span>
      </div>
      <div className="ds-footer-right">
        <nav className="ds-footer-links" aria-label="External links">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </nav>
        <span className="ds-footer-copy ds-num">© {year}</span>
      </div>
    </footer>
  );
}

function AppShell() {
  const { view, setView, setActiveCaseId, lang, theme } = useDesignSystem();
  const profile = getSiteProfile(lang);
  const nav = NAV_COPY[lang];

  useEffect(() => {
    const meta = PAGE_META[view];
    document.title = meta.title;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
  }, [view, lang]);

  const navigate = (next: AppView) => {
    setActiveCaseId(null);
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="ds-app-shell">
      <header className="ds-header no-print">
        <a
          href="#top"
          className="ds-brand"
          aria-current={view === 'home' ? 'page' : undefined}
          onClick={(e) => {
            e.preventDefault();
            navigate('home');
          }}
        >
          <ThemeMotif theme={theme} size={13} />
          <span>ryanwzy.</span>
        </a>

        <nav className="ds-nav" aria-label="Primary">
          <button
            type="button"
            className="ds-nav-btn"
            data-active={view === 'work' || undefined}
            aria-current={view === 'work' ? 'page' : undefined}
            onClick={() => navigate('work')}
          >
            {nav.work}
          </button>
          <button
            type="button"
            className="ds-nav-btn"
            data-active={view === 'thinking' || undefined}
            aria-current={view === 'thinking' ? 'page' : undefined}
            onClick={() => navigate('thinking')}
          >
            {nav.thinking}
          </button>
          <button
            type="button"
            className="ds-nav-btn"
            data-active={view === 'playground' || view === 'studio' || undefined}
            aria-current={view === 'playground' || view === 'studio' ? 'page' : undefined}
            onClick={() => navigate('playground')}
          >
            {nav.playground}
          </button>
          <button
            type="button"
            className="ds-nav-btn"
            data-active={view === 'about' || undefined}
            aria-current={view === 'about' ? 'page' : undefined}
            onClick={() => navigate('about')}
          >
            {nav.about}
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

      <main className="ds-main">
        {view === 'home' && <HomePage />}
        {view === 'work' && <PortfolioCatalog />}
        {view === 'thinking' && <ThinkingPage />}
        {view === 'playground' && <PlaygroundPage />}
        {view === 'about' && <AboutPage />}
        {view === 'studio' && (
          <div className="ds-studio-wrapper">
            <div className="ds-studio-return-bar no-print">
              <Button variant="ghost" onClick={() => navigate('playground')}>
                <ArrowLeft size={14} strokeWidth={1.6} />
                {nav.backToPlayground}
              </Button>
              <span className="ds-studio-return-label">{nav.labTag}</span>
            </div>
            <StudioWorkbench />
          </div>
        )}
      </main>

      {view !== 'studio' && <SiteFooter />}

      <AppearanceBar />
    </div>
  );
}

export default function App() {
  return (
    <DesignSystemProvider>
      <AppShell />
    </DesignSystemProvider>
  );
}
