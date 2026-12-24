'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav, org } from '@/lib/content';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent the page behind the open drawer from scrolling.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isCurrent = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/92 backdrop-blur-sm">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-6 px-6 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          {/* The source logo is a lockup on a white square; the chip crops in to
              the hands-and-heart mark, since the wordmark is set in text here. */}
          <span className="block h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-rule">
            <Image
              src="/images/logo.jpg"
              alt=""
              width={88}
              height={88}
              className="h-full w-full scale-[2.15] object-contain [transform-origin:50%_62%]"
            />
          </span>
          <span className="leading-tight">
            <span className="block max-w-[11ch] font-[family-name:var(--font-display)] text-[0.95rem] font-semibold text-navy">
              Mojisola Helping Hands
            </span>
            <span className="mt-0.5 block text-[0.6rem] font-medium uppercase tracking-[0.18em] text-sage-deep">
              Foundation
            </span>
          </span>
          <span className="sr-only">{org.name} — home</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? 'page' : undefined}
              className={`relative py-1 text-sm transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:after:scale-x-100 ${
                isCurrent(item.href)
                  ? 'font-semibold text-navy after:scale-x-100'
                  : 'font-medium text-ink-soft hover:text-navy'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/support/#give"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-deep"
          >
            Donate
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="grid h-11 w-11 place-items-center rounded-full border border-rule lg:hidden"
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden className="block w-4.5">
            <span
              className={`block h-px bg-navy transition-transform duration-300 ${
                open ? 'translate-y-[3px] rotate-45' : ''
              }`}
            />
            <span className={`my-[5px] block h-px bg-navy transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span
              className={`block h-px bg-navy transition-transform duration-300 ${
                open ? '-translate-y-[3px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-rule bg-paper lg:hidden"
      >
        <nav aria-label="Main" className="mx-auto w-full max-w-6xl px-6 py-4 sm:px-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? 'page' : undefined}
              className={`block border-b border-rule py-4 text-lg ${
                isCurrent(item.href) ? 'font-semibold text-navy' : 'text-ink'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/support/#give"
            className="mt-5 block rounded-full bg-accent px-5 py-3 text-center text-sm font-semibold text-white"
          >
            Donate
          </Link>
        </nav>
      </div>
    </header>
  );
}
