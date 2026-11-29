'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/faq', label: 'FAQ' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image src="/app_icon.png" alt="" width={36} height={36} className="h-9 w-9 rounded-xl" priority />
          <span className="text-lg font-semibold tracking-tight text-ink">
            OsudSheba <span className="bn ml-1 text-base font-medium text-brand">ওষুধসেবা</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-muted md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link href="/download" className="rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-ink">
            Download
          </Link>
          <Link
            href="/subscribe"
            className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Get started
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="-mr-2 rounded-full p-2.5 text-ink md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-white px-4 pb-5 pt-2 md:hidden" aria-label="Mobile">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-brand-soft"
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              href="/download"
              onClick={() => setOpen(false)}
              className="rounded-full border border-line py-3 text-center text-sm font-semibold text-ink"
            >
              Download
            </Link>
            <Link
              href="/subscribe"
              onClick={() => setOpen(false)}
              className="rounded-full bg-brand py-3 text-center text-sm font-semibold text-white"
            >
              Get started
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
