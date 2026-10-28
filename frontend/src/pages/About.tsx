import React from 'react';
import {
  Info,
  ShieldCheck,
  CheckCircle,
  Users,
  Compass,
  ArrowRight,
  Sparkles,
  BookOpen
} from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold uppercase tracking-wider">
          <Info className="w-4 h-4 text-teal-600" />
          University Design Thinking Lab Social-Impact Initiative
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-navy-900 tracking-tight">
          LifeBridge: One Platform. Three Solutions. Real Impact.
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          LifeBridge was engineered as a human-centered design response to fragmented public services, academic barriers, and legal asymmetry experienced by students and citizens.
        </p>
      </div>

      {/* The 5 Stages of Design Thinking */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
            Methodology Framework
          </span>
          <h2 className="text-2xl font-bold text-navy-900 mt-2">The 5 Stages of Design Thinking</h2>
          <p className="text-xs text-slate-500 mt-1">How LifeBridge progressed from citizen observation to full-stack engineering.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-8 h-8 rounded-xl bg-teal-600 text-white font-bold flex items-center justify-center text-xs">
              1
            </div>
            <h3 className="font-bold text-sm text-slate-900">Empathize</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Observed students navigating scattered scholarship schemes and citizens facing consumer fraud with zero procedural guidance.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-8 h-8 rounded-xl bg-teal-600 text-white font-bold flex items-center justify-center text-xs">
              2
            </div>
            <h3 className="font-bold text-sm text-slate-900">Define</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Formulated problem statement: Citizens lack a unified, non-commercial portal providing actionable workflows rather than nonfunctional advice.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-8 h-8 rounded-xl bg-teal-600 text-white font-bold flex items-center justify-center text-xs">
              3
            </div>
            <h3 className="font-bold text-sm text-slate-900">Ideate</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Conceived three core pillars: Student Support, Legal Help & Guidance, and Public Infrastructure Reporting under one roof.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-8 h-8 rounded-xl bg-teal-600 text-white font-bold flex items-center justify-center text-xs">
              4
            </div>
            <h3 className="font-bold text-sm text-slate-900">Prototype</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Engineered full-stack interactive forms: multi-step resume builder, study scheduler, complaint letter generator, and civic reporter.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-8 h-8 rounded-xl bg-teal-600 text-white font-bold flex items-center justify-center text-xs">
              5
            </div>
            <h3 className="font-bold text-sm text-slate-900">Test</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Verified end-to-end data persistence in MongoDB, user isolation security checks, and cross-platform accessibility.
            </p>
          </div>
        </div>
      </div>

      {/* Target Users & Value Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
            01
          </div>
          <h3 className="font-bold text-navy-900 text-base">Undergraduate Students</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Need structured planning to manage coursework, build their first industry resumes, and identify eligible merit-based scholarships without falling victim to predatory coaching scams.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-navy-50 text-navy-900 flex items-center justify-center font-bold">
            02
          </div>
          <h3 className="font-bold text-navy-900 text-base">Consumers & Citizens</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Require procedural empowerment to draft formal legal notices for withheld salary or defective products, and immediate golden-hour protocols for cyber financial fraud.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
            03
          </div>
          <h3 className="font-bold text-navy-900 text-base">Neighborhood Communities</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Benefit from localized tracking of streetlights, road craters, and drainage leaks with photographic evidence and unique reference IDs.
          </p>
        </div>
      </div>

      {/* Limitations & Future Scope */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-xl font-bold text-navy-900">Project Limitations & Future Scope</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-600 leading-relaxed">
          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">Current Scope & Safeguards</h4>
            <ul className="space-y-1.5 list-disc pl-4">
              <li>Provides procedural guidance and drafting tools; does not replace qualified advocate representation.</li>
              <li>Demonstration public reports illustrate data pipelines; does not claim direct municipal dispatch without government API partnership.</li>
              <li>User passwords hashed via bcrypt; private user assets isolated in MongoDB.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">Future Horizons</h4>
            <ul className="space-y-1.5 list-disc pl-4">
              <li>Direct integration with DigiLocker for automated academic mark sheet verification.</li>
              <li>API integration with CPGRAMS / municipal open grievance gateways.</li>
              <li>Multilingual audio support in regional languages to broaden accessibility for rural citizens.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
