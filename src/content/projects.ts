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
      src: '/img/projects/viewspace-hero.webp',
      alt: 'ViewSpace 3D dollhouse of a two-floor apartment, in front of the walkable 360° room tour',
      width: 1920,
      height: 1200,
    },
    gallery: [
      {
        label: 'viewspace-floorplan.webp',
        kind: 'image',
        src: '/img/projects/viewspace-floorplan.webp',
        alt: 'ViewSpace 3D floor plan with room hotspots and the floor switcher',
        width: 1920,
        height: 1200,
        caption: 'Floor plan mode: every room is a hotspot you can jump into.',
      },
      {
        label: 'viewspace-editor.webp',
        kind: 'image',
        src: '/img/projects/viewspace-dashboard.webp',
        alt: 'ViewSpace tour editor in front of the agency’s spaces dashboard',
        width: 1920,
        height: 1200,
        caption: 'Tour editor and the agency dashboard.',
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
      src: '/img/projects/gry-cover.webp',
      alt: 'GRY Group homepage on desktop and phone, with the headline “Tour it from anywhere. Talk it through on WhatsApp.”',
      width: 1920,
      height: 1200,
    },
    gallery: [
      {
        label: 'gry-group-listing.webp',
        kind: 'image',
        src: '/img/projects/gry-listing.webp',
        alt: 'GRY Group listing page for Marina View Townhouse on desktop and phone, with the 360° tour button',
        width: 1920,
        height: 1200,
        caption: 'A listing on desktop and phone, with its 360° tour one tap away.',
      },
      {
        label: 'gry-group-mobile.webp',
        kind: 'image',
        src: '/img/projects/gry-mobile.webp',
        alt: 'Five GRY Group pages on phones: properties, a listing, home, contact and team',
        width: 1920,
        height: 1200,
        caption: 'Built mobile-first for buyers browsing from abroad.',
      },
      {
        label: 'gry-group-admin.webp',
        kind: 'image',
        src: '/img/projects/gry-admin.webp',
        alt: 'GRY Group admin dashboard in front of the property editor',
        width: 1920,
        height: 1200,
        caption: 'The admin: enquiries, listings, team, blog and staff access.',
      },
    ],
  },
  {
    slug: 'medicare-quote-portal',
    title: 'Medicare Quote Portal',
    tagline: 'Compliant Medicare lead capture with a private CRM dashboard for the call centre.',
    // CONFIRM(usman): client name and project dates
    client: 'Medicare call centre',
    period: '2026',
    category: 'Lead generation / CRM',
    role: 'Full-stack development',
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'Mongoose', 'Zod', 'JWT (jose)', 'Recharts', 'Tailwind CSS'],
    description:
      'Case study: a Medicare quote request portal with TCPA-style consent, Jornaya lead IDs, server-side IP and geo capture, and an admin CRM with CSV export — built with Next.js and MongoDB by Usman Khalid.',
    problem:
      'A Medicare call centre buys and works leads, and every lead has to stand up to a compliance check: who submitted it, when, from where, and what they agreed to. The team needed a quote form that records that proof on every submission, and a private dashboard to work the leads without spreadsheets passing between people.',
    built: [
      'Public quote form with explicit consent and links to terms and privacy',
      'Jornaya lead ID captured with every submission',
      'Server-side IP capture with free geolocation lookup',
      'Admin dashboard with metrics and charts',
      'Lead list with filters, a detail view, status and notes',
      'CSV export and admin user management with roles',
    ],
    decisions: [
      {
        title: 'Never trust the browser for compliance data',
        body: 'The visitor’s IP is read on the server from the proxy headers, in a fixed order, rather than sent by the form. Geolocation is looked up after that and is optional: if the lookup fails, the lead still saves.',
      },
      {
        title: 'One Zod schema for the form and the API',
        body: 'The same schema validates the form in the browser and the request on the server, so a lead in the database always has the fields the call centre relies on, whatever reaches the endpoint.',
      },
      {
        title: 'Signed cookie sessions for the admin',
        body: 'Admins sign in with bcrypt-hashed passwords and get a signed JWT in an HTTP-only cookie. Middleware guards every admin page and API route, and admins can be disabled without touching the code.',
      },
    ],
    outcome:
      'A live quote form whose every lead carries its consent, Jornaya ID, IP and location, and a dashboard where the team reviews, filters, exports and manages leads and admins.',
    links: {
      live: 'https://qouteexperts.vercel.app',
      code: 'https://github.com/Usmankhalid20/BPO-Leads-Management',
    },
    cover: {
      label: 'medicare-cover.webp',
      kind: 'image',
      src: '/img/projects/medicare-cover.webp',
      alt: 'Medicare quote portal on desktop and phone: “Compare Medicare plans with a clean, secure quote form.”',
      width: 1920,
      height: 1200,
    },
    gallery: [
      {
        label: 'medicare-page.webp',
        kind: 'image',
        src: '/img/projects/medicare-page.webp',
        alt: 'The Medicare quote form with consent text, in front of the plans and FAQ sections',
        width: 1920,
        height: 1200,
        caption: 'The quote form, with consent recorded on every request.',
      },
      {
        label: 'medicare-mobile.webp',
        kind: 'image',
        src: '/img/projects/medicare-mobile.webp',
        alt: 'Four phone screens of the Medicare quote portal: the hero, the form, the plans and “Why choose us”',
        width: 1920,
        height: 1200,
        caption: 'Most leads arrive on a phone, so the form is built for one.',
      },
    ],
  },
  {
    slug: 'flowpro-plumbing',
    title: 'FlowPro Plumbing',
    tagline: 'Conversion-focused website for a local plumber, built to re-skin for any trade business.',
    client: 'Sales demo',
    // CONFIRM(usman): project dates
    period: '2026',
    category: 'Local business website',
    role: 'Design and front-end development',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion', 'Radix UI', 'React Hook Form', 'Zod', 'Vitest'],
    description:
      'Case study: FlowPro Plumbing, a fast, conversion-focused Next.js website for a local plumbing company, designed to be re-skinned for any trade business — by Usman Khalid.',
    problem:
      'Most local trade websites lose the customer in the first ten seconds: slow pages, no price, no clear way to call. FlowPro shows what a plumber’s site should do — get a worried homeowner to call or request a quote — and it is built so the same site can be handed to the next trade client by changing content, not code.',
    built: [
      'Home, services with six detail pages, projects, about, blog and contact',
      'Quote form validated in the browser and on the server',
      'Project gallery filtered by bathrooms, kitchens, repairs and commercial',
      'Click-to-call and quote buttons on every page',
      'Sitemap, robots and structured data for local search',
      'Cookie banner with an essential-only choice',
    ],
    decisions: [
      {
        title: 'Re-skin by content, not code',
        body: 'Every name, number, service, photo and colour lives in content and theme files. A new client means editing those files and one font import; no component changes.',
      },
      {
        title: 'One schema for the quote form',
        body: 'The quote form and its API route share a single Zod schema, so the form and the server can never disagree about what a valid request is. The route marks exactly where a client’s CRM or email system plugs in.',
      },
      {
        title: 'Static pages, tested content',
        body: 'Pages are generated at build time, so they load fast on a phone signal outside a flooded kitchen. Vitest checks the content, form validation, SEO tags and structured data before each release.',
      },
    ],
    outcome:
      'A complete ten-page site that loads fast, puts the phone number and quote form everywhere, and can be rebranded for a new trade client in an afternoon.',
    links: {
      live: 'https://flow-pro-wheat.vercel.app',
    },
    cover: {
      label: 'flowpro-cover.webp',
      kind: 'image',
      src: '/img/projects/flowpro-cover.webp',
      alt: 'FlowPro Plumbing homepage, “Plumbing fixed right, the first time.”, in front of the projects page',
      width: 1920,
      height: 1200,
    },
    gallery: [
      {
        label: 'flowpro-services.webp',
        kind: 'image',
        src: '/img/projects/flowpro-services.webp',
        alt: 'FlowPro Emergency Plumbing service page in front of the services overview',
        width: 1920,
        height: 1200,
        caption: 'Six services, each with its own page, price and what’s included.',
      },
      {
        label: 'flowpro-mobile.webp',
        kind: 'image',
        src: '/img/projects/flowpro-mobile.webp',
        alt: 'Four FlowPro pages on phones: home, services, projects and contact',
        width: 1920,
        height: 1200,
        caption: 'On a phone, calling or asking for a quote is always one tap away.',
      },
      {
        label: 'flowpro-blog.webp',
        kind: 'image',
        src: '/img/projects/flowpro-blog.webp',
        alt: 'A FlowPro blog article, “Find your main water shut-off before you need it”, in front of the about page',
        width: 1920,
        height: 1200,
        caption: 'A blog and about page that build trust before the call.',
      },
      {
        label: 'flowpro-contact.webp',
        kind: 'image',
        src: '/img/projects/flowpro-contact.webp',
        alt: 'FlowPro contact page with the free quote form',
        width: 1920,
        height: 1200,
        caption: 'The free quote form, validated in the browser and on the server.',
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
      src: '/img/projects/tissot-cover.webp',
      alt: 'TISSOT PRX page on desktop with the watch taken apart into its parts, next to the phone version',
      width: 1920,
      height: 1200,
    },
    gallery: [
      {
        label: 'tissot-sequence.webp',
        kind: 'image',
        src: '/img/projects/tissot-sequence.webp',
        alt: 'Two steps of the TISSOT PRX scroll sequence: the sapphire crystal lifting off, then the watch fully exploded around the 80-hour power reserve',
        width: 1920,
        height: 1200,
        caption: 'Two steps of the exploded-view scroll sequence.',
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
      src: '/img/projects/prompthub-cover.webp',
      alt: 'AI Prompt Hub homepage on desktop and phone: “Find image prompts that actually work.”',
      width: 1920,
      height: 1200,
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
      label: 'array-design-cover.webp',
      kind: 'image',
      src: '/img/projects/array-cover.webp',
      alt: 'Array Design And Development homepage on desktop and phone: “Building Legacies, Brick by Brick.”',
      width: 1920,
      height: 1200,
    },
    gallery: [
      {
        label: 'array-design-sections.webp',
        kind: 'image',
        src: '/img/projects/array-sections.webp',
        alt: 'Array Design And Development “Why choose us” section in front of the projects showcase',
        width: 1920,
        height: 1200,
        caption: 'The “Why choose us” section and the project showcase.',
      },
    ],
  },
];

export const moreProjects: ProjectNote[] = [
  {
    title: 'DevLearn',
    summary: 'Learning tracker with a web app, an Express API, an Expo mobile app and a 52-week activity heatmap.',
    stack: ['Next.js', 'Express', 'PostgreSQL', 'React Native'],
    href: 'https://github.com/Usmankhalid20/DevLearn',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
