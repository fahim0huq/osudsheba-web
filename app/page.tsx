import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Hero from '@/components/Hero';
import ScreenShowcase from '@/components/ScreenShowcase';
import HowItWorks from '@/components/HowItWorks';
import FamilySection from '@/components/FamilySection';
import PricingCard from '@/components/PricingCard';
import FAQAccordion from '@/components/FAQAccordion';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScreenShowcase />
      <HowItWorks />
      <PricingCard />
      <FamilySection />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-semibold text-brand">Questions</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Good to know</h2>
          </div>
          <FAQAccordion limit={5} />
          <p className="mt-8 text-center">
            <Link href="/faq" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:text-brand-dark">
              All questions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-5xl rounded-[2.5rem] bg-brand-dark px-6 py-16 text-center text-white sm:px-12">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Start today for ৳2 a day</h2>
          <p lang="bn" className="mt-3 text-lg text-brand-line">
            প্রতিদিনের ওষুধ, সময়মতো।
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/subscribe"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-brand-dark transition-colors hover:bg-brand-soft sm:w-auto"
            >
              Get started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/download"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              Download the app
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
