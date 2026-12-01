const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Usmankhalid20' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/usman-khalid-9a2bb72b7/' },
  { label: 'Behance', href: 'https://www.behance.net/Usman2205' },
];

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-4 py-10 text-[0.9375rem] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Usman Khalid</p>
        <ul className="flex gap-6">
          {socialLinks.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline transition-colors hover:text-ink"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
