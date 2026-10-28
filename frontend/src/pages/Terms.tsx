import React from 'react';
import { Scale } from 'lucide-react';

export const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 text-cyan-800 text-xs font-semibold uppercase tracking-wider mb-2">
          <Scale className="w-4 h-4 text-cyan-600" />
          Statutory Terms & Disclaimers
        </div>
        <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">Terms of Use</h1>
        <p className="text-xs text-slate-400 mt-1">Effective October 2026</p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-navy-900">1. Not a Law Firm or Legal Representation</h2>
          <p>
            LifeBridge provides educational procedural information, checklists, and document drafting templates. It does not provide legal advice, attorney-client privileged counsel, or representation before any court of law or judicial tribunal.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-navy-900">2. Civic Reports & Municipal Disclaimer</h2>
          <p>
            Recording a pothole, broken streetlight, or sanitation grievance in LifeBridge records the incident in our social-impact database. It does not constitute automated statutory notice to any municipal corporation or government authority. Users should also lodge grievances directly on official municipal helplines.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-navy-900">3. Demonstration Opportunities & Accuracy</h2>
          <p>
            Scholarship and internship records displayed for educational testing are clearly labeled as sample demonstration data. Users are advised to verify deadlines and eligibility on official university or government portals.
          </p>
        </section>
      </div>
    </div>
  );
};
