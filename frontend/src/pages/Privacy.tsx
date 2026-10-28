import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Privacy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold uppercase tracking-wider mb-2">
          <ShieldCheck className="w-4 h-4 text-teal-600" />
          Data Governance
        </div>
        <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">Privacy Policy</h1>
        <p className="text-xs text-slate-400 mt-1">Last revised: October 2026</p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-navy-900">1. Architectural Data Isolation</h2>
          <p>
            LifeBridge is built with strict role-based data isolation. User accounts, study plans, draft resumes, and legal correspondence drafts are tied directly to your authenticated session. Under no circumstances can other users view or tamper with your private study schedules or legal notices.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-navy-900">2. Public Civic Report Sanitization</h2>
          <p>
            When submitting a civic report through the Public Problem Reporter, the issue description, municipal district, and observation date become viewable on the community incident feed. However, sensitive personal identifiers—including your personal phone number, email address, and user ID—are strictly omitted and never returned on public API endpoints.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-navy-900">3. Password Security & Cookies</h2>
          <p>
            Passwords are hashed using bcrypt (10 salt rounds) prior to storage in MongoDB. Authentication sessions are maintained via HTTP-only, secure cookies with SameSite lax protection to prevent cross-site scripting (XSS) and token theft.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-navy-900">4. Educational Research & Lab Context</h2>
          <p>
            LifeBridge was developed for the university Design Thinking Lab. No user data is sold, monetized, or shared with commercial advertising brokers.
          </p>
        </section>
      </div>
    </div>
  );
};
