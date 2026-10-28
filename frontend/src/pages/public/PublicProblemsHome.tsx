import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  MapPin,
  Calendar,
  Search,
  Filter,
  Plus,
  FileText,
  ShieldCheck,
  Loader2,
  Clock,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { PublicReport } from '../../types';

export const PublicProblemsHome: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [reports, setReports] = useState<PublicReport[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');

  const categories = [
    { title: 'Pothole or Damaged Road', desc: 'Asphalt craters, road depressions, and hazardous potholes.', icon: '🚧' },
    { title: 'Broken Streetlight', desc: 'Dark corridors, non-functioning LED poles, or damaged wiring.', icon: '💡' },
    { title: 'Garbage Accumulation', desc: 'Overflowing dumpsters, domestic waste heaps, and uncollected trash.', icon: '🗑️' },
    { title: 'Drainage or Sewage Problem', desc: 'Stagnant wastewater, blocked storm drains, and manhole leaks.', icon: '🌊' },
    { title: 'Water Leakage', desc: 'Main distribution line leaks, broken municipal water valves.', icon: '💧' },
    { title: 'Damaged Footpath', desc: 'Broken pavers, missing pedestrian tiles, and walkway encroachments.', icon: '🚶' },
    { title: 'Other Public Problem', desc: 'Fallen trees, dangerous utility poles, or civic infrastructure damage.', icon: '⚠️' }
  ];

  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/reports/public?search=${encodeURIComponent(search)}&category=${category}&status=${status}`);
      if (res.data?.success) {
        setReports(res.data.reports);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [category, status]);

  const handleCategoryCardClick = (catTitle: string) => {
    navigate(`/public-problems/new?category=${encodeURIComponent(catTitle)}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-navy-800 relative overflow-hidden">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4" />
            Civic Infrastructure Reporting
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Document Public Infrastructure Issues
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Record localized road damage, failing lighting, drainage blockages, and sanitation concerns with unique tracking reference codes, GPS coordinates, and transparent status histories.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/public-problems/new"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm transition-colors shadow-md"
            >
              <Plus className="w-4 h-4" /> Report an Infrastructure Issue
            </Link>
            {user && (
              <Link
                to="/public-problems/my-reports"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-colors"
              >
                <FileText className="w-4 h-4 text-teal-400" /> View My Reports
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Selectable Categories Grid */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-navy-900">Select an Issue Category to Report</h2>
          <p className="text-xs text-slate-500 mt-0.5">Click any category to open the prefilled reporting form.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => handleCategoryCardClick(cat.title)}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-amber-300 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-2">
                <div className="text-2xl">{cat.icon}</div>
                <h3 className="font-bold text-slate-900 text-sm group-hover:text-amber-700 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">{cat.desc}</p>
              </div>
              <div className="pt-3 text-[11px] font-semibold text-amber-700 flex items-center gap-1">
                Lodge Report <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Public Reports Feed */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-2xl font-bold text-navy-900">Community Incident Feed</h2>
            <p className="text-xs text-slate-500 mt-1">
              Browse public civic issues logged across municipal wards. Contact details remain strictly private.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
            {reports.length} Incidents Displayed
          </span>
        </div>

        {/* Filter controls */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by reference #, area, or description..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="all">All Categories</option>
              {categories.map((c, i) => (
                <option key={i} value={c.title}>{c.title}</option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3 flex gap-2">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="all">All Statuses</option>
              <option value="Received by LifeBridge">Received</option>
              <option value="Under Review">Under Review</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
            <button
              onClick={fetchReports}
              className="px-4 py-2.5 bg-navy-900 text-white rounded-xl text-sm font-semibold hover:bg-navy-800"
            >
              Filter
            </button>
          </div>
        </div>

        {/* Incidents List */}
        {loading ? (
          <div className="py-16 flex justify-center items-center text-slate-400 gap-2">
            <Loader2 className="w-5 h-5 animate-spin text-teal-600" />
            <span className="text-sm">Retrieving community incidents...</span>
          </div>
        ) : reports.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            No public reports matched the query.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map((report) => (
              <div
                key={report.referenceNumber}
                onClick={() => navigate(`/public-problems/${report.referenceNumber}`)}
                className="bg-slate-50/70 rounded-2xl p-5 border border-slate-200 hover:shadow-md hover:border-slate-300 transition-all cursor-pointer flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                      {report.referenceNumber}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        report.status === 'Resolved'
                          ? 'bg-teal-100 text-teal-800'
                          : report.status === 'In Progress'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {report.status}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm line-clamp-2">{report.title}</h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{report.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-200/80 text-[11px] text-slate-500 space-y-1">
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{report.area}, {report.cityDistrict}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Observed {new Date(report.dateObserved).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
