'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { site } from '@/content/site';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/ui/Logo';
import DarkModeToggle from '../ui/DarkModeToggle';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const base = pathname === '/' ? '' : '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with Escape and lock page scroll while it is open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  const solid = scrolled || isOpen;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300',
        solid ? 'border-line bg-paper/85 backdrop-blur-xl' : 'border-transparent',
      )}
    >
      <nav className="shell flex h-16 items-center justify-between gap-6" aria-label="Main">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[1.0625rem] font-semibold tracking-[-0.02em] text-ink"
          aria-label={`${site.name}, home`}
        >
          <Logo />
          {site.name}
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {site.nav.map((link) => (
            <li key={link.href}>
              <a
                href={`${base}${link.href}`}
                className="link-underline text-[0.9375rem] text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={`${base}#contact`}
            data-magnetic
            className="hidden items-center gap-2 rounded-full border border-line px-4 py-1.5 text-[0.875rem] text-ink transition-colors hover:border-ink/40 sm:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Start a project
          </a>
          <DarkModeToggle />
          <button
            type="button"
            className="type-label grid h-9 place-items-center px-2 text-ink lg:hidden"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div id="mobile-menu" className="shell h-[calc(100dvh-4rem)] overflow-y-auto pb-10 lg:hidden">
          <ul className="flex flex-col pt-6">
            {site.nav.map((link, i) => (
              <li key={link.href} className="border-t border-line">
                <a
                  href={`${base}${link.href}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-baseline gap-4 py-4 text-[2.25rem] font-semibold tracking-[-0.04em] text-ink"
                >
                  <span className="type-label text-muted">{String(i + 1).padStart(2, '0')}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-8 flex gap-6 text-muted">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
