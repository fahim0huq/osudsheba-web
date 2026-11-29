import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { href: '/features', label: 'Features' },
      { href: '/#pricing', label: 'Pricing' },
      { href: '/download', label: 'Download the app' },
    ],
  },
  {
    title: 'Subscription',
    links: [
      { href: '/subscribe', label: 'Subscribe' },
      { href: '/faq#cancellation', label: 'Cancel anytime' },
      { href: '/faq', label: 'Help & FAQ' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy policy' },
      { href: '/terms', label: 'Terms of service' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/app_icon.png" alt="" width={32} height={32} className="h-8 w-8 rounded-lg" />
            <span className="font-semibold text-ink">
              OsudSheba <span className="bn ml-1 font-medium text-brand">ওষুধসেবা</span>
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Medicine reminders for older adults and their families in Bangladesh.
          </p>
          <p className="max-w-xs text-xs leading-relaxed text-faint">
            OsudSheba helps you remember your medicines. It does not replace your doctor, and it is not an
            emergency service: in an emergency, call 999.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold text-ink">{col.title}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-muted transition-colors hover:text-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-faint sm:flex-row sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} OsudSheba. All rights reserved.</p>
          <p>Billing on Robi and Cirkle through BDApps (AppsPro).</p>
        </div>
      </div>
    </footer>
  );
}
