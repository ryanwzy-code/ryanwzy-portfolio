import { useEffect } from 'react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { getCaseStudy } from '../content/cases';
import { CaseShell, ReelStage } from '../design-system/containers/Containers';
import { StatWidget, WidgetGrid } from '../design-system/containers/Widgets';
import {
  ChapterReel,
  ComparisonSplit,
  ShowcaseGallery,
} from '../design-system/containers/CaseCarriers';
import './CaseStudyView.css';

export function CaseStudyView({ caseId, onClose }: { caseId: string; onClose: () => void }) {
  const { lang } = useDesignSystem();
  const data = getCaseStudy(caseId, lang);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!data) return null;

  return (
    <CaseShell
      id={`case-${data.id}`}
      theme={data.theme}
      title={data.title}
      summary={data.summary}
      badges={[data.eyebrow, data.year]}
      onClose={onClose}
    >
      <div className="case-view-stack">
        <WidgetGrid>
          {data.stats.map((st, idx) => (
            <StatWidget
              key={st.eyebrow}
              colSpan={1}
              surface={idx % 2 === 0 ? 'raised' : 'subtle'}
              eyebrow={st.eyebrow}
              value={st.value}
              meta={st.meta}
            />
          ))}
        </WidgetGrid>

        {data.heroReel && (
          <ReelStage
            title={data.heroReel.title}
            src={data.heroReel.src}
            durationLabel={data.heroReel.durationLabel}
          />
        )}

        {data.chapters && data.chapters.length > 0 && <ChapterReel chapters={data.chapters} />}

        {data.comparisons &&
          data.comparisons.map((cmp) => (
            <ComparisonSplit
              key={cmp.title}
              title={cmp.title}
              leftLabel={cmp.leftLabel}
              rightLabel={cmp.rightLabel}
              left={cmp.left}
              right={cmp.right}
            />
          ))}

        {data.gallery && (
          <ShowcaseGallery
            title={data.gallery.title}
            description={data.gallery.description}
            columns={data.gallery.columns}
            aspect={data.gallery.aspect}
            layout={data.gallery.layout}
            showCaptions={data.gallery.showCaptions}
            items={data.gallery.items}
          />
        )}

        {(data.credits || data.tools || data.externalLink) && (
          <footer className="case-credits-bar">
            <span>{[data.credits, data.tools].filter(Boolean).join(' · ')}</span>
            {data.externalLink && (
              <a
                href={data.externalLink.href}
                target="_blank"
                rel="noreferrer"
                className="case-credits-link"
              >
                {data.externalLink.label} ↗
              </a>
            )}
          </footer>
        )}
      </div>
    </CaseShell>
  );
}
