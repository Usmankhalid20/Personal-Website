import Image from 'next/image';
import { clients } from '@/content/clients';

/** "Shipped for" strip: logos when provided, typeset wordmarks until then. */
export function ClientStrip() {
  return (
    <div className="section-grid items-center border-t border-line py-6">
      <p className="type-label text-muted lg:col-span-3">Shipped for</p>
      <ul className="flex flex-wrap items-center gap-x-10 gap-y-3 lg:col-span-9 lg:justify-between">
        {clients.map((client) => {
          const mark = client.logo ? (
            <Image
              src={client.logo.src}
              alt={client.name}
              width={client.logo.width}
              height={client.logo.height}
              className="h-6 w-auto opacity-70 grayscale transition-opacity hover:opacity-100"
            />
          ) : (
            <span className="text-[1.125rem] font-semibold tracking-[-0.03em] text-ink/70 transition-colors hover:text-ink">
              {client.name}
            </span>
          );
          return (
            <li key={client.name}>
              {client.href ? (
                <a href={client.href} target="_blank" rel="noopener noreferrer">
                  {mark}
                </a>
              ) : (
                mark
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
