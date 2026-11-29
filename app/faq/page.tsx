import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import FAQAccordion from '@/components/FAQAccordion';

export const metadata = {
  title: 'Questions · OsudSheba',
  description: 'Price, subscribing, linking a website subscription in the app, privacy and cancelling.',
};

export default function FAQPage() {
  return (
    <div className="bg-gradient-to-b from-brand-soft via-canvas to-canvas">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-brand">Help</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Questions and answers</h1>
          <p lang="bn" className="mt-3 text-lg text-muted">
            প্রশ্ন ও উত্তর
          </p>
        </div>

        <div className="mt-14">
          <FAQAccordion />
        </div>

        <div className="mx-auto mt-16 max-w-xl text-center">
          <p className="text-lg text-muted">Ready to try it?</p>
          <Link
            href="/subscribe"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Get started for ৳2 a day
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
