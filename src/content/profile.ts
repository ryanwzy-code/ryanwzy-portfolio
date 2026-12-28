export const PROFILE = {
  name: 'Ziyuan Wang (Ryan)',
  role: 'Motion Designer & Design Engineer',
  location: 'Shanghai, China · MFA Design & Technology (Parsons)',
  email: 'ryanwzymotion@gmail.com',
  instagram: 'https://www.instagram.com/thisiswzy/',
  headline:
    'I’m a 2D motion designer with a software engineering background, specializing in branding motion, UX motion, and interactive design systems.',
  subhead:
    'Obsessed with the Bezier curves behind keyframes — and building them directly in code so what you see is what people touch.',
  featuredProjects: [
    {
      slug: 'firefly',
      title: 'firefly app (NIO)',
      category: 'Product & UX Motion',
      year: '2025–2026',
      summary: 'Lumo emotional interaction system across car-buying, vehicle control, and owner journey.',
    },
    {
      slug: 'tiktok',
      title: 'TikTok',
      category: 'Corporate / Operations / Rebrand',
      year: '2023–2024',
      summary: 'Senior motion design across multi-language rebrand campaigns and operations.',
    },
    {
      slug: 'antfortune',
      title: 'Ant Fortune',
      category: 'Product Onboarding Motion',
      year: '2023',
      summary: 'High-clarity fintech onboarding choreography.',
    },
    {
      slug: 'flipos',
      title: 'Flipos',
      category: '2D Branding Motion',
      year: '2022–2023',
      summary: 'Brand identity motion system for China’s leading retail SaaS provider.',
    },
  ],
};

export const TOKEN_LAYERS = [
  {
    layer: 'Layer 1 · Raw Values',
    file: 'tokens/raw.css',
    description: '12 curated neutral steps, kinetic lime accent scale, 4px spacing grid, raw Bezier curves.',
    examples: ['--raw-neutral-950', '--raw-lime-400', '--raw-ease-breath'],
  },
  {
    layer: 'Layer 2 · Semantic Purpose',
    file: 'tokens/semantic.css',
    description: 'Named strictly by job, never by number. Dark/Light & project reskins only swap this layer.',
    examples: ['--surface-page', '--text-primary', '--action-primary'],
  },
  {
    layer: 'Layer 3 · Component Shared',
    file: 'tokens/components.css',
    description: 'Shared structural rules: One-Edge Card, 44px Hit-Area, Focus Ring, and paired Enter/Exit.',
    examples: ['--card-edge', '--control-hit-min', '--motion-enter-curve'],
  },
];
