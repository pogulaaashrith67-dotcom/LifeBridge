import React, { useState, useEffect } from 'react';
import { Briefcase, Search, MapPin, Clock, Bookmark, ExternalLink, Loader2, Sparkles } from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { Internship } from '../../types';

export const InternshipFinder: React.FC = () => {
  const { user } = useAuth();
  const [internships, setInternships] = useState<Internship[]>([]);
  const [search, setSearch] = useState('');
  const [field, setField] = useState('all');
  const [workMode, setWorkMode] = useState('all');
  const [skillLevel, setSkillLevel] = useState('all');
  const [loading, setLoading] = useState(false);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [notification, setNotification] = useState<string | null>(null);

  const fetchInternships = async () => {
    setLoading(true);
    try {
      const res = await api.get(
        `/students/internships?q=${encodeURIComponent(search)}&field=${field}&workMode=${workMode}&skillLevel=${skillLevel}`
      );
      if (res.data?.success) {
        setInternships(res.data.internships);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInternships();
  }, [field, workMode, skillLevel]);

  const handleBookmark = async (item: Internship) => {
    if (!user) {
      setNotification('Please log in to save opportunities to your account.');
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    try {
      await api.post('/students/saved-opportunities', {
        opportunityId: item.id,
        opportunityType: 'internship',
        title: item.title,
        organization: item.organization,
        category: item.field,
        link: item.applicationUrl,
        meta: { stipend: item.stipend, workMode: item.workMode }
      });
      setSavedIds(prev => new Set(prev).add(item.id));
      setNotification(`"${item.title}" saved to your dashboard.`);
      setTimeout(() => setNotification(null), 3000);
    } catch (err: any) {
      setNotification(err.message || 'Failed to save.');
      setTimeout(() => setNotification(null), 3000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <Briefcase className="w-4 h-4" />
          Technical & Research Opportunities
        </div>
        <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">Internship Finder</h1>
        <p className="text-sm text-slate-500 mt-1">
          Search opportunities by tech domain, work format, and skill level. Bookmark postings to your activity profile.
        </p>
      </div>

      {notification && (
        <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-sm font-medium flex items-center gap-2 animate-in fade-in">
          <Sparkles className="w-4 h-4 text-teal-600" />
          {notification}
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-4 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by role, skills, or company..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              value={field}
              onChange={(e) => setField(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm bg-white"
            >
              <option value="all">All Fields</option>
              <option value="Web development">Web Development</option>
              <option value="Data science">Data Science</option>
              <option value="Cybersecurity">Cybersecurity</option>
              <option value="Artificial intelligence">Artificial Intelligence</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              value={workMode}
              onChange={(e) => setWorkMode(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm bg-white"
            >
              <option value="all">All Work Formats</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Onsite">Onsite</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <select
              value={skillLevel}
              onChange={(e) => setSkillLevel(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm bg-white"
            >
              <option value="all">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>
      </div>

      {/* Internships Cards */}
      {loading ? (
        <div className="py-16 flex justify-center items-center text-slate-400 gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-teal-600" />
          <span className="text-sm">Fetching opportunities...</span>
        </div>
      ) : internships.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 text-slate-500">
          <p className="font-semibold text-slate-700">No internships matched your selected criteria.</p>
          <button
            onClick={() => { setSearch(''); setField('all'); setWorkMode('all'); setSkillLevel('all'); }}
            className="text-xs text-teal-600 underline mt-2"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {internships.map((item) => {
            const isSaved = savedIds.has(item.id);
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-md">
                        {item.field}
                      </span>
                      <h3 className="text-lg font-bold text-navy-900 mt-1.5">{item.title}</h3>
                      <p className="text-xs text-slate-500 font-medium">{item.organization}</p>
                    </div>
                    <span className="text-xs font-semibold text-slate-800 bg-slate-100 px-3 py-1 rounded-lg shrink-0">
                      {item.stipend}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" /> {item.location} ({item.workMode})
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {item.duration}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-[11px] font-medium text-slate-600">
                      {item.skillLevel}
                    </span>
                  </div>

                  <div className="pt-2">
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                      Required Skills
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.requiredSkills.map((skill, idx) => (
                        <span key={idx} className="bg-slate-50 border border-slate-200 text-slate-700 text-xs px-2.5 py-0.5 rounded-md">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    onClick={() => handleBookmark(item)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                      isSaved
                        ? 'bg-teal-600 text-white'
                        : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    {isSaved ? 'Saved' : 'Save'}
                  </button>

                  <a
                    href={item.applicationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-1.5 rounded-xl text-xs font-semibold bg-navy-900 hover:bg-navy-800 text-white transition-colors flex items-center gap-1.5"
                  >
                    Apply Now <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
