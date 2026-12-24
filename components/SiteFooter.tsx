import Link from 'next/link';
import Image from 'next/image';
import { nav, org } from '@/lib/content';

const getInvolved = [
  { href: '/support/#volunteer', label: 'Volunteer with us' },
  { href: '/support/#sponsors', label: 'Become a sponsor' },
  { href: '/support/#partnerships', label: 'Partner with MHF' },
  { href: '/support/#give', label: 'Donate' },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-navy-deep text-paper/70">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-5">
            <span className="block w-[9.5rem] overflow-hidden rounded-md bg-white">
              <Image
                src="/images/logo.jpg"
                alt={`${org.name} logo`}
                width={304}
                height={210}
                className="h-[6.5rem] w-full scale-150 object-contain"
              />
            </span>
            <p className="mt-6 max-w-[22ch] font-[family-name:var(--font-display)] text-xl leading-snug text-white">
              {org.tagline}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-sage">
              Explore
            </p>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-sage">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-sage">
              Get involved
            </p>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              {getInvolved.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-sage">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-sage">
              Find us
            </p>
            <address className="mt-5 space-y-3 text-[0.95rem] not-italic">
              <p>
                {org.address[0]}
                <br />
                {org.address[1]}
              </p>
              <p>
                <a href={org.phoneHref} className="transition-colors hover:text-sage">
                  {org.phone}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-paper/15 py-7 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {org.name}. All rights reserved.
          </p>
          <p>{org.strapline}</p>
        </div>
      </div>
    </footer>
  );
}
