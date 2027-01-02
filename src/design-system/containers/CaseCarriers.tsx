import { useEffect, useId, useState } from 'react';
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
  caption?: string;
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
 * Supports organic masonry layout and smooth shared-element Lightbox zoom with blurred backdrop.
 */
export function ShowcaseGallery({
  title,
  description,
  columns = 3,
  aspect = '4/3',
  layout = 'grid',
  showCaptions = true,
  enableLightbox = true,
  items,
}: {
  title: string;
  description?: string;
  columns?: 2 | 3 | 4;
  aspect?: MediaAspect;
  layout?: 'grid' | 'masonry';
  showCaptions?: boolean;
  enableLightbox?: boolean;
  items: CarrierAsset[];
}) {
  const { speed } = useDesignSystem();
  const galleryId = useId();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const activeItem = activeIdx !== null ? items[activeIdx] ?? null : null;

  useEffect(() => {
    if (activeIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIdx(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIdx((i) => (i === null ? null : (i + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIdx, items.length]);

  const openLightbox = (idx: number) => {
    if (!enableLightbox || !items[idx]?.src) return;
    setActiveIdx(idx);
  };

  const stepLightbox = (delta: number) => {
    setActiveIdx((i) => (i === null ? null : (i + delta + items.length) % items.length));
  };

  return (
    <section data-slot="showcase-gallery" className="ds-gallery-block">
      <div className="ds-gallery-head">
        <h3>{title}</h3>
        {description && <p className="ds-muted">{description}</p>}
      </div>
      {layout === 'masonry' ? (
        <div className="ds-gallery-masonry" data-columns={columns}>
          {items.map((item, idx) => {
            const layoutKey = `${galleryId}-item-${idx}`;
            return (
              <motion.figure
                key={`${item.label}-${item.src ?? idx}`}
                layoutId={enableLightbox && item.src ? layoutKey : undefined}
                transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
                className={`ds-gallery-masonry-item${enableLightbox && item.src ? ' ds-gallery-clickable' : ''}`}
                title={item.label}
                role={enableLightbox && item.src ? 'button' : undefined}
                tabIndex={enableLightbox && item.src ? 0 : undefined}
                onClick={() => openLightbox(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(idx);
                  }
                }}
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
                {showCaptions && (
                  <figcaption className="ds-gallery-caption">
                    <span className="ds-gallery-caption-title">{item.label}</span>
                    {item.caption && (
                      <span className="ds-gallery-caption-note">{item.caption}</span>
                    )}
                  </figcaption>
                )}
              </motion.figure>
            );
          })}
        </div>
      ) : (
        <div className="ds-gallery-grid" data-columns={columns}>
          {items.map((item, idx) => {
            const layoutKey = `${galleryId}-item-${idx}`;
            return (
              <motion.figure
                key={`${item.label}-${item.src ?? idx}`}
                layoutId={enableLightbox && item.src ? layoutKey : undefined}
                transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
                className={`ds-gallery-item${enableLightbox && item.src ? ' ds-gallery-clickable' : ''}`}
                role={enableLightbox && item.src ? 'button' : undefined}
                tabIndex={enableLightbox && item.src ? 0 : undefined}
                onClick={() => openLightbox(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(idx);
                  }
                }}
              >
                <MediaFrame
                  src={item.src}
                  alt={item.label}
                  type={item.type}
                  aspect={aspect}
                  placeholderLabel={item.label}
                />
                {showCaptions && (
                  <figcaption className="ds-gallery-caption">
                    <span className="ds-gallery-caption-title">{item.label}</span>
                    {item.caption && (
                      <span className="ds-gallery-caption-note">{item.caption}</span>
                    )}
                  </figcaption>
                )}
              </motion.figure>
            );
          })}
        </div>
      )}

      <AnimatePresence>
        {activeItem && activeIdx !== null && (
          <motion.div
            key="ds-gallery-lightbox-backdrop"
            className="ds-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={scaledBezier(BEZIER_TOKENS.snappy, speed)}
            onClick={() => setActiveIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.label}
          >
            <div className="ds-lightbox-shell" onClick={(e) => e.stopPropagation()}>
              <motion.div
                layoutId={`${galleryId}-item-${activeIdx}`}
                transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
                className="ds-lightbox-stage"
              >
                {activeItem.type === 'video' ? (
                  <video
                    key={activeItem.src}
                    src={activeItem.src}
                    className="ds-lightbox-media"
                    controls
                    autoPlay
                    loop
                    playsInline
                  />
                ) : (
                  <img
                    src={activeItem.src}
                    alt={activeItem.label}
                    className="ds-lightbox-media"
                  />
                )}
              </motion.div>

              <motion.div
                className="ds-lightbox-footer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={scaledBezier(BEZIER_TOKENS.breath, speed)}
              >
                <div className="ds-lightbox-meta">
                  <strong className="ds-lightbox-title">{activeItem.label}</strong>
                  {activeItem.caption && (
                    <span className="ds-lightbox-caption">{activeItem.caption}</span>
                  )}
                </div>

                <div className="ds-lightbox-controls">
                  <Tag tone="subtle">{activeItem.type === 'video' ? 'VIDEO' : 'STILL'}</Tag>
                  <Tag tone="subtle">
                    {activeIdx + 1} / {items.length}
                  </Tag>
                  {items.length > 1 && (
                    <>
                      <Button variant="subtle" onClick={() => stepLightbox(-1)} aria-label="Previous item">
                        ←
                      </Button>
                      <Button variant="subtle" onClick={() => stepLightbox(1)} aria-label="Next item">
                        →
                      </Button>
                    </>
                  )}
                  <Button variant="subtle" onClick={() => setActiveIdx(null)} aria-label="Close preview">
                    ✕
                  </Button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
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
