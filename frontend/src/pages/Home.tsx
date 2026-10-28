import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Scale,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  FileText,
  Users,
  Sparkles,
  Search,
  BookOpen,
  ArrowDown
} from 'lucide-react';
import { UniversalProblemSelector } from '../components/UniversalProblemSelector';

export const Home: React.FC = () => {
  const howItWorksRef = useRef<HTMLDivElement>(null);
  const selectorRef = useRef<HTMLDivElement>(null);

  const scrollToSelector = () => {
    selectorRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToHowItWorks = () => {
    howItWorksRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-slate-200/60 bg-gradient-to-b from-white via-slate-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-teal-600" />
                One Platform. Three Solutions. Real Impact.
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy-900 tracking-tight leading-[1.12]">
                Every Problem Deserves a <span className="text-teal-600">Solution.</span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 max-w-2xl leading-relaxed">
                LifeBridge helps students overcome academic challenges, guides citizens through common legal rights and complaint drafting, and provides a structured public channel to document municipal infrastructure issues.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={scrollToSelector}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-base transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                >
                  Find My Solution
                  <ArrowRight className="w-5 h-5 text-teal-400 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={scrollToHowItWorks}
                  className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-base border border-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  Explore How It Works
                  <ArrowDown className="w-4 h-4 text-slate-400" />
                </button>
              </div>

              {/* Verified Trust Badges */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-teal-600" /> Transparent Legal Guidance
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-teal-600" /> Verified Student Schemes
                </span>
                <span className="flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-500" /> Indexed Civic Reports
                </span>
              </div>
            </div>

            {/* Right Visual Banner */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-teal-400/20 rounded-3xl filter blur-2xl transform rotate-3" />
                <div className="relative bg-navy-900 text-white rounded-3xl p-8 shadow-2xl border border-navy-800 space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-navy-800">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center text-navy-950 font-bold">
                        LB
                      </div>
                      <div>
                        <div className="font-bold text-sm">LifeBridge Portal</div>
                        <div className="text-[11px] text-teal-400">Design Thinking Lab v1.0</div>
                      </div>
                    </div>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-navy-800 text-teal-300 border border-teal-500/30">
                      Active
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl bg-navy-800/80 border border-navy-700/60 flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-teal-500/20 text-teal-400">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div className="text-xs">
                        <div className="font-semibold text-white">Student Academic Navigator</div>
                        <div className="text-slate-400">Scholarships • Internships • Resume Builder</div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-navy-800/80 border border-navy-700/60 flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
                        <Scale className="w-5 h-5" />
                      </div>
                      <div className="text-xs">
                        <div className="font-semibold text-white">Legal & Consumer Aid</div>
                        <div className="text-slate-400">NCH 1915 • Cyber 1930 • Letter Generator</div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-navy-800/80 border border-navy-700/60 flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div className="text-xs">
                        <div className="font-semibold text-white">Public Infrastructure Reporter</div>
                        <div className="text-slate-400">Potholes • Streetlights • Waste Tracking</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-navy-950 text-[11px] text-slate-400 border border-navy-800">
                    <span className="text-teal-400 font-medium">Core Principle:</span> Bridging citizens with actionable next steps rather than nonfunctional advice.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Universal Problem Selector Section */}
      <section ref={selectorRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <UniversalProblemSelector />
      </section>

      {/* Three Category Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-navy-900 tracking-tight">
            Three Dedicated Solution Pillars
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Each module is structured to deliver immediate utility with persistent database workflows and official channel guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Student Support */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                <GraduationCap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-navy-900">Student Support</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Find learning resources, scholarships, internships, career guidance, and tools to organize your academic journey.
              </p>
              <ul className="space-y-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2">✓ Verified & Sample Scholarships</li>
                <li className="flex items-center gap-2">✓ Multi-Step Resume Builder</li>
                <li className="flex items-center gap-2">✓ Persistent Study Plan Scheduler</li>
              </ul>
            </div>
            <div className="pt-6">
              <Link
                to="/student-support"
                className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                Explore Student Support
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 2: Legal Help and Guidance */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-navy-50 text-navy-900 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Scale className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-navy-900">Legal Help and Guidance</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Understand common legal issues, prepare formal complaint drafts, and find appropriate legal and consumer resources.
              </p>
              <ul className="space-y-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2">✓ NCH 1915 & Cybercrime 1930 Guidance</li>
                <li className="flex items-center gap-2">✓ Structured Formal Notice Generator</li>
                <li className="flex items-center gap-2">✓ Free Legal Aid Finder (NALSA)</li>
              </ul>
            </div>
            <div className="pt-6">
              <Link
                to="/legal-help"
                className="w-full py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                Get Legal Guidance
                <ArrowRight className="w-4 h-4 text-teal-400" />
              </Link>
            </div>
          </div>

          {/* Card 3: Public Problem Reporter */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-navy-900">Public Problem Reporter</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Document potholes, garbage accumulation, broken streetlights, drainage issues, and other public infrastructure problems.
              </p>
              <ul className="space-y-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2">✓ Unique Tracking Reference Numbers</li>
                <li className="flex items-center gap-2">✓ GPS Geolocation & Photo Uploads</li>
                <li className="flex items-center gap-2">✓ Public Community Incident Feed</li>
              </ul>
            </div>
            <div className="pt-6">
              <Link
                to="/public-problems"
                className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                Report a Problem
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section ref={howItWorksRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-navy-900 text-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-navy-800 relative overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-800 text-teal-400 text-xs font-semibold uppercase tracking-wider mb-3">
              Standardized Workflow
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">How LifeBridge Works</h2>
            <p className="text-slate-300 text-sm sm:text-base mt-2">
              Four intuitive steps designed to move users from facing a problem to executing an informed solution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 rounded-2xl bg-navy-800/60 border border-navy-700/60 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500 text-navy-950 font-bold flex items-center justify-center text-lg">
                1
              </div>
              <h4 className="text-lg font-bold text-white">Choose a Category</h4>
              <p className="text-sm text-slate-300">
                Select from Student Support, Legal Help, or Public Infrastructure Reporting.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-navy-800/60 border border-navy-700/60 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500 text-navy-950 font-bold flex items-center justify-center text-lg">
                2
              </div>
              <h4 className="text-lg font-bold text-white">Select Specific Problem</h4>
              <p className="text-sm text-slate-300">
                Pick your exact issue—such as defective goods, cyber fraud, or an unresolved pothole.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-navy-800/60 border border-navy-700/60 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500 text-navy-950 font-bold flex items-center justify-center text-lg">
                3
              </div>
              <h4 className="text-lg font-bold text-white">Enter Relevant Info</h4>
              <p className="text-sm text-slate-300">
                Input required dates, descriptions, or qualifications into our structured forms.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-navy-800/60 border border-navy-700/60 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500 text-navy-950 font-bold flex items-center justify-center text-lg">
                4
              </div>
              <h4 className="text-lg font-bold text-white">Receive Guidance & Action</h4>
              <p className="text-sm text-slate-300">
                Download drafted letters, save study schedules to MongoDB, or track civic reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust, Data Handling & Limitations Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 space-y-8">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
              Trust, Integrity & Data Handling
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              LifeBridge was created as a university Design Thinking Lab initiative to bridge the gap between human problems and practical solutions. Here is our transparency commitment:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="font-semibold text-slate-800 text-sm flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-600" /> Guidance vs. Official Services
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                LifeBridge provides procedural guidance, checklists, and document drafting. We provide direct verified links to official portals like consumerhelpline.gov.in and cybercrime.gov.in.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="font-semibold text-slate-800 text-sm flex items-center gap-2">
                <Users className="w-4 h-4 text-teal-600" /> Private Data Isolation
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                All study plans, resume drafts, and legal letters are strictly private to your authenticated account. Public infrastructure reports strip out phone numbers and personal emails.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="font-semibold text-slate-800 text-sm flex items-center gap-2">
                <FileText className="w-4 h-4 text-teal-600" /> Transparent Sample Data
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Where live external government APIs are unavailable without state authorization, sample records are clearly labeled as demonstration data so students and evaluators can test flows honestly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
