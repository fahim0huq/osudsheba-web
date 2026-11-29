import React from 'react';
import Image from 'next/image';
import { SCREEN_ALT, SCREEN_SIZE, screenSrc, type ScreenLang, type ScreenName } from '@/lib/screens';

/** A real app screenshot in a slim phone frame. */
export default function PhoneFrame({
  name,
  lang = 'bn',
  priority = false,
  className = '',
  sizes = '(min-width: 1024px) 300px, 70vw',
}: {
  name: ScreenName;
  lang?: ScreenLang;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`rounded-[2.4rem] bg-ink p-[7px] shadow-float ${className}`}>
      <div className="overflow-hidden rounded-[2rem] bg-white">
        <Image
          src={screenSrc(name, lang)}
          alt={SCREEN_ALT[name]}
          width={SCREEN_SIZE.width}
          height={SCREEN_SIZE.height}
          sizes={sizes}
          priority={priority}
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
}
