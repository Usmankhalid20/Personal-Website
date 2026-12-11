import type { Client } from './types';

// Teams and clients I have shipped for. Add `logo` once the file is in
// /public/logos — until then each renders as a typeset wordmark.
// ASSET: /public/logos/tech-solution-pro.svg, array-design.svg, gry-group.svg
// CONFIRM(usman): add AskSunnah AI here once the role is confirmed.
export const clients: Client[] = [
  { name: 'Tech Solution Pro' },
  { name: 'Array Design & Development' },
  { name: 'GRY Group', href: 'https://estate-vista-gamma.vercel.app' },
  { name: 'ViewSpace', href: 'https://360-virtual-apartment.vercel.app' },
];
