import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-900 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center text-navy-950 font-bold">
                LB
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Life<span className="text-teal-400">Bridge</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              One Platform. Three Solutions. Real Impact. LifeBridge connects citizens, students, and consumers with actionable guidance, structured tools, and appropriate official channels.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-teal-400 bg-navy-900/60 border border-navy-800 px-3 py-1.5 rounded-lg">
              <ShieldCheck className="w-4 h-4" />
              <span>University Design Thinking Lab Social-Impact Initiative</span>
            </div>
          </div>

          {/* Module 1: Student Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-3">Student Support</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/student-support" className="hover:text-teal-400 transition-colors">Scholarships</Link></li>
              <li><Link to="/student-support/opportunities" className="hover:text-teal-400 transition-colors">Internship Finder</Link></li>
              <li><Link to="/student-support/resume-builder" className="hover:text-teal-400 transition-colors">Resume Builder</Link></li>
              <li><Link to="/student-support/study-planner" className="hover:text-teal-400 transition-colors">Study Planner</Link></li>
              <li><Link to="/student-support/career-guidance" className="hover:text-teal-400 transition-colors">Career Pathways</Link></li>
            </ul>
          </div>

          {/* Module 2: Legal Help */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-3">Legal Guidance</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/legal-help" className="hover:text-teal-400 transition-colors">Consumer Rights</Link></li>
              <li><Link to="/legal-help" className="hover:text-teal-400 transition-colors">Cybercrime & UPI Fraud</Link></li>
              <li><Link to="/legal-help" className="hover:text-teal-400 transition-colors">Salary & Workplace</Link></li>
              <li><Link to="/legal-help" className="hover:text-teal-400 transition-colors">Rental & Tenancy</Link></li>
              <li><Link to="/legal-help/letter-generator" className="hover:text-teal-400 transition-colors">Letter Generator</Link></li>
            </ul>
          </div>

          {/* Module 3 & Legal */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-3">Civic & Platform</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/public-problems/new" className="hover:text-teal-400 transition-colors">Report Infrastructure</Link></li>
              <li><Link to="/public-problems" className="hover:text-teal-400 transition-colors">Public Reports Feed</Link></li>
              <li><Link to="/resources" className="hover:text-teal-400 transition-colors">Resource Directory</Link></li>
              <li><Link to="/about" className="hover:text-teal-400 transition-colors">About the Project</Link></li>
              <li><Link to="/privacy" className="hover:text-teal-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-teal-400 transition-colors">Terms of Use</Link></li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Bar */}
        <div className="mt-12 pt-8 border-t border-navy-900/80 text-xs text-slate-500 space-y-2">
          <p>
            <strong>Important Legal Disclaimer:</strong> LifeBridge provides general educational guidance, procedural checklists, and transparent drafting templates. LifeBridge is not a law firm, does not provide legal representation, and does not automatically submit complaints to government or municipal authorities unless a verified official integration is active.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-slate-400">
            <div>
              © 2026 LifeBridge. Built for University Design Thinking Lab.
            </div>
            <div className="flex items-center gap-1 text-slate-400">
              <span>Empowering citizens through human-centered engineering</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
