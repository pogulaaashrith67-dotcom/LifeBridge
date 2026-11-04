import React, { useState } from 'react';
import { MapPin, Calendar, ArrowRight, Camera, Copy, Check, Eye } from 'lucide-react';
import { PublicReport } from '../../types';
import { IncidentStatusBadge } from './IncidentStatusBadge';
import { getCategoryMeta } from './categoryConfig';

interface Props {
  report: PublicReport;
  onClick: () => void;
  viewMode?: 'grid' | 'list';
}

export const IncidentCard: React.FC<Props> = ({
  report,
  onClick,
  viewMode = 'grid'
}) => {
  const [copied, setCopied] = useState(false);
  const catMeta = getCategoryMeta(report.category);

  const handleCopyRef = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(report.referenceNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedDate = new Date(report.dateObserved).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  if (viewMode === 'list') {
    return (
      <div
        onClick={onClick}
        tabIndex={0}
        role="button"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
        className="group bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 hover:border-teal-400 hover:shadow-md transition-all cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-4 focus:outline-hidden focus:ring-2 focus:ring-teal-500"
      >
        {/* Left: Thumbnail & Main Info */}
        <div className="flex items-start gap-4 flex-1 min-w-0 w-full">
          {/* Thumbnail */}
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 flex items-center justify-center">
            {report.imageUrl ? (
              <img
                src={report.imageUrl}
                alt={report.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            ) : (
              <div className="text-2xl flex items-center justify-center w-full h-full bg-gradient-to-br from-slate-50 to-slate-100">
                <span>{catMeta.icon}</span>
              </div>
            )}
            {report.imageUrl && (
              <span className="absolute bottom-1 right-1 bg-black/60 text-white rounded p-0.5">
                <Camera className="w-2.5 h-2.5" />
              </span>
            )}
          </div>

          {/* Details */}
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${catMeta.bg} ${catMeta.text} ${catMeta.border} inline-flex items-center gap-1`}
              >
                <span>{catMeta.icon}</span>
                <span>{catMeta.shortLabel}</span>
              </span>

              <div
                onClick={handleCopyRef}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-mono font-semibold transition-colors border border-slate-200"
                title="Click to copy reference number"
              >
                <span>{report.referenceNumber}</span>
                {copied ? <Check className="w-2.5 h-2.5 text-teal-600" /> : <Copy className="w-2.5 h-2.5 text-slate-400" />}
              </div>

              <div className="md:hidden">
                <IncidentStatusBadge status={report.status} size="sm" />
              </div>
            </div>

            <h3 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-amber-700 transition-colors truncate">
              {report.title}
            </h3>

            <p className="text-xs text-slate-600 line-clamp-1 leading-relaxed">
              {report.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span className="truncate">{report.area}, {report.cityDistrict}</span>
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{formattedDate}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right: Status & Action Button */}
        <div className="hidden md:flex flex-col items-end gap-3 shrink-0 pl-4 border-l border-slate-100">
          <IncidentStatusBadge status={report.status} size="md" />
          <button
            onClick={onClick}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-navy-900 text-slate-700 hover:text-white text-xs font-semibold transition-all border border-slate-200 hover:border-navy-900"
          >
            <span>Details</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    );
  }

  // Grid Card View (Default)
  return (
    <div
      onClick={onClick}
      tabIndex={0}
      role="button"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className="group bg-white rounded-3xl p-5 border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-amber-300 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4 relative overflow-hidden focus:outline-hidden focus:ring-2 focus:ring-teal-500"
    >
      {/* Top Header: Category and Status */}
      <div className="flex items-start justify-between gap-2 z-10">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${catMeta.bg} ${catMeta.text} ${catMeta.border} shadow-2xs`}
        >
          <span>{catMeta.icon}</span>
          <span>{catMeta.shortLabel}</span>
        </span>

        <IncidentStatusBadge status={report.status} size="sm" />
      </div>

      {/* Media: Image Thumbnail or Thematic Placeholder */}
      <div className="relative w-full h-44 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 group-hover:border-slate-300 transition-colors">
        {report.imageUrl ? (
          <>
            <img
              src={report.imageUrl}
              alt={report.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1 bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-md">
                <Camera className="w-3 h-3 text-teal-400" /> Attached Photo
              </span>
              <span className="inline-flex items-center gap-0.5 bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-md text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye className="w-3 h-3" /> Inspect
              </span>
            </div>
          </>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-50 via-slate-100/70 to-slate-200/50 flex flex-col items-center justify-center p-4 text-center">
            <span className="text-3xl mb-1 filter drop-shadow-xs">{catMeta.icon}</span>
            <span className="text-xs font-bold text-slate-700">{catMeta.title}</span>
            <span className="text-[10px] text-slate-400 mt-0.5">Civic Report</span>
          </div>
        )}
      </div>

      {/* Title & Reference Code */}
      <div className="space-y-2 flex-1">
        <div className="flex items-center justify-between gap-2">
          <div
            onClick={handleCopyRef}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-mono font-bold border border-slate-200 transition-colors"
            title="Click to copy reference number"
          >
            <span>{report.referenceNumber}</span>
            {copied ? (
              <Check className="w-3 h-3 text-teal-600" />
            ) : (
              <Copy className="w-3 h-3 text-slate-400 group-hover:text-slate-600" />
            )}
            {copied && <span className="text-[10px] text-teal-600 font-sans">Copied!</span>}
          </div>

          <span className="text-[11px] text-slate-400 font-medium">
            {report.statusHistory?.length || 1} update{(report.statusHistory?.length || 1) > 1 ? 's' : ''}
          </span>
        </div>

        <h3 className="font-extrabold text-navy-900 text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-amber-700 transition-colors">
          {report.title}
        </h3>

        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
          {report.description}
        </p>
      </div>

      {/* Location & Reported Date Footer */}
      <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1.5">
        <div className="flex items-center gap-1.5 text-slate-700 font-medium truncate">
          <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
          <span className="truncate">{report.area}, {report.cityDistrict}</span>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-0.5">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3 shrink-0" />
            <span>Observed {formattedDate}</span>
          </div>

          <div className="inline-flex items-center gap-1 text-teal-700 font-semibold group-hover:text-teal-800">
            <span>View Details</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};

