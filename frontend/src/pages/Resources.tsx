import React, { useState, useEffect } from 'react';
import { BookOpen, Search, ExternalLink, ShieldCheck, Loader2 } from 'lucide-react';
import { api } from '../api/client';

export const Resources: React.FC = () => {
  const [resources, setResources] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(false);

  const fetchResources = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/search/resources?category=${category}&search=${encodeURIComponent(search)}`);
      if (res.data?.success) {
        setResources(res.data.resources);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, [category]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold uppercase tracking-wider mb-2">
          <BookOpen className="w-4 h-4 text-teal-600" />
          Verified Official Helplines & Guides
        </div>
        <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">Resource Directory</h1>
        <p className="text-sm text-slate-500 mt-1">
          Direct links to statutory government portals, national helplines, and educational references.
        </p>
      </div>

      {/* Filter and Search */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') fetchResources(); }}
            placeholder="Search guides by title or keywords..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
        >
          <option value="all">All Domains</option>
          <option value="Education">Education</option>
          <option value="Legal information">Legal Information</option>
          <option value="Career development">Career Development</option>
          <option value="Public reporting">Public Reporting</option>
        </select>
      </div>

      {/* Resources Grid */}
      {loading ? (
        <div className="py-20 flex justify-center items-center text-slate-400 gap-2">
          <Loader2 className="w-6 h-6 animate-spin text-teal-600" />
          <span className="text-sm">Loading verified resources...</span>
        </div>
      ) : resources.length === 0 ? (
        <div className="text-center py-16 text-slate-400 text-xs">No resources matched your filter.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((res) => (
            <div
              key={res.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded">
                    {res.category}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                    {res.type}
                  </span>
                </div>
                <h3 className="font-bold text-navy-900 text-sm leading-snug">{res.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{res.summary}</p>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  Visit Official Resource <ExternalLink className="w-3.5 h-3.5 text-teal-400" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
