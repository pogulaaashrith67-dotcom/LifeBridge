import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  MapPin,
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  ArrowLeft,
  Loader2,
  Copy,
  Check,
  Maximize2,
  Camera,
  Navigation,
  Share2,
  X
} from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { PublicReport } from '../../types';
import { IncidentStatusBadge, getStatusConfig } from '../../components/public/IncidentStatusBadge';
import { getCategoryMeta } from '../../components/public/categoryConfig';

export const ReportDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [report, setReport] = useState<PublicReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusUpdateLoading, setStatusUpdateLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showLightbox, setShowLightbox] = useState(false);

  const fetchReport = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/reports/${id}`);
      if (res.data?.success && res.data.report) {
        setReport(res.data.report);
      } else {
        setError(res.data?.message || 'Report not found.');
      }
    } catch (err: any) {
      console.error('Fetch report error:', err);
      setError(err.message || 'Report could not be retrieved.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, [id]);

  const handleCopyRef = () => {
    if (!report) return;
    navigator.clipboard.writeText(report.referenceNumber);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDemoStatusUpdate = async (newStatus: string) => {
    if (!report) return;
    setStatusUpdateLoading(true);
    try {
      const res = await api.patch(`/reports/${report._id}/status`, {
        status: newStatus,
        notes: `Simulated status transition to '${newStatus}' for Design Thinking evaluation.`
      });
      if (res.data?.success && res.data.report) {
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
      <div className="min-h-[60vh] flex flex-col justify-center items-center gap-3 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
        <span className="text-sm font-medium">Retrieving verified incident record...</span>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-5">
        <div className="w-16 h-16 rounded-3xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-navy-900">Incident Record Unavailable</h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            {error || 'The requested incident reference code was not found or is private.'}
          </p>
        </div>
        <div className="pt-2">
          <Link
            to="/public-problems"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs shadow-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Public Incident Feed
          </Link>
        </div>
      </div>
    );
  }

  const catMeta = getCategoryMeta(report.category);
  const statusConfig = getStatusConfig(report.status);

  const lifecycleSteps = [
    { label: 'Received', statusName: 'Received by LifeBridge', desc: 'Logged & queued' },
    { label: 'Under Review', statusName: 'Under Review', desc: 'Location verified' },
    { label: 'In Progress', statusName: 'In Progress', desc: 'Dispatched to team' },
    { label: 'Resolved', statusName: 'Resolved', desc: 'Work completed' }
  ];

  const currentStepIndex = lifecycleSteps.findIndex(
    (s) => s.statusName === report.status
  );

  return (
    <>
      {/* Lightbox Overlay */}
      {showLightbox && report.imageUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setShowLightbox(false)}
        >
          <button
            onClick={() => setShowLightbox(false)}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
            title="Close image"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={report.imageUrl}
            alt={report.title}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/public-problems"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-navy-900 text-xs font-semibold shadow-2xs transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Community Incident Feed
          </Link>

          <button
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-navy-900 text-xs font-semibold shadow-2xs transition-all"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-teal-600" />
                <span className="text-teal-600">Copied Link!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Incident</span>
              </>
            )}
          </button>
        </div>

        {/* Main Incident Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm space-y-8">
          {/* Header row: Category, Reference, Status */}
          <div className="space-y-4 pb-6 border-b border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {/* Category Pill */}
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${catMeta.bg} ${catMeta.text} ${catMeta.border}`}
                >
                  <span>{catMeta.icon}</span>
                  <span>{catMeta.title}</span>
                </span>

                {/* Reference Number Pill */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-semibold">
                  <span>{report.referenceNumber}</span>
                  <button
                    onClick={handleCopyRef}
                    className="p-0.5 hover:text-navy-900 rounded transition-colors text-slate-400 hover:text-slate-700"
                    title="Copy reference code"
                  >
                    {copiedRef ? <Check className="w-3.5 h-3.5 text-teal-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  {copiedRef && <span className="text-[10px] text-teal-600 font-sans font-bold">Copied!</span>}
                </div>
              </div>

              {/* Status Badge */}
              <IncidentStatusBadge status={report.status} size="lg" />
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-900 tracking-tight leading-tight">
              {report.title}
            </h1>

            {/* Status explanation banner */}
            <div className={`p-3.5 rounded-2xl border text-xs flex items-center gap-2.5 ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
              <div className={`w-2.5 h-2.5 rounded-full ${statusConfig.dot} shrink-0`} />
              <div>
                <strong className="font-semibold">{statusConfig.fullLabel}:</strong>{' '}
                <span>{statusConfig.description}</span>
              </div>
            </div>
          </div>

          {/* Uploaded Photograph Showcase */}
          {report.imageUrl ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-teal-600" /> Uploaded Incident Evidence
                </span>
                <button
                  onClick={() => setShowLightbox(true)}
                  className="text-teal-600 hover:text-teal-700 font-semibold inline-flex items-center gap-1 text-[11px] normal-case"
                >
                  <Maximize2 className="w-3.5 h-3.5" /> View Fullscreen
                </button>
              </div>
              <div
                onClick={() => setShowLightbox(true)}
                className="relative rounded-2xl overflow-hidden border border-slate-200 group cursor-pointer bg-slate-900 max-h-[450px] flex items-center justify-center shadow-xs"
              >
                <img
                  src={report.imageUrl}
                  alt={report.title}
                  className="w-full max-h-[450px] object-cover group-hover:scale-101 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-2 text-sm font-semibold">
                  <Maximize2 className="w-5 h-5" /> Click to enlarge
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-500 flex items-center gap-2.5">
              <Camera className="w-4 h-4 text-slate-400 shrink-0" />
              <span>No photographic evidence was uploaded with this public report.</span>
            </div>
          )}

          {/* Location & Time Key Information Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                Area / Street
              </span>
              <div className="flex items-start gap-1.5">
                <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span className="font-semibold text-slate-900 text-xs">{report.area}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                City / Municipal Ward
              </span>
              <span className="font-semibold text-slate-900 text-xs block pt-0.5">
                {report.cityDistrict}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                Observed Date
              </span>
              <div className="flex items-center gap-1.5 pt-0.5">
                <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="font-semibold text-slate-900 text-xs">
                  {new Date(report.dateObserved).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                Submission Date
              </span>
              <div className="flex items-center gap-1.5 pt-0.5">
                <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="font-semibold text-slate-900 text-xs">
                  {new Date(report.createdAt || report.dateObserved).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* GPS Coordinates with Maps Link */}
          {report.coordinates && (
            <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-teal-900">
                <Navigation className="w-4 h-4 text-teal-600 shrink-0" />
                <span>
                  Verified GPS Coordinates: <strong>{report.coordinates.lat.toFixed(6)}, {report.coordinates.lng.toFixed(6)}</strong>
                </span>
              </div>
              <a
                href={`https://www.google.com/maps?q=${report.coordinates.lat},${report.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-white text-teal-800 rounded-xl font-semibold border border-teal-300 hover:bg-teal-50 transition-colors shadow-2xs"
              >
                <MapPin className="w-3.5 h-3.5 text-teal-600" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3 text-slate-400 ml-0.5" />
              </a>
            </div>
          )}

          {/* Incident Narrative / Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Incident Narrative
            </h3>
            <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-200 text-slate-800 text-sm leading-relaxed whitespace-pre-line">
              {report.description}
            </div>
          </div>

          {/* Lifecycle Stepper */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              LifeBridge Grievance Lifecycle
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {lifecycleSteps.map((step, idx) => {
                const isCompleted = idx <= currentStepIndex;
                const isCurrent = idx === currentStepIndex;
                return (
                  <div
                    key={step.label}
                    className={`p-3 rounded-2xl border transition-all text-left ${
                      isCurrent
                        ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                        : isCompleted
                        ? 'bg-teal-50 text-teal-900 border-teal-200'
                        : 'bg-slate-50 text-slate-400 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold uppercase">
                        Step 0{idx + 1}
                      </span>
                      {isCompleted && (
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${
                            isCurrent ? 'text-teal-400' : 'text-teal-600'
                          }`}
                        />
                      )}
                    </div>
                    <div className="font-bold text-xs">{step.label}</div>
                    <div
                      className={`text-[10px] mt-0.5 ${
                        isCurrent
                          ? 'text-slate-300'
                          : isCompleted
                          ? 'text-teal-700'
                          : 'text-slate-400'
                      }`}
                    >
                      {step.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Status History Timeline */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Transparency Status Timeline ({report.statusHistory?.length || 0} updates)
            </h3>
            <div className="space-y-2.5">
              {report.statusHistory && report.statusHistory.length > 0 ? (
                report.statusHistory.map((h, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-start gap-3 text-xs"
                  >
                    <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 mt-0.5 border border-teal-100">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <strong className="text-slate-900 font-bold text-xs">{h.status}</strong>
                        <span className="text-slate-400 font-mono text-[11px]">
                          {new Date(h.timestamp).toLocaleString(undefined, {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                      {h.notes && (
                        <p className="text-slate-600 mt-1 leading-relaxed bg-slate-50/70 p-2.5 rounded-xl border border-slate-100">
                          {h.notes}
                        </p>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 italic">No timeline entries recorded yet.</p>
              )}
            </div>
          </div>

          {/* Privacy Assurance Banner */}
          <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-start gap-3 text-xs text-emerald-900">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold text-emerald-950 block mb-0.5">
                Citizen Privacy Protected
              </strong>
              <span>
                Reporter phone numbers and email addresses are securely stored and omitted from public endpoints to protect citizen identity.
              </span>
            </div>
          </div>

          {/* Demonstration Simulator (For Signed-in Users) */}
          {user && (
            <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-2">
              <div className="text-xs font-bold text-indigo-950 flex items-center justify-between">
                <span>Demonstration Status Simulator (Evaluation Mode)</span>
                {statusUpdateLoading && <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" />}
              </div>
              <p className="text-[11px] text-indigo-800">
                You are authenticated. Test the lifecycle state machine by simulating administrative updates:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {lifecycleSteps.map((s) => (
                  <button
                    key={s.statusName}
                    disabled={statusUpdateLoading || report.status === s.statusName}
                    onClick={() => handleDemoStatusUpdate(s.statusName)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                      report.status === s.statusName
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                        : 'bg-white text-indigo-900 border-indigo-200 hover:bg-indigo-50 hover:border-indigo-300'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Municipal Escalation Guidance */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="font-bold text-xs text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-teal-600" /> Official Civic Action Notice
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              To escalate this infrastructure issue directly to government authorities, use the official central and state grievance portals:
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://pgportal.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-xl bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 transition-colors inline-flex items-center gap-1.5 shadow-xs"
              >
                CPGRAMS National Portal <ExternalLink className="w-3 h-3 text-teal-400" />
              </a>
              <a
                href="https://mohua.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-100 transition-colors inline-flex items-center gap-1.5"
              >
                MoHUA Citizen Portal <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
