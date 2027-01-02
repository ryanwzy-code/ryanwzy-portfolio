/**
 * ChamferRig-faithful parametric chamfer geometry for the web.
 *
 * Mirrors Ryan's After Effects ChamferRig v1.1 algorithm (lines 1049-1118):
 *   - When chamfer === 0 and roundness > 0:
 *     Rounds the 4 right-angle corners (alpha = 90°, tan(45°) = 1) with circular arcs of radius `r`.
 *   - When chamfer > 0 and roundness === 0:
 *     Cuts all 4 corners at 45° by `c` (producing an 8-vertex sharp chamfer octagon).
 *   - When chamfer > 0 and roundness > 0:
 *     Cuts all 4 corners at 45° by `c`, then rounds each of the 8 chamfer vertices
 *     (beta = 135°, tan(67.5°) = √2 + 1) with circular arcs of radius `r`, keeping the
 *     bevel segment between them straight until `d` reaches `lenCh / 2 = c·√2/2`.
 *
 * Performance:
 *   - Computes CSS `clip-path: shape(...)` + tiny ~500B 9-slice SVG data-URIs
 *     ONCE on `:root` whenever parameters or theme colors change.
 *   - Zero ResizeObserver, zero per-card SVG DOM nodes, zero filter/drop-shadow,
 *     and pure CSS `:hover` swap.
 */

const SQRT2 = Math.SQRT2;
const TAN_67_5 = SQRT2 + 1; // tan(135° / 2)
const INV_TAN_67_5 = SQRT2 - 1; // 1 / tan(67.5°)

export interface ChamferMetrics {
  c: number;
  d: number;
  k: number;
  rEff: number;
  slice: number;
  mode: 'rect' | 'round-rect' | 'sharp-chamfer' | 'round-chamfer';
}

export function computeChamferMetrics(size: number, roundness: number): ChamferMetrics {
  const c = Math.max(0, size);
  const r = Math.max(0, roundness);

  // ChamferRig branch 1: chamfer = 0
  if (c <= 0.001) {
    if (r <= 0.01) {
      return { c: 0, d: 0, k: 0, rEff: 0, slice: 4, mode: 'rect' };
    }
    // 90° corner rounding: tan(alpha/2) = tan(45°) = 1 => d0 = r
    const slice = Math.max(4, Math.ceil(r + 2));
    return { c: 0, d: r, k: 0, rEff: r, slice, mode: 'round-rect' };
  }

  // ChamferRig branch 2: chamfer > 0, roundness = 0
  if (r <= 0.01) {
    const slice = Math.max(4, Math.ceil(c + 2));
    return { c, d: 0, k: 0, rEff: 0, slice, mode: 'sharp-chamfer' };
  }

  // ChamferRig branch 3: chamfer > 0, roundness > 0
  // lenCh = c * sqrt(2), so lenCh / 2 = c * sqrt(2) / 2
  const maxD = (c * SQRT2) / 2;
  const d = Math.min(r * INV_TAN_67_5, maxD);
  const rEff = d * TAN_67_5;
  const k = d * (SQRT2 / 2);
  const slice = Math.max(4, Math.ceil(c + d + 2));
  return { c, d, k, rEff, slice, mode: 'round-chamfer' };
}

function f(n: number): string {
  return Number(n.toFixed(2)).toString();
}

/**
 * Builds a CSS `shape(...)` string for `clip-path` using exact circular arcs.
 * Adapts to any element width/height natively in CSS.
 */
export function buildChamferClipShape(size: number, roundness: number): string {
  const { c, d, k, rEff, mode } = computeChamferMetrics(size, roundness);

  if (mode === 'rect') return 'none';

  if (mode === 'round-rect') {
    const rp = `${f(rEff)}px`;
    return [
      `shape(from ${rp} 0px,`,
      `line to calc(100% - ${rp}) 0px,`,
      `arc to 100% ${rp} of ${rp} cw,`,
      `line to 100% calc(100% - ${rp}),`,
      `arc to calc(100% - ${rp}) 100% of ${rp} cw,`,
      `line to ${rp} 100%,`,
      `arc to 0px calc(100% - ${rp}) of ${rp} cw,`,
      `line to 0px ${rp},`,
      `arc to ${rp} 0px of ${rp} cw,`,
      `close)`,
    ].join(' ');
  }

  if (mode === 'sharp-chamfer') {
    const cs = `${f(c)}px`;
    return [
      `shape(from ${cs} 0px,`,
      `line to calc(100% - ${cs}) 0px,`,
      `line to 100% ${cs},`,
      `line to 100% calc(100% - ${cs}),`,
      `line to calc(100% - ${cs}) 100%,`,
      `line to ${cs} 100%,`,
      `line to 0px calc(100% - ${cs}),`,
      `line to 0px ${cs},`,
      `close)`,
    ].join(' ');
  }

  const cd = `${f(c + d)}px`;
  const cmk = `${f(c - k)}px`;
  const kp = `${f(k)}px`;
  const rp = `${f(rEff)}px`;

  // 8 vertices × circular arc of radius rEff, with straight 45° bevels between them
  return [
    `shape(from ${cd} 0px,`,
    `line to calc(100% - ${cd}) 0px,`,
    `arc to calc(100% - ${cmk}) ${kp} of ${rp} cw,`,
    `line to calc(100% - ${kp}) ${cmk},`,
    `arc to 100% ${cd} of ${rp} cw,`,
    `line to 100% calc(100% - ${cd}),`,
    `arc to calc(100% - ${kp}) calc(100% - ${cmk}) of ${rp} cw,`,
    `line to calc(100% - ${cmk}) calc(100% - ${kp}),`,
    `arc to calc(100% - ${cd}) 100% of ${rp} cw,`,
    `line to ${cd} 100%,`,
    `arc to ${cmk} calc(100% - ${kp}) of ${rp} cw,`,
    `line to ${kp} calc(100% - ${cmk}),`,
    `arc to 0px calc(100% - ${cd}) of ${rp} cw,`,
    `line to 0px ${cd},`,
    `arc to ${kp} ${cmk} of ${rp} cw,`,
    `line to ${cmk} ${kp},`,
    `arc to ${cd} 0px of ${rp} cw,`,
    `close)`,
  ].join(' ');
}

/**
 * Builds a tiny 9-slice SVG data-URI for `border-image` with a crisp 1px stroke
 * inset by 0.5px so all 4 sides, 4 bevels, and 8 rounded vertices render razor-sharp
 * on any dimensions without stretching the corners.
 */
export function buildChamferStrokeDataUri(
  size: number,
  roundness: number,
  strokeColor: string,
  strokeWidth = 1
): { uri: string; slice: number } {
  const { c, d, k, rEff, slice, mode } = computeChamferMetrics(size, roundness);
  const mid = 4;
  const box = slice * 2 + mid;
  const o = strokeWidth / 2;
  const max = box - o;

  let pathD: string;
  if (mode === 'rect') {
    pathD = `M ${f(o)} ${f(o)} H ${f(max)} V ${f(max)} H ${f(o)} Z`;
  } else if (mode === 'round-rect') {
    const r = f(rEff);
    pathD = [
      `M ${f(o + rEff)} ${f(o)}`,
      `L ${f(max - rEff)} ${f(o)}`,
      `A ${r} ${r} 0 0 1 ${f(max)} ${f(o + rEff)}`,
      `L ${f(max)} ${f(max - rEff)}`,
      `A ${r} ${r} 0 0 1 ${f(max - rEff)} ${f(max)}`,
      `L ${f(o + rEff)} ${f(max)}`,
      `A ${r} ${r} 0 0 1 ${f(o)} ${f(max - rEff)}`,
      `L ${f(o)} ${f(o + rEff)}`,
      `A ${r} ${r} 0 0 1 ${f(o + rEff)} ${f(o)}`,
      `Z`,
    ].join(' ');
  } else if (mode === 'sharp-chamfer') {
    pathD = [
      `M ${f(o + c)} ${f(o)}`,
      `L ${f(max - c)} ${f(o)}`,
      `L ${f(max)} ${f(o + c)}`,
      `L ${f(max)} ${f(max - c)}`,
      `L ${f(max - c)} ${f(max)}`,
      `L ${f(o + c)} ${f(max)}`,
      `L ${f(o)} ${f(max - c)}`,
      `L ${f(o)} ${f(o + c)}`,
      `Z`,
    ].join(' ');
  } else {
    const r = f(rEff);
    pathD = [
      `M ${f(o + c + d)} ${f(o)}`,
      `L ${f(max - c - d)} ${f(o)}`,
      `A ${r} ${r} 0 0 1 ${f(max - c + k)} ${f(o + k)}`,
      `L ${f(max - k)} ${f(o + c - k)}`,
      `A ${r} ${r} 0 0 1 ${f(max)} ${f(o + c + d)}`,
      `L ${f(max)} ${f(max - c - d)}`,
      `A ${r} ${r} 0 0 1 ${f(max - k)} ${f(max - c + k)}`,
      `L ${f(max - c + k)} ${f(max - k)}`,
      `A ${r} ${r} 0 0 1 ${f(max - c - d)} ${f(max)}`,
      `L ${f(o + c + d)} ${f(max)}`,
      `A ${r} ${r} 0 0 1 ${f(o + c - k)} ${f(max - k)}`,
      `L ${f(o + k)} ${f(max - c + k)}`,
      `A ${r} ${r} 0 0 1 ${f(o)} ${f(max - c - d)}`,
      `L ${f(o)} ${f(o + c + d)}`,
      `A ${r} ${r} 0 0 1 ${f(o + k)} ${f(o + c - k)}`,
      `L ${f(o + c - k)} ${f(o + k)}`,
      `A ${r} ${r} 0 0 1 ${f(o + c + d)} ${f(o)}`,
      `Z`,
    ].join(' ');
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${box}" height="${box}" viewBox="0 0 ${box} ${box}"><path d="${pathD}" fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}" stroke-linejoin="round"/></svg>`;
  return {
    uri: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
    slice,
  };
}
