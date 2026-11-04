import React, { useState, useEffect, useMemo } from 'react';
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
  ExternalLink,
  LayoutGrid,
  List,
  RotateCcw,
  X,
  SlidersHorizontal,
  ChevronDown,
  Camera
} from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { PublicReport } from '../../types';
import { IncidentCard } from '../../components/public/IncidentCard';
import { IncidentDetailModal } from '../../components/public/IncidentDetailModal';
import { CATEGORIES_CONFIG, getCategoryMeta } from '../../components/public/categoryConfig';

export const PublicProblemsHome: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // State
  const [reports, setReports] = useState<PublicReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters & Search
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'recent_logged'>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Modal State
  const [selectedReport, setSelectedReport] = useState<PublicReport | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    { title: 'Pothole or Damaged Road', desc: 'Asphalt craters, road depressions, and hazardous potholes.', icon: '🚧' },
    { title: 'Broken Streetlight', desc: 'Dark corridors, non-functioning LED poles, or damaged wiring.', icon: '💡' },
    { title: 'Garbage Accumulation', desc: 'Overflowing dumpsters, domestic waste heaps, and uncollected trash.', icon: '🗑️' },
    { title: 'Drainage or Sewage Problem', desc: 'Stagnant wastewater, blocked storm drains, and manhole leaks.', icon: '🌊' },
    { title: 'Water Leakage', desc: 'Main distribution line leaks, broken municipal water valves.', icon: '💧' },
    { title: 'Damaged Footpath', desc: 'Broken pavers, missing pedestrian tiles, and walkway encroachments.', icon: '🚶' },
    { title: 'Other Public Problem', desc: 'Fallen trees, dangerous utility poles, or civic infrastructure damage.', icon: '⚠️' }
  ];

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Fetch reports from backend
  const fetchReports = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (debouncedSearch) params.append('search', debouncedSearch);
      if (category !== 'all') params.append('category', category);
      if (status !== 'all') params.append('status', status);

      const queryStr = params.toString();
      const res = await api.get(`/reports/public${queryStr ? `?${queryStr}` : ''}`);

      if (res.data?.success) {
        setReports(res.data.reports || []);
      } else {
        setError('Failed to retrieve community incidents.');
      }
    } catch (err: any) {
      console.error('Error fetching reports:', err);
      setError(
        err.message || 'Unable to load community reports. Please check your connection and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [category, status, debouncedSearch]);

  // Sort reports locally
  const sortedReports = useMemo(() => {
    return [...reports].sort((a, b) => {
      if (sortBy === 'oldest') {
        return new Date(a.dateObserved).getTime() - new Date(b.dateObserved).getTime();
      }
      if (sortBy === 'recent_logged') {
        return new Date(b.createdAt || b.dateObserved).getTime() - new Date(a.createdAt || a.dateObserved).getTime();
      }
      // default: newest observed
      return new Date(b.dateObserved).getTime() - new Date(a.dateObserved).getTime();
    });
  }, [reports, sortBy]);

  const handleCategoryCardClick = (catTitle: string) => {
    navigate(`/public-problems/new?category=${encodeURIComponent(catTitle)}`);
  };

  const handleOpenIncident = (report: PublicReport) => {
    setSelectedReport(report);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedReport(null);
  };

  const handleReportUpdated = (updatedReport: PublicReport) => {
    setReports((prev) =>
      prev.map((r) => (r._id === updatedReport._id || r.referenceNumber === updatedReport.referenceNumber ? updatedReport : r))
    );
    setSelectedReport(updatedReport);
  };

  const handleResetFilters = () => {
    setSearch('');
    setDebouncedSearch('');
    setCategory('all');
    setStatus('all');
    setSortBy('newest');
  };

  const hasActiveFilters = search.trim() !== '' || category !== 'all' || status !== 'all';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-navy-800 relative overflow-hidden">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4" />
            Civic Infrastructure Reporting
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Community Incident Feed
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Transparently monitor civic infrastructure grievances reported across municipal wards. Browse active road hazards, broken lighting, sanitation issues, and verified status timelines with complete citizen privacy.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/public-problems/new"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm transition-all shadow-md hover:shadow-lg active:scale-98"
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

        {/* Subtle decorative background glow */}
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Selectable Categories Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-navy-900">Select an Issue Category to Report</h2>
            <p className="text-xs text-slate-500 mt-0.5">Click any category to open the prefilled reporting form.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => handleCategoryCardClick(cat.title)}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-amber-400 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-2">
                <div className="text-3xl">{cat.icon}</div>
                <h3 className="font-bold text-slate-900 text-sm group-hover:text-amber-700 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">{cat.desc}</p>
              </div>
              <div className="pt-3 text-[11px] font-semibold text-amber-700 flex items-center gap-1">
                Lodge Report <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Public Reports Feed Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
        {/* Header with Title and Live Counter */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-navy-900">Public Incident Feed</h2>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                Live Data
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Browse public incidents reported by citizens. Click any incident to inspect complete photographic evidence and audit history.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 border border-slate-200">
              {loading ? (
                <span className="flex items-center gap-1.5">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-600" />
                  <span>Loading...</span>
                </span>
              ) : (
                <span>{sortedReports.length} {sortedReports.length === 1 ? 'Incident' : 'Incidents'} Displayed</span>
              )}
            </span>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white text-navy-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Grid Card View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'list'
                    ? 'bg-white text-navy-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="sm:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search reference #, title, area, or keywords..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 p-0.5 rounded transition-colors"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Dropdown */}
            <div className="sm:col-span-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white text-slate-800 focus:ring-2 focus:ring-teal-500"
              >
                <option value="all">All Categories</option>
                {categories.map((c, i) => (
                  <option key={i} value={c.title}>
                    {c.icon} {c.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Dropdown */}
            <div className="sm:col-span-2">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white text-slate-800 focus:ring-2 focus:ring-teal-500"
              >
                <option value="all">All Statuses</option>
                <option value="Received by LifeBridge">Received</option>
                <option value="Under Review">Under Review</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="sm:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white text-slate-800 focus:ring-2 focus:ring-teal-500"
              >
                <option value="newest">Newest Observed</option>
                <option value="oldest">Oldest Observed</option>
                <option value="recent_logged">Recently Reported</option>
              </select>
            </div>
          </div>

          {/* Quick Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar text-xs">
            <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wider shrink-0 flex items-center gap-1">
              <Filter className="w-3 h-3" /> Filter by:
            </span>
            <button
              onClick={() => setCategory('all')}
              className={`px-3 py-1 rounded-full shrink-0 font-medium transition-all ${
                category === 'all'
                  ? 'bg-navy-900 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Incidents
            </button>
            {categories.map((c) => {
              const meta = getCategoryMeta(c.title);
              const isActive = category === c.title;
              return (
                <button
                  key={c.title}
                  onClick={() => setCategory(isActive ? 'all' : c.title)}
                  className={`px-3 py-1 rounded-full shrink-0 font-medium inline-flex items-center gap-1.5 transition-all border ${
                    isActive
                      ? `${meta.bg} ${meta.text} border-amber-400 font-bold shadow-2xs`
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span>{meta.icon}</span>
                  <span>{meta.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Active Filter Pills bar */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
              <span className="text-slate-500 font-medium">Active filters:</span>
              {search.trim() && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-teal-50 text-teal-800 border border-teal-200">
                  <span>Search: "{search.trim()}"</span>
                  <button onClick={() => setSearch('')} className="hover:text-teal-950">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {category !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
                  <span>Category: {getCategoryMeta(category).shortLabel}</span>
                  <button onClick={() => setCategory('all')} className="hover:text-amber-950">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {status !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-blue-50 text-blue-800 border border-blue-200">
                  <span>Status: {status}</span>
                  <button onClick={() => setStatus('all')} className="hover:text-blue-950">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              <button
                onClick={handleResetFilters}
                className="text-teal-600 hover:text-teal-800 font-semibold underline text-xs ml-1 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset all
              </button>
            </div>
          )}
        </div>

        {/* FEED CONTENT: Loading / Error / Empty / Results */}
        {loading ? (
          /* Shimmer Skeleton Cards */
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-4'
            }
          >
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-slate-50 rounded-3xl p-5 border border-slate-200 space-y-4 animate-pulse"
              >
                <div className="flex items-center justify-between">
                  <div className="h-5 bg-slate-200 rounded-full w-24" />
                  <div className="h-5 bg-slate-200 rounded-full w-20" />
                </div>
                <div className="h-40 bg-slate-200 rounded-2xl w-full" />
                <div className="space-y-2">
                  <div className="h-4 bg-slate-200 rounded w-1/3" />
                  <div className="h-5 bg-slate-200 rounded w-4/5" />
                  <div className="h-3 bg-slate-200 rounded w-full" />
                  <div className="h-3 bg-slate-200 rounded w-2/3" />
                </div>
                <div className="pt-3 border-t border-slate-200 flex justify-between">
                  <div className="h-3 bg-slate-200 rounded w-1/3" />
                  <div className="h-3 bg-slate-200 rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          /* Error State with Retry Button */
          <div className="p-8 sm:p-12 text-center rounded-3xl bg-rose-50 border border-rose-200 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-navy-900 text-lg">Unable to Load Incidents</h3>
              <p className="text-xs text-rose-700 max-w-md mx-auto">{error}</p>
            </div>
            <button
              onClick={fetchReports}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs shadow-sm transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Try Again
            </button>
          </div>
        ) : sortedReports.length === 0 ? (
          /* Empty State */
          <div className="p-12 text-center rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-white border border-slate-200 text-slate-400 flex items-center justify-center mx-auto shadow-2xs">
              <Search className="w-8 h-8" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="font-bold text-navy-900 text-base">No Incidents Found</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {hasActiveFilters
                  ? 'No public reports matched your current search keywords or filters. Try adjusting your query or resetting filters.'
                  : 'There are currently no public reports recorded in the database. Be the first citizen to report an infrastructure issue!'}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-100 transition-colors shadow-2xs"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
                </button>
              )}
              <Link
                to="/public-problems/new"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs transition-colors shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5" /> Report an Incident
              </Link>
            </div>
          </div>
        ) : (
          /* Incident Cards Grid or List */
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-3'
            }
          >
            {sortedReports.map((report) => (
              <IncidentCard
                key={report.referenceNumber || report._id}
                report={report}
                onClick={() => handleOpenIncident(report)}
                viewMode={viewMode}
              />
            ))}
          </div>
        )}
      </div>

      {/* Incident Detail Modal */}
      <IncidentDetailModal
        report={selectedReport}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onStatusUpdated={handleReportUpdated}
      />
    </div>
  );
};
