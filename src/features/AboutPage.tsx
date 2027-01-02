import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { Divider, Tag, Toast } from '../design-system/primitives/Primitives';
import { SectionHeader } from '../design-system/containers/Containers';
import { BrandLogo } from '../design-system/identity/Identity';
import { getSiteProfile } from '../content/profile';
import { formatCompanyMeta } from '../data/taxonomy';
import { ResumePage } from './ResumePage';
import './AboutPage.css';

interface ExperienceRowData {
  brandId: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  current?: boolean;
}

interface CapabilityGroup {
  label: string;
  level: 'professional' | 'experimental';
  items: string[];
}

interface EducationRowData {
  brandId: string;
  school: string;
  degree: string;
  period: string;
  location: string;
}

const ABOUT_DATA: Record<
  'en' | 'zh',
  {
    eyebrow: string;
    title: string;
    description: string;
    expEyebrow: string;
    expTitle: string;
    expDesc: string;
    capEyebrow: string;
    capTitle: string;
    capDesc: string;
    levelLabels: { professional: string; experimental: string };
    eduEyebrow: string;
    eduTitle: string;
    contactEyebrow: string;
    contactTitle: string;
    cvEyebrow: string;
    cvTitle: string;
    cvDesc: string;
    wechatCopied: string;
    experiences: ExperienceRowData[];
    capabilities: CapabilityGroup[];
    education: EducationRowData[];
  }
> = {
  en: {
    eyebrow: '04 / ABOUT',
    title: 'About',
    description: 'A designer exploring the space between visual expression and technology.',
    expEyebrow: 'EXPERIENCE',
    expTitle: 'Career Timeline',
    expDesc: 'Continuous progression across global brand marketing, automotive product design, and digital platforms.',
    capEyebrow: 'CAPABILITIES',
    capTitle: 'Craft & Exploration',
    capDesc: 'Distinguishing core professional disciplines from active technical and AI experiments.',
    levelLabels: { professional: 'CORE PRACTICE', experimental: 'EXPLORATION' },
    eduEyebrow: 'EDUCATION',
    eduTitle: 'Academic Background',
    contactEyebrow: 'CONTACT',
    contactTitle: 'Elsewhere & Contact',
    cvEyebrow: 'CURRICULUM VITAE',
    cvTitle: 'Bilingual Printable Resume',
    cvDesc: 'Synced identically across English and Chinese, ready for Print / Save PDF.',
    wechatCopied: 'WeChat ID copied',
    experiences: [
      {
        brandId: 'airwallex',
        company: 'Airwallex',
        role: 'Motion Designer, Global Marketing',
        period: '2026—NOW',
        location: 'Shanghai',
        summary:
          '2D/3D motion graphics, visual storytelling, and AI-assisted creative exploration for global brand and marketing video initiatives.',
        current: true,
      },
      {
        brandId: 'nio',
        company: 'NIO',
        role: 'Senior Motion Designer',
        period: '2024—2026',
        location: 'Shanghai',
        summary:
          'Product interaction and UX motion across NIO, ONVO, and Firefly apps; Blender-to-Unity 3D vehicle look-dev and HDR presentation; B2B sales tool interaction.',
      },
      {
        brandId: 'tiktok',
        company: 'TikTok',
        role: 'Senior Motion Designer',
        period: '2023—2024',
        location: 'Shanghai',
        summary:
          'Overseas Operations brand reels, campaign promos, product interaction prototypes, DevDay 2024 visuals, and internal modular video template systems.',
      },
      {
        brandId: 'reflex',
        company: 'ReflexDesign',
        role: 'Motion Designer',
        period: '2022—2023',
        location: 'Shanghai',
        summary:
          'Brand launch and visual identity motion films (GTN9, MASOOMAKE, Flipos) alongside social campaign and in-app animation deliverables.',
      },
      {
        brandId: 'reyi',
        company: 'Shanghai Reyi Network Technology',
        role: 'Interaction Experience Designer',
        period: '2021—2022',
        location: 'Shanghai',
        summary:
          'Interactive digital media exhibition planning, project delivery management, and brand web presence design.',
      },
      {
        brandId: 'tencent',
        company: 'Tencent Games · TiMi T1 Studio',
        role: 'Game Operations',
        period: '2020',
        location: 'Shanghai',
        summary:
          'Commercial event gameplay design for strategy titles and rapid indie game demo prototyping.',
      },
    ],
    capabilities: [
      {
        label: 'DESIGN',
        level: 'professional',
        items: ['Product Experience', 'Interaction Systems', 'Visual Hierarchy', 'Figma'],
      },
      {
        label: 'MOTION',
        level: 'professional',
        items: ['UX Motion & Prototyping', '2D / 3D Brand Films', 'After Effects', 'Lottie', 'Rive', 'Cavalry'],
      },
      {
        label: '3D',
        level: 'professional',
        items: ['Blender → Unity Look-Dev', 'Materials & HDR', 'Cinema 4D', 'Octane'],
      },
      {
        label: 'TECHNOLOGY',
        level: 'experimental',
        items: ['TypeScript & React', 'HTML / CSS Design Systems', 'ExtendScript', 'SwiftUI', 'C++ (AE SDK)'],
      },
      {
        label: 'AI WORKFLOWS',
        level: 'experimental',
        items: ['AI-Assisted Software Prototyping', 'Cursor & Codex', 'Creative Production Workflows'],
      },
    ],
    education: [
      {
        brandId: 'parsons',
        school: 'Parsons School of Design',
        degree: 'MFA, Design and Technology',
        period: '2018—2020',
        location: 'New York, United States',
      },
      {
        brandId: 'dmu',
        school: 'Dalian Maritime University',
        degree: 'BEng, Software Engineering',
        period: '2014—2018',
        location: 'Dalian, China',
      },
    ],
  },
  zh: {
    eyebrow: '04 / ABOUT',
    title: '关于',
    description: '一名在视觉表达与技术实现之间持续探索的设计师。',
    expEyebrow: 'EXPERIENCE',
    expTitle: '职业履历',
    expDesc: '横跨全球化品牌营销、智能汽车产品体验与大型数字平台的持续实践。',
    capEyebrow: 'CAPABILITIES',
    capTitle: '专业能力与探索边界',
    capDesc: '清晰区分长期深耕的专业主业与持续拓展的技术、AI 实验方向。',
    levelLabels: { professional: '核心专业', experimental: '持续探索' },
    eduEyebrow: 'EDUCATION',
    eduTitle: '教育背景',
    contactEyebrow: 'CONTACT',
    contactTitle: '联系方式',
    cvEyebrow: 'CURRICULUM VITAE',
    cvTitle: '中英双语可打印简历',
    cvDesc: '中英文时间线与事实完全同步，支持一键 Print / Save PDF。',
    wechatCopied: '已复制微信号',
    experiences: [
      {
        brandId: 'airwallex',
        company: 'Airwallex 空中云汇',
        role: 'Motion Designer, Global Marketing',
        period: '2026—NOW',
        location: '上海',
        summary:
          '负责全球品牌与营销视频方向的 2D / 3D 动态视觉、视觉叙事及 AI 辅助创意探索。',
        current: true,
      },
      {
        brandId: 'nio',
        company: '蔚来 NIO',
        role: '资深动态设计师',
        period: '2024—2026',
        location: '上海',
        summary:
          '负责蔚来、乐道（ONVO）、萤火虫（Firefly）多品牌 App 交互动效；Blender → Unity 3D 车型材质与 HDR 还原；B 端销售工具交互体验。',
      },
      {
        brandId: 'tiktok',
        company: '字节跳动 · TikTok',
        role: '高级动态设计师',
        period: '2023—2024',
        location: '上海',
        summary:
          '负责海外运营品牌包装、营销宣发、产品交互原型、DevDay 2024 活动视觉及内部模块化视频模板系统。',
      },
      {
        brandId: 'reflex',
        company: '条件反射设计工作室 (ReflexDesign)',
        role: '动态设计师',
        period: '2022—2023',
        location: '上海',
        summary:
          '负责商业品牌发布影片（GTN9、MASOOMAKE、Flipos 等）、品牌动态提案及 App 产品动效。',
      },
      {
        brandId: 'reyi',
        company: '上海热一网络科技有限公司',
        role: '交互体验设计',
        period: '2021—2022',
        location: '上海',
        summary: '负责线下数字媒体交互展览策划、需求与进度管理以及公司品牌视觉与官网设计。',
      },
      {
        brandId: 'tencent',
        company: '腾讯游戏 · 天美 T1 工作室',
        role: '游戏运营',
        period: '2020',
        location: '上海',
        summary: '参与策略游戏商业化活动玩法设计及 6 人独立游戏 Demo 冲刺制作。',
      },
    ],
    capabilities: [
      {
        label: 'DESIGN · 设计',
        level: 'professional',
        items: ['产品体验设计', '交互系统', '视觉层级', 'Figma'],
      },
      {
        label: 'MOTION · 动态',
        level: 'professional',
        items: ['UX 动效与原型', '2D / 3D 品牌短片', 'After Effects', 'Lottie', 'Rive', 'Cavalry'],
      },
      {
        label: '3D · 视觉表现',
        level: 'professional',
        items: ['Blender → Unity 流程', '车漆材质与 HDR 还原', 'Cinema 4D', 'Octane'],
      },
      {
        label: 'TECHNOLOGY · 创意技术',
        level: 'experimental',
        items: ['TypeScript & React', '设计系统工程', 'ExtendScript', 'SwiftUI', 'C++ (AE SDK)'],
      },
      {
        label: 'AI WORKFLOWS · AI 工作流',
        level: 'experimental',
        items: ['AI 辅助软件原型开发', 'Cursor / Codex', '创意制作流程自动化'],
      },
    ],
    education: [
      {
        brandId: 'parsons',
        school: '帕森斯设计学院 (Parsons School of Design)',
        degree: '艺术硕士 · 设计与科技 (MFA, Design and Technology)',
        period: '2018—2020',
        location: '美国 · 纽约',
      },
      {
        brandId: 'dmu',
        school: '大连海事大学',
        degree: '工程学士 · 软件工程',
        period: '2014—2018',
        location: '中国 · 大连',
      },
    ],
  },
};

export function AboutPage() {
  const { lang } = useDesignSystem();
  const profile = getSiteProfile(lang);
  const data = ABOUT_DATA[lang];
  const [copiedWechat, setCopiedWechat] = useState(false);

  const handleCopyWechat = () => {
    if (!profile.wechat) return;
    navigator.clipboard?.writeText(profile.wechat).catch(() => {});
    setCopiedWechat(true);
    window.setTimeout(() => setCopiedWechat(false), 1800);
  };

  return (
    <div className="ab-page">
      {/* 01 — PROFILE */}
      <section className="ab-profile no-print">
        <SectionHeader
          eyebrow={data.eyebrow}
          symbol="about"
          title={data.title}
          description={data.description}
          showDivider
          showThemeMotif
        />

        <div className="ab-profile-grid">
          <div className="ab-profile-meta">
            <div className="ab-current-card">
              <BrandLogo id="airwallex" size={24} />
              <div>
                <span className="ab-meta-label">
                  {lang === 'zh' ? 'CURRENT · 当前角色' : 'CURRENT'}
                </span>
                <strong>{profile.currentRole}</strong>
                <span className="ab-meta-sub">{profile.location}</span>
              </div>
            </div>
          </div>

          <div className="ab-essay">
            {profile.aboutParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <Divider className="no-print" />

      {/* 02 — EXPERIENCE TIMELINE */}
      <section className="ab-section no-print">
        <SectionHeader
          eyebrow={data.expEyebrow}
          symbol="logs"
          title={data.expTitle}
          description={data.expDesc}
        />

        <div className="ab-timeline">
          {data.experiences.map((exp) => (
            <div key={`${exp.company}-${exp.period}`} className="ab-exp-row">
              <BrandLogo id={exp.brandId} size={24} />
              <div className="ab-exp-main">
                <div className="ab-exp-head">
                  <h3>{exp.company}</h3>
                  {exp.current && (
                    <Tag kind="status" status="live">
                      {lang === 'zh' ? '当前' : 'CURRENT'}
                    </Tag>
                  )}
                </div>
                <span className="ab-exp-meta ds-num">
                  {formatCompanyMeta(exp.role.toUpperCase(), exp.location.toUpperCase(), exp.period)}
                </span>
                <p>{exp.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Divider className="no-print" />

      {/* 03 — CAPABILITIES */}
      <section className="ab-section no-print">
        <SectionHeader
          eyebrow={data.capEyebrow}
          symbol="creative-tech"
          title={data.capTitle}
          description={data.capDesc}
        />

        <div className="ab-cap-rows">
          {data.capabilities.map((group) => (
            <div key={group.label} className="ab-cap-row">
              <div className="ab-cap-left">
                <span className="ab-cap-name">{group.label}</span>
                <Tag kind="role">{data.levelLabels[group.level]}</Tag>
              </div>
              <div className="ab-cap-items">
                {group.items.map((item) => (
                  <Tag key={item} kind="tech">
                    {item}
                  </Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Divider className="no-print" />

      {/* 04 — EDUCATION */}
      <section className="ab-section no-print">
        <SectionHeader eyebrow={data.eduEyebrow} symbol="essays" title={data.eduTitle} />

        <div className="ab-edu-grid">
          {data.education.map((edu) => (
            <div key={edu.school} className="ab-edu-item">
              <BrandLogo id={edu.brandId} size={24} />
              <div className="ab-edu-copy">
                <h3>{edu.school}</h3>
                <span className="ab-edu-degree">{edu.degree}</span>
                <span className="ab-exp-meta ds-num">
                  {edu.period} · {edu.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Divider className="no-print" />

      {/* 05 — CONTACT */}
      <section className="ab-section no-print">
        <SectionHeader eyebrow={data.contactEyebrow} symbol="about" title={data.contactTitle} />

        <div className="ab-contact-row">
          <a href={`mailto:${profile.email}`} className="ds-button" data-variant="primary">
            <Mail size={14} strokeWidth={1.6} />
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="ds-button"
            data-variant="subtle"
          >
            <BrandLogo id="github" size={16} framed={false} />
            GitHub <ExternalLink size={12} strokeWidth={1.6} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="ds-button"
            data-variant="subtle"
          >
            <BrandLogo id="linkedin" size={16} framed={false} />
            LinkedIn <ExternalLink size={12} strokeWidth={1.6} />
          </a>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noreferrer"
            className="ds-button"
            data-variant="subtle"
          >
            <BrandLogo id="instagram" size={16} framed={false} />
            Instagram <ExternalLink size={12} strokeWidth={1.6} />
          </a>
          <button
            type="button"
            className="ds-button"
            data-variant="ghost"
            onClick={handleCopyWechat}
          >
            {copiedWechat ? <Check size={14} strokeWidth={1.7} /> : <Copy size={14} strokeWidth={1.6} />}
            WeChat: {profile.wechat}
          </button>
        </div>
      </section>

      <Divider className="no-print" />

      {/* 06 — EMBEDDED BILINGUAL PRINTABLE RESUME */}
      <section className="ab-resume-band" id="resume">
        <div className="no-print">
          <SectionHeader
            eyebrow={data.cvEyebrow}
            symbol="essays"
            title={data.cvTitle}
            description={data.cvDesc}
          />
        </div>
        <ResumePage />
      </section>

      <Toast
        open={copiedWechat}
        tone="success"
        message={`${data.wechatCopied}: ${profile.wechat}`}
      />
    </div>
  );
}
