import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Camera, Languages, ShieldCheck, Users } from 'lucide-react';
import PhoneFrame from '@/components/PhoneFrame';
import type { ScreenName } from '@/lib/screens';

export const metadata = {
  title: 'Features · OsudSheba',
  description:
    'Meal-time alarms for all your medicines, Bangla and English, family sharing, prescription scan and a weekly report.',
};

const ROWS: { screen: ScreenName; eyebrow: string; title: string; text: string; points: string[] }[] = [
  {
    screen: 'alarm',
    eyebrow: 'Reminders',
    title: 'One alarm, every medicine',
    text: 'Instead of a separate alarm for each pill, OsudSheba rings once at each meal time and lists everything that is due.',
    points: [
      'Full screen, even on the lock screen',
      'Swipe through the medicines, tap “I took it” on each, or all at once',
      'Remind me again in 10 or 15 minutes',
    ],
  },
  {
    screen: 'add',
    eyebrow: 'Easy to set up',
    title: 'Add a medicine in a minute',
    text: 'Choose tablet, capsule, syrup, injection or drops, the dose, and when to take it.',
    points: [
      'Morning, noon or night, before or after a meal',
      'Or your own times, up to 8 a day',
      'Optional photo, notes and stock count',
    ],
  },
  {
    screen: 'medicines',
    eyebrow: 'Your list',
    title: 'Everything in one place',
    text: 'All your medicines, sorted into running, paused and finished.',
    points: ['Search, edit, pause or delete', 'A warning before a medicine runs out', 'Today’s doses at a glance on Home'],
  },
  {
    screen: 'report',
    eyebrow: 'Progress',
    title: 'See how the week went',
    text: 'A clear report of taken, missed and late doses helps you and your doctor see the pattern.',
    points: ['Weekly view', 'Totals for taken, missed, skipped and late', 'Found under Settings → Report'],
  },
];

const MORE = [
  {
    icon: Languages,
    title: 'Bangla and English',
    text: 'Switch any time. Tap Listen and the medicine and its instructions are read aloud.',
  },
  {
    icon: Users,
    title: 'Family sharing',
    text: 'Link a son or daughter with a code. They see your doses and can send a reminder, after you approve them.',
  },
  {
    icon: Camera,
    title: 'Prescription scan',
    text: 'Take a photo of a prescription and check the medicines it finds before saving. It runs on your phone.',
  },
  {
    icon: ShieldCheck,
    title: 'Private and safe',
    text: 'Only you, and family you approve, see your medicines. Delete your account and data from Settings.',
  },
];

export default function FeaturesPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-soft to-transparent">
        <div className="mx-auto max-w-3xl px-4 pb-6 pt-16 text-center sm:px-6 sm:pt-24">
          <p className="text-sm font-semibold text-brand">Features</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Built for everyday medicines
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Clear screens and large buttons for older adults, with the details families need. These are real screens
            from the app.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-24 px-4 py-16 sm:px-6 sm:py-20">
        {ROWS.map((r, i) => (
          <section key={r.screen} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className={`mx-auto w-[64%] max-w-[290px] ${i % 2 ? 'lg:order-first' : 'lg:order-last'}`}>
              <PhoneFrame name={r.screen} lang="bn" sizes="(min-width: 1024px) 290px, 60vw" />
            </div>
            <div>
              <p className="text-sm font-semibold text-brand">{r.eyebrow}</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">{r.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{r.text}</p>
              <ul className="mt-7 space-y-3">
                {r.points.map((p) => (
                  <li key={p} className="flex gap-3 text-ink">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-semibold tracking-tight text-ink">And more</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MORE.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.title} className="rounded-3xl border border-line bg-canvas p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-semibold text-ink">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{m.text}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-14 text-center">
            <Link
              href="/subscribe"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Get started for ৳2 a day
              <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
