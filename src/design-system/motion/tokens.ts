/**
 * MOTION-FIRST DESIGN TOKENS
 * Named strictly by physical intent & job — never arbitrary numbers.
 * Supports global speed scaling (1x / 0.5x / 0.25x) for the Design Engineer Debug Mode.
 */

export type CubicBezierTuple = [number, number, number, number];

export interface BezierToken {
  id: string;
  label: string;
  purpose: string;
  curve: CubicBezierTuple;
  durationSec: number;
}

export interface SpringToken {
  id: string;
  label: string;
  purpose: string;
  stiffness: number;
  damping: number;
  mass: number;
}

export const BEZIER_TOKENS: Record<'snappy' | 'breath' | 'exit', BezierToken> = {
  snappy: {
    id: 'bezier.snappy',
    label: 'Snappy Response',
    purpose: 'Micro-interactions, toggles, and tactile hover states.',
    curve: [0.2, 0.9, 0.2, 1],
    durationSec: 0.22,
  },
  breath: {
    id: 'bezier.breath',
    label: 'Editorial Breath',
    purpose: 'Primary view entrances, case study reveals, and spatial focus.',
    curve: [0.16, 1, 0.3, 1],
    durationSec: 0.42,
  },
  exit: {
    id: 'bezier.exit',
    label: 'Intentional Exit',
    purpose: 'Paired exit transitions — what leaves accelerates cleanly out of the way.',
    curve: [0.4, 0, 1, 1],
    durationSec: 0.2,
  },
};

export const SPRING_TOKENS: Record<'tactile' | 'gentle' | 'playful', SpringToken> = {
  tactile: {
    id: 'spring.tactile',
    label: 'Tactile Detent',
    purpose: 'Buttons, pills, and direct-manipulation controls.',
    stiffness: 420,
    damping: 32,
    mass: 0.8,
  },
  gentle: {
    id: 'spring.gentle',
    label: 'Gentle Float',
    purpose: 'Modals, drawers, and layout shared-element morphs.',
    stiffness: 220,
    damping: 26,
    mass: 1,
  },
  playful: {
    id: 'spring.playful',
    label: 'Lumo Kinetic',
    purpose: 'Character / brand emotional feedback (inspired by Firefly Lumo).',
    stiffness: 340,
    damping: 18,
    mass: 0.9,
  },
};

export type MotionSpeed = 1 | 0.5 | 0.25;

/**
 * Scales a Bezier transition by the active Debug Motion Speed.
 * speed = 0.25 => 4x slower duration so reviewers can inspect every frame.
 */
export function scaledBezier(token: BezierToken, speed: MotionSpeed) {
  return {
    duration: token.durationSec / speed,
    ease: token.curve,
  };
}

/**
 * Scales spring physics smoothly by adjusting time dilation via stiffness/damping.
 */
export function scaledSpring(token: SpringToken, speed: MotionSpeed) {
  return {
    type: 'spring' as const,
    stiffness: token.stiffness * speed * speed,
    damping: token.damping * speed,
    mass: token.mass,
  };
}

/**
 * Paired Enter / Exit variants enforcing ATOM63's rule:
 * "When one view replaces another, what leaves needs an exit as much as what arrives needs an entrance."
 */
export function createPairedViewVariants(speed: MotionSpeed) {
  return {
    initial: { opacity: 0, y: 12, filter: 'blur(4px)' },
    animate: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: scaledBezier(BEZIER_TOKENS.breath, speed),
    },
    exit: {
      opacity: 0,
      y: -8,
      filter: 'blur(3px)',
      transition: scaledBezier(BEZIER_TOKENS.exit, speed),
    },
  };
}
