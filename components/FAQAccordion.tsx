'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface FAQItem {
  id: string;
  q: string;
  qBn: string;
  a: string;
}

const FAQS: FAQItem[] = [
  {
    id: 'what',
    q: 'What is OsudSheba?',
    qBn: 'ওষুধসেবা কী?',
    a: 'A medicine reminder app for older adults and their families in Bangladesh. At each meal time one alarm lists every medicine that is due, in Bangla or English, and family members can follow doses from their own phones.',
  },
  {
    id: 'price',
    q: 'How much does it cost?',
    qBn: 'খরচ কত?',
    a: '৳2 per day plus VAT, SD and SC, taken from your Robi or Cirkle balance. It renews daily. There is no contract and no bank card.',
  },
  {
    id: 'operators',
    q: 'Which mobile numbers can subscribe?',
    qBn: 'কোন নম্বর দিয়ে সাবস্ক্রাইব করা যায়?',
    a: 'Robi numbers starting with 018 and Cirkle numbers starting with 016.',
  },
  {
    id: 'subscribe',
    q: 'How do I subscribe?',
    qBn: 'কীভাবে সাবস্ক্রাইব করব?',
    a: 'On this website or inside the app: enter your number and the code we text you. You can also send START osudshebaa to 21213, or dial *213*92299#.',
  },
  {
    id: 'linking',
    q: 'I subscribed on the website. How does the app know?',
    qBn: 'ওয়েবসাইটে সাবস্ক্রাইব করেছি, অ্যাপে কীভাবে পাব?',
    a: 'If you sign in to the app with that phone number, it is found automatically. If you sign in with Google or email, tap “Already subscribed? Verify” and enter the code texted to your number. You are not charged again.',
  },
  {
    id: 'offline',
    q: 'Do I need internet?',
    qBn: 'ইন্টারনেট লাগবে কি?',
    a: 'Not for alarms: once your medicines are added, reminders ring without internet. Signing in, backup and family sharing need a connection.',
  },
  {
    id: 'lapse',
    q: 'What happens if my balance runs out?',
    qBn: 'ব্যালেন্স শেষ হলে কী হবে?',
    a: 'Alarms for the medicines you already added keep ringing, so nobody misses a dose. Adding or changing medicines, scanning and family sharing need an active subscription.',
  },
  {
    id: 'privacy',
    q: 'Who can see my medicines?',
    qBn: 'আমার ওষুধের তথ্য কে দেখতে পারে?',
    a: 'Only you, unless you approve a family member. Your medicines are saved on your phone and, with backup on, in your own account. You can delete your account and data from Settings at any time.',
  },
  {
    id: 'cancellation',
    q: 'How do I cancel?',
    qBn: 'কীভাবে বাতিল করব?',
    a: 'Send STOP osudshebaa to 21213, tap Unsubscribe in the app’s settings (Subscription & Premium), or use appspro.dev/unsubscribe. Daily charges stop.',
  },
  {
    id: 'doctor',
    q: 'Does OsudSheba replace my doctor?',
    qBn: 'ওষুধসেবা কি ডাক্তারের বিকল্প?',
    a: 'No. It reminds you to take what your doctor prescribed. Always follow your doctor’s or pharmacist’s advice, and in an emergency call 999.',
  },
];

export default function FAQAccordion({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<string | null>(null);
  const items = limit ? FAQS.slice(0, limit) : FAQS;

  return (
    <div className="mx-auto w-full max-w-3xl divide-y divide-line border-y border-line">
      {items.map((f) => {
        const isOpen = open === f.id;
        return (
          <div key={f.id} id={f.id} className="scroll-mt-24">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : f.id)}
                aria-expanded={isOpen}
                aria-controls={`${f.id}-answer`}
                className="flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span>
                  <span className="block text-lg font-semibold text-ink">{f.q}</span>
                  <span lang="bn" className="mt-0.5 block text-sm text-faint">
                    {f.qBn}
                  </span>
                </span>
                <Plus
                  className={`mt-1 h-5 w-5 shrink-0 text-brand transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                />
              </button>
            </h3>
            {isOpen && (
              <p id={`${f.id}-answer`} className="animate-fade-in pb-6 pr-10 leading-relaxed text-muted">
                {f.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
