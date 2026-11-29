import React from 'react';

const STEPS = [
  {
    title: 'Subscribe with your number',
    text: 'Enter your Robi or Airtel number and the code we text you. ৳2 a day comes from your mobile balance.',
  },
  {
    title: 'Install the app',
    text: 'Download OsudSheba for Android and sign in with your phone number, Google or email.',
  },
  {
    title: 'Add your medicines once',
    text: 'Tell OsudSheba what you take and when. It reminds you every day, even without internet.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-brand">How it works</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Ready in three steps</h2>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-3xl border border-line bg-white p-7">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
