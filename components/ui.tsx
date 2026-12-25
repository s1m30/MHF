import Link from 'next/link';
import NextImage from 'next/image';
import type { ReactNode } from 'react';
import type { Photo } from '@/lib/content';

/* --- Layout --------------------------------------------------------------- */

export function Container({
  children,
  width = 'default',
  className = '',
}: {
  children: ReactNode;
  width?: 'default' | 'narrow' | 'wide';
  className?: string;
}) {
  const max =
    width === 'narrow' ? 'max-w-3xl' : width === 'wide' ? 'max-w-[82rem]' : 'max-w-6xl';
  return <div className={`mx-auto w-full ${max} px-6 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  tone = 'paper',
  rule = false,
  id,
  className = '',
}: {
  children: ReactNode;
  tone?: 'paper' | 'sand' | 'sage' | 'navy' | 'white';
  rule?: boolean;
  id?: string;
  className?: string;
}) {
  const tones = {
    paper: 'bg-paper text-ink',
    white: 'bg-white text-ink',
    sand: 'bg-paper-2 text-ink',
    sage: 'bg-sage-pale text-ink',
    navy: 'bg-navy-deep text-paper',
  };
  return (
    <section
      id={id}
      className={`${tones[tone]} ${rule ? 'border-t border-rule' : ''} py-18 sm:py-24 lg:py-30 ${className}`}
    >
      {children}
    </section>
  );
}

/* --- Typography ----------------------------------------------------------- */

export function Eyebrow({ children, tone = 'dark' }: { children: ReactNode; tone?: 'dark' | 'light' }) {
  return (
    <p className={`eyebrow ${tone === 'light' ? 'text-sage' : 'text-sage-deep'}`}>{children}</p>
  );
}

/**
 * The standard section opener: a label, a heading, and an optional aside that
 * sits to the right on wide screens.
 */
export function SectionHead({
  eyebrow,
  title,
  aside,
  tone = 'dark',
  size = 'lg',
}: {
  eyebrow?: string;
  title: ReactNode;
  aside?: ReactNode;
  tone?: 'dark' | 'light';
  size?: 'lg' | 'md';
}) {
  return (
    <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
      <div className={aside ? 'lg:col-span-7' : 'lg:col-span-9'}>
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <h2
          className={`mt-5 text-balance ${
            size === 'lg' ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl'
          } ${tone === 'light' ? 'text-white' : 'text-navy'}`}
        >
          {title}
        </h2>
      </div>
      {aside && (
        <div
          className={`lg:col-span-5 lg:pt-10 ${
            tone === 'light' ? 'text-paper/75' : 'text-ink-soft'
          } prose-mhf text-[1.05rem]`}
        >
          {aside}
        </div>
      )}
    </div>
  );
}

/* --- Buttons & links ------------------------------------------------------ */

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'navy' | 'outline' | 'ghost';
  external?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = 'primary',
  external = false,
  className = '',
}: ButtonProps) {
  const variants = {
    primary: 'bg-accent text-white hover:bg-accent-deep border-transparent',
    navy: 'bg-navy text-white hover:bg-navy-deep border-transparent',
    outline: 'border-navy/35 text-navy hover:bg-navy hover:text-white',
    ghost: 'border-paper/40 text-paper hover:bg-paper hover:text-navy-deep',
  };

  const classes = `inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a className={classes} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  tone = 'dark',
  external = false,
}: {
  href: string;
  children: ReactNode;
  tone?: 'dark' | 'light';
  external?: boolean;
}) {
  const classes = `group inline-flex items-center gap-2 border-b pb-0.5 text-sm font-semibold transition-colors ${
    tone === 'light'
      ? 'border-sage/50 text-sage hover:border-white hover:text-white'
      : 'border-navy/30 text-navy hover:border-accent hover:text-accent-deep'
  }`;

  const inner = (
    <>
      {children}
      <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
        &rarr;
      </span>
    </>
  );

  if (external) {
    return (
      <a className={classes} href={href} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link className={classes} href={href}>
      {inner}
    </Link>
  );
}

/* --- Photographs ---------------------------------------------------------
   Photographs are always framed and captioned. Nothing bleeds to the page
   edge — the frame plus its caption is the unit.
   -------------------------------------------------------------------------- */

export function Figure({
  photo,
  ratio = '4/3',
  preload = false,
  sizes = '(min-width: 1024px) 33vw, 100vw',
  className = '',
  tone = 'dark',
}: {
  photo: Photo;
  ratio?: '4/3' | '3/4' | '1/1' | '16/9' | '5/4';
  /** Preloads the image. Use for above-the-fold figures only. */
  preload?: boolean;
  sizes?: string;
  className?: string;
  tone?: 'dark' | 'light';
}) {
  return (
    <figure className={className}>
      <div
        className="relative overflow-hidden rounded-sm bg-paper-3"
        style={{ aspectRatio: ratio }}
      >
        <NextImage
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? 'high' : undefined}
          className="object-cover"
        />
      </div>
      <figcaption
        className={`mt-3 border-l-2 border-sage pl-3 text-[0.8rem] leading-relaxed ${
          tone === 'light' ? 'text-paper/65' : 'text-ink-soft'
        }`}
      >
        {photo.caption}
      </figcaption>
    </figure>
  );
}

/* --- Small parts ---------------------------------------------------------- */

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-rule bg-white px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-navy">
      {children}
    </li>
  );
}

export function Rule({ className = '' }: { className?: string }) {
  return <hr className={`border-0 border-t border-rule ${className}`} />;
}
