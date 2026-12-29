import React from 'react';
import { MediaFrame, type MediaAspect } from './Containers';
import './Widgets.css';

export type WidgetColSpan = 1 | 2 | 3 | 4;
export type WidgetRowSpan = 1 | 2;
export type WidgetSurface = 'raised' | 'subtle';

/**
 * 1. WidgetGrid
 * 4-column responsive Bento grid governed by --widget-gap and --widget-row-min.
 */
export function WidgetGrid({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div data-slot="widget-grid" className={`ds-widget-grid ${className}`}>
      {children}
    </div>
  );
}

/**
 * 2. WidgetShell
 * Enforced Bento widget container:
 * - Discrete grid sizing (colSpan 1..4, rowSpan 1..2)
 * - Neutral surface hierarchy only ('raised' | 'subtle')
 * - Fixed 3-zone grouping: header -> body -> footer
 * - Strictly obeys One-Edge Rule (--card-edge)
 */
export interface WidgetShellProps {
  colSpan?: WidgetColSpan;
  rowSpan?: WidgetRowSpan;
  surface?: WidgetSurface;
  eyebrow?: string;
  title?: string;
  action?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function WidgetShell({
  colSpan = 1,
  rowSpan = 1,
  surface = 'raised',
  eyebrow,
  title,
  action,
  footer,
  children,
  className = '',
}: WidgetShellProps) {
  return (
    <article
      data-slot="widget-shell"
      data-col={colSpan}
      data-row={rowSpan}
      data-surface={surface}
      className={`ds-widget-shell ${className}`}
    >
      {(eyebrow || title || action) && (
        <header className="ds-widget-head">
          <div className="ds-widget-head-copy">
            {eyebrow && <span className="ds-widget-eyebrow">{eyebrow}</span>}
            {title && <h3 className="ds-widget-title">{title}</h3>}
          </div>
          {action}
        </header>
      )}
      <div className="ds-widget-body">{children}</div>
      {footer && <footer className="ds-widget-footer">{footer}</footer>}
    </article>
  );
}

/**
 * 3. StatWidget
 * Compact telemetry / metric widget using tabular numerals in neutral primary ink.
 */
export function StatWidget({
  eyebrow,
  value,
  meta,
  colSpan = 1,
  surface = 'raised',
}: {
  eyebrow: string;
  value: string;
  meta?: string;
  colSpan?: WidgetColSpan;
  surface?: WidgetSurface;
}) {
  return (
    <WidgetShell
      colSpan={colSpan}
      surface={surface}
      eyebrow={eyebrow}
      footer={meta ? <span>{meta}</span> : undefined}
    >
      <p className="ds-stat-value">{value}</p>
    </WidgetShell>
  );
}

/**
 * 4. MediaWidget
 * Visual showcase widget pairing MediaFrame with WidgetShell grouping.
 */
export function MediaWidget({
  eyebrow,
  title,
  caption,
  mediaSrc,
  aspect = '16/9',
  placeholderLabel,
  actionLabel,
  href,
  colSpan = 2,
  rowSpan = 1,
  surface = 'raised',
}: {
  eyebrow?: string;
  title: string;
  caption?: string;
  mediaSrc?: string;
  aspect?: MediaAspect;
  placeholderLabel?: string;
  actionLabel?: string;
  href?: string;
  colSpan?: WidgetColSpan;
  rowSpan?: WidgetRowSpan;
  surface?: WidgetSurface;
}) {
  return (
    <WidgetShell
      colSpan={colSpan}
      rowSpan={rowSpan}
      surface={surface}
      eyebrow={eyebrow}
      title={title}
      action={
        actionLabel && href ? (
          <a href={href} className="ds-media-widget-link">
            {actionLabel} &rarr;
          </a>
        ) : undefined
      }
      footer={caption ? <span>{caption}</span> : undefined}
    >
      <MediaFrame
        src={mediaSrc}
        alt={title}
        aspect={aspect}
        placeholderLabel={placeholderLabel ?? `${aspect} MediaWidget`}
      />
    </WidgetShell>
  );
}
