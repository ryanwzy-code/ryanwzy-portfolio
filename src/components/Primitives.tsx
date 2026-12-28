import React from 'react';
import { motion } from 'motion/react';
import { SPRING_TOKENS, scaledSpring } from '../design-system/motion/tokens';
import { useDesignSystem } from '../design-system/motion/MotionContext';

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

export function Badge({ children }: { children: React.ReactNode }) {
  return <span className="ds-badge">{children}</span>;
}
