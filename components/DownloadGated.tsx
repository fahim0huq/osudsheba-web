'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Download, Lock, RefreshCw } from 'lucide-react';

const STEPS = [
  'Tap Download. If your phone warns “File might be harmful”, tap Download anyway (normal for apps from outside Google Play).',
  'Open the downloaded file and tap Install. Allow installing from your browser if asked.',
  'Open OsudSheba and sign in. With your subscribed number the subscription is found by itself; with Google or email, tap “Already subscribed? Verify”.',
];

/**
 * The APK is for subscribers: the download appears only with a download pass, which the
 * subscribe page gives after the OTP, or straight away to a number that is already subscribed.
 */
export default function DownloadGated() {
  const [state, setState] = useState<'checking' | 'locked' | 'ready'>('checking');
  const [maskedPhone, setMaskedPhone] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/subscription/status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    })
      .then((r) => r.json())
      .then((data) => {
        setMaskedPhone(data.phoneMasked || null);
        setState(data.valid ? 'ready' : 'locked');
      })
      .catch(() => setState('locked'));
  }, []);

  if (state === 'checking') {
    return (
      <div className="mx-auto max-w-xl rounded-[2rem] border border-line bg-white p-12 text-center shadow-card">
        <RefreshCw className="mx-auto h-7 w-7 animate-spin text-brand" />
        <p className="mt-4 font-medium text-ink">Checking your subscription…</p>
      </div>
    );
  }

  if (state === 'locked') {
    return (
      <div className="animate-fade-in mx-auto max-w-xl rounded-[2rem] border border-line bg-white p-8 text-center shadow-card sm:p-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
          <Lock className="h-6 w-6" />
        </span>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-ink">The app is for subscribers</h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
          Enter your Robi or Cirkle number first. If it is already subscribed, the download appears straight away
          with no new charge. If not, subscribe with the code we text you.
        </p>
        <Link
          href="/subscribe"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Enter my number
          <ArrowRight className="h-4 w-4" />
        </Link>
        <p className="mt-4 text-sm text-faint">৳2 a day plus VAT, SD and SC · stop any time</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in mx-auto max-w-xl rounded-[2rem] border border-brand-line bg-white p-8 shadow-card sm:p-10">
      <div className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-ink">Your download is ready</h2>
        {maskedPhone && (
          <p className="mt-2 text-muted">
            Subscribed number <span className="font-mono font-medium text-ink">{maskedPhone}</span>
          </p>
        )}
        <a
          href="/api/subscription/download"
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-lg font-semibold text-white transition-colors hover:bg-brand-dark sm:w-auto"
        >
          <Download className="h-5 w-5" />
          Download OsudSheba
        </a>
        <p className="mt-3 text-sm text-faint">Version 1.0.2 · Android 7.0 or newer</p>
      </div>

      <ol className="mt-9 space-y-4 border-t border-line pt-7">
        {STEPS.map((s, i) => (
          <li key={s} className="flex gap-3 text-sm leading-relaxed text-muted">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
              {i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}
