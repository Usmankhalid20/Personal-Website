import { site } from '@/content/site';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell grid gap-10 py-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="text-[1.5rem] font-semibold tracking-[-0.03em] text-ink">{site.name}</p>
          <p className="mt-2 max-w-[36ch] text-muted">
            {site.role} in {site.location.city} — MERN, Next.js and 3D for the web.
          </p>
          <a href={`mailto:${site.email}`} className="link-underline mt-6 inline-block text-ink">
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-[0.9375rem]">
            {site.nav.map((link) => (
              <li key={link.href}>
                <a href={`/${link.href}`} className="link-underline text-muted transition-colors hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="grid content-start gap-2 text-[0.9375rem] lg:col-span-2 lg:col-start-11">
          {site.socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline text-muted transition-colors hover:text-ink">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="shell type-label flex flex-wrap justify-between gap-4 border-t border-line py-6 text-muted">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <a href="#main" className="hover:text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
