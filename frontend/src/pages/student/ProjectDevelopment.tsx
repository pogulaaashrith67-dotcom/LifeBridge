import React, { useState, useEffect } from 'react';
import { Code2, Search, CheckCircle, ArrowRight, Loader2, ExternalLink } from 'lucide-react';
import { api } from '../../api/client';

export const ProjectDevelopment: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [loading, setLoading] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/students/projects?q=${encodeURIComponent(search)}&category=${category}&difficulty=${difficulty}`);
      if (res.data?.success) {
        setProjects(res.data.projects);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [category, difficulty]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <Code2 className="w-4 h-4" />
          Hands-On Engineering Blueprints
        </div>
        <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">Project & Skill Development</h1>
        <p className="text-sm text-slate-500 mt-1">
          Explore structured software blueprints with milestone roadmaps, tech stack recommendations, and measurable learning outcomes.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-6 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by tech stack, project title, or keywords..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div className="sm:col-span-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="all">All Disciplines</option>
            <option value="Web development">Web Development</option>
            <option value="Artificial intelligence">Artificial Intelligence</option>
            <option value="Cybersecurity">Cybersecurity</option>
          </select>
        </div>

        <div className="sm:col-span-3">
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="all">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="py-16 flex justify-center items-center text-slate-400 gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-teal-600" />
          <span className="text-sm">Loading project blueprints...</span>
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 text-slate-500">
          <p className="font-semibold text-slate-700">No project blueprints matched your query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded">
                    {proj.category}
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {proj.difficulty}
                  </span>
                </div>

                <h3 className="text-base font-bold text-navy-900">{proj.title}</h3>

                <div className="flex flex-wrap gap-1">
                  {proj.technologyStack.map((tech: string, i: number) => (
                    <span key={i} className="text-[11px] bg-slate-50 border border-slate-200 px-2 py-0.5 rounded text-slate-600">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Milestones</div>
                  <ul className="text-xs text-slate-600 space-y-1">
                    {proj.milestones.map((m: string, i: number) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-teal-600 font-bold shrink-0">✓</span> {m}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-slate-500 italic pt-1">{proj.learningOutcomes}</p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <a
                  href="https://github.com/explore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  Explore Code Reference <ExternalLink className="w-3.5 h-3.5 text-teal-400" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
