// Portfolio content. `featured` projects get the large case-study treatment
// (in this order); the rest render as a compact list below them.

export const featuredProjects = [
  {
    id: 'viewspace-360',
    title: 'ViewSpace',
    summary: 'A 360° virtual tour engine, built from scratch.',
    description:
      'Walk through a two-floor apartment in 360°, step between rooms, switch to a 3D dollhouse of the whole space and follow your position on a live floor plan. Behind the tour is a platform for agencies: upload panoramas, edit tours and publish them to embed on any site.',
    points: [
      'Panorama viewer with smooth crossfades and a GPU texture cache',
      'Room-to-room navigation across floors, plus a 3D dollhouse view',
      'Multi-tenant dashboard, tour editor and embeddable published tours',
    ],
    role: 'Design and development',
    stack: ['Next.js', 'TypeScript', 'Three.js', 'PostgreSQL', 'Redis'],
    image: '/img/viewspace-360.webp',
    imageAlt: 'ViewSpace tour of a living room with a city view at dusk, floor plan in the corner',
    live: 'https://360-virtual-apartment.vercel.app',
    liveLabel: 'Open the live tour',
    code: 'https://github.com/Usmankhalid20/360-Virtual-Apartment',
  },
  {
    id: 'gry-group',
    title: 'GRY Group',
    summary: 'A real estate platform for buyers in Pakistan and overseas.',
    description:
      'GRY Group sells property to buyers at home and abroad. The site lets them search listings, walk each property in 360° and book a WhatsApp call while the tour is on screen. Agencies manage their own listings, and the platform team manages the agencies.',
    points: [
      'Listing search by type, bedrooms, sale or rent',
      '360° walkthroughs embedded on each listing',
      'Separate agency admin and platform admin areas',
    ],
    role: 'Design and development for GRY Group',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    image: '/img/gry-group.webp',
    imageAlt: 'GRY Group homepage with a modern white villa and the headline “Tour it from anywhere”',
    live: 'https://estate-vista-gamma.vercel.app',
    liveLabel: 'Visit the site',
    code: 'https://github.com/Usmankhalid20/EstateVista',
  },
];

// Shown as an image grid. `image` is optional: projects without a public
// demo (or whose demo sits behind a login) render as text-only entries.
export const otherProjects = [
  {
    id: 'tissot-3d',
    title: 'TISSOT PRX 3D',
    summary: 'A scroll-driven 3D product page that takes the watch apart to show its movement.',
    stack: ['React', 'Three.js', 'WebGL'],
    image: '/img/projects/tissot-3d.webp',
    imageAlt: 'Close-up 3D render of a steel TISSOT PRX watch',
    live: 'https://tissot-gamma.vercel.app',
    code: 'https://github.com/Usmankhalid20/3D-websie',
  },
  {
    id: 'trending-prompts',
    title: 'Trending Prompts',
    summary: 'An AI prompt gallery with search, an admin upload portal and Redis caching.',
    stack: ['Next.js', 'MongoDB', 'Redis', 'Cloudinary'],
    image: '/img/projects/trending-prompts.webp',
    imageAlt: 'Trending Prompts homepage with a dark gallery of AI-generated images',
    live: 'https://trending-prompt-six.vercel.app',
    code: 'https://github.com/Usmankhalid20/trending-Prompt-',
  },
  {
    id: 'kitchen-hearth',
    title: 'Kitchen Hearth',
    summary: 'Turns the ingredients you already have into step-by-step recipes with AI.',
    stack: ['Next.js', 'Node.js', 'Express'],
    image: '/img/projects/kitchen-hearth.webp',
    imageAlt: 'Kitchen Hearth homepage with a plated salmon dish',
    live: 'https://kitchen-hearth.vercel.app',
    code: 'https://github.com/Usmankhalid20/Frontend-kitchen-hearth',
  },
  {
    id: 'medicare-portal',
    title: 'Medicare quote portal',
    summary: 'Quote requests, lead capture and plan comparison for a Medicare call centre.',
    stack: ['Next.js', 'Node.js', 'MongoDB'],
    image: '/img/projects/medicare-portal.webp',
    imageAlt: 'Medicare quote form with plan comparison fields',
    live: 'https://bpo-leads-management.vercel.app',
    code: 'https://github.com/Usmankhalid20/BPO-Leads-Management',
  },
  {
    id: 'devlearn',
    title: 'DevLearn',
    summary: 'A learning tracker with a web app, an Express API and an Expo mobile app, plus a 52-week activity heatmap.',
    stack: ['Next.js', 'Express', 'PostgreSQL', 'React Native'],
    code: 'https://github.com/Usmankhalid20/DevLearn',
  },
  {
    id: 'nextbiz',
    title: 'NextBiz Directory',
    summary: 'A business directory with a map view, live search and an admin dashboard with audit logs.',
    stack: ['Next.js', 'MongoDB', 'Leaflet'],
    code: 'https://github.com/Usmankhalid20/NextBiz-Directory-',
  },
];
