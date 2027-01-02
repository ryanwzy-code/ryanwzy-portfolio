import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, LayoutGrid, List } from 'lucide-react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { BEZIER_TOKENS, scaledBezier } from '../design-system/motion/tokens';
import { getCatalogItems } from '../content/catalog';
import { CASE_PREVIEWS, CASE_STUDY_IDS } from '../content/cases';
import {
  Button,
  Card,
  Divider,
  SegmentedControl,
  Tag,
} from '../design-system/primitives/Primitives';
import { SectionHeader } from '../design-system/containers/Containers';
import { BrandLogo, CategorySymbol } from '../design-system/identity/Identity';
import {
  CANONICAL_PROJECTS,
  formatProjectMeta,
  STATUS_LABELS,
  WORK_CATEGORIES,
  WORK_CATEGORY_ORDER,
  type WorkCategoryId,
} from '../data/taxonomy';
import { FireflyCaseStudy } from './FireflyCaseStudy';
import { FormattoCaseStudy } from './FormattoCaseStudy';
import { CaseStudyView } from './CaseStudyView';
import './PortfolioCatalog.css';

const INTERACTIVE_CASES = new Set<string>(CASE_STUDY_IDS);
const FEATURED_IDS = ['firefly', 'tiktok', 'formatto'] as const;
const INDEX_IDS = [
  'ant-fortune',
  'pixcake',
  'dora-ai',
  'gtn9',
  'masoomake',
  'flipos',
  'bestar',
  'jollying',
  'ca22',
  'playground-3d',
  'repo-proposals',
] as const;
const AE_TOOL_IDS = ['chamferrig', 'chamfergrid', 'glassfx', 'gridwarp', 'cosmic'] as const;

type WorkFilterId = 'all' | WorkCategoryId;
type IndexLayoutMode = 'rows' | 'grid';

const WORK_COPY = {
  en: {
    eyebrow: '01 / WORK',
    title: 'Selected Work',
    description: 'Product experiences, motion systems, brand storytelling, and creative technology.',
    all: 'ALL',
    featuredEyebrow: 'FEATURED',
    featuredTitle: 'Flagship Projects',
    indexEyebrow: 'PROJECT INDEX',
    indexTitle: 'Selected & Complete Archive',
    toolsEyebrow: 'CREATIVE TECH · TOOLS',
    toolsTitle: 'After Effects Plugins & Parametric Scripts',
    toolsDesc:
      'Native C++ plugins and ExtendScript rigs built to expand motion design workflows.',
    viewCase: 'View Case Study',
    inspectTools: 'Inspect Specs in Playground',
    rows: 'Rows',
    grid: 'Grid',
  },
  zh: {
    eyebrow: '01 / WORK',
    title: '精选作品',
    description: '产品体验、动态系统、品牌视觉叙事与创意技术实践。',
    all: '全部',
    featuredEyebrow: 'FEATURED',
    featuredTitle: '重点案例',
    indexEyebrow: 'PROJECT INDEX',
    indexTitle: '完整项目索引',
    toolsEyebrow: 'CREATIVE TECH · 自研工具',
    toolsTitle: 'After Effects 原生插件与脚本',
    toolsDesc: '为拓展日常动态设计工作流而构建的原生 C++ 插件与参数化绑定脚本。',
    viewCase: '查看案例详情',
    inspectTools: '在 Playground 查看详细规格',
    rows: '列表',
    grid: '画廊',
  },
};

export function PortfolioCatalog() {
  const { activeCaseId, setActiveCaseId, setView, speed, lang } = useDesignSystem();
  const [filter, setFilter] = useState<WorkFilterId>('all');
  const [layoutMode, setLayoutMode] = useState<IndexLayoutMode>('rows');

  const copy = WORK_COPY[lang];
  const catalogItems = getCatalogItems(lang);
  const byId = new Map(catalogItems.map((item) => [item.id, item]));

  const openCase = (id: string) => {
    if (id === 'formatto' || INTERACTIVE_CASES.has(id)) {
      setActiveCaseId(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeCase = () => setActiveCaseId(null);

  const visibleFeatured = FEATURED_IDS.filter((id) => {
    const meta = CANONICAL_PROJECTS[id];
    return filter === 'all' || meta.category === filter;
  });

  const visibleIndex = INDEX_IDS.filter((id) => {
    const meta = CANONICAL_PROJECTS[id];
    return filter === 'all' || meta.category === filter;
  });

  const showTools = filter === 'all' || filter === 'creative-tech';

  return (
    <AnimatePresence mode="wait">
      {activeCaseId ? (
        <motion.div
          key={`case-${activeCaseId}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: scaledBezier(BEZIER_TOKENS.breath, speed),
          }}
          exit={{
            opacity: 0,
            y: -8,
            transition: scaledBezier(BEZIER_TOKENS.exit, speed),
          }}
        >
          {activeCaseId === 'firefly' ? (
            <FireflyCaseStudy onClose={closeCase} />
          ) : activeCaseId === 'formatto' ? (
            <FormattoCaseStudy onClose={closeCase} />
          ) : (
            <CaseStudyView caseId={activeCaseId} onClose={closeCase} />
          )}
        </motion.div>
      ) : (
        <motion.div
          key="work-index"
          className="wk-page"
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: scaledBezier(BEZIER_TOKENS.breath, speed),
          }}
          exit={{
            opacity: 0,
            y: -6,
            transition: scaledBezier(BEZIER_TOKENS.exit, speed),
          }}
        >
          <SectionHeader
            eyebrow={copy.eyebrow}
            symbol="work"
            title={copy.title}
            description={copy.description}
            showDivider
            showThemeMotif
          />

          {/* Canonical 4-Category Filter Bar */}
          <div className="wk-toolbar">
            <SegmentedControl
              ariaLabel="Filter work by canonical category"
              value={filter}
              onChange={(v) => setFilter(v)}
              options={[
                { value: 'all', label: copy.all },
                ...WORK_CATEGORY_ORDER.map((catId) => ({
                  value: catId,
                  label: lang === 'zh' ? WORK_CATEGORIES[catId].zh : WORK_CATEGORIES[catId].en,
                })),
              ]}
            />

            <div className="wk-view-toggle" role="group" aria-label="Project index layout">
              <Button
                variant={layoutMode === 'rows' ? 'primary' : 'ghost'}
                onClick={() => setLayoutMode('rows')}
                aria-label={copy.rows}
              >
                <List size={14} strokeWidth={1.6} />
                <span>{copy.rows}</span>
              </Button>
              <Button
                variant={layoutMode === 'grid' ? 'primary' : 'ghost'}
                onClick={() => setLayoutMode('grid')}
                aria-label={copy.grid}
              >
                <LayoutGrid size={14} strokeWidth={1.6} />
                <span>{copy.grid}</span>
              </Button>
            </div>
          </div>

          {/* TIER 1 — FEATURED FLAGSHIP PROJECTS */}
          {visibleFeatured.length > 0 && (
            <section className="wk-section">
              <div className="wk-subhead">
                <span className="wk-eyebrow">{copy.featuredEyebrow}</span>
                <h3>{copy.featuredTitle}</h3>
              </div>

              <div className="wk-featured-list">
                {visibleFeatured.map((id) => {
                  const meta = CANONICAL_PROJECTS[id];
                  const poster =
                    id === 'formatto'
                      ? '/assets/previews/formatto.jpg'
                      : CASE_PREVIEWS[id]?.poster ?? `/assets/previews/${id}.jpg`;

                  return (
                    <Card
                      key={id}
                      className="wk-featured-card"
                      role="button"
                      tabIndex={0}
                      onClick={() => openCase(id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openCase(id);
                        }
                      }}
                    >
                      <div className="wk-featured-media">
                        <img src={poster} alt={meta.title} loading="lazy" />
                      </div>

                      <div className="wk-featured-body">
                        <div className="wk-featured-top">
                          <div className="wk-brand-pair">
                            <BrandLogo id={meta.brandId} size={32} />
                            <span className="wk-meta ds-num">
                              {formatProjectMeta(meta.category, meta.year, lang)}
                            </span>
                          </div>
                          {id === 'formatto' && (
                            <Tag kind="status" status="in-progress">
                              {lang === 'zh'
                                ? STATUS_LABELS['in-progress'].zh
                                : STATUS_LABELS['in-progress'].en}
                            </Tag>
                          )}
                        </div>

                        <h4>{meta.title}</h4>
                        <p>{lang === 'zh' ? meta.summaryZh : meta.summaryEn}</p>

                        <div className="wk-featured-foot">
                          <div className="wk-tags-inline">
                            <Tag kind="category">
                              {lang === 'zh'
                                ? WORK_CATEGORIES[meta.category].zh
                                : WORK_CATEGORIES[meta.category].en}
                            </Tag>
                            {meta.secondaryRole && (
                              <Tag kind="role">
                                {lang === 'zh' ? meta.secondaryRole.zh : meta.secondaryRole.en}
                              </Tag>
                            )}
                          </div>
                          <span className="wk-open-link">
                            {copy.viewCase}
                            <ArrowUpRight size={14} strokeWidth={1.6} />
                          </span>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </section>
          )}

          {/* TIER 2 — STANDARD PROJECT INDEX (Scannable Rows or Visual Grid) */}
          {visibleIndex.length > 0 && (
            <>
              {visibleFeatured.length > 0 && <Divider />}
              <section className="wk-section">
                <div className="wk-subhead">
                  <span className="wk-eyebrow">{copy.indexEyebrow}</span>
                  <h3>{copy.indexTitle}</h3>
                </div>

                {layoutMode === 'rows' ? (
                  <div className="wk-rows-list">
                    {visibleIndex.map((id) => {
                      const meta = CANONICAL_PROJECTS[id];
                      const poster = CASE_PREVIEWS[id]?.poster ?? `/assets/previews/${id}.jpg`;

                      return (
                        <button
                          key={id}
                          type="button"
                          className="wk-project-row"
                          onClick={() => openCase(id)}
                        >
                          <BrandLogo id={meta.brandId} size={20} />

                          <div className="wk-row-title-col">
                            <strong>{meta.title}</strong>
                            <span>{lang === 'zh' ? meta.summaryZh : meta.summaryEn}</span>
                          </div>

                          <div className="wk-row-thumb" aria-hidden="true">
                            <img src={poster} alt="" loading="lazy" />
                          </div>

                          <span className="wk-row-meta ds-num">
                            {formatProjectMeta(meta.category, meta.year, lang)}
                          </span>

                          <ArrowUpRight size={15} strokeWidth={1.6} className="wk-row-arrow" />
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="wk-cards-grid">
                    {visibleIndex.map((id) => {
                      const meta = CANONICAL_PROJECTS[id];
                      const poster = CASE_PREVIEWS[id]?.poster ?? `/assets/previews/${id}.jpg`;

                      return (
                        <Card
                          key={id}
                          className="wk-grid-card"
                          role="button"
                          tabIndex={0}
                          onClick={() => openCase(id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              openCase(id);
                            }
                          }}
                        >
                          <div className="wk-grid-top">
                            <BrandLogo id={meta.brandId} size={24} />
                            <span className="wk-meta ds-num">
                              {formatProjectMeta(meta.category, meta.year, lang)}
                            </span>
                          </div>

                          <div className="wk-grid-media">
                            <img src={poster} alt={meta.title} loading="lazy" />
                          </div>

                          <h4>{meta.title}</h4>
                          <p>{lang === 'zh' ? meta.summaryZh : meta.summaryEn}</p>

                          <div className="wk-grid-foot">
                            <Tag kind="category">
                              {lang === 'zh'
                                ? WORK_CATEGORIES[meta.category].zh
                                : WORK_CATEGORIES[meta.category].en}
                            </Tag>
                            <ArrowUpRight size={14} strokeWidth={1.6} className="wk-row-arrow" />
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </section>
            </>
          )}

          {/* TIER 3 — CREATIVE TOOLS COMPACT COLLECTION */}
          {showTools && (
            <>
              <Divider />
              <section className="wk-section">
                <div className="wk-subhead-row">
                  <div className="wk-subhead">
                    <span className="wk-eyebrow">
                      <CategorySymbol id="tools" size={13} />
                      {copy.toolsEyebrow}
                    </span>
                    <h3>{copy.toolsTitle}</h3>
                    <p className="ds-muted">{copy.toolsDesc}</p>
                  </div>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setView('playground');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    {copy.inspectTools}
                    <ArrowUpRight size={14} strokeWidth={1.6} />
                  </Button>
                </div>

                <div className="wk-tools-rows">
                  {AE_TOOL_IDS.map((id) => {
                    const item = byId.get(id);
                    if (!item) return null;
                    return (
                      <div key={id} className="wk-tool-row">
                        <BrandLogo id={id} size={24} />
                        <div className="wk-tool-copy">
                          <strong>{item.title}</strong>
                          <span>{item.summary}</span>
                        </div>
                        <span className="wk-meta ds-num">CREATIVE TECH · 2026</span>
                        <div className="wk-tool-links">
                          {item.href && (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noreferrer"
                              className="wk-ext-link"
                            >
                              GitHub <ExternalLink size={12} strokeWidth={1.6} />
                            </a>
                          )}
                          {item.docHref && (
                            <a
                              href={item.docHref}
                              target="_blank"
                              rel="noreferrer"
                              className="wk-ext-link"
                            >
                              Docs <ExternalLink size={12} strokeWidth={1.6} />
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
