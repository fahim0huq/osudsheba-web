import React from 'react';
import Link from 'next/link';
import DownloadGated from '@/components/DownloadGated';

export const metadata = {
  title: 'Download · OsudSheba',
  description: 'Download the OsudSheba app for Android and sign in to start your medicine reminders.',
};

export default function DownloadPage() {
  return (
    <div className="bg-gradient-to-b from-brand-soft via-canvas to-canvas">
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-brand">Download</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Get OsudSheba for Android</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Install the app, sign in, and add your medicines. Alarms then ring every day, even without internet.
          </p>
        </div>

        <DownloadGated />

        <p className="text-center text-sm text-faint">
          Trouble installing?{' '}
          <Link href="/faq" className="font-medium text-brand hover:text-brand-dark">
            Read the questions and answers
          </Link>
        </p>
      </div>
    </div>
  );
}
