import type { ProcessStep } from './types';

export const process: ProcessStep[] = [
  {
    id: 'discovery',
    title: 'Discovery',
    summary:
      'A call to understand the business, the users and what "done" means. I read whatever exists — designs, an old codebase, a competitor you admire.',
    output: 'A written scope with priorities, open questions and what is out of scope.',
  },
  {
    id: 'architecture',
    title: 'Architecture',
    summary:
      'Data model, API surface, services and hosting decided on paper first, so the expensive mistakes are made in a document instead of in code.',
    output: 'Schema, endpoint list, stack choices with the reasons, and a milestone plan.',
  },
  {
    id: 'build',
    title: 'Build',
    summary:
      'Work in short milestones on a live preview URL. You see progress every week and can change direction before it costs anything.',
    output: 'A deployed preview build after each milestone, plus a short changelog.',
  },
  {
    id: 'ship',
    title: 'Iterate & ship',
    summary:
      'Fix what real use reveals, tune performance on real devices, then launch through the CI/CD pipeline rather than by hand.',
    output: 'Production deploy, monitored, with a rollback path.',
  },
  {
    id: 'support',
    title: 'Support',
    summary:
      'I stay on after launch for fixes and the next round of features — or hand over cleanly to your team.',
    output: 'Handover docs, environment notes and a walkthrough of the codebase.',
  },
];
