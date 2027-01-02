import { useState } from 'react';
import { motion } from 'motion/react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { BEZIER_TOKENS, scaledBezier } from '../design-system/motion/tokens';
import { EXPLORATION_PILLARS, getSiteProfile } from '../content/profile';
import { Badge, Button, Divider, Toast } from '../design-system/primitives/Primitives';
import { ResumePage } from './ResumePage';
import './AboutPage.css';

const ABOUT_COPY = {
  en: {
    eyebrow: 'About · Profile & Resume',
    title: 'Design, technology, and building ideas into working experiences.',
    whatIDoEyebrow: '02 · What I Do',
    whatIDoTitle: 'Core Practice',
    contactEyebrow: '03 · Contact',
    copyWechat: 'Copy WeChat ID',
    copiedWechat: 'WeChat ID copied',
    resumeEyebrow: '04 · Curriculum Vitae',
    resumeTitle: 'Experience, Skills & Printable Resume',
  },
  zh: {
    eyebrow: '关于 · 个人简介与履历',
    title: '在视觉表达与技术实现之间，把想法做成真实体验。',
    whatIDoEyebrow: '02 · 我做什么',
    whatIDoTitle: '核心实践方向',
    contactEyebrow: '03 · 联系方式',
    copyWechat: '复制微信号',
    copiedWechat: '已复制微信号',
    resumeEyebrow: '04 · 完整履历',
    resumeTitle: '职业经历、技能与可打印简历',
  },
} as const;

export function AboutPage() {
  const { lang, speed } = useDesignSystem();
  const profile = getSiteProfile(lang);
  const pillars = EXPLORATION_PILLARS[lang];
  const copy = ABOUT_COPY[lang];
  const [copiedWechat, setCopiedWechat] = useState(false);

  const handleCopyWechat = () => {
    navigator.clipboard?.writeText(profile.wechat).catch(() => {});
    setCopiedWechat(true);
    window.setTimeout(() => setCopiedWechat(false), 1800);
  };

  return (
    <motion.div
      className="about-page"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
    >
      {/* 1. Short Introduction (hidden on print so Print/Save PDF outputs crisp 1-page CV) */}
      <section className="about-intro no-print">
        <div className="about-intro-head">
          <Badge emphasis="accent">{copy.eyebrow}</Badge>
          <h1>{copy.title}</h1>
          <p className="about-current-role">
            {profile.currentRole} · {profile.location}
          </p>
        </div>

        <div className="about-essay">
          {profile.aboutParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </section>

      <Divider className="no-print" />

      {/* 2. What I Do */}
      <section className="about-band no-print">
        <div>
          <span className="home-eyebrow">{copy.whatIDoEyebrow}</span>
          <h2>{copy.whatIDoTitle}</h2>
        </div>
        <div className="about-pillars-grid">
          {pillars.map((p) => (
            <div key={p.index} className="about-pillar">
              <span className="about-pillar-idx ds-num">{p.index}</span>
              <h3>{p.title}</h3>
              <p className="ds-muted">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      <Divider className="no-print" />

      {/* 3. Public Contact (no personal phone exposed) */}
      <section className="about-contact no-print">
        <span className="home-eyebrow">{copy.contactEyebrow}</span>
        <div className="about-contact-row">
          <a href={`mailto:${profile.email}`} className="ds-button" data-variant="primary">
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="ds-button"
            data-variant="subtle"
          >
            LinkedIn ↗
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="ds-button"
            data-variant="subtle"
          >
            GitHub ↗
          </a>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noreferrer"
            className="ds-button"
            data-variant="subtle"
          >
            Instagram ↗
          </a>
          <Button variant="ghost" onClick={handleCopyWechat}>
            WeChat: {profile.wechat}
          </Button>
        </div>
      </section>

      <Divider className="no-print" />

      {/* 4. Experience, Education, Skills & Printable Resume */}
      <section id="resume" className="about-resume-section">
        <div className="about-resume-head no-print">
          <span className="home-eyebrow">{copy.resumeEyebrow}</span>
          <h2>{copy.resumeTitle}</h2>
        </div>
        <ResumePage />
      </section>

      <Toast
        open={copiedWechat}
        tone="success"
        message={`${copy.copiedWechat}: ${profile.wechat}`}
      />
    </motion.div>
  );
}
