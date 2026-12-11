import type { Fact, Testimonial } from './types';
import { projects } from './projects';

/** Verifiable facts shown in the Proof section. */
export const facts: Fact[] = [
  { value: '1 month', label: 'From intern to Junior MERN Stack Developer at Tech Solution Pro' },
  { value: '2 years', label: 'Freelancing as a full-stack developer since January 2025, alongside in-house roles' },
  { value: '5', label: 'Microservice modules built for one e-commerce platform — products, cart, checkout, orders, reviews' },
  {
    value: String(projects.filter((p) => p.links.live).length),
    label: 'Live products in the case studies above, each with a public link',
  },
];

/**
 * Client quotes. The quotes block stays hidden while this is empty — add real
 * quotes only, e.g.:
 * { quote: '…', name: 'Full name', title: 'Role', company: 'Company', project: 'gry-group' }
 */
export const testimonials: Testimonial[] = [];
