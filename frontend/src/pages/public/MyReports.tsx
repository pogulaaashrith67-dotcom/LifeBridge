import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertTriangle, Plus, Search, Calendar, MapPin, Loader2, ArrowRight } from 'lucide-react';
import { api } from '../../api/client';
import { PublicReport } from '../../types';

export const MyReports: React.FC = () => {
  const [reports, setReports] = useState<PublicReport[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const navigate = useNavigate();

  const fetchMyReports = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/reports/mine?search=${encodeURIComponent(search)}&status=${status}`);
      if (res.data?.success) {
        setReports(res.data.reports);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyReports();
  }, [status]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold uppercase tracking-wider mb-2">
            <AlertTriangle className="w-4 h-4" />
            My Private Incident Dossier
          </div>
          <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">My Public Problem Reports</h1>
        </div>

        <Link
          to="/public-problems/new"
          className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" /> Log New Incident
        </Link>
      </div>

      {/* Filter bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') fetchMyReports(); }}
            placeholder="Search your reports by reference number or area..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
        >
          <option value="all">All Statuses</option>
          <option value="Received by LifeBridge">Received</option>
          <option value="Under Review">Under Review</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {loading ? (
        <div className="py-16 flex justify-center items-center text-slate-400 gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-teal-600" />
          <span className="text-sm">Loading your reports...</span>
        </div>
      ) : reports.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3 text-slate-500">
          <p className="font-semibold text-slate-800">You haven't logged any public reports yet.</p>
          <p className="text-xs text-slate-400">Reports logged while signed in will appear here with full status tracking.</p>
          <Link
            to="/public-problems/new"
            className="inline-block mt-2 text-xs font-semibold text-teal-600 underline"
          >
            Create your first report
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {reports.map((report) => (
            <div
              key={report._id}
              onClick={() => navigate(`/public-problems/${report.referenceNumber}`)}
              className="bg-white rounded-2xl p-5 border border-slate-200 hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-slate-100 text-slate-800">
                    {report.referenceNumber}
                  </span>
                  <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                    {report.category}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-sm">{report.title}</h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {report.area}, {report.cityDistrict}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" /> {new Date(report.dateObserved).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-2 sm:pt-0">
                <span
                  className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                    report.status === 'Resolved'
                      ? 'bg-teal-100 text-teal-800'
                      : report.status === 'In Progress'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {report.status}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
