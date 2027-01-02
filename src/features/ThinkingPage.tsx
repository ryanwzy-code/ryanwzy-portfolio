import { useState } from 'react';
import { motion } from 'motion/react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { BEZIER_TOKENS, scaledBezier } from '../design-system/motion/tokens';
import {
  THINKING_BY_LANG,
  type ArchiveCategoryId,
  type ThinkingTab,
} from '../content/thinking';
import {
  Badge,
  Card,
  Divider,
  SegmentedControl,
  Tag,
} from '../design-system/primitives/Primitives';
import { SectionHeader } from '../design-system/containers/Containers';
import './ThinkingPage.css';

export function ThinkingPage() {
  const { lang, speed } = useDesignSystem();
  const data = THINKING_BY_LANG[lang];
  const [tab, setTab] = useState<ThinkingTab>('essays');
  const [archiveCategory, setArchiveCategory] = useState<'all' | ArchiveCategoryId>('all');
  const [expandedEssayId, setExpandedEssayId] = useState<string | null>(null);

  const visibleArchive =
    archiveCategory === 'all'
      ? data.archiveItems
      : data.archiveItems.filter((item) => item.category === archiveCategory);

  return (
    <motion.section
      className="think-page"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
    >
      <SectionHeader badge={data.eyebrow} title={data.title} description={data.lead} />

      <div className="think-tabs-bar">
        <SegmentedControl
          ariaLabel="Thinking sections"
          value={tab}
          onChange={setTab}
          options={[
            { value: 'essays', label: data.tabs.essays },
            { value: 'notes', label: data.tabs.notes },
            { value: 'logs', label: data.tabs.logs },
            { value: 'archive', label: data.tabs.archive },
          ]}
        />
      </div>

      {tab === 'essays' && (
        <div className="think-section">
          <p className="ds-muted think-intro">{data.essaysIntro}</p>
          <div className="think-essay-list">
            {data.essays.map((essay) => {
              const isOpen = expandedEssayId === essay.id;
              return (
                <article key={essay.id} className="think-essay-row">
                  <button
                    type="button"
                    className="think-essay-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedEssayId(isOpen ? null : essay.id)}
                  >
                    <span className="think-essay-idx ds-num">{essay.index}</span>
                    <span className="think-essay-content">
                      <span className="think-essay-meta">
                        <span>{essay.topic}</span>
                        <span>·</span>
                        <span className="ds-num">{essay.date}</span>
                        <span>·</span>
                        <span>{essay.readingTime}</span>
                      </span>
                      <strong className="think-essay-title">{essay.title}</strong>
                      <span className="ds-muted think-essay-excerpt">{essay.excerpt}</span>
                    </span>
                    <Badge emphasis="neutral">{data.statusLabels[essay.status]}</Badge>
                  </button>
                  {isOpen && (
                    <div className="think-essay-draft-note">
                      <p className="ds-muted">
                        {lang === 'zh'
                          ? '该选题目前处于大纲与素材积累阶段，尚未正式成文。发布后将在此展示完整正文与延伸阅读。'
                          : 'This essay is currently in outline and note-gathering stage. Full text and references will appear here once written.'}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'notes' && (
        <div className="think-section">
          {data.notes.length === 0 ? (
            <Card className="think-empty-card">
              <Badge>{data.tabs.notes}</Badge>
              <h3>{data.notesEmptyTitle}</h3>
              <p className="ds-muted">{data.notesEmptyBody}</p>
            </Card>
          ) : (
            <div className="think-notes-grid">
              {data.notes.map((n) => (
                <Card key={n.id} className="think-note-card">
                  <div className="think-note-head">
                    <Tag tone="subtle">{n.category}</Tag>
                    <span className="ds-muted ds-num">{n.date}</span>
                  </div>
                  <p>{n.body}</p>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'logs' && (
        <div className="think-section">
          <p className="ds-muted think-intro">{data.logsIntro}</p>
          <div className="think-logs-list">
            {data.logs.map((log) => (
              <Card key={log.id} className="think-log-card">
                <div className="think-log-head">
                  <div className="think-log-meta">
                    <Badge emphasis="accent">{log.project}</Badge>
                    <span className="ds-muted ds-num">{log.date}</span>
                  </div>
                  <Tag tone="subtle">{data.statusLabels[log.status]}</Tag>
                </div>
                <h3>{log.title}</h3>
                <p className="ds-muted">{log.summary}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tab === 'archive' && (
        <div className="think-section">
          <p className="ds-muted think-intro">{data.archiveIntro}</p>

          <div className="think-archive-filters" role="group" aria-label="Archive categories">
            <Tag active={archiveCategory === 'all'} onClick={() => setArchiveCategory('all')}>
              {lang === 'zh' ? '全部' : 'All'}
            </Tag>
            {data.archiveCategories.map((cat) => (
              <Tag
                key={cat.id}
                active={archiveCategory === cat.id}
                onClick={() => setArchiveCategory(cat.id)}
              >
                {cat.label}
              </Tag>
            ))}
          </div>

          <div className="think-archive-taxonomy">
            {data.archiveCategories
              .filter((c) => archiveCategory === 'all' || c.id === archiveCategory)
              .map((cat) => (
                <div key={cat.id} className="think-archive-cat">
                  <strong>{cat.label}</strong>
                  <span className="ds-muted">{cat.description}</span>
                </div>
              ))}
          </div>

          <Divider />

          {visibleArchive.length === 0 ? (
            <Card className="think-empty-card">
              <Badge>{data.tabs.archive}</Badge>
              <h3>{data.archiveEmptyTitle}</h3>
              <p className="ds-muted">{data.archiveEmptyBody}</p>
            </Card>
          ) : (
            <div className="think-archive-grid">
              {visibleArchive.map((item) => (
                <Card key={item.id} className="think-archive-card">
                  {item.imageSrc && (
                    <img src={item.imageSrc} alt={item.title} className="think-archive-img" />
                  )}
                  <div className="think-archive-body">
                    <span className="ds-muted ds-num">{item.date}</span>
                    <h3>{item.title}</h3>
                    <p className="ds-muted">{item.note}</p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </motion.section>
  );
}
