import React, { useEffect, useState } from 'react';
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

export type BadgeEmphasis = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

interface BadgeProps {
  children: React.ReactNode;
  emphasis?: BadgeEmphasis;
}

/**
 * Badge defaults to restrained neutral hierarchy (ATOM63 principle).
 * Use emphasis="accent" only on focal hero/case eyebrows, or status tones for system feedback.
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
export type TagKind = 'category' | 'role' | 'tech' | 'status';
export type TagStatus = 'live' | 'in-progress' | 'experimental' | 'archived' | 'planned';

interface TagProps {
  children: React.ReactNode;
  tone?: TagTone;
  kind?: TagKind;
  status?: TagStatus;
  active?: boolean;
  count?: number;
  onClick?: () => void;
  className?: string;
}

export function Tag({
  children,
  tone = 'default',
  kind,
  status,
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
        data-kind={kind}
        data-status={status}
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
      data-kind={kind}
      data-status={status}
      data-active={active || undefined}
      className={`ds-tag ${className}`}
    >
      <span>{children}</span>
      {typeof count === 'number' && <span className="ds-tag-count">{count}</span>}
    </span>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export function Input({ className = '', ...rest }: InputProps) {
  return <input data-slot="input" className={`ds-input ${className}`} {...rest} />;
}

/* ============================================================================
 * CONTROL, LAYOUT & FEEDBACK PRIMITIVES (Tahoe UI / ATOM63 Core Taxonomy)
 * ============================================================================ */

export interface SegmentedOption<T extends string | number> {
  value: T;
  label: React.ReactNode;
  disabled?: boolean;
}

interface SegmentedControlProps<T extends string | number> {
  options: Array<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
  ariaLabel,
  className = '',
}: SegmentedControlProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      data-slot="segmented"
      className={`ds-segmented ${className}`}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={String(opt.value)}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={opt.disabled}
            data-active={selected || undefined}
            className="ds-segmented-item"
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

interface SliderProps {
  label: React.ReactNode;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  disabled?: boolean;
  onChange: (value: number) => void;
  className?: string;
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  disabled = false,
  onChange,
  className = '',
}: SliderProps) {
  return (
    <label
      data-slot="slider"
      data-disabled={disabled || undefined}
      className={`ds-slider ${className}`}
    >
      <span className="ds-slider-head">
        <span>{label}</span>
        <span className="ds-slider-value ds-num">
          {value}
          {unit}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export function Divider({ orientation = 'horizontal', className = '' }: DividerProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      data-slot="divider"
      data-orientation={orientation}
      className={`ds-divider ${className}`}
    />
  );
}

interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
}

export function Skeleton({ width = '100%', height = '16px', className = '' }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="skeleton"
      className={`ds-skeleton ${className}`}
      style={{ width, height }}
    />
  );
}

interface ToastProps {
  open: boolean;
  message: React.ReactNode;
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info';
}

export function Toast({ open, message, tone = 'neutral' }: ToastProps) {
  if (!open) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      data-slot="toast"
      data-tone={tone}
      className="ds-toast"
    >
      {message}
    </div>
  );
}

interface TypewriterTextProps {
  text: string;
  active: boolean;
  className?: string;
}

function charDelayMs(ch: string): number {
  if (/[。！？.!?]/.test(ch)) return 110;
  if (/[，、；：,:·—]/.test(ch)) return 68;
  // CJK characters carry full syllables/words; type at comfortable reading cadence
  if (/[\u3000-\u9fff\uf900-\ufaff]/.test(ch)) return 52;
  return 26;
}

/**
 * Reading-speed typewriter reveal with a highlight-colored blinking cursor.
 * Zero background work when inactive; honors global MotionContext speed and reduced-motion.
 */
export function TypewriterText({ text, active, className = '' }: TypewriterTextProps) {
  const { speed } = useDesignSystem();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) {
      setCount(0);
      return;
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setCount(text.length);
      return;
    }

    let cancelled = false;
    let timer: number | undefined;
    let idx = 0;
    setCount(0);

    const step = () => {
      if (cancelled) return;
      idx += 1;
      setCount(idx);
      if (idx < text.length) {
        const ch = text[idx - 1] ?? '';
        const delay = Math.max(12, Math.round(charDelayMs(ch) / Math.max(speed, 0.1)));
        timer = window.setTimeout(step, delay);
      }
    };

    // Slight initial beat so the HUD reveal lands before characters start streaming
    timer = window.setTimeout(step, Math.round(70 / Math.max(speed, 0.1)));

    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [active, text, speed]);

  return (
    <span className={`ds-typewriter ${className}`} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span className="ds-typewriter-cursor" aria-hidden="true" />
    </span>
  );
}
