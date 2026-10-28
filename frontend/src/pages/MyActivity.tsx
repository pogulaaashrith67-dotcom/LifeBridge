import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Calendar,
  Bookmark,
  Scale,
  AlertTriangle,
  Trash2,
  ExternalLink,
  Loader2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export const MyActivity: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'plans' | 'resumes' | 'opps' | 'legal' | 'reports'>('plans');
  const [plans, setPlans] = useState<any[]>([]);
  const [resumes, setResumes] = useState<any[]>([]);
  const [savedOpportunities, setSavedOpportunities] = useState<any[]>([]);
  const [legalDrafts, setLegalDrafts] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    setLoading(true);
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
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleDeleteOpp = async (id: string) => {
    if (!confirm('Remove this opportunity from your saved bookmarks?')) return;
    try {
      await api.delete(`/students/saved-opportunities/${id}`);
      setSavedOpportunities(prev => prev.filter(o => o._id !== id));
    } catch (e: any) {
      alert(e.message || 'Failed to remove');
    }
  };

  const handleDeletePlan = async (id: string) => {
    if (!confirm('Delete this study plan?')) return;
    try {
      await api.delete(`/students/study-plans/${id}`);
      setPlans(prev => prev.filter(p => p._id !== id));
    } catch (e: any) {
      alert(e.message || 'Failed to delete');
    }
  };

  const handleDeleteResume = async (id: string) => {
    if (!confirm('Delete this resume draft?')) return;
    try {
      await api.delete(`/students/resumes/${id}`);
      setResumes(prev => prev.filter(r => r._id !== id));
    } catch (e: any) {
      alert(e.message || 'Failed to delete');
    }
  };

  const handleDeleteLegalDraft = async (id: string) => {
    if (!confirm('Delete this legal notice draft?')) return;
    try {
      await api.delete(`/legal/drafts/${id}`);
      setLegalDrafts(prev => prev.filter(d => d._id !== id));
    } catch (e: any) {
      alert(e.message || 'Failed to delete');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">My Saved Activity Dossier</h1>
        <p className="text-sm text-slate-500 mt-1">
          Review, manage, and export your personal persistent data records stored in MongoDB.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('plans')}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
            activeTab === 'plans' ? 'bg-navy-900 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" /> Study Plans ({plans.length})
        </button>

        <button
          onClick={() => setActiveTab('resumes')}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
            activeTab === 'resumes' ? 'bg-navy-900 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <FileText className="w-3.5 h-3.5" /> Resume Drafts ({resumes.length})
        </button>

        <button
          onClick={() => setActiveTab('opps')}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
            activeTab === 'opps' ? 'bg-navy-900 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" /> Bookmarks ({savedOpportunities.length})
        </button>

        <button
          onClick={() => setActiveTab('legal')}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
            activeTab === 'legal' ? 'bg-navy-900 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Scale className="w-3.5 h-3.5" /> Legal Notices ({legalDrafts.length})
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
            activeTab === 'reports' ? 'bg-navy-900 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5" /> Civic Reports ({reports.length})
        </button>
      </div>

      {loading ? (
        <div className="py-20 flex justify-center items-center text-slate-400 gap-2">
          <Loader2 className="w-6 h-6 animate-spin text-teal-600" />
          <span className="text-sm">Loading activity records...</span>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          {/* PLANS TAB */}
          {activeTab === 'plans' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-navy-900 text-base">Academic Study Plans</h3>
                <Link to="/student-support/study-planner" className="text-xs font-semibold text-teal-600 hover:underline">
                  + Create New Plan
                </Link>
              </div>
              {plans.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">No study plans created yet.</div>
              ) : (
                <div className="space-y-3">
                  {plans.map(p => (
                    <div key={p._id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-800 text-sm">{p.title}</div>
                        <div className="text-xs text-slate-500">{p.tasks?.length || 0} scheduled tasks • {p.availableHoursPerWeek} hrs/week</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link to="/student-support/study-planner" className="px-3 py-1.5 rounded-lg bg-navy-900 text-white text-xs font-semibold">
                          Open in Planner
                        </Link>
                        <button onClick={() => handleDeletePlan(p._id)} className="p-1.5 text-slate-400 hover:text-red-500">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* RESUMES TAB */}
          {activeTab === 'resumes' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-navy-900 text-base">Resume Drafts</h3>
                <Link to="/student-support/resume-builder" className="text-xs font-semibold text-teal-600 hover:underline">
                  + Open Builder
                </Link>
              </div>
              {resumes.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">No resume drafts saved yet.</div>
              ) : (
                <div className="space-y-3">
                  {resumes.map(r => (
                    <div key={r._id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-800 text-sm">{r.personalInfo?.fullName || 'Untitled Resume'}</div>
                        <div className="text-xs text-slate-500">Updated {new Date(r.updatedAt).toLocaleDateString()}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link to="/student-support/resume-builder" className="px-3 py-1.5 rounded-lg bg-navy-900 text-white text-xs font-semibold">
                          Edit in Builder
                        </Link>
                        <button onClick={() => handleDeleteResume(r._id)} className="p-1.5 text-slate-400 hover:text-red-500">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SAVED OPPORTUNITIES TAB */}
          {activeTab === 'opps' && (
            <div className="space-y-4">
              <h3 className="font-bold text-navy-900 text-base">Bookmarked Scholarships & Internships</h3>
              {savedOpportunities.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">No saved opportunities yet. Browse scholarships or internships to bookmark.</div>
              ) : (
                <div className="space-y-3">
                  {savedOpportunities.map(o => (
                    <div key={o._id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-100/70 px-2 py-0.5 rounded">
                          {o.opportunityType}
                        </span>
                        <div className="font-bold text-slate-800 text-sm mt-1">{o.title}</div>
                        <div className="text-xs text-slate-500">{o.organization}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {o.link && (
                          <a href={o.link} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-600 hover:text-navy-900">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        <button onClick={() => handleDeleteOpp(o._id)} className="p-1.5 text-slate-400 hover:text-red-500">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* LEGAL NOTICES TAB */}
          {activeTab === 'legal' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-navy-900 text-base">Saved Legal Notice Drafts</h3>
                <Link to="/legal-help/letter-generator" className="text-xs font-semibold text-teal-600 hover:underline">
                  + Draft New Notice
                </Link>
              </div>
              {legalDrafts.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">No legal notices saved yet.</div>
              ) : (
                <div className="space-y-3">
                  {legalDrafts.map(d => (
                    <div key={d._id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-800 text-sm">{d.draftTitle}</div>
                        <div className="text-xs text-slate-500">To: {d.recipient} • Category: {d.issueCategory}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link to="/legal-help/letter-generator" className="px-3 py-1.5 rounded-lg bg-navy-900 text-white text-xs font-semibold">
                          Load in Drafter
                        </Link>
                        <button onClick={() => handleDeleteLegalDraft(d._id)} className="p-1.5 text-slate-400 hover:text-red-500">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* CIVIC REPORTS TAB */}
          {activeTab === 'reports' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-navy-900 text-base">Civic Infrastructure Reports</h3>
                <Link to="/public-problems/new" className="text-xs font-semibold text-amber-700 hover:underline">
                  + Lodge Report
                </Link>
              </div>
              {reports.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">No reports logged yet.</div>
              ) : (
                <div className="space-y-3">
                  {reports.map(r => (
                    <div key={r._id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-slate-600">{r.referenceNumber}</span>
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                            {r.status}
                          </span>
                        </div>
                        <div className="font-bold text-slate-800 text-sm mt-1">{r.title}</div>
                        <div className="text-xs text-slate-500">{r.area}, {r.cityDistrict}</div>
                      </div>
                      <Link to={`/public-problems/${r.referenceNumber}`} className="px-3 py-1.5 rounded-lg bg-navy-900 text-white text-xs font-semibold">
                        View Details
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
