import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  MapPin,
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  Maximize2,
  Camera,
  ArrowRight,
  Share2,
  AlertTriangle,
  ArrowLeft,
  Navigation,
  Loader2
} from 'lucide-react';
import { PublicReport } from '../../types';
import { IncidentStatusBadge, getStatusConfig } from './IncidentStatusBadge';
import { getCategoryMeta } from './categoryConfig';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/client';

interface Props {
  report: PublicReport | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusUpdated?: (updatedReport: PublicReport) => void;
}

export const IncidentDetailModal: React.FC<Props> = ({
  report,
  isOpen,
  onClose,
  onStatusUpdated
}) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [copiedRef, setCopiedRef] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showLightbox, setShowLightbox] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);
  const [currentReport, setCurrentReport] = useState<PublicReport | null>(report);

  useEffect(() => {
    setCurrentReport(report);
  }, [report]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setShowLightbox(false);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showLightbox) {
          setShowLightbox(false);
        } else if (isOpen) {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, showLightbox, onClose]);

  if (!isOpen || !currentReport) return null;

  const catMeta = getCategoryMeta(currentReport.category);
  const statusConfig = getStatusConfig(currentReport.status);

  const handleCopyRef = () => {
    navigator.clipboard.writeText(currentReport.referenceNumber);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const handleCopyLink = () => {
    const url = `${window.location.origin}/public-problems/${currentReport.referenceNumber}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleGoToDedicatedPage = () => {
    onClose();
    navigate(`/public-problems/${currentReport.referenceNumber}`);
  };

  const handleDemoStatusUpdate = async (newStatus: string) => {
    if (!currentReport) return;
    setStatusLoading(true);
    try {
      const res = await api.patch(`/reports/${currentReport._id}/status`, {
        status: newStatus,
        notes: `Simulated status transition to '${newStatus}' for Design Thinking evaluation.`
      });
      if (res.data?.success && res.data.report) {
        setCurrentReport(res.data.report);
        if (onStatusUpdated) {
          onStatusUpdated(res.data.report);
        }
      }
    } catch (e: any) {
      alert(e.message || 'Failed to update status');
    } finally {
      setStatusLoading(false);
    }
  };

  const lifecycleSteps = [
    { label: 'Received', statusName: 'Received by LifeBridge', desc: 'Logged & queued' },
    { label: 'Under Review', statusName: 'Under Review', desc: 'Location verified' },
    { label: 'In Progress', statusName: 'In Progress', desc: 'Dispatched to team' },
    { label: 'Resolved', statusName: 'Resolved', desc: 'Work completed' }
  ];

  const currentStepIndex = lifecycleSteps.findIndex(
    (s) => s.statusName === currentReport.status
  );

  return (
    <>
      {/* Lightbox Overlay for Image */}
      {showLightbox && currentReport.imageUrl && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setShowLightbox(false)}
        >
          <button
            onClick={() => setShowLightbox(false)}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
            title="Close full-screen image"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={currentReport.imageUrl}
            alt={currentReport.title}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Main Modal Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto animate-in fade-in duration-200"
        onClick={onClose}
      >
        {/* Modal Dialog Content */}
        <div
          className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto max-h-[92vh] animate-in zoom-in-95 duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar Header */}
          <div className="bg-gradient-to-r from-navy-900 via-navy-950 to-navy-900 text-white px-6 py-4 flex items-center justify-between border-b border-navy-800 shrink-0">
            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Feed
              </button>
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-xs text-slate-400">Incident Details</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
                title="Copy shareable link"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-teal-400" />
                    <span className="text-teal-400">Copied Link!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Share</span>
                  </>
                )}
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                title="Close modal (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-6 sm:p-8 space-y-8 overflow-y-auto">
            {/* Title & Metadata Top Row */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {/* Category Pill */}
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${catMeta.bg} ${catMeta.text} ${catMeta.border}`}
                  >
                    <span>{catMeta.icon}</span>
                    <span>{catMeta.title}</span>
                  </span>

                  {/* Reference Number Pill with Copy */}
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-semibold">
                    <span>{currentReport.referenceNumber}</span>
                    <button
                      onClick={handleCopyRef}
                      className="ml-1 p-0.5 hover:text-navy-900 rounded transition-colors text-slate-400 hover:text-slate-700"
                      title="Copy reference code"
                    >
                      {copiedRef ? (
                        <Check className="w-3.5 h-3.5 text-teal-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    {copiedRef && (
                      <span className="text-[10px] text-teal-600 font-sans font-bold">Copied!</span>
                    )}
                  </div>
                </div>

                {/* Status Badge */}
                <IncidentStatusBadge status={currentReport.status} size="lg" />
              </div>

              {/* Incident Title */}
              <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 leading-tight">
                {currentReport.title}
              </h1>

              {/* Status Meaning Banner */}
              <div className={`p-3 rounded-2xl border text-xs flex items-center gap-2.5 ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
                <div className={`w-2 h-2 rounded-full ${statusConfig.dot} shrink-0`} />
                <div>
                  <strong className="font-semibold">{statusConfig.fullLabel}:</strong>{' '}
                  <span>{statusConfig.description}</span>
                </div>
              </div>
            </div>

            {/* Uploaded Photograph Section */}
            {currentReport.imageUrl ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Camera className="w-4 h-4 text-teal-600" /> Uploaded Incident Photograph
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
                  className="relative rounded-2xl overflow-hidden border border-slate-200 group cursor-pointer bg-slate-900 max-h-96 flex items-center justify-center"
                >
                  <img
                    src={currentReport.imageUrl}
                    alt={currentReport.title}
                    className="w-full max-h-96 object-cover group-hover:scale-102 transition-transform duration-300"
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
                  Location Area
                </span>
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span className="font-semibold text-slate-900 text-xs">{currentReport.area}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                  City / District
                </span>
                <span className="font-semibold text-slate-900 text-xs block pt-0.5">
                  {currentReport.cityDistrict}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                  Date Observed
                </span>
                <div className="flex items-center gap-1.5 pt-0.5">
                  <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
                  <span className="font-semibold text-slate-900 text-xs">
                    {new Date(currentReport.dateObserved).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                  Report Logged
                </span>
                <div className="flex items-center gap-1.5 pt-0.5">
                  <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                  <span className="font-semibold text-slate-900 text-xs">
                    {new Date(currentReport.createdAt || currentReport.dateObserved).toLocaleDateString(
                      undefined,
                      { year: 'numeric', month: 'short', day: 'numeric' }
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* GPS Coordinates with Maps link if available */}
            {currentReport.coordinates && (
              <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-teal-900">
                  <Navigation className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>
                    GPS Coordinates: <strong>{currentReport.coordinates.lat.toFixed(5)}, {currentReport.coordinates.lng.toFixed(5)}</strong>
                  </span>
                </div>
                <a
                  href={`https://www.google.com/maps?q=${currentReport.coordinates.lat},${currentReport.coordinates.lng}`}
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

            {/* Full Incident Narrative / Description */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Detailed Incident Narrative
              </h3>
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-slate-800 text-sm leading-relaxed whitespace-pre-line">
                {currentReport.description}
              </div>
            </div>

            {/* Lifecycle Visual Progress Stepper */}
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
                Transparency Audit Timeline ({currentReport.statusHistory?.length || 0} updates)
              </h3>
              <div className="space-y-2.5">
                {currentReport.statusHistory && currentReport.statusHistory.length > 0 ? (
                  currentReport.statusHistory.map((hist, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-start gap-3 text-xs"
                    >
                      <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 mt-0.5 border border-teal-100">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <strong className="text-slate-900 font-bold text-xs">
                            {hist.status}
                          </strong>
                          <span className="text-slate-400 font-mono text-[11px]">
                            {new Date(hist.timestamp).toLocaleString(undefined, {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        {hist.notes && (
                          <p className="text-slate-600 mt-1 leading-relaxed bg-slate-50/70 p-2.5 rounded-xl border border-slate-100">
                            {hist.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic">No historical status logs recorded yet.</p>
                )}
              </div>
            </div>

            {/* Privacy Protection Notice */}
            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-start gap-3 text-xs text-emerald-900">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold text-emerald-950 block mb-0.5">
                  Citizen Privacy & Anonymity Protected
                </strong>
                <span>
                  The reporter's contact phone number, email address, and personal account identifier are strictly omitted by LifeBridge's API filters and never published to community incident feeds.
                </span>
              </div>
            </div>

            {/* Evaluation Simulator (For Signed-in Test Users) */}
            {user && (
              <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-2">
                <div className="text-xs font-bold text-indigo-950 flex items-center justify-between">
                  <span>Demonstration Status Simulator (Evaluation Mode)</span>
                  {statusLoading && <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" />}
                </div>
                <p className="text-[11px] text-indigo-800">
                  You are signed in as an evaluator. Simulate administrative status progression in real-time:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {lifecycleSteps.map((s) => (
                    <button
                      key={s.statusName}
                      disabled={statusLoading || currentReport.status === s.statusName}
                      onClick={() => handleDemoStatusUpdate(s.statusName)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                        currentReport.status === s.statusName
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
                <AlertTriangle className="w-4 h-4 text-amber-600" /> Official Civic Action Notice
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Recording this issue in LifeBridge documents it for community awareness and tracking. To file an official statutory grievance with municipal authorities, access:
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

          {/* Modal Footer Actions */}
          <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-100 transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Incident Feed
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyRef}
                className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                {copiedRef ? <Check className="w-3.5 h-3.5 text-teal-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedRef ? 'Ref Code Copied' : 'Copy Ref Code'}</span>
              </button>

              <button
                onClick={handleGoToDedicatedPage}
                className="px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <span>Open Dedicated Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

