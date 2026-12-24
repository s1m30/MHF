'use client';

import { useState } from 'react';
import { bankDetails } from '@/lib/content';

const rows = [
  { label: 'Account name', value: bankDetails.accountName, placeholder: 'Add account name' },
  { label: 'Account number', value: bankDetails.accountNumber, placeholder: 'Add account number', copyable: true },
  { label: 'Bank', value: bankDetails.bankName, placeholder: 'Add bank name' },
];

export function BankDetails() {
  const [copied, setCopied] = useState(false);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can be blocked; the number stays selectable either way.
    }
  };

  return (
    <dl className="space-y-5">
      {rows.map((row) => (
        <div key={row.label} className="sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-4">
          <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-soft sm:col-span-4">
            {row.label}
          </dt>
          <dd className="mt-1 sm:col-span-8 sm:mt-0">
            {row.value ? (
              <span className="flex flex-wrap items-center gap-3">
                <span className="font-[family-name:var(--font-display)] text-lg text-navy">
                  {row.value}
                </span>
                {row.copyable && (
                  <button
                    type="button"
                    onClick={() => copy(row.value)}
                    className="rounded-full border border-rule px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ink-soft transition-colors hover:border-navy hover:bg-navy hover:text-white"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                )}
              </span>
            ) : (
              /* Deliberately loud: these must not ship to production unfilled. */
              <span className="inline-block rounded-sm bg-accent/10 px-2.5 py-1 text-[0.85rem] font-medium text-accent-deep">
                {row.placeholder}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
