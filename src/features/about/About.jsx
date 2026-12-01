const tools = [
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Framer Motion'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Prisma', 'Redis'],
  },
  {
    group: 'Workflow',
    items: ['Git', 'Docker', 'Vercel', 'Figma', 'Postman'],
  },
];

export default function About() {
  return (
    <section id="about" className="border-t border-line py-20 lg:py-28">
      <div className="shell section-grid">
        <h2 className="section-title">About</h2>

        <div className="space-y-6 text-[1.1875rem] leading-relaxed text-muted lg:col-span-7 lg:col-start-6">
          <p className="text-ink">
            I started with small JavaScript projects in 2024. Today I build complete products: the
            interface, the API, the database and the deployment.
          </p>
          <p>
            Most of my recent work is spatial. I built a 360° tour engine with a 3D dollhouse view,
            and a property platform for GRY Group that puts those tours in front of buyers who
            can&apos;t visit in person. I like problems where an interface has to feel physical.
          </p>
          <p>
            I care about the parts people notice without naming: pages that load fast, layouts that
            hold up on a phone, and forms that tell you what went wrong.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-line pt-10 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
          {tools.map((t) => (
            <div key={t.group}>
              <h3 className="text-[0.9375rem] text-muted">{t.group}</h3>
              <ul className="mt-3 space-y-1.5 text-ink">
                {t.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
