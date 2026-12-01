import { experienceData } from '../../data/experienceData';

export default function ExperienceSection() {
  // Newest role first
  const roles = [...experienceData].reverse();

  return (
    <section id="experience" className="border-t border-line py-20 lg:py-28">
      <div className="shell section-grid">
        <h2 className="section-title">Experience</h2>

        <ol className="lg:col-span-7 lg:col-start-6">
          {roles.map((item) => (
            <li
              key={item.id}
              className="grid grid-cols-1 gap-x-8 gap-y-1 border-b border-line py-8 first:pt-0 sm:grid-cols-[11rem_1fr]"
            >
              <p className="text-[0.9375rem] text-muted">{item.period}</p>
              <div>
                <h3 className="text-[1.3125rem] font-semibold tracking-[-0.015em] text-ink">
                  {item.role}
                </h3>
                <p className="text-ink">{item.company}</p>
                <p className="mt-3 max-w-[56ch] text-muted">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
