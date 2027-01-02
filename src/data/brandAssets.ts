/**
 * BRAND & GRAPHIC IDENTITY REGISTRY
 * Single source of truth for official company/product logos and restrained
 * typographic fallbacks. Never fabricate approximate brand marks.
 */

export type BrandAssetType = 'official-svg-mask' | 'official-image' | 'project-mark' | 'monogram';

export interface BrandAssetEntry {
  id: string;
  name: string;
  type: BrandAssetType;
  /** Local verified SVG or raster path in public/assets/ */
  assetPath?: string;
  /** Restrained 1–3 char typographic fallback when no verified official mark is bundled */
  fallbackText: string;
  /** Provenance / source documentation */
  source: string;
  /** Natural aspect hint for uncropped container sizing */
  aspectRatio?: number;
}

export const BRAND_ASSETS: Record<string, BrandAssetEntry> = {
  /* ---- Verified Official Brand SVGs (Simple Icons / Wikimedia Commons) ---- */
  tiktok: {
    id: 'tiktok',
    name: 'TikTok',
    type: 'official-svg-mask',
    assetPath: '/assets/brands/tiktok.svg',
    fallbackText: 'TT',
    source: 'Simple Icons official TikTok SVG (public/assets/brands/tiktok.svg)',
    aspectRatio: 1,
  },
  nio: {
    id: 'nio',
    name: 'NIO',
    type: 'official-svg-mask',
    assetPath: '/assets/brands/nio.svg',
    fallbackText: 'NIO',
    source: 'Wikimedia Commons official NIO_logo.svg (public/assets/brands/nio.svg)',
    aspectRatio: 2.39,
  },
  github: {
    id: 'github',
    name: 'GitHub',
    type: 'official-svg-mask',
    assetPath: '/assets/brands/github.svg',
    fallbackText: 'GH',
    source: 'Simple Icons official GitHub SVG (public/assets/brands/github.svg)',
    aspectRatio: 1,
  },
  linkedin: {
    id: 'linkedin',
    name: 'LinkedIn',
    type: 'official-svg-mask',
    assetPath: '/assets/brands/linkedin.svg',
    fallbackText: 'in',
    source: 'Simple Icons official LinkedIn SVG (public/assets/brands/linkedin.svg)',
    aspectRatio: 1,
  },
  instagram: {
    id: 'instagram',
    name: 'Instagram',
    type: 'official-svg-mask',
    assetPath: '/assets/brands/instagram.svg',
    fallbackText: 'IG',
    source: 'Simple Icons official Instagram SVG (public/assets/brands/instagram.svg)',
    aspectRatio: 1,
  },

  /* ---- Verified Local Project & Brand Assets Already in Repository ---- */
  formatto: {
    id: 'formatto',
    name: 'Formatto',
    type: 'official-image',
    assetPath: '/assets/previews/formatto-icon.png',
    fallbackText: 'FM',
    source: 'Original Formatto macOS app icon (public/assets/previews/formatto-icon.png)',
    aspectRatio: 1,
  },
  pixcake: {
    id: 'pixcake',
    name: 'PixCake',
    type: 'official-image',
    assetPath: '/assets/pixcake/brand/mark_bare.png',
    fallbackText: 'PC',
    source: 'Official PixCake brand mark (public/assets/pixcake/brand/mark_bare.png)',
    aspectRatio: 1,
  },

  /* ---- Ryan's Own Creative Tools (Coherent Custom SVG Family) ---- */
  chamferrig: {
    id: 'chamferrig',
    name: 'ChamferRig',
    type: 'project-mark',
    fallbackText: 'CR',
    source: 'Custom monochrome geometric mark (Identity.tsx)',
    aspectRatio: 1,
  },
  chamfergrid: {
    id: 'chamfergrid',
    name: 'ChamferGrid',
    type: 'project-mark',
    fallbackText: 'CG',
    source: 'Custom monochrome geometric mark (Identity.tsx)',
    aspectRatio: 1,
  },
  glassfx: {
    id: 'glassfx',
    name: 'GlassFX',
    type: 'project-mark',
    fallbackText: 'GF',
    source: 'Custom monochrome geometric mark (Identity.tsx)',
    aspectRatio: 1,
  },
  gridwarp: {
    id: 'gridwarp',
    name: 'GridWarp',
    type: 'project-mark',
    fallbackText: 'GW',
    source: 'Custom monochrome geometric mark (Identity.tsx)',
    aspectRatio: 1,
  },
  cosmic: {
    id: 'cosmic',
    name: 'Cosmic',
    type: 'project-mark',
    fallbackText: 'CS',
    source: 'Custom monochrome geometric mark (Identity.tsx)',
    aspectRatio: 1,
  },

  /* ---- Restrained Typographic Monograms (No Invented Logos) ---- */
  airwallex: {
    id: 'airwallex',
    name: 'Airwallex',
    type: 'monogram',
    fallbackText: 'AWX',
    source: 'Typographic fallback pending verified official SVG',
  },
  firefly: {
    id: 'firefly',
    name: 'Firefly',
    type: 'monogram',
    fallbackText: 'FF',
    source: 'Typographic fallback (paired with NIO official mark)',
  },
  'ant-fortune': {
    id: 'ant-fortune',
    name: 'Ant Fortune',
    type: 'monogram',
    fallbackText: 'AF',
    source: 'Typographic fallback',
  },
  tencent: {
    id: 'tencent',
    name: 'Tencent Games',
    type: 'monogram',
    fallbackText: 'TG',
    source: 'Typographic fallback',
  },
  reflex: {
    id: 'reflex',
    name: 'ReflexDesign',
    type: 'monogram',
    fallbackText: 'RX',
    source: 'Typographic fallback',
  },
  reyi: {
    id: 'reyi',
    name: 'Shanghai Reyi Network',
    type: 'monogram',
    fallbackText: 'RY',
    source: 'Typographic fallback',
  },
  parsons: {
    id: 'parsons',
    name: 'Parsons School of Design',
    type: 'monogram',
    fallbackText: 'PS',
    source: 'Typographic fallback',
  },
  dmu: {
    id: 'dmu',
    name: 'Dalian Maritime University',
    type: 'monogram',
    fallbackText: 'DMU',
    source: 'Typographic fallback',
  },
  'dora-ai': {
    id: 'dora-ai',
    name: 'Dora AI',
    type: 'monogram',
    fallbackText: 'DA',
    source: 'Typographic fallback',
  },
  gtn9: {
    id: 'gtn9',
    name: 'GTN9',
    type: 'monogram',
    fallbackText: 'G9',
    source: 'Typographic fallback',
  },
  masoomake: {
    id: 'masoomake',
    name: 'MASOOMAKE',
    type: 'monogram',
    fallbackText: 'MM',
    source: 'Typographic fallback',
  },
  flipos: {
    id: 'flipos',
    name: 'Flipos',
    type: 'monogram',
    fallbackText: 'FP',
    source: 'Typographic fallback',
  },
  bestar: {
    id: 'bestar',
    name: 'BeStar',
    type: 'monogram',
    fallbackText: 'BS',
    source: 'Typographic fallback',
  },
  jollying: {
    id: 'jollying',
    name: 'Jollying',
    type: 'monogram',
    fallbackText: 'JL',
    source: 'Typographic fallback',
  },
  ca22: {
    id: 'ca22',
    name: 'Cthulhu Armageddon',
    type: 'monogram',
    fallbackText: 'CA',
    source: 'Typographic fallback',
  },
  'playground-3d': {
    id: 'playground-3d',
    name: 'Playground 3D',
    type: 'monogram',
    fallbackText: '3D',
    source: 'Typographic fallback',
  },
  'repo-proposals': {
    id: 'repo-proposals',
    name: 'Creative Repo',
    type: 'monogram',
    fallbackText: 'CR',
    source: 'Typographic fallback',
  },
};

export function getBrandAsset(id: string): BrandAssetEntry {
  return (
    BRAND_ASSETS[id] ?? {
      id,
      name: id,
      type: 'monogram',
      fallbackText: id.slice(0, 2).toUpperCase(),
      source: 'Default typographic fallback',
    }
  );
}
