import React from 'react';
import { BellRing, Eye, UserPlus } from 'lucide-react';
import PhoneFrame from '@/components/PhoneFrame';

const POINTS = [
  {
    icon: UserPlus,
    title: 'Invite with a code',
    text: 'Your parent shares a short code from the app. You enter it on your phone, they approve, and you are linked.',
  },
  {
    icon: Eye,
    title: 'See today’s doses',
    text: 'Check from anywhere which medicines were taken and which are still waiting.',
  },
  {
    icon: BellRing,
    title: 'Send a gentle reminder',
    text: 'One tap sends a reminder to their phone, in their language.',
  },
];

export default function FamilySection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative mx-auto w-[62%] max-w-[290px] lg:order-last">
          <div className="absolute -inset-10 -z-10 rounded-full bg-brand-soft blur-2xl" />
          <PhoneFrame name="medicines" lang="bn" sizes="(min-width: 1024px) 290px, 60vw" />
        </div>

        <div>
          <p className="text-sm font-semibold text-brand">
            For families · <span className="bn">পরিবার</span>
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Care for your parents, even from far away
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            Sons and daughters often live in another city. OsudSheba lets you follow a parent’s medicines with their
            permission, without calling every day.
          </p>

          <ul className="mt-10 space-y-7">
            {POINTS.map((p) => {
              const Icon = p.icon;
              return (
                <li key={p.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-ink">{p.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{p.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
