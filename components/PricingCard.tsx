import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

const INCLUDED = [
  'Meal-time alarms for all your medicines',
  'Bangla and English, with read-aloud',
  'Family sharing and reminders from family',
  'Prescription scan and medicine stock warnings',
  'Weekly report and backup to your account',
];

const WAYS = [
  { label: 'Website', value: 'Enter your number and the SMS code' },
  { label: 'SMS', value: 'START osudshebaa to 21213' },
  { label: 'USSD', value: 'Dial *213*92299#' },
];

export default function PricingCard() {
  return (
    <section id="pricing" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-brand">Pricing</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">One simple price</h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
            Paid from your Robi or Cirkle balance. No bank card, no contract. Stop whenever you like.
          </p>

          <dl className="mt-10 space-y-4">
            <dt className="text-sm font-semibold text-ink">Ways to subscribe</dt>
            {WAYS.map((w) => (
              <div key={w.label} className="flex gap-4 border-b border-line pb-4 text-sm">
                <span className="w-16 shrink-0 font-medium text-faint">{w.label}</span>
                <span className="font-medium text-ink">{w.value}</span>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-faint">
            To stop: send STOP osudshebaa to 21213, or tap Unsubscribe in the app’s settings.
          </p>
        </div>

        <div className="rounded-[2rem] border border-line bg-canvas p-8 shadow-card sm:p-10">
          <p className="text-sm font-medium text-muted">OsudSheba Premium</p>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="text-5xl font-semibold tracking-tight text-ink">৳2</span>
            <span className="text-lg text-muted">per day</span>
          </p>
          <p className="mt-1 text-sm text-faint">+ VAT, SD and SC · renews daily</p>

          <ul className="mt-8 space-y-3.5">
            {INCLUDED.map((i) => (
              <li key={i} className="flex gap-3 text-ink">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                {i}
              </li>
            ))}
          </ul>

          <Link
            href="/subscribe"
            className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Get started
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-4 text-center text-sm text-faint">
            If your balance runs out, alarms for medicines you added keep ringing.
          </p>
        </div>
      </div>
    </section>
  );
}
