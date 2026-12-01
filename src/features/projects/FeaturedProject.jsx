"use client";
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCheckCircle, FiZap, FiStar } from 'react-icons/fi';
import { FaReact, FaNodeJs, FaFigma } from 'react-icons/fa';
import { 
  SiTailwindcss, 
  SiMongodb, 
  SiFirebase, 
  SiTypescript, 
  SiNextdotjs, 
  SiGraphql,
  SiRedis,
  SiExpress,
  SiCloudinary,
  SiDocker,
  SiRedux,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiThreedotjs,
  SiFramer,
  SiWebgl,
  SiOpenai,
  SiPrisma,
  SiPostgresql
} from 'react-icons/si';
import { TbBrandReactNative } from 'react-icons/tb';
import { FiCpu } from 'react-icons/fi';

const techIcons = {
  'Next.js': <SiNextdotjs className="text-black dark:text-white" />,
  'React': <FaReact className="text-blue-400" />,
  'TypeScript': <SiTypescript className="text-blue-500" />,
  'Node.js': <FaNodeJs className="text-green-500" />,
  'Express': <SiExpress className="text-gray-700 dark:text-gray-300" />,
  'MongoDB': <SiMongodb className="text-emerald-500" />,
  'Redis': <SiRedis className="text-red-500" />,
  'Tailwind CSS': <SiTailwindcss className="text-cyan-400" />,
  'Cloudinary': <SiCloudinary className="text-blue-400" />,
  'Docker': <SiDocker className="text-sky-500" />,
  'Redux': <SiRedux className="text-purple-500" />,
  'JavaScript': <SiJavascript className="text-yellow-400" />,
  'HTML': <SiHtml5 className="text-orange-500" />,
  'CSS': <SiCss3 className="text-blue-500" />,
  'Firebase': <SiFirebase className="text-amber-500" />,
  'GraphQL': <SiGraphql className="text-pink-500" />,
  'Figma': <FaFigma className="text-purple-400" />,
  'React Native': <TbBrandReactNative className="text-blue-400" />,
  'Three.js': <SiThreedotjs className="text-gray-900 dark:text-white" />,
  'WebGL': <SiWebgl className="text-red-600" />,
  'Framer Motion': <SiFramer className="text-pink-500" />,
  'AI API': <SiOpenai className="text-emerald-400" />,
  'Prisma': <SiPrisma className="text-gray-800 dark:text-gray-200" />,
  'PostgreSQL': <SiPostgresql className="text-sky-600" />
};

export default function FeaturedProject({ project, index = 0, reverse = false }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  // Scroll-linked 3D: the screenshot starts tilted back like a screen
  // and settles flat as the card scrolls into the middle of the viewport.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : 22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 1 : 0.9, 1]);
  const imgOpacity = useTransform(scrollYProgress, [0, 0.4], [reduceMotion ? 1 : 0.4, 1]);

  if (!project) return null;

  const isLive = project.status?.toLowerCase().includes('live');
  const number = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-16 group relative flex flex-col gap-8 lg:gap-12 items-center ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
    >
      {/* Media: 3D screen */}
      <div className="w-full lg:w-7/12 [perspective:1400px]">
        <motion.a
          href={project.demo || project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
          style={{ rotateX, scale, opacity: imgOpacity, transformOrigin: 'center bottom' }}
          className="block relative aspect-[16/10] rounded-2xl overflow-hidden bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-[0_30px_60px_-20px_rgba(2,32,71,0.35)] will-change-transform"
        >
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/50 via-transparent to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-5 left-5 right-5 z-20 flex justify-between items-center gap-2 flex-wrap">
          {/* Status Indicator */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 bg-black/65 backdrop-blur-md text-xs font-semibold text-white rounded-full border border-white/10 shadow-lg">
            {isLive ? (
              <>
                <span className="inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                <span className="text-emerald-400 font-bold uppercase tracking-wider">{project.status || 'Live System'}</span>
              </>
            ) : (
              <>
                <FiCheckCircle className="text-blue-400" />
                <span className="text-gray-300">{project.status || 'Completed'}</span>
              </>
            )}
          </div>

          {/* Category Pill */}
          <span className="px-3.5 py-1.5 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md text-xs font-bold text-gray-900 dark:text-white rounded-full border border-gray-200/50 dark:border-gray-700/50 shadow-sm flex items-center gap-1.5">
            <FiStar className="text-amber-400 fill-amber-400 text-xs" />
            {project.category || 'Flagship Case Study'}
          </span>
        </div>

        </motion.a>
      </div>

      {/* Content & Details Section */}
      <div className="w-full lg:w-5/12 flex flex-col justify-between relative z-20">
        <div>
          {/* Header Title */}
          <div className="mb-4">
            <span className="block font-mono text-sm text-primary-600 dark:text-primary-400 mb-2">{number}</span>
            <h3 className="text-[28px] md:text-[40px] leading-tight font-extrabold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors tracking-tight">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400">{project.subtitle}</p>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Key Highlights Chips */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2.5 flex items-center gap-1.5">
                <FiZap className="text-amber-500" /> Key Features & Architecture
              </h4>
              <ul className="grid grid-cols-1 gap-1.5 text-xs text-gray-700 dark:text-gray-300">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 bg-gray-50 dark:bg-white/5 px-2.5 py-1 rounded-md border border-gray-100 dark:border-white/5">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          <div className="mb-8">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2.5">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies?.map((tech, i) => (
                <span 
                  key={i} 
                  className="inline-flex items-center px-2.5 py-1 bg-gray-100 dark:bg-[#1a1a22] rounded-lg text-xs font-semibold text-gray-800 dark:text-gray-200 border border-gray-200/80 dark:border-gray-800 transition-all hover:border-primary-500/40"
                >
                  {techIcons[tech] && <span className="mr-1.5 text-sm">{techIcons[tech]}</span>}
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-800/80 mt-auto">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center p-3 bg-gray-100 dark:bg-gray-800/80 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl text-gray-700 dark:text-gray-200 transition-all hover:scale-105"
              aria-label="GitHub Repository"
              title="View Source Code on GitHub"
            >
              <FiGithub className="text-xl" />
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center px-5 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-xl transition-all duration-300 font-semibold shadow-lg shadow-primary-600/25 hover:shadow-primary-500/40 hover:-translate-y-0.5 text-sm group/btn"
            >
              <span>Explore Live System</span>
              <FiExternalLink className="ml-2 text-lg group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

