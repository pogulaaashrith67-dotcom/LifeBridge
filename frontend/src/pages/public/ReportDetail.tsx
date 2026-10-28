import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  AlertTriangle,
  MapPin,
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  ArrowLeft,
  Loader2
} from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { PublicReport } from '../../types';

export const ReportDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [report, setReport] = useState<PublicReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusUpdateLoading, setStatusUpdateLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReport = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/reports/${id}`);
      if (res.data?.success) {
        setReport(res.data.report);
      }
    } catch (err: any) {
      setError(err.message || 'Report not found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, [id]);

  const handleDemoStatusUpdate = async (newStatus: string) => {
    if (!report) return;
    setStatusUpdateLoading(true);
    try {
      const res = await api.patch(`/reports/${report._id}/status`, {
        status: newStatus,
        notes: `Simulated status transition to '${newStatus}' for Design Thinking evaluation.`
      });
      if (res.data?.success) {
        setReport(res.data.report);
      }
    } catch (e: any) {
      alert(e.message || 'Failed to update status');
    } finally {
      setStatusUpdateLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex justify-center items-center gap-2 text-slate-400">
        <Loader2 className="w-6 h-6 animate-spin text-teal-600" />
        <span className="text-sm">Loading incident details...</span>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-navy-900">Report Unavailable</h2>
        <p className="text-sm text-slate-500">{error || 'Could not find the requested report.'}</p>
        <Link to="/public-problems" className="inline-block text-xs font-semibold text-teal-600 underline">
          Return to Public Incident Feed
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        to="/public-problems"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-navy-900"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Public Feed
      </Link>

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-8">
        {/* Title and Reference Code Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-slate-100 text-slate-800">
                {report.referenceNumber}
              </span>
              <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md">
                {report.category}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900">{report.title}</h1>
          </div>

          <span
            className={`text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full ${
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

        {/* Location & Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
          <div>
            <span className="text-slate-400 uppercase font-semibold block text-[10px]">Area / Street</span>
            <span className="font-medium text-slate-900">{report.area}</span>
          </div>
          <div>
            <span className="text-slate-400 uppercase font-semibold block text-[10px]">City / Ward</span>
            <span className="font-medium text-slate-900">{report.cityDistrict}</span>
          </div>
          <div>
            <span className="text-slate-400 uppercase font-semibold block text-[10px]">Observed Date</span>
            <span className="font-medium text-slate-900">{new Date(report.dateObserved).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Coordinates if available */}
        {report.coordinates && (
          <div className="text-xs text-slate-600 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-teal-600" />
            <span>Verified GPS Coordinates: <strong>{report.coordinates.lat}, {report.coordinates.lng}</strong></span>
          </div>
        )}

        {/* Description */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Incident Narrative</h3>
          <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
            {report.description}
          </p>
        </div>

        {/* Status History Timeline */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">LifeBridge Status Timeline</h3>
          <div className="space-y-2">
            {report.statusHistory?.map((h, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-xs">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <strong className="text-slate-900 font-semibold">{h.status}</strong>
                    <span className="text-slate-400 font-mono text-[10px]">
                      {new Date(h.timestamp).toLocaleString()}
                    </span>
                  </div>
                  {h.notes && <p className="text-slate-500 mt-0.5">{h.notes}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Evaluation demonstration transition controls */}
        {user && (
          <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 space-y-2">
            <div className="text-xs font-semibold text-indigo-900 flex items-center justify-between">
              <span>Demonstration Status Simulator (Evaluation Mode)</span>
              {statusUpdateLoading && <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" />}
            </div>
            <p className="text-[11px] text-indigo-800">
              For testing the state machine, you can simulate administrative progression:
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => handleDemoStatusUpdate('Received by LifeBridge')}
                className="px-2.5 py-1 bg-white border border-indigo-200 rounded-lg text-xs font-medium text-indigo-900 hover:bg-indigo-50"
              >
                Mark Received
              </button>
              <button
                onClick={() => handleDemoStatusUpdate('Under Review')}
                className="px-2.5 py-1 bg-white border border-indigo-200 rounded-lg text-xs font-medium text-indigo-900 hover:bg-indigo-50"
              >
                Mark Under Review
              </button>
              <button
                onClick={() => handleDemoStatusUpdate('In Progress')}
                className="px-2.5 py-1 bg-white border border-indigo-200 rounded-lg text-xs font-medium text-indigo-900 hover:bg-indigo-50"
              >
                Mark In Progress
              </button>
              <button
                onClick={() => handleDemoStatusUpdate('Resolved')}
                className="px-2.5 py-1 bg-white border border-indigo-200 rounded-lg text-xs font-medium text-indigo-900 hover:bg-indigo-50"
              >
                Mark Resolved
              </button>
            </div>
          </div>
        )}

        {/* Municipal Escalation Guidance */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="font-semibold text-xs text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-teal-600" /> Official Civic Channels
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            To submit this report directly to official municipal authorities, use your city's municipal grievance helpline or the Ministry of Housing and Urban Affairs portal.
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://pgportal.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 transition-colors inline-flex items-center gap-1"
            >
              CPGRAMS National Portal <ExternalLink className="w-3 h-3 text-teal-400" />
            </a>
            <a
              href="https://mohua.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-100 transition-colors inline-flex items-center gap-1"
            >
              MoHUA Citizen Charter <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
