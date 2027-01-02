import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { Button, Divider, SegmentedControl, Tag } from '../design-system/primitives/Primitives';
import { SectionHeader } from '../design-system/containers/Containers';
import { CategorySymbol } from '../design-system/identity/Identity';
import {
  COLLECTION_CATEGORIES,
  COLLECTION_CATEGORY_ORDER,
  formatLogMeta,
  STATUS_LABELS,
  THINKING_TYPE_ORDER,
  THINKING_TYPES,
  type CollectionCategoryId,
  type ThinkingTypeId,
} from '../data/taxonomy';
import { THINKING_BY_LANG } from '../content/thinking';
import './ThinkingPage.css';

export function ThinkingPage() {
  const { lang } = useDesignSystem();
  const data = THINKING_BY_LANG[lang];
  const [surface, setSurface] = useState<'thinking' | 'collections'>(() =>
    typeof window !== 'undefined' &&
    (window.location.hash === '#archive' || window.location.hash === '#collections')
      ? 'collections'
      : 'thinking'
  );
  const [tab, setTab] = useState<ThinkingTypeId>('essays');
  const [selectedEssayId, setSelectedEssayId] = useState<string | null>(null);
  const [collectionFilter, setCollectionFilter] = useState<CollectionCategoryId | 'all'>('all');

  if (surface === 'collections') {
    return (
      <div className="th-page">
        <div className="th-subnav-bar">
          <Button variant="ghost" onClick={() => setSurface('thinking')}>
            <ArrowLeft size={14} strokeWidth={1.6} />
            {lang === 'zh' ? '返回 Thinking' : 'Back to Thinking'}
          </Button>
        </div>

        <SectionHeader
          eyebrow={data.collectionsEyebrow}
          symbol="collections"
          title={data.collectionsTitle}
          description={data.collectionsLead}
          showDivider
          showThemeMotif
        />

        <div className="th-collection-filters" role="group" aria-label="Collection categories">
          <Tag active={collectionFilter === 'all'} onClick={() => setCollectionFilter('all')}>
            {lang === 'zh' ? '全部' : 'ALL'}
          </Tag>
          {COLLECTION_CATEGORY_ORDER.map((catId) => {
            const cat = COLLECTION_CATEGORIES[catId];
            return (
              <Tag
                key={catId}
                active={collectionFilter === catId}
                onClick={() => setCollectionFilter(catId)}
              >
                {lang === 'zh' ? cat.zh : cat.en}
              </Tag>
            );
          })}
        </div>

        <div className="th-collection-taxonomy">
          {COLLECTION_CATEGORY_ORDER.filter(
            (catId) => collectionFilter === 'all' || collectionFilter === catId
          ).map((catId) => {
            const cat = COLLECTION_CATEGORIES[catId];
            return (
              <div key={catId} className="th-collection-tax-item">
                <span className="th-collection-tax-label">{lang === 'zh' ? cat.zh : cat.en}</span>
                <p>{lang === 'zh' ? cat.descriptionZh : cat.descriptionEn}</p>
              </div>
            );
          })}
        </div>

        <Divider />

        <div className="th-empty-editorial">
          <span className="th-empty-kicker">
            <CategorySymbol id="collections" size={14} />
            {lang === 'zh' ? 'COLLECTIONS · 空策展架' : 'COLLECTIONS · EMPTY SHELF'}
          </span>
          <h3>{data.collectionsEmptyTitle}</h3>
          <p>{data.collectionsEmptyBody}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="th-page">
      <SectionHeader
        eyebrow={data.eyebrow}
        symbol="thinking"
        title={data.title}
        description={data.lead}
        showDivider
        showThemeMotif
        action={
          <Button variant="subtle" onClick={() => setSurface('collections')}>
            <CategorySymbol id="collections" size={14} />
            {lang === 'zh' ? 'Collections 个人收藏' : 'Collections'}
            <ArrowUpRight size={14} strokeWidth={1.6} />
          </Button>
        }
      />

      <div className="th-controls-row">
        <SegmentedControl
          ariaLabel="Thinking content types"
          value={tab}
          onChange={(next) => {
            setTab(next);
            setSelectedEssayId(null);
          }}
          options={THINKING_TYPE_ORDER.map((id) => ({
            value: id,
            label: lang === 'zh' ? THINKING_TYPES[id].zh : THINKING_TYPES[id].en,
          }))}
        />
        <span className="th-tab-hint">
          {lang === 'zh' ? THINKING_TYPES[tab].descriptionZh : THINKING_TYPES[tab].descriptionEn}
        </span>
      </div>

      {/* ESSAYS */}
      {tab === 'essays' && (
        <section className="th-section">
          <p className="th-section-note">{data.essaysIntro}</p>
          <div className="th-editorial-list">
            {data.essays.map((essay) => {
              const expanded = selectedEssayId === essay.id;
              return (
                <article key={essay.id} className="th-editorial-item is-secondary">
                  <button
                    type="button"
                    className="th-editorial-row"
                    aria-expanded={expanded}
                    onClick={() => setSelectedEssayId(expanded ? null : essay.id)}
                  >
                    <span className="th-row-index ds-num">{essay.index}</span>
                    <div className="th-row-body">
                      <span className="th-row-meta ds-num">
                        {essay.topic} · {essay.date}
                      </span>
                      <h3>{essay.title}</h3>
                      <p>{essay.excerpt}</p>
                    </div>
                    <div className="th-row-right">
                      <Tag kind="status" status="planned">
                        {lang === 'zh' ? STATUS_LABELS.planned.zh : STATUS_LABELS.planned.en}
                      </Tag>
                      {expanded ? (
                        <ChevronUp size={15} strokeWidth={1.6} className="th-row-chevron" />
                      ) : (
                        <ChevronDown size={15} strokeWidth={1.6} className="th-row-chevron" />
                      )}
                    </div>
                  </button>

                  {expanded && (
                    <div className="th-draft-drawer">
                      <p>
                        {lang === 'zh'
                          ? '该选题正处于大纲与素材整理阶段，完成后将作为完整文章发布于此。'
                          : 'This essay is currently in outline and research stage. Full long-form text will be published here once finished.'}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* NOTES */}
      {tab === 'notes' && (
        <section className="th-section">
          <div className="th-empty-editorial">
            <span className="th-empty-kicker">
              <CategorySymbol id="notes" size={14} />
              {lang === 'zh' ? 'NOTES · 随记' : 'NOTES'}
            </span>
            <h3>{data.notesEmptyTitle}</h3>
            <p>{data.notesEmptyBody}</p>
          </div>
        </section>
      )}

      {/* LOGS */}
      {tab === 'logs' && (
        <section className="th-section">
          <p className="th-section-note">{data.logsIntro}</p>
          <div className="th-editorial-list">
            {data.logs.map((log, idx) => (
              <article key={log.id} className="th-editorial-item">
                <div className="th-editorial-row is-static">
                  <span className="th-row-index ds-num">0{idx + 1}</span>
                  <div className="th-row-body">
                    <span className="th-row-meta ds-num">
                      {formatLogMeta(
                        log.project.toUpperCase(),
                        lang === 'zh' ? '进行中' : 'ONGOING',
                        log.period
                      )}
                    </span>
                    <h3>{log.title}</h3>
                    <p>{log.summary}</p>
                  </div>
                  <div className="th-row-right">
                    <Tag kind="status" status="in-progress">
                      {lang === 'zh' ? STATUS_LABELS['in-progress'].zh : 'ONGOING'}
                    </Tag>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
