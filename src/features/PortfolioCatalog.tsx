import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { BEZIER_TOKENS, scaledBezier } from '../design-system/motion/tokens';
import {
  CODE_SUBGROUPS_BY_LANG,
  getCatalogItems,
  MOTION_FILTER_TAGS,
  PORTFOLIO_PILLARS_BY_LANG,
  type CatalogItem,
  type MotionFilterTag,
  type PillarId,
} from '../content/catalog';
import { CASE_PREVIEWS, CASE_STUDY_IDS } from '../content/cases';
import { Badge, Button, Card, Tag } from '../design-system/primitives/Primitives';
import { MediaGrid, ProjectTile, SectionHeader } from '../design-system/containers/Containers';
import { FireflyCaseStudy } from './FireflyCaseStudy';
import { CaseStudyView } from './CaseStudyView';
import './PortfolioCatalog.css';

const INTERACTIVE_CASES = new Set<string>(CASE_STUDY_IDS);

type FilterId = 'all' | PillarId;

const CATALOG_UI_COPY = {
  en: {
    badge: 'Selected Work & Engineering',
    heading: 'Portfolio Index',
    subhead:
      'Motion design works filterable by discipline, paired with self-built After Effects plugins, scripts, and native macOS apps.',
    all: 'All',
    tags: 'Tags',
    openCase: 'Open Case',
    github: 'GitHub',
    docs: 'Documentation',
  },
  zh: {
    badge: '精选作品与工程项目',
    heading: '作品索引',
    subhead: '商业与产品动态设计作品，以及自研 After Effects 插件脚本与 macOS 效率工具。',
    all: '全部',
    tags: '标签',
    openCase: '查看案例',
    github: 'GitHub',
    docs: 'Documentation',
  },
} as const;

function CatalogCard({
  item,
  openCaseLabel,
  githubLabel,
  docsLabel,
  onOpenCase,
}: {
  item: CatalogItem;
  openCaseLabel: string;
  githubLabel: string;
  docsLabel: string;
  onOpenCase?: (id: string) => void;
}) {
  const isInteractiveCase = INTERACTIVE_CASES.has(item.id) && Boolean(onOpenCase);
  const preview = CASE_PREVIEWS[item.id];

  if (preview && isInteractiveCase) {
    return (
      <ProjectTile
        title={item.title}
        year={item.year}
        category={item.category}
        summary={item.summary}
        tags={item.tags}
        mediaSrc={preview.poster}
        previewVideoSrc={preview.video}
        actionLabel={openCaseLabel}
        onOpen={() => onOpenCase?.(item.id)}
      />
    );
  }

  return (
    <Card
      className={isInteractiveCase ? 'cat-card-clickable' : ''}
      onClick={isInteractiveCase ? () => onOpenCase?.(item.id) : undefined}
      role={isInteractiveCase ? 'button' : undefined}
      tabIndex={isInteractiveCase ? 0 : undefined}
      onKeyDown={
        isInteractiveCase
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenCase?.(item.id);
              }
            }
          : undefined
      }
    >
      <div className="cat-card-inner">
        <div className="ds-project-meta">
          <span>{item.category}</span>
          <span>{item.year}</span>
        </div>
        <h4 className="ds-project-title">{item.title}</h4>
        <p className="ds-muted cat-summary">{item.summary}</p>
        <div className="cat-footer">
          <div className="cat-tags">
            {item.tags.map((tag) => (
              <Tag key={tag.label} tone={tag.tone}>
                {tag.label}
              </Tag>
            ))}
          </div>
          <div className="cat-actions">
            {item.docHref && (
              <a
                href={item.docHref}
                target="_blank"
                rel="noreferrer"
                className="cat-link"
                onClick={(e) => e.stopPropagation()}
              >
                {docsLabel} ↗
              </a>
            )}
            {item.href && (
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className="cat-link cat-link-secondary"
                onClick={(e) => e.stopPropagation()}
              >
                {githubLabel} &rarr;
              </a>
            )}
            {isInteractiveCase && (
              <span className="cat-link">{openCaseLabel} &rarr;</span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

export function PortfolioCatalog() {
  const { speed, lang, activeCaseId, setActiveCaseId } = useDesignSystem();
  const [activePillar, setActivePillar] = useState<FilterId>('all');
  const [activeTag, setActiveTag] = useState<MotionFilterTag | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const ui = CATALOG_UI_COPY[lang];
  const catalogItems = getCatalogItems(lang);
  const pillars = PORTFOLIO_PILLARS_BY_LANG[lang];
  const codeSubgroups = CODE_SUBGROUPS_BY_LANG[lang];

  const visiblePillars =
    activePillar === 'all' ? pillars : pillars.filter((p) => p.id === activePillar);

  const showTagFilter = activePillar === 'all' || activePillar === 'motion';

  const handleOpenCase = (id: string) => {
    setActiveCaseId(id);
    window.requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleCloseCase = () => {
    setActiveCaseId(null);
    window.requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <section id="work" ref={sectionRef} className="ds-section">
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
            key={`portfolio-index-${lang}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
          >
            <SectionHeader badge={ui.badge} title={ui.heading} description={ui.subhead} />

            <div className="cat-filter-bar" role="tablist" aria-label="Filter portfolio pillars">
              <Button
                variant={activePillar === 'all' ? 'primary' : 'subtle'}
                onClick={() => setActivePillar('all')}
              >
                {ui.all} ({catalogItems.length})
              </Button>
              {pillars.map((pillar) => {
                const count = catalogItems.filter((i) => i.pillar === pillar.id).length;
                return (
                  <Button
                    key={pillar.id}
                    variant={activePillar === pillar.id ? 'primary' : 'subtle'}
                    onClick={() => {
                      setActivePillar(pillar.id);
                      if (pillar.id === 'code-tools') setActiveTag(null);
                    }}
                  >
                    {pillar.label} ({count})
                  </Button>
                );
              })}
            </div>

            {showTagFilter && (
              <div className="cat-tag-filter-bar" aria-label="Filter motion works by tag">
                <span className="cat-tag-label">{ui.tags}</span>
                <Tag active={activeTag === null} onClick={() => setActiveTag(null)}>
                  {ui.all}
                </Tag>
                {MOTION_FILTER_TAGS.map((tag) => {
                  const count = catalogItems.filter(
                    (i) => i.pillar === 'motion' && i.filterTags?.includes(tag)
                  ).length;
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
            )}

            <div className="cat-pillars-stack">
              {visiblePillars.map((pillar) => {
                let items = catalogItems.filter((i) => i.pillar === pillar.id);

                if (pillar.id === 'motion' && activeTag) {
                  items = items.filter((i) => i.filterTags?.includes(activeTag));
                }

                if (pillar.id === 'code-tools') {
                  return (
                    <div key={pillar.id} id="code" className="cat-pillar-block">
                      <div className="cat-pillar-head">
                        <h3>{pillar.label}</h3>
                        <p className="ds-muted">{pillar.description}</p>
                      </div>

                      <div className="cat-code-subgroups">
                        {codeSubgroups.map((sub) => {
                          const subItems = items.filter((i) => i.codeSubgroup === sub.id);
                          return (
                            <div key={sub.id} className="cat-subgroup-block">
                              <div className="cat-subgroup-head">
                                <Badge>{sub.title}</Badge>
                                <span className="ds-muted">{sub.subtitle}</span>
                              </div>
                              <MediaGrid columns={2}>
                                {subItems.map((item) => (
                                  <CatalogCard
                                    key={item.id}
                                    item={item}
                                    openCaseLabel={ui.openCase}
                                    githubLabel={ui.github}
                                    docsLabel={ui.docs}
                                  />
                                ))}
                              </MediaGrid>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={pillar.id} className="cat-pillar-block">
                    <div className="cat-pillar-head">
                      <div className="cat-pillar-title-row">
                        <h3>{pillar.label}</h3>
                        {pillar.id === 'motion' && activeTag && (
                          <Tag active>{activeTag}</Tag>
                        )}
                      </div>
                      <p className="ds-muted">{pillar.description}</p>
                    </div>
                    <MediaGrid columns={2}>
                      {items.map((item) => (
                        <CatalogCard
                          key={item.id}
                          item={item}
                          openCaseLabel={ui.openCase}
                          githubLabel={ui.github}
                          docsLabel={ui.docs}
                          onOpenCase={handleOpenCase}
                        />
                      ))}
                    </MediaGrid>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
