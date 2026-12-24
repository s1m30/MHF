'use client';

import { useState } from 'react';
import type { Faq } from '@/lib/content';

export function FaqList({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-rule">
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div key={faq.question} className="border-b border-rule">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-button-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left font-[family-name:var(--font-display)] text-lg font-semibold text-navy sm:text-xl"
              >
                {faq.question}
                <span
                  aria-hidden
                  className={`grid h-8 w-8 flex-none place-items-center rounded-full border text-base transition-transform duration-300 ${
                    isOpen
                      ? 'rotate-45 border-navy bg-navy text-white'
                      : 'border-rule text-navy'
                  }`}
                >
                  +
                </span>
              </button>
            </h3>

            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-button-${i}`}
              hidden={!isOpen}
              className="pb-7"
            >
              <p className="max-w-[62ch] text-[1.02rem] leading-relaxed text-ink-soft">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
