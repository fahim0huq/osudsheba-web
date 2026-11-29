'use client';

import React, { useState } from 'react';
import { AlarmClock, BarChart3, Clock3, House, ListChecks, PlusCircle } from 'lucide-react';
import Image from 'next/image';
import { SCREEN_ALT, SCREEN_SIZE, screenSrc, type ScreenLang, type ScreenName } from '@/lib/screens';

const ITEMS: { screen: ScreenName; icon: React.ElementType; title: string; text: string }[] = [
  {
    screen: 'alarm',
    icon: AlarmClock,
    title: 'One alarm for each meal time',
    text: 'After breakfast, one full-screen alarm lists every medicine that is due. Swipe through them and tap “I took it”. It rings on the lock screen too.',
  },
  {
    screen: 'home',
    icon: House,
    title: 'Today at a glance',
    text: 'See what is taken and what is next. Tap Listen to hear the medicine and instructions read aloud.',
  },
  {
    screen: 'add',
    icon: PlusCircle,
    title: 'Add a medicine in a minute',
    text: 'Choose the type and dose, then when: morning, noon or night, before or after a meal. Or set your own times.',
  },
  {
    screen: 'medicines',
    icon: ListChecks,
    title: 'All your medicines in one place',
    text: 'Search, edit, pause or delete any medicine. OsudSheba warns you before a medicine runs out.',
  },
  {
    screen: 'mealtimes',
    icon: Clock3,
    title: 'Fits your day',
    text: 'Breakfast at 9? Move the morning time to 9:30 and every morning medicine moves with it.',
  },
  {
    screen: 'report',
    icon: BarChart3,
    title: 'See how it is going',
    text: 'A simple report of the week: taken, missed and late doses.',
  },
];

export default function ScreenShowcase() {
  const [active, setActive] = useState(0);
  const [lang, setLang] = useState<ScreenLang>('bn');
  const item = ITEMS[active];

  return (
    <section id="see-it" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-brand">The real app</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Simple enough for anyone</h2>
          <p className="mt-4 text-lg text-muted">
            Large text, clear buttons and full Bangla. These are real screens from OsudSheba.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-14">
          <ul className="space-y-2" role="tablist" aria-label="App features">
            {ITEMS.slice(0, 3).map((it, i) => (
              <Feature key={it.screen} item={it} selected={active === i} onSelect={() => setActive(i)} />
            ))}
          </ul>

          <div className="order-first mx-auto w-[68%] max-w-[300px] lg:order-none lg:w-[300px]">
            {/* Every screen is stacked in one frame and faded in, so switching never flashes blank. */}
            <div className="rounded-[2.4rem] bg-ink p-[7px] shadow-float">
              <div className="relative overflow-hidden rounded-[2rem] bg-white">
                {ITEMS.flatMap((it) =>
                  (['bn', 'en'] as const).map((l) => {
                    const shown = it.screen === item.screen && l === lang;
                    return (
                      <Image
                        key={`${it.screen}-${l}`}
                        src={screenSrc(it.screen, l)}
                        alt={shown ? SCREEN_ALT[it.screen] : ''}
                        aria-hidden={!shown}
                        width={SCREEN_SIZE.width}
                        height={SCREEN_SIZE.height}
                        sizes="(min-width: 1024px) 300px, 68vw"
                        className={`h-auto w-full transition-opacity duration-300 ${
                          it.screen === 'alarm' && l === 'bn' ? 'relative' : 'absolute inset-0'
                        } ${shown ? 'opacity-100' : 'opacity-0'}`}
                      />
                    );
                  }),
                )}
              </div>
            </div>
            <div className="mt-6 flex justify-center">
              <div className="inline-flex rounded-full border border-line bg-canvas p-1 text-sm font-medium" role="group" aria-label="Screen language">
                {(['bn', 'en'] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    aria-pressed={lang === l}
                    className={`rounded-full px-4 py-1.5 transition-colors ${
                      lang === l ? 'bg-white text-ink shadow-card' : 'text-faint hover:text-ink'
                    }`}
                  >
                    {l === 'bn' ? <span className="bn">বাংলা</span> : 'English'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <ul className="space-y-2" role="tablist" aria-label="More app features">
            {ITEMS.slice(3).map((it, i) => (
              <Feature key={it.screen} item={it} selected={active === i + 3} onSelect={() => setActive(i + 3)} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Feature({
  item,
  selected,
  onSelect,
}: {
  item: (typeof ITEMS)[number];
  selected: boolean;
  onSelect: () => void;
}) {
  const Icon = item.icon;
  return (
    <li>
      <button
        type="button"
        role="tab"
        aria-selected={selected}
        onClick={onSelect}
        onMouseEnter={onSelect}
        className={`flex w-full gap-4 rounded-2xl p-4 text-left transition-colors ${
          selected ? 'bg-brand-soft' : 'hover:bg-canvas'
        }`}
      >
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            selected ? 'bg-brand text-white' : 'bg-brand-soft text-brand'
          }`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span>
          <span className="block font-semibold text-ink">{item.title}</span>
          <span className="mt-1 block text-sm leading-relaxed text-muted">{item.text}</span>
        </span>
      </button>
    </li>
  );
}
