import React from 'react';
import { motion } from 'motion/react';
import { SPRING_TOKENS, scaledSpring } from '../motion/tokens';
import { useDesignSystem } from '../motion/MotionContext';
import './Primitives.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * Card enforces ATOM63's "One Edge Rule":
 * Only a single semantic border (--card-edge), never stacked borders + drop shadows.
 */
export function Card({ children, className = '', ...rest }: CardProps) {
  return (
    <div data-slot="card" className={`ds-card ${className}`} {...rest}>
      {children}
    </div>
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'subtle' | 'ghost';
  active?: boolean;
}

/**
 * Button enforces the Hit-Area Rule:
 * Compact visual footprint with an invisible expanded touch target when needed.
 */
export function Button({
  variant = 'subtle',
  active = false,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const { speed } = useDesignSystem();
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      transition={scaledSpring(SPRING_TOKENS.tactile, speed)}
      data-variant={variant}
      data-active={active || undefined}
      className={`ds-button ${className}`}
      {...(rest as any)}
    >
      {children}
    </motion.button>
  );
}

interface BadgeProps {
  children: React.ReactNode;
  emphasis?: 'neutral' | 'accent';
}

/**
 * Badge defaults to restrained neutral hierarchy (ATOM63 principle).
 * Use emphasis="accent" only on focal hero/case eyebrows where theme color earns attention.
 */
export function Badge({ children, emphasis = 'neutral' }: BadgeProps) {
  return (
    <span data-slot="badge" data-emphasis={emphasis} className="ds-badge">
      {children}
    </span>
  );
}

/**
 * ATOM63-aligned Tag hierarchy:
 * No rainbow/per-category colors. Tonal hierarchy only (subtle -> default -> emphasis).
 * Theme brand color (--action-primary) is reserved strictly for active interactive selection.
 */
export type TagTone = 'default' | 'subtle' | 'emphasis';

interface TagProps {
  children: React.ReactNode;
  tone?: TagTone;
  active?: boolean;
  count?: number;
  onClick?: () => void;
  className?: string;
}

export function Tag({
  children,
  tone = 'default',
  active = false,
  count,
  onClick,
  className = '',
}: TagProps) {
  const { speed } = useDesignSystem();

  if (onClick) {
    return (
      <motion.button
        type="button"
        whileTap={{ scale: 0.96 }}
        transition={scaledSpring(SPRING_TOKENS.tactile, speed)}
        onClick={onClick}
        data-slot="tag"
        data-tone={tone}
        data-active={active || undefined}
        data-interactive="true"
        className={`ds-tag ${className}`}
      >
        <span>{children}</span>
        {typeof count === 'number' && <span className="ds-tag-count">{count}</span>}
      </motion.button>
    );
  }

  return (
    <span
      data-slot="tag"
      data-tone={tone}
      data-active={active || undefined}
      className={`ds-tag ${className}`}
    >
      <span>{children}</span>
      {typeof count === 'number' && <span className="ds-tag-count">{count}</span>}
    </span>
  );
}
