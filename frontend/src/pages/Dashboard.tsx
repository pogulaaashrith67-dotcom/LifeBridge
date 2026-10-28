import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  GraduationCap,
  Scale,
  AlertTriangle,
  FileText,
  Calendar,
  Bookmark,
  Plus,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/client';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [plans, setPlans] = useState<any[]>([]);
  const [resumes, setResumes] = useState<any[]>([]);
  const [savedOpportunities, setSavedOpportunities] = useState<any[]>([]);
  const [legalDrafts, setLegalDrafts] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const [pRes, rRes, sRes, lRes, repRes] = await Promise.allSettled([
          api.get('/students/study-plans'),
          api.get('/students/resumes'),
          api.get('/students/saved-opportunities'),
          api.get('/legal/drafts'),
          api.get('/reports/mine')
        ]);

        if (pRes.status === 'fulfilled' && pRes.value.data?.plans) setPlans(pRes.value.data.plans);
        if (rRes.status === 'fulfilled' && rRes.value.data?.resumes) setResumes(rRes.value.data.resumes);
        if (sRes.status === 'fulfilled' && sRes.value.data?.saved) setSavedOpportunities(sRes.value.data.saved);
        if (lRes.status === 'fulfilled' && lRes.value.data?.drafts) setLegalDrafts(lRes.value.data.drafts);
        if (repRes.status === 'fulfilled' && repRes.value.data?.reports) setReports(repRes.value.data.reports);
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-navy-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 text-teal-400 text-xs font-semibold uppercase tracking-wider">
            <LayoutDashboard className="w-3.5 h-3.5" />
            Personalized Operations Hub
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Welcome back, {user?.name.split(' ')[0]}!
          </h1>
          <p className="text-slate-300 text-sm max-w-xl">
            Track your ongoing academic schedules, saved scholarships, formal legal notices, and logged civic reports.
          </p>
        </div>

        <Link
          to="/my-activity"
          className="px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs transition-colors shadow-md flex items-center gap-2 shrink-0"
        >
          View Full Activity Dossier <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1">
          <div className="text-slate-500 text-xs font-medium flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-purple-600" /> Study Plans
          </div>
          <div className="text-2xl font-bold text-navy-900">{plans.length}</div>
          <div className="text-[11px] text-slate-400">Active Schedules</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1">
          <div className="text-slate-500 text-xs font-medium flex items-center gap-1">
            <FileText className="w-3.5 h-3.5 text-indigo-600" /> Resume Drafts
          </div>
          <div className="text-2xl font-bold text-navy-900">{resumes.length}</div>
          <div className="text-[11px] text-slate-400">Draft Profiles</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1">
          <div className="text-slate-500 text-xs font-medium flex items-center gap-1">
            <Bookmark className="w-3.5 h-3.5 text-teal-600" /> Saved Opps
          </div>
          <div className="text-2xl font-bold text-navy-900">{savedOpportunities.length}</div>
          <div className="text-[11px] text-slate-400">Bookmarked</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1">
          <div className="text-slate-500 text-xs font-medium flex items-center gap-1">
            <Scale className="w-3.5 h-3.5 text-navy-800" /> Legal Notices
          </div>
          <div className="text-2xl font-bold text-navy-900">{legalDrafts.length}</div>
          <div className="text-[11px] text-slate-400">Grievance Letters</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1 col-span-2 sm:col-span-1">
          <div className="text-slate-500 text-xs font-medium flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> Civic Reports
          </div>
          <div className="text-2xl font-bold text-navy-900">{reports.length}</div>
          <div className="text-[11px] text-slate-400">Tickets Logged</div>
        </div>
      </div>

      {/* Quick Launchpad Across 3 Pillars */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-navy-900">Direct Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-navy-900 text-base">Student Workflows</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Update your semester study schedule, refine your resume, or search for scholarships.
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <Link
                to="/student-support/study-planner"
                className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs flex items-center justify-between transition-colors"
              >
                <span>Study Planner</span> <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
              </Link>
              <Link
                to="/student-support/resume-builder"
                className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs flex items-center justify-between transition-colors"
              >
                <span>Resume Builder</span> <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy-900 flex items-center justify-center">
                <Scale className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-navy-900 text-base">Legal Guidance</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Draft a consumer complaint letter, review cybercrime protocols, or find legal aid.
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <Link
                to="/legal-help/letter-generator"
                className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs flex items-center justify-between transition-colors"
              >
                <span>Generate Legal Notice</span> <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
              </Link>
              <Link
                to="/legal-help"
                className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs flex items-center justify-between transition-colors"
              >
                <span>Review Legal Procedures</span> <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-navy-900 text-base">Public Problem Reporter</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Lodge a pothole or streetlight hazard or review community updates.
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <Link
                to="/public-problems/new"
                className="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs flex items-center justify-between transition-colors"
              >
                <span>Report Public Issue</span> <Plus className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/public-problems/my-reports"
                className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs flex items-center justify-between transition-colors"
              >
                <span>Track My Reports</span> <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Items Preview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Recent Study Plans */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-slate-100">
            <h3 className="font-bold text-sm text-navy-900 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-purple-600" /> Recent Study Plans
            </h3>
            <Link to="/student-support/study-planner" className="text-xs text-teal-600 hover:underline">
              Open Planner
            </Link>
          </div>
          {plans.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              No study plans created yet. Build your first semester plan.
            </div>
          ) : (
            <div className="space-y-2.5">
              {plans.slice(0, 3).map((p) => (
                <div key={p._id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center text-xs">
                  <div>
                    <div className="font-semibold text-slate-800">{p.title}</div>
                    <div className="text-[11px] text-slate-500">{p.tasks?.length || 0} tasks • {p.availableHoursPerWeek} hrs/week</div>
                  </div>
                  <Link to="/student-support/study-planner" className="text-xs font-semibold text-teal-700">
                    View
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Public Reports */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-slate-100">
            <h3 className="font-bold text-sm text-navy-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" /> My Recent Public Reports
            </h3>
            <Link to="/public-problems/my-reports" className="text-xs text-teal-600 hover:underline">
              View All
            </Link>
          </div>
          {reports.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              No civic issues logged. Help your community by reporting road or lighting hazards.
            </div>
          ) : (
            <div className="space-y-2.5">
              {reports.slice(0, 3).map((r) => (
                <div key={r._id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center text-xs">
                  <div>
                    <div className="font-semibold text-slate-800">{r.title}</div>
                    <div className="text-[11px] text-slate-500 font-mono">{r.referenceNumber} • {r.area}</div>
                  </div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
