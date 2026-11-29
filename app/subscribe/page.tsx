import React from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import SubscriptionFlow from '@/components/SubscriptionFlow';

export const metadata = {
  title: 'Subscribe · OsudSheba',
  description: 'Subscribe to OsudSheba with your Robi or Cirkle number: ৳2 a day from your mobile balance.',
};

const POINTS = [
  '৳2 a day plus VAT, SD and SC, from your mobile balance',
  'No bank card and no contract',
  'Already subscribed? You will not be charged again',
  'Stop any time: STOP osudshebaa to 21213, or in the app',
];

export default function SubscribePage() {
  return (
    <div className="bg-gradient-to-b from-brand-soft via-canvas to-canvas">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_440px]">
        <div className="lg:pt-6">
          <p className="text-sm font-semibold text-brand">Subscribe</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Start with your phone number
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            Enter your Robi (018) or Cirkle (016) number and the code we text you. Then download the app and sign in.
          </p>

          <ul className="mt-9 space-y-3.5">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3 text-ink">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                {p}
              </li>
            ))}
          </ul>

          <p className="mt-9 text-sm text-faint">
            You can also send START osudshebaa to 21213 or dial *213*92299#.{' '}
            <Link href="/faq" className="font-medium text-brand hover:text-brand-dark">
              Questions?
            </Link>
          </p>
        </div>

        <SubscriptionFlow />
      </div>
    </div>
  );
}
