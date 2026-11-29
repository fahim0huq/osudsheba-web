import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import PhoneFrame from '@/components/PhoneFrame';

const FACTS = ['Bangla & English', 'Alarms work offline', 'No bank card needed', 'Cancel anytime'];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-gradient-to-b from-brand-soft via-brand-soft/40 to-transparent" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-14 sm:px-6 md:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-28">
        <div className="animate-rise text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-3.5 py-1.5 text-sm font-medium text-brand-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            For Robi &amp; Airtel · <span className="bn">৳২/দিন</span>
          </p>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Never miss a dose again.
          </h1>
          <p lang="bn" className="mt-3 text-xl font-medium text-brand sm:text-2xl">
            ওষুধ খাওয়ার সময় আর ভুলবেন না।
          </p>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted lg:mx-0">
            One alarm at each meal time lists every medicine that is due, in Bangla or English. Your family can
            follow along from their own phone.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/subscribe"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-brand-dark sm:w-auto"
            >
              Get started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#see-it"
              className="inline-flex w-full items-center justify-center rounded-full border border-line bg-white px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:border-ink/30 sm:w-auto"
            >
              See the app
            </Link>
          </div>

          <ul className="mx-auto mt-9 grid max-w-md grid-cols-2 gap-x-6 gap-y-2.5 text-left text-sm text-muted lg:mx-0">
            {FACTS.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-brand" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto flex w-full max-w-md justify-center lg:max-w-none">
          <PhoneFrame
            name="alarm"
            lang="bn"
            className="absolute left-2 top-10 hidden w-[42%] -rotate-6 opacity-95 sm:block lg:left-0"
            sizes="(min-width: 1024px) 220px, 40vw"
          />
          <PhoneFrame
            name="home"
            lang="bn"
            priority
            className="animate-rise relative w-[62%] sm:ml-28 sm:w-[54%] lg:ml-32"
            sizes="(min-width: 1024px) 290px, 60vw"
          />
        </div>
      </div>
    </section>
  );
}
