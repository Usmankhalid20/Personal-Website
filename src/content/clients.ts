import type { Client } from './types';

// Teams and clients I have shipped for. Add `logo` once the file is in
// /public/logos — until then each renders as a typeset wordmark.
// ASSET: /public/logos/tech-solution-pro.svg, array-design.svg, gry-group.svg
export const clients: Client[] = [
  { name: 'AskSunnah AI' },
  { name: 'Tech Solution Pro' },
  { name: 'Array Design & Development' },
  { name: 'GRY Group', href: 'https://estate-vista-gamma.vercel.app' },
  { name: 'ViewSpace', href: 'https://360-virtual-apartment.vercel.app' },
];
