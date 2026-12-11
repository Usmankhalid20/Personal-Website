import type { Service } from './types';

export const services: Service[] = [
  {
    id: 'full-stack',
    title: 'Full-stack web applications',
    summary:
      'A complete product from data model to deploy: the React or Next.js interface, the API behind it, the database, authentication and the admin your team runs it from.',
    audience:
      'Founders and small teams who need a v1 — or a rebuild — that one developer can own end to end, without handing pieces between agencies.',
    included: [
      'Scope and data model agreed before any UI is built',
      'Customer-facing app and admin portal from one codebase',
      'JWT or cookie-based auth with role-based access',
      'Predictable client state with Redux Toolkit or Zustand',
      'Handover notes your next developer can actually follow',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: '3d-virtual-tours',
    title: '3D, WebGL & virtual tours',
    summary:
      '360° panorama tours, 3D walkthroughs and dollhouse views of real properties — built to hold frame rate on a mid-range phone, not just a developer laptop.',
    audience:
      'Real estate agencies, developers and property platforms that need buyers to understand a space properly before they visit.',
    included: [
      'Upload pipeline that processes 360° images in the background',
      'Panorama viewer with hotspots and room-to-room navigation',
      'Dollhouse mode and floor-by-floor navigation',
      'Tours embeddable on listings and partner sites',
      'Static fallbacks for low-power devices and reduced motion',
    ],
    stack: ['Three.js', 'React Three Fiber', 'drei', 'Next.js', 'Redis', 'BullMQ', 'Cloudflare R2'],
  },
  {
    id: 'apis-microservices',
    title: 'REST APIs & microservice back ends',
    summary:
      'Back ends split into services that can fail and scale independently — products, cart, checkout, orders — with the validation and transaction handling that keeps orders correct.',
    audience:
      'Teams whose product has outgrown a single Express server, or who need an API that a web app, admin and partners can all rely on.',
    included: [
      'REST API design with middleware for auth and validation',
      'Order and checkout flows validated across services',
      'MongoDB / Mongoose or PostgreSQL / Prisma data modelling',
      'Background jobs and queues for slow work',
      'Postman collections documenting every endpoint',
    ],
    stack: ['Node.js', 'Express', 'FastAPI', 'MongoDB', 'PostgreSQL', 'Redis', 'BullMQ'],
  },
  {
    id: 'devops-cloud',
    title: 'Deployment, DevOps & cloud',
    summary:
      'Getting an application from a laptop to a server you can trust: containerised, deployed on AWS, and shipped through a pipeline instead of by hand.',
    audience:
      'Teams deploying manually, or with an app that works locally but has no repeatable path to production.',
    included: [
      'Docker and Docker Compose for every service',
      'CI/CD with GitHub Actions — tests and deploys on push',
      'AWS EC2 hosting behind a load balancer, with IAM-scoped access',
      'File storage on S3 or Cloudflare R2 with signed URLs',
      'Environment and secrets set up so nothing lives in the repo',
    ],
    stack: ['Docker', 'Docker Compose', 'GitHub Actions', 'AWS EC2', 'S3', 'IAM', 'Load Balancer'],
  },
  {
    id: 'ai-products',
    title: 'AI-integrated products',
    summary:
      'LLM features inside a real product — generation tools, assistants grounded in your own content, smarter search — with the guardrails a production app needs.',
    audience:
      'Teams adding AI to an existing product who need it shipped and maintained, not prototyped in a notebook.',
    included: [
      'LLM API integration with streamed responses',
      'Python (FastAPI) or Node services around the model',
      'Caching and per-user limits to keep costs predictable',
      'Fallbacks and clear error states when the model fails',
      'Admin views to review and curate what users see',
    ],
    stack: ['Next.js', 'Node.js', 'Python', 'FastAPI', 'MongoDB', 'Redis', 'Cloudinary'],
  },
];
