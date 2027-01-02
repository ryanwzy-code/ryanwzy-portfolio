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
import { Badge, Button, Card, Tag, TypewriterText } from '../design-system/primitives/Primitives';
import { AppTile, MediaGrid, ProjectTile, SectionHeader } from '../design-system/containers/Containers';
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

  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleEnter = () => {
    setHovered(true);
    if (!preview?.video) return;
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    setHovered(false);
    if (!preview?.video) return;
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <Card
      className={isInteractiveCase ? 'cat-card-clickable' : ''}
      onClick={isInteractiveCase ? () => onOpenCase?.(item.id) : undefined}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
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
        {preview && (
          <div className="cat-card-cover" data-hovered={hovered || undefined}>
            <div className="ds-tile-cover-zoom">
              <img
                src={preview.poster}
                alt={item.title}
                className="ds-tile-cover-poster"
                loading="lazy"
              />
              {preview.video && (
                <video
                  ref={videoRef}
                  src={preview.video}
                  className="ds-tile-preview-video"
                  data-visible={hovered || undefined}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              )}
            </div>
            {item.summary && (
              <div className="ds-tile-hud" data-visible={hovered ? 'true' : 'false'}>
                <p className="ds-tile-hud-copy">
                  <TypewriterText text={item.summary} active={hovered} />
                </p>
              </div>
            )}
          </div>
        )}
        <div className="ds-tile-head">
          <h4 className="ds-project-title ds-tile-title">{item.title}</h4>
          <span className="ds-tile-year-arrow">
            <span className="ds-num">{item.year}</span>
            {item.docHref && (
              <a
                href={item.docHref}
                target="_blank"
                rel="noreferrer"
                className="cat-icon-link"
                aria-label={docsLabel}
                title={docsLabel}
                onClick={(e) => e.stopPropagation()}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </a>
            )}
            {item.href && (
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className="cat-icon-link"
                aria-label={githubLabel}
                title={githubLabel}
                onClick={(e) => e.stopPropagation()}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
            )}
            {isInteractiveCase && (
              <span className="ds-tile-arrow" aria-label={openCaseLabel}>
                ↗
              </span>
            )}
          </span>
        </div>
        {!preview && item.summary && (
          <p className="ds-muted cat-summary-inline">
            {hovered ? <TypewriterText text={item.summary} active={hovered} /> : item.category}
          </p>
        )}
        <div className="ds-tile-subrow">
          <span className="ds-tile-category">{item.category}</span>
          <div className="ds-tile-tags">
            {item.tags.slice(0, 3).map((tag) => (
              <Tag key={tag.label} tone={tag.tone}>
                {tag.label}
              </Tag>
            ))}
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
  const savedScrollYRef = useRef<number | null>(null);

  const ui = CATALOG_UI_COPY[lang];
  const catalogItems = getCatalogItems(lang);
  const pillars = PORTFOLIO_PILLARS_BY_LANG[lang];
  const codeSubgroups = CODE_SUBGROUPS_BY_LANG[lang];

  const visiblePillars =
    activePillar === 'all' ? pillars : pillars.filter((p) => p.id === activePillar);

  const showTagFilter = activePillar === 'all' || activePillar === 'motion';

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
                              {sub.id === 'standalone-apps' ? (
                                <div className="cat-app-shelf">
                                  {subItems.map((item) => {
                                    const preview = CASE_PREVIEWS[item.id];
                                    return (
                                      <AppTile
                                        key={item.id}
                                        title={item.title}
                                        year={item.year}
                                        category={item.category}
                                        summary={item.summary}
                                        tags={item.tags}
                                        iconSrc={item.id === 'formatto' ? '/assets/previews/formatto-icon.png' : undefined}
                                        mediaSrc={preview?.poster}
                                        previewVideoSrc={preview?.video}
                                        actions={
                                          <>
                                            {item.docHref && (
                                              <a
                                                href={item.docHref}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="cat-icon-link"
                                                aria-label={ui.docs}
                                                title={ui.docs}
                                              >
                                                <svg
                                                  width="16"
                                                  height="16"
                                                  viewBox="0 0 24 24"
                                                  fill="none"
                                                  stroke="currentColor"
                                                  strokeWidth="1.8"
                                                  strokeLinecap="round"
                                                  strokeLinejoin="round"
                                                  aria-hidden="true"
                                                >
                                                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                                                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                                                </svg>
                                              </a>
                                            )}
                                            {item.href && (
                                              <a
                                                href={item.href}
                                                target={item.external ? '_blank' : undefined}
                                                rel={item.external ? 'noreferrer' : undefined}
                                                className="cat-icon-link"
                                                aria-label={ui.github}
                                                title={ui.github}
                                              >
                                                <svg
                                                  width="16"
                                                  height="16"
                                                  viewBox="0 0 24 24"
                                                  fill="currentColor"
                                                  aria-hidden="true"
                                                >
                                                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                                                </svg>
                                              </a>
                                            )}
                                          </>
                                        }
                                      />
                                    );
                                  })}
                                </div>
                              ) : (
                                <MediaGrid columns={3}>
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
                              )}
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
                    <MediaGrid columns={3}>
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
