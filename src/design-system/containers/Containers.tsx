import React, { useEffect, useRef, useState } from 'react';
import { useDesignSystem } from '../motion/MotionContext';
import type { ThemeId } from '../themes/registry';
import { Badge, Button, Tag, TypewriterText, type TagTone } from '../primitives/Primitives';
import {
  CategorySymbol,
  ThemeMotif,
  type CategorySymbolId,
} from '../identity/Identity';
import './Containers.css';

/* ============================================================================
 * 1. SectionHeader — Unified editorial rhythm for every page section
 * Anatomy: [Symbol + Eyebrow] -> [Title] -> [Description] | [Right Action]
 * ============================================================================ */
interface SectionHeaderProps {
  eyebrow?: string;
  badge?: string;
  symbol?: CategorySymbolId;
  title: string;
  description?: string;
  action?: React.ReactNode;
  showDivider?: boolean;
  showThemeMotif?: boolean;
}

export function SectionHeader({
  eyebrow,
  badge,
  symbol,
  title,
  description,
  action,
  showDivider = false,
  showThemeMotif = false,
}: SectionHeaderProps) {
  const { theme } = useDesignSystem();
  const label = eyebrow ?? badge;

  return (
    <header
      data-slot="section-header"
      data-divider={showDivider ? 'true' : undefined}
      className="ds-section-head-row"
    >
      <div className="ds-section-head-copy">
        {label && (
          <div className="ds-section-eyebrow">
            {symbol && <CategorySymbol id={symbol} size={14} />}
            <span>{label}</span>
            {showThemeMotif && <ThemeMotif theme={theme} size={12} />}
          </div>
        )}
        <h2>{title}</h2>
        {description && <p className="ds-section-desc">{description}</p>}
      </div>
      {action && <div className="ds-section-head-action">{action}</div>}
    </header>
  );
}

/* ============================================================================
 * 2. MediaFrame — Unified Image / GIF / MP4 Carrier (synced with global speed)
 * ============================================================================ */
export type MediaAspect = '16/9' | '4/3' | '1/1' | '9/19.5' | 'auto';

interface MediaFrameProps {
  src?: string;
  type?: 'image' | 'gif' | 'video';
  alt: string;
  aspect?: MediaAspect;
  fit?: 'cover' | 'contain';
  hoverPlay?: boolean;
  poster?: string;
  placeholderLabel?: string;
  className?: string;
}

export function MediaFrame({
  src,
  type = 'image',
  alt,
  aspect = '16/9',
  fit = 'cover',
  hoverPlay = false,
  poster,
  placeholderLabel,
  className = '',
}: MediaFrameProps) {
  const { speed } = useDesignSystem();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  }, [speed, src]);

  const handleMouseEnter = () => {
    if (hoverPlay && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (hoverPlay && videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      data-slot="media-frame"
      data-aspect={aspect}
      className={`ds-media-frame ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {!src ? (
        <div className="ds-media-placeholder">
          <span>{placeholderLabel ?? alt}</span>
        </div>
      ) : type === 'video' ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          className="ds-media-el"
          style={{ objectFit: fit }}
          autoPlay={!hoverPlay}
          loop
          muted
          playsInline
        />
      ) : (
        <img src={src} alt={alt} className="ds-media-el" style={{ objectFit: fit }} />
      )}
    </div>
  );
}

/* ============================================================================
 * 3. ReelStage — Screening-room Showreel container with playback & speed sync
 * ============================================================================ */
interface ReelStageProps {
  src?: string;
  poster?: string;
  title?: string;
  durationLabel?: string;
}

export function ReelStage({
  src,
  poster,
  title = 'Showreel',
  durationLabel = '16:9 · 60fps',
}: ReelStageProps) {
  const { speed } = useDesignSystem();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(Boolean(src));
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  }, [speed, src]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const replay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
    setPlaying(true);
  };

  return (
    <div data-slot="reel-stage" className="ds-reel-stage">
      <div className="ds-reel-viewport">
        {src ? (
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            className="ds-media-el"
            autoPlay
            loop
            muted={muted}
            playsInline
          />
        ) : (
          <div className="ds-media-placeholder">
            <strong>{title}</strong>
            <span className="ds-muted">Ready for Showreel MP4 · {durationLabel}</span>
          </div>
        )}
      </div>

      <div className="ds-reel-bar">
        <div className="ds-reel-meta">
          <strong>{title}</strong>
          <span className="ds-muted">
            {durationLabel} · Speed {speed}x
          </span>
        </div>
        <div className="ds-reel-actions">
          <Button variant="subtle" onClick={togglePlay} disabled={!src}>
            {playing ? 'Pause' : 'Play'}
          </Button>
          <Button variant="ghost" onClick={replay} disabled={!src}>
            Replay
          </Button>
          <Button variant="ghost" onClick={toggleMute} disabled={!src}>
            {muted ? 'Unmute' : 'Mute'}
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. ProjectTile — Visual Cover + Metadata + Layer 3 Tags Index Card
 * ============================================================================ */
export interface ProjectTileTag {
  label: string;
  tone?: TagTone;
}

interface ProjectTileProps {
  title: string;
  year: string;
  category: string;
  summary: string;
  tags: ProjectTileTag[];
  mediaSrc?: string;
  previewVideoSrc?: string;
  mediaType?: 'image' | 'gif' | 'video';
  actionLabel?: string;
  href?: string;
  external?: boolean;
  onOpen?: () => void;
}

export function ProjectTile({
  title,
  year,
  category,
  summary,
  tags,
  mediaSrc,
  previewVideoSrc,
  mediaType = 'image',
  actionLabel,
  href,
  external,
  onOpen,
}: ProjectTileProps) {
  const interactive = Boolean(onOpen);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const handleEnter = () => {
    setHovered(true);
  };

  const handleLeave = () => {
    setHovered(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !previewVideoSrc) return;
    if (hovered) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [hovered, videoReady, previewVideoSrc]);

  return (
    <article
      data-slot="project-tile"
      data-hovered={hovered || undefined}
      className={`ds-project-tile ${interactive ? 'is-clickable' : ''}`}
      onClick={onOpen}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpen?.();
              }
            }
          : undefined
      }
    >
      {(mediaSrc || previewVideoSrc) && (
        <div className="ds-tile-cover-wrap">
          <div className="ds-tile-cover-zoom">
            {mediaSrc ? (
              <img
                src={mediaSrc}
                alt={title}
                className="ds-tile-cover-poster"
                loading="lazy"
              />
            ) : (
              <MediaFrame
                src={mediaSrc}
                type={mediaType}
                alt={title}
                aspect="16/9"
                className="ds-tile-media"
              />
            )}
            {previewVideoSrc && (
              <video
                ref={videoRef}
                src={hovered || videoReady ? previewVideoSrc : undefined}
                poster={mediaSrc}
                className="ds-tile-preview-video"
                data-visible={hovered && videoReady ? 'true' : 'false'}
                onCanPlay={() => setVideoReady(true)}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
              />
            )}
          </div>
          {summary && (
            <div className="ds-tile-hud" data-visible={hovered ? 'true' : 'false'}>
              <p className="ds-tile-hud-copy">
                <TypewriterText text={summary} active={hovered} />
              </p>
            </div>
          )}
        </div>
      )}

      <div className="ds-tile-body">
        <div className="ds-tile-head">
          <h4 className="ds-project-title ds-tile-title">{title}</h4>
          <span className="ds-tile-year-arrow">
            <span className="ds-num">{year}</span>
            {(interactive || href) && (
              <span className="ds-tile-arrow" aria-hidden="true">
                ↗
              </span>
            )}
          </span>
        </div>
        <div className="ds-tile-subrow">
          <span className="ds-tile-category">{category}</span>
          <div className="ds-tile-tags">
            {tags.slice(0, 3).map((t) => (
              <Tag key={t.label} tone={t.tone}>
                {t.label}
              </Tag>
            ))}
          </div>
        </div>
        {href && (
          <a
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            className="ds-tile-link"
            onClick={(e) => e.stopPropagation()}
          >
            {actionLabel ?? 'Open'} &rarr;
          </a>
        )}
      </div>
    </article>
  );
}

/* ============================================================================
 * 5. DeviceStage — Unified-Width, Per-Scene Height & Chrome Mobile Container
 * ============================================================================ */
interface DeviceStageProps {
  width: number;
  height: number;
  radius?: number;
  borderStyle?: 'none' | 'subtle' | 'strong' | 'accent';
  borderWidth?: number;
  showStatusBar?: boolean;
  showHomeBar?: boolean;
  label?: string;
  children: React.ReactNode;
}

export function DeviceStage({
  width,
  height,
  radius = 38,
  borderStyle = 'subtle',
  borderWidth = 1,
  showStatusBar = false,
  showHomeBar = false,
  label,
  children,
}: DeviceStageProps) {
  return (
    <div
      data-slot="device-stage"
      data-border={borderStyle}
      className="ds-device-stage"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        borderRadius: `${radius}px`,
        borderWidth: borderStyle === 'none' ? '0px' : `${borderWidth}px`,
      }}
      aria-label={label}
    >
      {showStatusBar && (
        <div className="ds-stage-status" aria-hidden="true">
          <span>9:41</span>
          <span className="ds-stage-island" />
          <span>5G</span>
        </div>
      )}
      <div className="ds-stage-content">{children}</div>
      {showHomeBar && <div className="ds-stage-homebar" aria-hidden="true" />}
    </div>
  );
}

/* ============================================================================
 * 6. CaseShell — On-Demand Case Study Wrapper with Local Theme Scoping & Close
 * ============================================================================ */
interface CaseShellProps {
  id?: string;
  theme?: ThemeId;
  title: string;
  summary?: string;
  badges?: string[];
  logoSrc?: string;
  onClose?: () => void;
  children: React.ReactNode;
}

export function CaseShell({
  id,
  theme,
  title,
  summary,
  badges = [],
  logoSrc,
  onClose,
  children,
}: CaseShellProps) {
  useEffect(() => {
    if (!onClose) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <section id={id} data-theme={theme} data-slot="case-shell" className="ds-case-shell">
      <header className="ds-case-header">
        <div className="ds-case-header-top">
          <div className="ds-case-brand-row">
            {logoSrc && <img src={logoSrc} alt="" className="ds-case-logo" />}
            {badges.map((b) => (
              <Badge key={b}>{b}</Badge>
            ))}
          </div>
          {onClose && (
            <Button variant="subtle" onClick={onClose}>
              &times; Close to Index
            </Button>
          )}
        </div>
        <h2>{title}</h2>
        {summary && <p className="ds-muted ds-case-summary">{summary}</p>}
      </header>

      <div className="ds-case-body">{children}</div>

      {onClose && (
        <div className="ds-case-bottom-bar">
          <Button variant="subtle" onClick={onClose}>
            &larr; Close &amp; Back to Index
          </Button>
        </div>
      )}
    </section>
  );
}

/* ============================================================================
 * 7. MediaGrid — Multi-Asset Gallery & A/B Comparison Layout
 * ============================================================================ */
interface MediaGridProps {
  columns?: 2 | 3;
  children: React.ReactNode;
}

export function MediaGrid({ columns = 2, children }: MediaGridProps) {
  return (
    <div data-slot="media-grid" data-columns={columns} className="ds-media-grid">
      {children}
    </div>
  );
}

/* ============================================================================
 * 8. AppTile — Compact Horizontal Showcase Card for Standalone Apps
 * ============================================================================ */
interface AppTileProps {
  title: string;
  year: string;
  category: string;
  summary: string;
  tags: Array<{ label: string; tone?: TagTone }>;
  iconSrc?: string;
  mediaSrc?: string;
  previewVideoSrc?: string;
  actions?: React.ReactNode;
}

export function AppTile({
  title,
  year,
  category,
  summary,
  tags,
  iconSrc,
  mediaSrc,
  previewVideoSrc,
  actions,
}: AppTileProps) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleEnter = () => {
    if (!previewVideoSrc) return;
    setHovered(true);
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    if (!previewVideoSrc) return;
    setHovered(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <article
      data-slot="app-tile"
      data-hovered={hovered || undefined}
      className="ds-app-tile"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {iconSrc ? (
        <div className="ds-app-tile-icon">
          <img src={iconSrc} alt={`${title} app icon`} className="ds-app-tile-icon-img" loading="lazy" />
        </div>
      ) : (mediaSrc || previewVideoSrc) ? (
        <div className="ds-app-tile-media">
          <div className="ds-tile-cover-zoom">
            {mediaSrc && (
              <img
                src={mediaSrc}
                alt={title}
                className="ds-tile-cover-poster"
                loading="lazy"
              />
            )}
            {previewVideoSrc && (
              <video
                ref={videoRef}
                src={previewVideoSrc}
                className="ds-tile-preview-video"
                data-visible={hovered || undefined}
                muted
                loop
                playsInline
                preload="metadata"
              />
            )}
          </div>
        </div>
      ) : null}

      <div className="ds-app-tile-body">
        <div className="ds-app-tile-meta">
          <span>{category}</span>
          <span>{year}</span>
        </div>
        <h4 className="ds-app-tile-title">{title}</h4>
        <p className="ds-muted ds-app-tile-summary">{summary}</p>
        <div className="ds-app-tile-footer">
          <div className="ds-app-tile-tags">
            {tags.map((tag) => (
              <Tag key={tag.label} tone={tag.tone}>
                {tag.label}
              </Tag>
            ))}
          </div>
          {actions && <div className="ds-app-tile-actions">{actions}</div>}
        </div>
      </div>
    </article>
  );
}
