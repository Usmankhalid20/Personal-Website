"use client";
import { motion } from 'framer-motion';
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiThreedotjs, SiFramer,
  SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, SiPrisma, SiRedis,
  SiGit, SiDocker, SiVercel, SiFigma, SiPostman,
} from 'react-icons/si';
import { Reveal, ScrollLitText, ease } from '../../components/ui/Reveal';
import SectionHeader from '../../components/ui/SectionHeader';

const tools = [
  {
    group: 'Frontend',
    items: [
      ['React', SiReact], ['Next.js', SiNextdotjs], ['TypeScript', SiTypescript],
      ['Tailwind CSS', SiTailwindcss], ['Three.js', SiThreedotjs], ['Framer Motion', SiFramer],
    ],
  },
  {
    group: 'Backend',
    items: [
      ['Node.js', SiNodedotjs], ['Express', SiExpress], ['MongoDB', SiMongodb],
      ['PostgreSQL', SiPostgresql], ['Prisma', SiPrisma], ['Redis', SiRedis],
    ],
  },
  {
    group: 'Workflow',
    items: [['Git', SiGit], ['Docker', SiDocker], ['Vercel', SiVercel], ['Figma', SiFigma], ['Postman', SiPostman]],
  },
];

const now = [
  { label: 'Working at', value: 'AskSunnah AI, as a MERN developer' },
  { label: 'Building', value: 'ViewSpace, a 360° tour engine' },
  { label: 'Open to', value: 'Freelance projects and full-time roles' },
];

export default function About() {
  return (
    <section id="about" className="border-t border-line py-20 lg:py-32">
      <div className="shell section-grid">
        <SectionHeader title="About" caption="Full-stack developer based in Pakistan, writing code since 2024." />

        <div className="lg:col-span-7 lg:col-start-6">
          <ScrollLitText
            text="I build complete products: the interface, the API, the database and the deployment. Lately most of that work is spatial, where an interface has to feel like a real place."
            className="text-[1.625rem] font-medium leading-[1.35] tracking-[-0.015em] text-ink sm:text-[2rem]"
          />

          <Reveal className="mt-10 space-y-5 text-[1.0625rem] leading-relaxed text-muted">
            <p>
              I built a 360° tour engine with a 3D dollhouse view, and a property platform for GRY
              Group that puts those tours in front of buyers who can&apos;t visit in person.
            </p>
            <p>
              I care about the parts people notice without naming: pages that load fast, layouts
              that hold up on a phone, and forms that tell you what went wrong.
            </p>
          </Reveal>

          {/* Right now: a glass panel so it reads as a status, not more prose */}
          <Reveal delay={0.05} className="mt-12">
            <dl className="grid grid-cols-1 overflow-hidden rounded-2xl border border-line bg-raised/60 backdrop-blur-sm sm:grid-cols-3">
              {now.map((item, i) => (
                <div
                  key={item.label}
                  className={`p-5 ${i > 0 ? 'border-t border-line sm:border-l sm:border-t-0' : ''}`}
                >
                  <dt className="flex items-center gap-2 text-[0.875rem] text-muted">
                    {i === 0 && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />}
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="mt-14 space-y-8">
            {tools.map((t) => (
              <div key={t.group} className="grid grid-cols-1 gap-3 sm:grid-cols-[7rem_1fr] sm:gap-6">
                <Reveal y={12}>
                  <h3 className="pt-2 text-[0.9375rem] text-muted">{t.group}</h3>
                </Reveal>
                <motion.ul
                  initial="hidden"
                  whileInView="shown"
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ staggerChildren: 0.05 }}
                  className="flex flex-wrap gap-2"
                >
                  {t.items.map(([name, Icon]) => (
                    <motion.li
                      key={name}
                      variants={{ hidden: { opacity: 0, y: 10 }, shown: { opacity: 1, y: 0 } }}
                      transition={{ duration: 0.5, ease }}
                      className="group inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-[0.9375rem] text-ink transition-colors hover:border-ink/30 hover:bg-raised"
                    >
                      <Icon size={14} className="text-muted transition-colors group-hover:text-ink" aria-hidden="true" />
                      {name}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
