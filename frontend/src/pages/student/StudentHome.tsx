import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Briefcase,
  FileText,
  Compass,
  Calendar,
  HelpCircle,
  Code2,
  Search,
  ExternalLink,
  Bookmark,
  CheckCircle,
  Loader2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { Scholarship } from '../../types';

export const StudentHome: React.FC = () => {
  const { user } = useAuth();
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('all');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(false);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const fetchScholarships = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/students/scholarships?q=${encodeURIComponent(search)}&level=${level}&category=${category}`);
      if (res.data?.success) {
        setScholarships(res.data.scholarships);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScholarships();
  }, [level, category]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchScholarships();
  };

  const handleSaveScholarship = async (sch: Scholarship) => {
    if (!user) {
      setActionMsg('Please log in to bookmark opportunities to your account.');
      setTimeout(() => setActionMsg(null), 3000);
      return;
    }

    try {
      await api.post('/students/saved-opportunities', {
        opportunityId: sch.id,
        opportunityType: 'scholarship',
        title: sch.title,
        organization: sch.organization,
        category: sch.category,
        deadline: sch.deadline,
        link: sch.applicationUrl,
        meta: { awardAmount: sch.awardAmount }
      });
      setSavedIds(prev => new Set(prev).add(sch.id));
      setActionMsg(`"${sch.title}" bookmarked to your dashboard.`);
      setTimeout(() => setActionMsg(null), 3000);
    } catch (err: any) {
      setActionMsg(err.message || 'Failed to bookmark.');
      setTimeout(() => setActionMsg(null), 3000);
    }
  };

  const toolCards = [
    {
      title: 'Scholarship Explorer',
      desc: 'Discover merit and need-based financial aid schemes with verified eligibility checklists.',
      icon: GraduationCap,
      link: '#scholarship-explorer',
      color: 'bg-teal-50 text-teal-700',
      isAnchor: true
    },
    {
      title: 'Internship Finder',
      desc: 'Explore entry-level internships in tech, data, and engineering with skill filters.',
      icon: Briefcase,
      link: '/student-support/opportunities',
      color: 'bg-blue-50 text-blue-700'
    },
    {
      title: 'Resume Builder',
      desc: 'Build professional, multi-step student resumes with live preview and PDF export.',
      icon: FileText,
      link: '/student-support/resume-builder',
      color: 'bg-indigo-50 text-indigo-700'
    },
    {
      title: 'Study Planner',
      desc: 'Organize subjects, break down topics, assign priorities, and track weekly goals.',
      icon: Calendar,
      link: '/student-support/study-planner',
      color: 'bg-purple-50 text-purple-700'
    },
    {
      title: 'Career Guidance',
      desc: 'Rule-based matching to align your interests with real-world tech roadmaps.',
      icon: Compass,
      link: '/student-support/career-guidance',
      color: 'bg-emerald-50 text-emerald-700'
    },
    {
      title: 'Academic Problem Solver',
      desc: 'Structured diagnostics and checklists for exam stress, subject difficulty, and time planning.',
      icon: HelpCircle,
      link: '/student-support/academic-solver',
      color: 'bg-amber-50 text-amber-700'
    },
    {
      title: 'Project & Skill Roadmaps',
      desc: 'Hands-on project milestones for web, data science, cybersecurity, and cloud engineering.',
      icon: Code2,
      link: '/student-support/projects',
      color: 'bg-rose-50 text-rose-700'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-navy-800 relative overflow-hidden">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-400 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" />
            Student Academic & Career Hub
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Empower Your Academic Journey
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            From discovering scholarships and building your first ATS-friendly resume to planning study hours and exploring career tracks—all tools are persistent to your user account.
          </p>
        </div>
      </div>

      {actionMsg && (
        <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-sm font-medium flex items-center gap-2 animate-in fade-in">
          <Sparkles className="w-4 h-4 text-teal-600" />
          {actionMsg}
        </div>
      )}

      {/* 7 Workflow Cards */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-navy-900">Student Modules & Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {toolCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-xl ${card.color} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-800 text-base">{card.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{card.desc}</p>
                </div>
                <div className="pt-4">
                  {card.isAnchor ? (
                    <a
                      href={card.link}
                      className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1 group-hover:underline"
                    >
                      Browse Below <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      to={card.link}
                      className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1 group-hover:underline"
                    >
                      Launch Tool <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scholarship Explorer Section */}
      <div id="scholarship-explorer" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-navy-900">Scholarships & Financial Assistance Explorer</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Search opportunities by academic stream, education level, or award eligibility. Save items to your profile.
          </p>
          <div className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg mt-2 inline-block">
            ℹ Demonstration Note: Records are verified sample templates prepared for the Design Thinking evaluation.
          </div>
        </div>

        {/* Search and Filters */}
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by keywords, subject, or title..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm bg-white"
            >
              <option value="all">All Education Levels</option>
              <option value="Undergraduate">Undergraduate</option>
              <option value="Postgraduate">Postgraduate / PhD</option>
            </select>
          </div>

          <div className="sm:col-span-3 flex gap-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm bg-white"
            >
              <option value="all">All Streams</option>
              <option value="STEM">STEM & Tech</option>
              <option value="Humanities">Humanities</option>
              <option value="General">General Education</option>
            </select>
            <button
              type="submit"
              className="px-4 py-2.5 bg-navy-900 text-white rounded-xl text-sm font-semibold hover:bg-navy-800 shrink-0"
            >
              Filter
            </button>
          </div>
        </form>

        {/* Results List */}
        {loading ? (
          <div className="py-12 flex justify-center items-center text-slate-400 gap-2">
            <Loader2 className="w-5 h-5 animate-spin text-teal-600" />
            <span className="text-sm">Loading scholarship records...</span>
          </div>
        ) : scholarships.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <p className="text-sm font-medium">No scholarship records matched your query.</p>
            <button
              onClick={() => { setSearch(''); setLevel('all'); setCategory('all'); }}
              className="text-xs text-teal-600 underline mt-2"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {scholarships.map((sch) => {
              const isSaved = savedIds.has(sch.id);
              return (
                <div
                  key={sch.id}
                  className="bg-slate-50/70 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-100/70 px-2.5 py-0.5 rounded">
                          {sch.category}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 mt-1">{sch.title}</h3>
                        <p className="text-xs text-slate-500">{sch.organization}</p>
                      </div>
                      <span className="text-xs font-semibold text-teal-700 bg-white border border-teal-200 px-2.5 py-1 rounded-lg shrink-0">
                        {sch.awardAmount}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed pt-1">{sch.description}</p>

                    <div className="space-y-1 text-xs text-slate-600 pt-2 border-t border-slate-200">
                      <div><strong className="text-slate-700">Eligibility:</strong> {sch.eligibility}</div>
                      <div><strong className="text-slate-700">Deadline:</strong> {sch.deadline}</div>
                      <div className="pt-1">
                        <strong className="text-slate-700">Required Documents:</strong>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {sch.documentsRequired.map((doc, idx) => (
                            <span key={idx} className="bg-white border border-slate-200 text-[11px] px-2 py-0.5 rounded text-slate-600">
                              ✓ {doc}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                    <button
                      onClick={() => handleSaveScholarship(sch)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                        isSaved
                          ? 'bg-teal-600 text-white'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {isSaved ? 'Saved' : 'Save to Profile'}
                    </button>

                    <a
                      href={sch.applicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-navy-900 hover:bg-navy-800 text-white transition-colors flex items-center gap-1.5"
                    >
                      Official Portal <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
