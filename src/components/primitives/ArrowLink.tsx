import Link from 'next/link';
import type { ReactNode } from 'react';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { cn } from '@/lib/utils';

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  'aria-label'?: string;
};

/** Text link with a nudging arrow. External links open in a new tab and use the ↗ arrow. */
export function ArrowLink({ href, children, className, ...rest }: ArrowLinkProps) {
  const external = /^https?:\/\//.test(href);
  const Arrow = external ? FiArrowUpRight : FiArrowRight;
  const classes = cn('group inline-flex items-center gap-1.5 font-medium text-ink', className);
  const content = (
    <>
      <span className="link-underline">{children}</span>
      <Arrow size={15} className={cn('nudge', !external && 'nudge-right')} aria-hidden="true" />
    </>
  );

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}
