import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useDesignSystem } from '../motion/MotionContext';
import { BEZIER_TOKENS, scaledBezier } from '../motion/tokens';
import { Button, Tag } from '../primitives/Primitives';
import { MediaFrame, type MediaAspect } from './Containers';
import './CaseCarriers.css';

export interface CarrierAsset {
  src?: string;
  type: 'video' | 'image';
  label: string;
}

export interface ChapterItem {
  id: string;
  title: string;
  description: string;
  assets: CarrierAsset[];
}

/**
 * 1. ComparisonSplit
 * Side-by-side A/B visual comparison for brand directions (e.g. Textured vs Clean, Long vs Short).
 */
export function ComparisonSplit({
  title,
  leftLabel,
  rightLabel,
  left,
  right,
}: {
  title: string;
  leftLabel: string;
  rightLabel: string;
  left: CarrierAsset;
  right: CarrierAsset;
}) {
  const renderMedia = (item: CarrierAsset) => {
    if (!item.src) {
      return <MediaFrame aspect="16/9" alt={item.label} placeholderLabel={item.label} />;
    }
    if (item.type === 'video') {
      return (
        <video
          src={item.src}
          className="ds-compare-media"
          controls
          loop
          muted
          playsInline
          preload="metadata"
        />
      );
    }
    return <img src={item.src} alt={item.label} className="ds-compare-media" loading="lazy" />;
  };

  return (
    <section data-slot="comparison-split" className="ds-compare-block">
      <h3 className="ds-compare-title">{title}</h3>
      <div className="ds-compare-grid">
        <div className="ds-compare-pane">
          <span className="ds-compare-label">{leftLabel}</span>
          {renderMedia(left)}
        </div>
        <div className="ds-compare-pane">
          <span className="ds-compare-label">{rightLabel}</span>
          {renderMedia(right)}
        </div>
      </div>
    </section>
  );
}

/**
 * 2. ShowcaseGallery
 * Responsive multi-asset gallery for GIF feature loops, 3D stills, and motion posters.
 */
export function ShowcaseGallery({
  title,
  description,
  columns = 3,
  aspect = '4/3',
  layout = 'grid',
  showCaptions = true,
  items,
}: {
  title: string;
  description?: string;
  columns?: 2 | 3 | 4;
  aspect?: MediaAspect;
  layout?: 'grid' | 'masonry';
  showCaptions?: boolean;
  items: CarrierAsset[];
}) {
  return (
    <section data-slot="showcase-gallery" className="ds-gallery-block">
      <div className="ds-gallery-head">
        <h3>{title}</h3>
        {description && <p className="ds-muted">{description}</p>}
      </div>
      {layout === 'masonry' ? (
        <div className="ds-gallery-masonry" data-columns={columns}>
          {items.map((item) => (
            <figure
              key={`${item.label}-${item.src ?? 'placeholder'}`}
              className="ds-gallery-masonry-item"
              title={item.label}
            >
              {item.src ? (
                item.type === 'video' ? (
                  <video
                    src={item.src}
                    className="ds-gallery-masonry-media"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.label}
                    className="ds-gallery-masonry-media"
                    loading="lazy"
                  />
                )
              ) : (
                <MediaFrame aspect="4/3" alt={item.label} placeholderLabel={item.label} />
              )}
              {showCaptions && <figcaption className="ds-gallery-caption">{item.label}</figcaption>}
            </figure>
          ))}
        </div>
      ) : (
        <div className="ds-gallery-grid" data-columns={columns}>
          {items.map((item) => (
            <figure key={`${item.label}-${item.src ?? 'placeholder'}`} className="ds-gallery-item">
              <MediaFrame
                src={item.src}
                alt={item.label}
                type={item.type}
                aspect={aspect}
                placeholderLabel={item.label}
              />
              {showCaptions && <figcaption className="ds-gallery-caption">{item.label}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

/**
 * 3. ChapterReel
 * Multi-chapter video reel switcher with paired enter/exit transitions.
 */
export function ChapterReel({ chapters }: { chapters: ChapterItem[] }) {
  const { speed } = useDesignSystem();
  const [chapterIdx, setChapterIdx] = useState(0);
  const [clipIdx, setClipIdx] = useState(0);

  const chapter = chapters[chapterIdx] ?? chapters[0];
  const clip = chapter?.assets[clipIdx] ?? chapter?.assets[0];

  if (!chapter || !clip) return null;

  return (
    <section data-slot="chapter-reel" className="ds-chapter-reel">
      {chapters.length > 1 && (
        <div className="ds-chapter-tabs" role="tablist" aria-label="Case chapters">
          {chapters.map((ch, idx) => (
            <Button
              key={ch.id}
              variant={idx === chapterIdx ? 'primary' : 'subtle'}
              onClick={() => {
                setChapterIdx(idx);
                setClipIdx(0);
              }}
            >
              {ch.title}
            </Button>
          ))}
        </div>
      )}

      <div className="ds-chapter-meta">
        <p className="ds-muted">{chapter.description}</p>
        <Tag tone="subtle">
          {clipIdx + 1} / {chapter.assets.length}
        </Tag>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${chapter.id}-${clip.label}`}
          className="ds-chapter-stage"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
        >
          {clip.src ? (
            <video
              src={clip.src}
              className="ds-chapter-video"
              controls
              loop
              muted
              playsInline
              preload="metadata"
            />
          ) : (
            <MediaFrame aspect="16/9" alt={clip.label} placeholderLabel={clip.label} />
          )}
        </motion.div>
      </AnimatePresence>

      {chapter.assets.length > 1 && (
        <div className="ds-chapter-clips">
          {chapter.assets.map((asset, idx) => (
            <Tag
              key={asset.label}
              active={idx === clipIdx}
              onClick={() => setClipIdx(idx)}
            >
              {asset.label}
            </Tag>
          ))}
        </div>
      )}
    </section>
  );
}
