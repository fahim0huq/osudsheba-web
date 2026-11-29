import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const metadata = {
  title: "Privacy Policy - OsudSheba Healthcare",
  description: "Read how OsudSheba protects patient medication data, prescription scans, and mobile phone privacy in Bangladesh.",
};

export default function PrivacyPage() {
  return (
    <div className="py-14 sm:py-20 bg-slate-50 min-h-[85vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Healthcare Data Protection</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500">
            Last updated: November 2026 • OsudSheba Healthcare Application
          </p>
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-8 text-sm text-slate-700 leading-relaxed">
          
          <section className="space-y-2.5">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              1. Your phone number
            </h2>
            <p>
              On this website your identity is your Robi or Cirkle number, confirmed with a one-time SMS code. The website has no accounts or passwords. Your number is used only to:
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-600 pl-2">
              <li>run the daily ৳2 subscription through BDApps (AppsPro);</li>
              <li>send you the SMS confirmation code;</li>
              <li>let the app find your subscription.</li>
            </ul>
            <p>
              We never sell, rent or share your number for advertising.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              2. Your account in the app
            </h2>
            <p>
              In the app you sign in with your phone number, Google or email (through Google Firebase). This keeps your settings and, if you turn it on, your backup and family sharing tied to you.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              3. Your medicines and doses
            </h2>
            <ul className="list-disc list-inside space-y-1 text-slate-600 pl-2">
              <li>Your medicines and dose history are saved on your phone.</li>
              <li>Backup is off unless you turn it on. When it is on, they are also saved in your own account on Google Cloud (Firestore, in Mumbai) so you can restore them on a new phone.</li>
              <li>Medicine photos you add stay on your phone and are never uploaded.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              4. Prescription scanning
            </h2>
            <p>
              When you scan a prescription, the photo is read on your phone. It is not sent to our server or to any other service, and it is not used to train anything. Always check the medicines it finds before saving them.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              5. Family sharing
            </h2>
            <p>
              Family sharing is off until you choose to use it. You share a code; a family member enters it, and they see nothing until you approve them. Once approved, they can see your medicines and which doses were taken, and send you a reminder. You can remove them at any time.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              6. Cancelling and deleting your data
            </h2>
            <p>
              Cancel the subscription any time: send STOP osudshebaa to 21213, or tap Unsubscribe in the app’s settings. To delete everything, use Delete account in the app’s settings: your account and the data in your account are removed. Data saved only on your phone is removed when you uninstall the app.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
