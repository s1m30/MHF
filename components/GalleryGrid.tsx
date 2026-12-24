'use client';

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Photo, PhotoTag } from '@/lib/content';
import { photoTags } from '@/lib/content';

type Filter = PhotoTag | 'all';

export function GalleryGrid({ photos }: { photos: Photo[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const visible = useMemo(
    () => (filter === 'all' ? photos : photos.filter((p) => p.tags.includes(filter))),
    [photos, filter],
  );

  const close = useCallback(() => {
    setOpenIndex(null);
    lastTrigger.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((current) => {
        if (current === null) return current;
        return (current + delta + visible.length) % visible.length;
      });
    },
    [visible.length],
  );

  // Keyboard controls and scroll lock while the lightbox is open.
  useEffect(() => {
    if (openIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };

    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIndex, close, step]);

  const active = openIndex === null ? null : visible[openIndex];

  return (
    <>
      {/* Filters */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photographs">
        {photoTags.map((tag) => {
          const selected = filter === tag.id;
          return (
            <button
              key={tag.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setFilter(tag.id as Filter);
                setOpenIndex(null);
              }}
              className={`rounded-full border px-4 py-2 text-[0.82rem] font-medium transition-colors ${
                selected
                  ? 'border-navy bg-navy text-white'
                  : 'border-rule text-ink-soft hover:border-navy hover:text-navy'
              }`}
            >
              {tag.label}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-ink-soft" aria-live="polite">
        {visible.length} {visible.length === 1 ? 'photograph' : 'photographs'}
      </p>

      {/* Grid */}
      <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((photo, i) => (
          <li key={photo.src}>
            <figure>
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setOpenIndex(i);
                }}
                className="group block w-full cursor-zoom-in text-left"
              >
                <span
                  className="relative block overflow-hidden rounded-sm bg-paper-3"
                  style={{ aspectRatio: '4/3' }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </span>
                <figcaption className="mt-3 border-l-2 border-sage pl-3">
                  <span className="block text-[0.9rem] leading-snug text-ink">
                    {photo.caption}
                  </span>
                  <span className="mt-1 block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-sage-deep">
                    {photoTags.find((t) => t.id === photo.tags[0])?.label}
                  </span>
                </figcaption>
              </button>
            </figure>
          </li>
        ))}
      </ul>

      {/* Lightbox */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          className="fixed inset-0 z-100 flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-sm sm:p-10"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full border border-paper/30 text-xl text-paper transition-colors hover:bg-paper/10 sm:right-8 sm:top-8"
          >
            <span aria-hidden>&times;</span>
            <span className="sr-only">Close</span>
          </button>

          {visible.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-paper/25 text-paper transition-colors hover:bg-paper/10 sm:left-6"
              >
                <span aria-hidden>&larr;</span>
                <span className="sr-only">Previous photograph</span>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-paper/25 text-paper transition-colors hover:bg-paper/10 sm:right-6"
              >
                <span aria-hidden>&rarr;</span>
                <span className="sr-only">Next photograph</span>
              </button>
            </>
          )}

          <figure className="max-w-5xl text-center">
            <Image
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="100vw"
              className="mx-auto max-h-[74vh] w-auto rounded-sm object-contain"
            />
            <figcaption className="mt-5 text-[0.95rem] text-paper/80">
              {active.caption}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
