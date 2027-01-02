import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { BEZIER_TOKENS, scaledBezier } from '../design-system/motion/tokens';
import {
  getCatalogItems,
  MOTION_FILTER_TAGS,
  type CatalogItem,
  type MotionFilterTag,
} from '../content/catalog';
import { CASE_PREVIEWS, CASE_STUDY_IDS } from '../content/cases';
import {
  Badge,
  Button,
  Card,
  Divider,
  SegmentedControl,
  Tag,
  TypewriterText,
} from '../design-system/primitives/Primitives';
import { MediaGrid, ProjectTile, SectionHeader } from '../design-system/containers/Containers';
import { FireflyCaseStudy } from './FireflyCaseStudy';
import { FormattoCaseStudy } from './FormattoCaseStudy';
import { CaseStudyView } from './CaseStudyView';
import './PortfolioCatalog.css';

const INTERACTIVE_CASES = new Set<string>(CASE_STUDY_IDS);

type WorkDirectionId = 'all' | 'product-experience' | 'motion-systems' | 'creative-tech';

const PRODUCT_IDS = ['firefly', 'ant-fortune', 'pixcake', 'dora-ai'] as const;
const MOTION_SYSTEM_IDS = ['tiktok', 'gtn9', 'masoomake', 'flipos', 'bestar', 'jollying', 'ca22'] as const;
const AE_TOOL_IDS = ['chamferrig', 'chamfergrid', 'glassfx', 'gridwarp', 'cosmic'] as const;
const LAB_IDS = ['playground-3d', 'repo-proposals'] as const;

const WORK_UI_COPY = {
  en: {
    badge: 'Work · Professional Index',
    heading: 'Selected & Complete Work',
    subhead:
      'Organized across three practices: product experience & interaction, brand motion & visual systems, and creative technology.',
    all: 'All Directions',
    tags: 'Filter',
    openCase: 'Open Case',
    github: 'GitHub',
    docs: 'Docs',
    directions: {
      'product-experience': {
        index: '01',
        label: 'Product & Experience',
        description:
          'How interaction design, motion states, and 3D presentation work together inside digital products.',
      },
      'motion-systems': {
        index: '02',
        label: 'Motion & Visual Systems',
        description:
          'Brand launch films, kinetic identities, campaign narratives, and modular video template systems.',
      },
      'creative-tech': {
        index: '03',
        label: 'Creative Technology',
        description:
          'Independent software utilities, native After Effects plugins & scripts, and 3D / real-time visual R&D.',
      },
    },
    fireflyLead: {
      eyebrow: 'Flagship Product Experience · NIO',
      role: 'Senior Motion Designer · Nov 2024 – Sep 2026',
      points: [
        'Multi-stage journey interactions & Lumo emotional feedback across the Firefly app',
        'Real-time car-control loop states & tactile confirmation patterns',
        'Blender → Unity 3D vehicle color, material & HDR visual presentation',
      ],
      cta: 'Explore Interactive Case →',
    },
    tiktokLead: {
      eyebrow: 'Global Platform Motion System · TikTok',
      role: 'Senior Motion Designer · Apr 2023 – Nov 2024',
      chapters: [
        '01 Brand & Team Reel',
        '02 Promotion & Campaigns',
        '03 Product Interaction',
        '04 Templates & Trust & Safety',
      ],
      cta: 'Open 4-Chapter Case →',
    },
    formattoLead: {
      eyebrow: 'Independent Software · macOS Native',
      status: 'In Development · Experimental',
      title: 'Formatto — A Small Utility for Working with Media',
      summary:
        'A focused macOS media conversion and inspection workspace for APNG, WebP, GIF, and MP4 — combining zoom/pan preview, crop, and frame-by-frame review, built through AI-assisted Swift workflows.',
      cta: 'Read Product Case Study →',
    },
    toolsCollection: {
      eyebrow: 'Creative Tools & Workflow Experiments',
      summary:
        'Not just using tools to animate, but building native C++ plugins and parametric rigging scripts that reshape my own motion workflow.',
      openPlayground: 'Inspect Full Tool Specs in Playground →',
    },
    labSubhead: '3D & Creative Lab',
  },
  zh: {
    badge: '作品 · 专业索引',
    heading: '全部作品与项目',
    subhead: '按三条核心脉络组织：产品体验与交互、品牌动态与视觉系统、以及创意技术与自研工具。',
    all: '全部方向',
    tags: '筛选',
    openCase: '查看案例',
    github: 'GitHub',
    docs: '文档',
    directions: {
      'product-experience': {
        index: '01',
        label: '产品与体验',
        description: '展示产品体验、交互反馈、动态语言与 3D 表现如何共同构成完整的数字产品感受。',
      },
      'motion-systems': {
        index: '02',
        label: '动态与视觉系统',
        description: '品牌发布影片、动态识别系统、全球营销宣发以及可复用的模块化视频模板。',
      },
      'creative-tech': {
        index: '03',
        label: '创意技术',
        description: '独立桌面软件、原生 After Effects 插件脚本，以及 3D 与创意实验研究。',
      },
    },
    fireflyLead: {
      eyebrow: '代表性产品体验案例 · 蔚来 NIO',
      role: '资深动态设计师 · 2024/11 – 2026/09',
      points: [
        '覆盖多阶段用户旅程的 Lumo 情感化交互与仪式感反馈',
        '高频车控状态循环动效，帮助用户清晰理解操作与车辆状态',
        '打通 Blender → Unity 的 3D 车型车漆、材质与 HDR 视觉表现',
      ],
      cta: '进入交互式案例 →',
    },
    tiktokLead: {
      eyebrow: '国际化平台动态系统 · TikTok',
      role: '高级动态设计师 · 2023/04 – 2024/11',
      chapters: [
        '01 品牌与团队 Reel',
        '02 推广与活动宣发',
        '03 产品交互演示',
        '04 模板系统与 Trust & Safety',
      ],
      cta: '查看 4 章节完整案例 →',
    },
    formattoLead: {
      eyebrow: '独立软件 · 原生 macOS',
      status: '开发中 · 实验项目',
      title: 'Formatto — 面向创作者的轻量媒体工作台',
      summary:
        '围绕 APNG / WebP / GIF / MP4 的轻量桌面转换与审片工具，集缩放平移预览、可视化裁切与逐帧拉片于一体，借助 AI 辅助 Swift 工作流从设计想法走向可运行软件。',
      cta: '阅读产品案例拆解 →',
    },
    toolsCollection: {
      eyebrow: 'Creative Tools & Workflow Experiments · 自研创作工具集',
      summary: '不止使用工具创作，也通过自研原生 C++ 插件与参数化绑定脚本改变自己的动态制作流程。',
      openPlayground: '前往 Playground 查看完整工具说明 →',
    },
    labSubhead: '3D 与视觉实验档案',
  },
} as const;

function ToolCompactCard({
  item,
  githubLabel,
  docsLabel,
}: {
  item: CatalogItem;
  githubLabel: string;
  docsLabel: string;
}) {
  const preview = CASE_PREVIEWS[item.id];
  const [hovered, setHovered] = useState(false);

  return (
    <Card
      className="work-tool-row"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {preview && (
        <div className="work-tool-thumb">
          <img src={preview.poster} alt={item.title} loading="lazy" />
        </div>
      )}
      <div className="work-tool-info">
        <div className="work-tool-head">
          <h4>{item.title}</h4>
          <Tag tone="subtle">{item.tags[0]?.label ?? item.category}</Tag>
        </div>
        <p className="ds-muted work-tool-summary">
          {hovered ? <TypewriterText text={item.summary} active={hovered} /> : item.category}
        </p>
      </div>
      <div className="work-tool-links">
        {item.docHref && (
          <a
            href={item.docHref}
            target="_blank"
            rel="noreferrer"
            className="cat-link"
            aria-label={`${item.title} ${docsLabel}`}
          >
            {docsLabel} ↗
          </a>
        )}
        {item.href && (
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="cat-link"
            aria-label={`${item.title} ${githubLabel}`}
          >
            {githubLabel} ↗
          </a>
        )}
      </div>
    </Card>
  );
}

export function PortfolioCatalog() {
  const { speed, lang, activeCaseId, setActiveCaseId, setView } = useDesignSystem();
  const [activeDirection, setActiveDirection] = useState<WorkDirectionId>('all');
  const [activeTag, setActiveTag] = useState<MotionFilterTag | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const savedScrollYRef = useRef<number | null>(null);

  const ui = WORK_UI_COPY[lang];
  const catalogItems = getCatalogItems(lang);
  const byId = new Map(catalogItems.map((i) => [i.id, i]));

  const handleOpenCase = (id: string) => {
    savedScrollYRef.current = window.scrollY;
    setActiveCaseId(id);
    window.requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleCloseCase = () => {
    setActiveCaseId(null);
    const targetY = savedScrollYRef.current;
    window.setTimeout(() => {
      if (targetY !== null) {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      } else {
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const fireflyItem = byId.get('firefly');
  const tiktokItem = byId.get('tiktok');
  const productPeers = PRODUCT_IDS.filter((id) => id !== 'firefly')
    .map((id) => byId.get(id))
    .filter((x): x is CatalogItem => Boolean(x));

  const motionPeersAll = MOTION_SYSTEM_IDS.filter((id) => id !== 'tiktok')
    .map((id) => byId.get(id))
    .filter((x): x is CatalogItem => Boolean(x));

  const motionPeers = activeTag
    ? motionPeersAll.filter((i) => i.filterTags?.includes(activeTag))
    : motionPeersAll;

  const aeTools = AE_TOOL_IDS.map((id) => byId.get(id)).filter((x): x is CatalogItem => Boolean(x));
  const labItems = LAB_IDS.map((id) => byId.get(id)).filter((x): x is CatalogItem => Boolean(x));

  const showProduct = activeDirection === 'all' || activeDirection === 'product-experience';
  const showMotion = activeDirection === 'all' || activeDirection === 'motion-systems';
  const showTech = activeDirection === 'all' || activeDirection === 'creative-tech';

  return (
    <section id="work" ref={sectionRef} className="ds-section work-page">
      <AnimatePresence mode="wait">
        {activeCaseId === 'firefly' ? (
          <motion.div
            key="firefly-case-detail"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
          >
            <FireflyCaseStudy onClose={handleCloseCase} />
          </motion.div>
        ) : activeCaseId === 'formatto' ? (
          <motion.div
            key="formatto-case-detail"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
          >
            <FormattoCaseStudy onClose={handleCloseCase} />
          </motion.div>
        ) : activeCaseId ? (
          <motion.div
            key={`case-detail-${activeCaseId}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
          >
            <CaseStudyView caseId={activeCaseId} onClose={handleCloseCase} />
          </motion.div>
        ) : (
          <motion.div
            key={`work-index-${lang}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
          >
            <SectionHeader badge={ui.badge} title={ui.heading} description={ui.subhead} />

            <div className="cat-filter-bar">
              <SegmentedControl
                ariaLabel="Filter work directions"
                value={activeDirection}
                onChange={setActiveDirection}
                options={[
                  { value: 'all', label: ui.all },
                  {
                    value: 'product-experience',
                    label: `01 · ${ui.directions['product-experience'].label}`,
                  },
                  {
                    value: 'motion-systems',
                    label: `02 · ${ui.directions['motion-systems'].label}`,
                  },
                  {
                    value: 'creative-tech',
                    label: `03 · ${ui.directions['creative-tech'].label}`,
                  },
                ]}
              />
            </div>

            <div className="cat-pillars-stack">
              {/* 01 — PRODUCT & EXPERIENCE */}
              {showProduct && (
                <div className="cat-pillar-block">
                  <div className="cat-pillar-head">
                    <span className="home-eyebrow">
                      {ui.directions['product-experience'].index} — {ui.directions['product-experience'].label}
                    </span>
                    <h3>{ui.directions['product-experience'].label}</h3>
                    <p className="ds-muted">{ui.directions['product-experience'].description}</p>
                  </div>

                  {/* Narrative Lead Spotlight: Firefly / NIO */}
                  {fireflyItem && (
                    <Card
                      className="work-spotlight-card"
                      onClick={() => handleOpenCase('firefly')}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleOpenCase('firefly');
                        }
                      }}
                    >
                      <div className="work-spotlight-media">
                        <img
                          src={CASE_PREVIEWS.firefly.poster}
                          alt={fireflyItem.title}
                          loading="lazy"
                        />
                      </div>
                      <div className="work-spotlight-body">
                        <div className="work-spotlight-meta">
                          <Badge emphasis="accent">{ui.fireflyLead.eyebrow}</Badge>
                          <span className="ds-muted ds-num">{fireflyItem.year}</span>
                        </div>
                        <h4>{fireflyItem.title}</h4>
                        <p className="work-spotlight-role">{ui.fireflyLead.role}</p>
                        <ul className="work-spotlight-list">
                          {ui.fireflyLead.points.map((pt, idx) => (
                            <li key={idx}>{pt}</li>
                          ))}
                        </ul>
                        <span className="work-spotlight-cta">{ui.fireflyLead.cta}</span>
                      </div>
                    </Card>
                  )}

                  <MediaGrid columns={3}>
                    {productPeers.map((item) => {
                      const preview = CASE_PREVIEWS[item.id];
                      return (
                        <ProjectTile
                          key={item.id}
                          title={item.title}
                          year={item.year}
                          category={item.category}
                          summary={item.summary}
                          tags={item.tags}
                          mediaSrc={preview?.poster}
                          previewVideoSrc={preview?.video}
                          actionLabel={ui.openCase}
                          onOpen={
                            INTERACTIVE_CASES.has(item.id)
                              ? () => handleOpenCase(item.id)
                              : undefined
                          }
                        />
                      );
                    })}
                  </MediaGrid>
                </div>
              )}

              {/* 02 — MOTION & VISUAL SYSTEMS */}
              {showMotion && (
                <div className="cat-pillar-block">
                  <div className="cat-pillar-head">
                    <span className="home-eyebrow">
                      {ui.directions['motion-systems'].index} — {ui.directions['motion-systems'].label}
                    </span>
                    <h3>{ui.directions['motion-systems'].label}</h3>
                    <p className="ds-muted">{ui.directions['motion-systems'].description}</p>
                  </div>

                  {/* Narrative Lead Spotlight: TikTok Overseas Operations (4 Chapters) */}
                  {tiktokItem && (
                    <Card
                      className="work-spotlight-card"
                      onClick={() => handleOpenCase('tiktok')}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleOpenCase('tiktok');
                        }
                      }}
                    >
                      <div className="work-spotlight-media">
                        <img
                          src={CASE_PREVIEWS.tiktok.poster}
                          alt={tiktokItem.title}
                          loading="lazy"
                        />
                      </div>
                      <div className="work-spotlight-body">
                        <div className="work-spotlight-meta">
                          <Badge>{ui.tiktokLead.eyebrow}</Badge>
                          <span className="ds-muted ds-num">{tiktokItem.year}</span>
                        </div>
                        <h4>{tiktokItem.title}</h4>
                        <p className="work-spotlight-role">{ui.tiktokLead.role}</p>
                        <div className="work-chapter-pills">
                          {ui.tiktokLead.chapters.map((ch) => (
                            <Tag key={ch} tone="subtle">
                              {ch}
                            </Tag>
                          ))}
                        </div>
                        <span className="work-spotlight-cta">{ui.tiktokLead.cta}</span>
                      </div>
                    </Card>
                  )}

                  <div className="cat-tag-filter-bar" aria-label="Filter motion works by tag">
                    <span className="cat-tag-label">{ui.tags}</span>
                    <Tag active={activeTag === null} onClick={() => setActiveTag(null)}>
                      {lang === 'zh' ? '全部' : 'All'}
                    </Tag>
                    {MOTION_FILTER_TAGS.map((tag) => {
                      const count = motionPeersAll.filter((i) =>
                        i.filterTags?.includes(tag)
                      ).length;
                      if (count === 0) return null;
                      return (
                        <Tag
                          key={tag}
                          active={activeTag === tag}
                          count={count}
                          onClick={() => setActiveTag((prev) => (prev === tag ? null : tag))}
                        >
                          {tag}
                        </Tag>
                      );
                    })}
                  </div>

                  <MediaGrid columns={3}>
                    {motionPeers.map((item) => {
                      const preview = CASE_PREVIEWS[item.id];
                      return (
                        <ProjectTile
                          key={item.id}
                          title={item.title}
                          year={item.year}
                          category={item.category}
                          summary={item.summary}
                          tags={item.tags}
                          mediaSrc={preview?.poster}
                          previewVideoSrc={preview?.video}
                          actionLabel={ui.openCase}
                          onOpen={
                            INTERACTIVE_CASES.has(item.id)
                              ? () => handleOpenCase(item.id)
                              : undefined
                          }
                        />
                      );
                    })}
                  </MediaGrid>
                </div>
              )}

              {/* 03 — CREATIVE TECHNOLOGY */}
              {showTech && (
                <div id="code" className="cat-pillar-block">
                  <div className="cat-pillar-head">
                    <span className="home-eyebrow">
                      {ui.directions['creative-tech'].index} — {ui.directions['creative-tech'].label}
                    </span>
                    <h3>{ui.directions['creative-tech'].label}</h3>
                    <p className="ds-muted">{ui.directions['creative-tech'].description}</p>
                  </div>

                  {/* Product Spotlight: Formatto */}
                  <Card
                    className="work-spotlight-card work-formatto-card"
                    onClick={() => handleOpenCase('formatto')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenCase('formatto');
                      }
                    }}
                  >
                    <div className="work-spotlight-media">
                      <img
                        src={CASE_PREVIEWS.formatto.poster}
                        alt="Formatto macOS media utility"
                        loading="lazy"
                      />
                    </div>
                    <div className="work-spotlight-body">
                      <div className="work-spotlight-meta">
                        <Badge emphasis="accent">{ui.formattoLead.eyebrow}</Badge>
                        <Badge emphasis="info">{ui.formattoLead.status}</Badge>
                      </div>
                      <div className="work-formatto-title-row">
                        <img
                          src="/assets/previews/formatto-icon.png"
                          alt=""
                          className="work-formatto-icon"
                        />
                        <h4>{ui.formattoLead.title}</h4>
                      </div>
                      <p className="ds-muted work-formatto-copy">{ui.formattoLead.summary}</p>
                      <div className="work-formatto-actions">
                        <span className="work-spotlight-cta">{ui.formattoLead.cta}</span>
                        <a
                          href="https://github.com/ryanwzy-code/Formatto"
                          target="_blank"
                          rel="noreferrer"
                          className="cat-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          GitHub ↗
                        </a>
                      </div>
                    </div>
                  </Card>

                  {/* Curated Collection: Creative Tools & Workflow Experiments */}
                  <div className="work-tools-collection">
                    <div className="work-tools-collection-head">
                      <div>
                        <h4>{ui.toolsCollection.eyebrow}</h4>
                        <p className="ds-muted">{ui.toolsCollection.summary}</p>
                      </div>
                      <Button
                        variant="ghost"
                        onClick={() => {
                          setView('playground');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        {ui.toolsCollection.openPlayground}
                      </Button>
                    </div>
                    <div className="work-tools-grid">
                      {aeTools.map((tool) => (
                        <ToolCompactCard
                          key={tool.id}
                          item={tool}
                          githubLabel={ui.github}
                          docsLabel={ui.docs}
                        />
                      ))}
                    </div>
                  </div>

                  <Divider />

                  {/* 3D & Creative Lab Archive */}
                  <div className="cat-subgroup-block">
                    <div className="cat-subgroup-head">
                      <Badge>{ui.labSubhead}</Badge>
                    </div>
                    <MediaGrid columns={2}>
                      {labItems.map((item) => {
                        const preview = CASE_PREVIEWS[item.id];
                        return (
                          <ProjectTile
                            key={item.id}
                            title={item.title}
                            year={item.year}
                            category={item.category}
                            summary={item.summary}
                            tags={item.tags}
                            mediaSrc={preview?.poster}
                            previewVideoSrc={preview?.video}
                            actionLabel={ui.openCase}
                            onOpen={
                              INTERACTIVE_CASES.has(item.id)
                                ? () => handleOpenCase(item.id)
                                : undefined
                            }
                          />
                        );
                      })}
                    </MediaGrid>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
