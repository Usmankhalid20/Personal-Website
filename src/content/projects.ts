import type { Project, ProjectNote } from './types';

/**
 * Case studies, in the order they appear. Each gets a section on the homepage
 * and its own route at /work/[slug]. Assets without `src` render as labelled
 * placeholders — drop the file into /public and add `src` to swap it in.
 */
export const projects: Project[] = [
  {
    slug: 'viewspace',
    title: 'ViewSpace',
    tagline: '3D virtual tour platform — upload 360° photos, publish a walkable property.',
    client: 'Own product',
    // CONFIRM(usman): project dates
    period: '2026',
    category: '3D / Virtual tours',
    role: 'Product design, full-stack development, 3D and infrastructure',
    stack: [
      'Next.js',
      'TypeScript',
      'React Three Fiber',
      'Three.js',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'BullMQ',
      'Cloudflare R2',
      'AWS EC2',
      'Tailwind CSS',
    ],
    description:
      'Case study: ViewSpace, a Matterport-inspired 3D virtual tour platform built with Next.js, React Three Fiber, PostgreSQL, Redis/BullMQ and Cloudflare R2 by full-stack developer Usman Khalid.',
    problem:
      'Property listings still sell space with flat photos: a buyer sees a sofa and a window, never how the kitchen connects to the hallway or how the two floors stack. Tour products that fix this are priced for large agencies. ViewSpace is a platform where an agency uploads ordinary 360° photos and gets back a navigable 3D tour it can publish on any listing.',
    built: [
      'Panorama viewer with smooth crossfades between rooms',
      '3D walkthrough with room-to-room hotspots',
      'Dollhouse mode showing the whole property as a model',
      'Floor navigation with a live position on the floor plan',
      'Agency dashboard: upload, edit and publish tours as embeds',
      'Background processing pipeline for uploaded 360° images',
    ],
    decisions: [
      {
        title: 'React Three Fiber for the viewer',
        body: 'The viewer is driven by the same state as the UI around it — current room, floor, view mode. With R3F the scene is React components reading that state, instead of an imperative Three.js scene kept in sync by hand. Panorama textures are cached on the GPU so revisiting a room is instant.',
      },
      {
        title: 'BullMQ on Redis for image processing',
        body: 'A 360° photo is large, and resizing it into viewer-ready versions takes far longer than a request should. Uploads return immediately; a BullMQ worker processes each image with retries, and the editor shows progress per photo instead of a spinner that might time out.',
      },
      {
        title: 'Cloudflare R2 for storage',
        body: 'Published tours are read far more than they are written, so bandwidth is the cost that grows. R2 has no egress fees and speaks the S3 API, so the upload code uses the standard AWS SDK and could move back to S3 without a rewrite.',
      },
      {
        title: 'PostgreSQL + Prisma, deployed on EC2',
        body: 'A tour is relational — agency, property, floors, rooms, hotspots that link rooms — so foreign keys keep every link valid. The queue worker is a long-running process, which is why the app runs on an EC2 instance rather than short-lived serverless functions.',
      },
    ],
    outcome:
      'A live demo tour of a two-floor apartment — panoramas, dollhouse and floor plan — and a multi-tenant dashboard where agencies upload, edit and publish their own tours. The same engine is what I bring to real estate clients.',
    links: {
      live: 'https://360-virtual-apartment.vercel.app',
      code: 'https://github.com/Usmankhalid20/360-Virtual-Apartment',
    },
    cover: {
      label: 'viewspace-cover.webp',
      kind: 'image',
      src: '/img/viewspace-360.webp',
      alt: 'ViewSpace tour of a living room with a city view at dusk, with the floor plan in the corner',
      width: 1440,
      height: 900,
    },
    gallery: [
      {
        label: 'viewspace-hero.mp4',
        kind: 'video',
        alt: 'Screen recording: moving room to room through a ViewSpace tour',
        width: 1920,
        height: 1080,
        caption: 'Walking the tour — hotspots, crossfades, floor switching.',
      },
      {
        label: 'viewspace-dollhouse.png',
        kind: 'image',
        alt: 'ViewSpace dollhouse mode showing both floors of the apartment as a 3D model',
        width: 1600,
        height: 1000,
        caption: 'Dollhouse mode.',
      },
      {
        label: 'viewspace-dashboard.png',
        kind: 'image',
        alt: 'ViewSpace agency dashboard listing tours with upload and processing status',
        width: 1600,
        height: 1000,
        caption: 'Agency dashboard with per-image processing status.',
      },
    ],
  },
  {
    // CONFIRM(usman): keep as its own case study, or merge into ViewSpace if it runs on the same engine?
    slug: 'gry-group',
    title: 'GRY Group',
    tagline: 'Real estate platform with 360° walkthroughs for buyers at home and overseas.',
    client: 'GRY Group',
    // CONFIRM(usman): project dates
    period: '2026',
    category: 'Real estate platform',
    role: 'Design and full-stack development',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    description:
      'Case study: GRY Group, a Next.js real estate platform with 360° property walkthroughs, listing search and agency administration, built by Usman Khalid.',
    problem:
      'GRY Group sells property to buyers in Pakistan and abroad. Overseas buyers can’t visit, so a listing has to answer their questions on its own — and when they’re ready to talk, the conversation has to start without friction.',
    built: [
      'Listing search by type, bedrooms, and sale or rent',
      '360° walkthroughs embedded on each listing',
      'Booking a WhatsApp call from inside the tour',
      'Separate agency and platform admin areas',
    ],
    decisions: [
      {
        title: 'Two admin tiers with role-based access',
        body: 'Agencies manage only their own listings; the GRY team manages the agencies. Splitting the roles at the data layer means an agency account can never see or edit another agency’s stock, whatever the UI does.',
      },
      {
        title: 'WhatsApp as the call to action',
        body: 'Overseas buyers already talk to Pakistani agents on WhatsApp. Putting that button on the tour screen meets them where they are, at the moment they are most interested.',
      },
      {
        title: 'Tours embedded, not rebuilt per listing',
        body: 'Each listing references a published tour rather than owning viewer code, so improving the viewer improves every listing at once.',
      },
    ],
    outcome:
      'A live platform where buyers search listings, walk each property in 360° and book a call from the tour itself, while agencies manage their own stock.',
    links: {
      live: 'https://estate-vista-gamma.vercel.app',
      code: 'https://github.com/Usmankhalid20/EstateVista',
    },
    cover: {
      label: 'gry-group-cover.webp',
      kind: 'image',
      src: '/img/gry-group.webp',
      alt: 'GRY Group homepage with a modern white villa and the headline “Tour it from anywhere”',
      width: 1440,
      height: 900,
    },
    gallery: [
      {
        label: 'gry-group-listing.png',
        kind: 'image',
        alt: 'GRY Group listing page with an embedded 360° walkthrough and WhatsApp booking button',
        width: 1600,
        height: 1000,
        caption: 'Listing with the embedded walkthrough.',
      },
    ],
  },
  {
    slug: 'tissot-prx-3d',
    title: 'TISSOT PRX 3D',
    tagline: 'Scroll-driven 3D product page that takes a watch apart to show its movement.',
    client: 'Personal concept',
    // CONFIRM(usman): project dates
    period: '2025',
    category: '3D product page',
    role: 'Concept, 3D and front-end development',
    stack: ['React', 'Three.js', 'WebGL'],
    description:
      'Case study: a scroll-driven Three.js product page for the TISSOT PRX watch — a personal WebGL concept by Usman Khalid.',
    problem:
      'Luxury product pages lean on photography, which can’t show what makes a mechanical watch worth its price: the movement inside. This concept tells that story with the product itself, in 3D, as the visitor scrolls.',
    built: [
      'Real-time 3D model of the watch in the browser',
      'Scroll-linked sequence that separates case, dial and movement',
      'Lighting tuned for brushed and polished steel',
    ],
    decisions: [
      {
        title: 'Scroll as the timeline',
        body: 'Tying the camera and the exploded view to scroll position lets the visitor control the pace — scroll back and the watch reassembles. Nothing plays on its own and nothing is missed.',
      },
      {
        title: 'Lighting over geometry',
        body: 'Steel only reads as steel with the right reflections, so effort went into environment lighting rather than polygon count — which also keeps the page light enough for phones.',
      },
    ],
    outcome:
      'A live concept page that shows I can take a 3D asset from model to scroll-choreographed product story in the browser.',
    links: {
      live: 'https://tissot-gamma.vercel.app',
      code: 'https://github.com/Usmankhalid20/3D-websie',
    },
    cover: {
      label: 'tissot-cover.webp',
      kind: 'image',
      src: '/img/projects/tissot-3d.webp',
      alt: 'Close-up 3D render of a steel TISSOT PRX watch',
      width: 1200,
      height: 750,
    },
    gallery: [
      {
        label: 'tissot-exploded.mp4',
        kind: 'video',
        alt: 'Screen recording: the watch separating into case, dial and movement on scroll',
        width: 1920,
        height: 1080,
        caption: 'The exploded-view scroll sequence.',
      },
    ],
  },
  {
    slug: 'trending-prompts',
    title: 'Trending Prompts',
    tagline: 'AI prompt gallery with search, an admin upload portal and Redis caching.',
    client: 'Own product',
    // CONFIRM(usman): project dates
    period: '2025',
    category: 'AI product',
    role: 'Full-stack development',
    stack: ['Next.js', 'MongoDB', 'Redis', 'Cloudinary'],
    description:
      'Case study: Trending Prompts, an AI prompt gallery built with Next.js, MongoDB, Redis caching and Cloudinary by Usman Khalid.',
    problem:
      'People share AI-generated images without the prompts behind them, so good results can’t be reproduced. Trending Prompts pairs each image with its exact prompt, browsable and searchable.',
    built: [
      'Image gallery with prompt search',
      'Admin portal for uploading and curating entries',
      'Image storage and delivery through Cloudinary',
      'Redis cache in front of the most-requested queries',
    ],
    decisions: [
      {
        title: 'Cache the gallery, not just the images',
        body: 'Most visitors hit the same trending pages. Caching those MongoDB queries in Redis takes the repeated work off the database while Cloudinary handles image delivery.',
      },
      {
        title: 'Curation through an admin portal',
        body: 'Entries go through an upload portal instead of open submissions, keeping the gallery’s quality consistent without a moderation backlog.',
      },
    ],
    outcome: 'A live gallery with search and an admin workflow for adding new prompts.',
    links: {
      live: 'https://trending-prompt-six.vercel.app',
      code: 'https://github.com/Usmankhalid20/trending-Prompt-',
    },
    cover: {
      label: 'trending-prompts-cover.webp',
      kind: 'image',
      src: '/img/projects/trending-prompts.webp',
      alt: 'Trending Prompts homepage with a dark gallery of AI-generated images',
      width: 1200,
      height: 750,
    },
    gallery: [],
  },
  {
    slug: 'array-design',
    title: 'Array Design & Development',
    tagline: 'Responsive WordPress site with custom layouts and project showcases.',
    client: 'Array Design And Development',
    // CONFIRM(usman): project dates and live URL
    period: 'Freelance',
    category: 'WordPress',
    role: 'Freelance full-stack developer',
    stack: ['WordPress', 'PHP', 'CSS3', 'Responsive design'],
    description:
      'Case study: a responsive WordPress website for Array Design And Development, with custom layouts and project showcases, built by freelance developer Usman Khalid.',
    problem:
      'Array Design And Development needed a site that presented their projects the way their brand looks — not the way a theme demo does — and that worked as well on a phone as on a desktop.',
    built: [
      'Custom page layouts and navigation matched to the brand',
      'Project showcase pages the team can extend',
      'Responsive tuning for desktop, tablet and mobile',
    ],
    decisions: [
      {
        title: 'Custom layouts over theme defaults',
        body: 'Pages, navigation and content were reworked to match the brand identity, so the site reads as theirs rather than as a recognisable theme.',
      },
      {
        title: 'Built for the client to maintain',
        body: 'Showcases are structured so the team adds new projects through WordPress itself, without going back to a developer.',
      },
    ],
    outcome: 'A responsive, brand-consistent site the client updates themselves.',
    links: {},
    cover: {
      label: 'array-design-cover.png',
      kind: 'image',
      alt: 'Array Design And Development homepage on desktop and mobile',
      width: 1600,
      height: 1000,
    },
    gallery: [],
  },
];

// CONFIRM(usman): Medicare portal moved here from the case studies — promote it back if you want it featured.
export const moreProjects: ProjectNote[] = [
  {
    title: 'Medicare quote portal',
    summary: 'Quote requests, lead capture and plan comparison for a Medicare call centre.',
    stack: ['Next.js', 'Node.js', 'MongoDB'],
    href: 'https://bpo-leads-management.vercel.app',
  },
  {
    title: 'DevLearn',
    summary: 'Learning tracker with a web app, an Express API, an Expo mobile app and a 52-week activity heatmap.',
    stack: ['Next.js', 'Express', 'PostgreSQL', 'React Native'],
    href: 'https://github.com/Usmankhalid20/DevLearn',
  },
  {
    title: 'NextBiz Directory',
    summary: 'Business directory with a map view, live search and an admin dashboard with audit logs.',
    stack: ['Next.js', 'MongoDB', 'Leaflet'],
    href: 'https://github.com/Usmankhalid20/NextBiz-Directory-',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
