import { motion } from 'motion/react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { BEZIER_TOKENS, scaledBezier } from '../design-system/motion/tokens';
import { EXPLORATION_PILLARS, getSiteProfile } from '../content/profile';
import { THINKING_BY_LANG } from '../content/thinking';
import { CASE_PREVIEWS } from '../content/cases';
import { Badge, Button, Card, Divider, Tag } from '../design-system/primitives/Primitives';
import './HomePage.css';

interface FeaturedWorkCard {
  id: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  poster: string;
  video?: string;
  statusBadge?: string;
  onOpen: () => void;
}

const HOME_COPY = {
  en: {
    exploreWork: 'Explore Work',
    exploreIdeas: 'Explore Ideas',
    aboutMe: 'About Me',
    selectedEyebrow: '02 · Selected Work',
    selectedTitle: 'Representative Projects',
    selectedAll: 'Full Work Index →',
    exploreEyebrow: '03 · What I Explore',
    exploreTitle: 'Where Design Meets Technology',
    thinkingEyebrow: '04 · Thinking',
    thinkingTitle: 'Writing, Notes & Ongoing Logs',
    thinkingAll: 'Open Thinking & Archive →',
    playgroundEyebrow: '05 · Playground',
    playgroundTitle: 'Interactive Experiments & Design Lab',
    playgroundAll: 'Enter Playground →',
    exp1Badge: 'Interactive Geometry',
    exp1Title: 'ChamferRig Web Sandbox',
    exp1Desc: 'Drag parametric chamfer & circular vertex-fillet sliders ported from my After Effects rigging script.',
    exp2Badge: 'Design System Lab',
    exp2Title: 'Designing the System Behind the Experience',
    exp2Desc: '3-layer token architecture, 9 themes (including Mono), 3 material axes, and 144 automated WCAG AA checks.',
    exp2Action: 'Open Design Lab →',
    contactEyebrow: '06 · About & Contact',
    contactTitle: 'Let’s connect.',
    contactAbout: 'Read About & CV →',
    featured: {
      firefly: {
        title: 'firefly / NIO App',
        year: '2025',
        category: 'Product & Experience',
        summary: 'Multi-stage product motion, Lumo emotional interactions, car-control feedback states, and 3D vehicle visual presentation.',
      },
      tiktok: {
        title: 'TikTok Overseas Operations',
        year: '2023–2024',
        category: 'Motion & Visual Systems',
        summary: 'Brand identity motion, campaign films, interactive product prototypes, and modular internal video template systems.',
      },
      formatto: {
        title: 'Formatto',
        year: '2026',
        category: 'Independent Software · macOS',
        summary: 'A small native macOS utility for converting, cropping, and reviewing animated media frame-by-frame.',
        status: 'In Development',
      },
      tools: {
        title: 'Creative Tools & Workflow Experiments',
        year: '2026',
        category: 'After Effects Plugins & Scripts',
        summary: 'Five self-built native C++ plugins and parametric rigging scripts designed to reshape my own motion workflow.',
      },
    },
  },
  zh: {
    exploreWork: '浏览作品',
    exploreIdeas: '阅读思考',
    aboutMe: '关于我',
    selectedEyebrow: '02 · 精选作品',
    selectedTitle: '代表项目',
    selectedAll: '查看全部作品 →',
    exploreEyebrow: '03 · 探索方向',
    exploreTitle: '在设计与技术的交界处',
    thinkingEyebrow: '04 · 思考与记录',
    thinkingTitle: '写作、随记与实验日志',
    thinkingAll: '进入 Thinking 与档案 →',
    playgroundEyebrow: '05 · 实验空间',
    playgroundTitle: '交互实验与个人设计实验室',
    playgroundAll: '进入 Playground →',
    exp1Badge: '实时几何实验',
    exp1Title: 'ChamferRig Web 参数沙盒',
    exp1Desc: '把自研 After Effects 倒角绑定脚本的数学模型搬到浏览器里实时交互调参。',
    exp2Badge: '设计系统实验室',
    exp2Title: 'Designing the System Behind the Experience',
    exp2Desc: '三层语义 Token、9 套主题（含纯黑白 Mono）、3 种材质轴与 144 组自动化对比度校验。',
    exp2Action: '打开设计实验室 →',
    contactEyebrow: '06 · 关于与联系',
    contactTitle: '保持联系',
    contactAbout: '查看完整关于与简历 →',
    featured: {
      firefly: {
        title: 'firefly 萤火虫 · 蔚来 App',
        year: '2025',
        category: '产品体验与动效',
        summary: '围绕多阶段用户旅程的 Lumo 情感化交互、车控状态反馈与 3D 车型视觉表现。',
      },
      tiktok: {
        title: 'TikTok 海外运营',
        year: '2023–2024',
        category: '动态与视觉系统',
        summary: '覆盖品牌包装、营销宣发、产品交互原型与内部模块化视频模板的国际化动态实践。',
      },
      formatto: {
        title: 'Formatto',
        year: '2026',
        category: '独立软件 · macOS',
        summary: '一款面向动效与产品创作者的原生 macOS 媒体转换、裁切与逐帧审片工具。',
        status: '开发中',
      },
      tools: {
        title: 'Creative Tools · 自研创作工具集',
        year: '2026',
        category: 'AE 原生插件与脚本',
        summary: '包含 GlassFX、GridWarp、Cosmic、ChamferGrid 与 ChamferRig 五款重塑工作流的自研工具。',
      },
    },
  },
} as const;

export function HomePage() {
  const { speed, lang, setView, setActiveCaseId } = useDesignSystem();
  const profile = getSiteProfile(lang);
  const copy = HOME_COPY[lang];
  const pillars = EXPLORATION_PILLARS[lang];
  const thinking = THINKING_BY_LANG[lang];

  const openWorkCase = (caseId: string) => {
    setActiveCaseId(caseId);
    setView('work');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredCards: FeaturedWorkCard[] = [
    {
      id: 'firefly',
      title: copy.featured.firefly.title,
      year: copy.featured.firefly.year,
      category: copy.featured.firefly.category,
      summary: copy.featured.firefly.summary,
      poster: CASE_PREVIEWS.firefly.poster,
      video: CASE_PREVIEWS.firefly.video,
      onOpen: () => openWorkCase('firefly'),
    },
    {
      id: 'tiktok',
      title: copy.featured.tiktok.title,
      year: copy.featured.tiktok.year,
      category: copy.featured.tiktok.category,
      summary: copy.featured.tiktok.summary,
      poster: CASE_PREVIEWS.tiktok.poster,
      video: CASE_PREVIEWS.tiktok.video,
      onOpen: () => openWorkCase('tiktok'),
    },
    {
      id: 'formatto',
      title: copy.featured.formatto.title,
      year: copy.featured.formatto.year,
      category: copy.featured.formatto.category,
      summary: copy.featured.formatto.summary,
      poster: CASE_PREVIEWS.formatto.poster,
      video: CASE_PREVIEWS.formatto.video,
      statusBadge: copy.featured.formatto.status,
      onOpen: () => openWorkCase('formatto'),
    },
    {
      id: 'creative-tools',
      title: copy.featured.tools.title,
      year: copy.featured.tools.year,
      category: copy.featured.tools.category,
      summary: copy.featured.tools.summary,
      poster: CASE_PREVIEWS.chamferrig.poster,
      video: CASE_PREVIEWS.chamferrig.video,
      onOpen: () => {
        setActiveCaseId(null);
        setView('playground');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
  ];

  return (
    <div className="home-stack">
      {/* 01 — HERO */}
      <motion.section
        className="home-hero"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
      >
        <div className="home-hero-meta">
          <span className="home-hero-name">{profile.name}</span>
          <Badge emphasis="accent">{profile.role}</Badge>
        </div>
        <h1 className="home-hero-headline">{profile.headline}</h1>
        <p className="home-hero-lead">{profile.subhead}</p>
        <p className="home-hero-secondary">{profile.secondary}</p>
        <div className="home-hero-actions">
          <Button
            variant="primary"
            onClick={() => {
              setActiveCaseId(null);
              setView('work');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {copy.exploreWork}
          </Button>
          <Button
            variant="subtle"
            onClick={() => {
              setView('thinking');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {copy.exploreIdeas}
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setView('about');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {copy.aboutMe}
          </Button>
        </div>
      </motion.section>

      <Divider />

      {/* 02 — SELECTED WORK */}
      <section className="home-band" aria-labelledby="home-selected-title">
        <div className="home-band-head">
          <div>
            <span className="home-eyebrow">{copy.selectedEyebrow}</span>
            <h2 id="home-selected-title">{copy.selectedTitle}</h2>
          </div>
          <Button
            variant="ghost"
            onClick={() => {
              setActiveCaseId(null);
              setView('work');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {copy.selectedAll}
          </Button>
        </div>

        <div className="home-selected-grid">
          {featuredCards.map((item) => (
            <article
              key={item.id}
              className="ds-project-tile is-clickable home-feature-card"
              onClick={item.onOpen}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  item.onOpen();
                }
              }}
            >
              <div className="home-feature-cover">
                <div className="ds-tile-cover-zoom">
                  <img
                    src={item.poster}
                    alt={item.title}
                    className="ds-tile-cover-poster"
                    loading="lazy"
                  />
                </div>
                {item.statusBadge && (
                  <span className="home-feature-status">
                    <Badge emphasis="info">{item.statusBadge}</Badge>
                  </span>
                )}
              </div>
              <div className="home-feature-body">
                <div className="ds-tile-head">
                  <h3 className="home-feature-title">{item.title}</h3>
                  <span className="ds-tile-year-arrow">
                    <span className="ds-num">{item.year}</span>
                    <span className="ds-tile-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                </div>
                <span className="ds-tile-category">{item.category}</span>
                <p className="ds-muted home-feature-summary">{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Divider />

      {/* 03 — WHAT I EXPLORE */}
      <section className="home-band" aria-labelledby="home-explore-title">
        <div className="home-band-head">
          <div>
            <span className="home-eyebrow">{copy.exploreEyebrow}</span>
            <h2 id="home-explore-title">{copy.exploreTitle}</h2>
          </div>
        </div>
        <div className="home-explore-grid">
          {pillars.map((p) => (
            <div key={p.index} className="home-explore-item">
              <span className="home-explore-idx ds-num">{p.index}</span>
              <h3>{p.title}</h3>
              <p className="ds-muted">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* 04 — THINKING */}
      <section className="home-band" aria-labelledby="home-thinking-title">
        <div className="home-band-head">
          <div>
            <span className="home-eyebrow">{copy.thinkingEyebrow}</span>
            <h2 id="home-thinking-title">{copy.thinkingTitle}</h2>
          </div>
          <Button
            variant="ghost"
            onClick={() => {
              setView('thinking');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {copy.thinkingAll}
          </Button>
        </div>
        <div className="home-thinking-list">
          {thinking.essays.slice(0, 3).map((essay) => (
            <button
              key={essay.id}
              type="button"
              className="home-thinking-row"
              onClick={() => {
                setView('thinking');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span className="home-thinking-idx ds-num">{essay.index}</span>
              <span className="home-thinking-main">
                <strong>{essay.title}</strong>
                <span className="ds-muted">{essay.topic}</span>
              </span>
              <Tag tone="subtle">{thinking.statusLabels[essay.status]}</Tag>
            </button>
          ))}
        </div>
      </section>

      <Divider />

      {/* 05 — PLAYGROUND / EXPERIMENTS */}
      <section className="home-band" aria-labelledby="home-playground-title">
        <div className="home-band-head">
          <div>
            <span className="home-eyebrow">{copy.playgroundEyebrow}</span>
            <h2 id="home-playground-title">{copy.playgroundTitle}</h2>
          </div>
          <Button
            variant="ghost"
            onClick={() => {
              setView('playground');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {copy.playgroundAll}
          </Button>
        </div>
        <div className="home-playground-grid">
          <Card
            className="home-play-card"
            onClick={() => {
              setView('playground');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <Badge>{copy.exp1Badge}</Badge>
            <h3>{copy.exp1Title}</h3>
            <p className="ds-muted">{copy.exp1Desc}</p>
          </Card>
          <Card
            className="home-play-card"
            onClick={() => {
              setView('studio');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <Badge emphasis="accent">{copy.exp2Badge}</Badge>
            <h3>{copy.exp2Title}</h3>
            <p className="ds-muted">{copy.exp2Desc}</p>
            <span className="home-play-cta">{copy.exp2Action}</span>
          </Card>
        </div>
      </section>

      <Divider />

      {/* 06 — ABOUT / CONTACT */}
      <section className="home-band home-contact" aria-labelledby="home-contact-title">
        <div className="home-contact-copy">
          <span className="home-eyebrow">{copy.contactEyebrow}</span>
          <h2 id="home-contact-title">{copy.contactTitle}</h2>
          <p className="ds-muted">{profile.aboutParagraphs[0]}</p>
          <p className="home-contact-role">{profile.currentRole} · {profile.location}</p>
        </div>
        <div className="home-contact-actions">
          <div className="home-contact-links">
            <a href={`mailto:${profile.email}`} className="home-link">
              {profile.email}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="home-link">
              LinkedIn ↗
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="home-link">
              GitHub ↗
            </a>
          </div>
          <Button
            variant="subtle"
            onClick={() => {
              setView('about');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {copy.contactAbout}
          </Button>
        </div>
      </section>
    </div>
  );
}
