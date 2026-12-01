"use client";
import { motion } from 'framer-motion';
import { FiDownload } from 'react-icons/fi';

const ease = [0.22, 1, 0.36, 1];

// One short load sequence: text settles in, then the portrait is uncovered.
const rise = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

export default function Home() {
  return (
    <section id="home" className="pt-32 pb-24 sm:pt-40 lg:pb-32">
      <div className="shell grid grid-cols-1 items-end gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <motion.p {...rise(0)} className="mb-8 flex items-center gap-2.5 text-[0.9375rem] text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Available for freelance work
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="max-w-[19ch] text-[2.625rem] font-semibold leading-[1.03] tracking-[-0.035em] text-ink sm:text-[3.75rem] lg:text-[4.5rem]"
          >
            I build full-stack web products, from 360° property tours to AI tools.
          </motion.h1>

          <motion.p
            {...rise(0.18)}
            className="mt-8 max-w-[52ch] text-[1.1875rem] leading-relaxed text-muted"
          >
            I&apos;m Usman Khalid, a full-stack developer in Pakistan. I work across React,
            Next.js, Node.js and databases, and lately a lot of Three.js.
          </motion.p>

          <motion.div {...rise(0.26)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-full bg-accent px-7 text-[0.9375rem] font-medium text-accent-ink transition-opacity hover:opacity-90"
            >
              Get in touch
            </a>
            <a
              href={encodeURI('/resume/junior full stack.pdf')}
              download="Usman_Khalid_CV.pdf"
              className="inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink"
            >
              <FiDownload size={16} aria-hidden="true" />
              <span className="link-underline">Download CV</span>
            </a>
          </motion.div>
        </div>

        <motion.figure
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
          className="w-full max-w-[300px] lg:col-span-3 lg:col-start-10 lg:max-w-none"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-[20px] bg-raised">
            <motion.img
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.4, delay: 0.2, ease }}
              src="/img/profileImage.jpeg"
              alt="Portrait of Usman Khalid"
              width={853}
              height={1280}
              className="h-full w-full object-cover object-[center_15%]"
            />
          </div>
          <figcaption className="mt-4 text-[0.9375rem] text-muted">
            Currently a MERN developer at AskSunnah AI
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
