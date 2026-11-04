import React from 'react';
import { Clock, Search, RefreshCw, CheckCircle2 } from 'lucide-react';

interface Props {
  status: string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const getStatusConfig = (status: string) => {
  switch (status) {
    case 'Received by LifeBridge':
      return {
        label: 'Received',
        fullLabel: 'Received by LifeBridge',
        bg: 'bg-sky-50',
        text: 'text-sky-800',
        border: 'border-sky-200',
        dot: 'bg-sky-500',
        icon: Clock,
        step: 1,
        description: 'Report successfully logged in LifeBridge. Awaiting municipal triage.'
      };
    case 'Under Review':
      return {
        label: 'Under Review',
        fullLabel: 'Under Review',
        bg: 'bg-amber-50',
        text: 'text-amber-800',
        border: 'border-amber-200',
        dot: 'bg-amber-500',
        icon: Search,
        step: 2,
        description: 'Location, coordinates, and report validity are actively being reviewed.'
      };
    case 'In Progress':
      return {
        label: 'In Progress',
        fullLabel: 'In Progress',
        bg: 'bg-indigo-50',
        text: 'text-indigo-800',
        border: 'border-indigo-200',
        dot: 'bg-indigo-500',
        icon: RefreshCw,
        step: 3,
        description: 'Maintenance inspection or field ticket has been dispatched.'
      };
    case 'Resolved':
      return {
        label: 'Resolved',
        fullLabel: 'Resolved',
        bg: 'bg-emerald-50',
        text: 'text-emerald-800',
        border: 'border-emerald-200',
        dot: 'bg-emerald-500',
        icon: CheckCircle2,
        step: 4,
        description: 'Civic issue has been addressed and verified resolved.'
      };
    default:
      return {
        label: status || 'Pending',
        fullLabel: status || 'Pending',
        bg: 'bg-slate-50',
        text: 'text-slate-800',
        border: 'border-slate-200',
        dot: 'bg-slate-400',
        icon: Clock,
        step: 1,
        description: 'Status update pending.'
      };
  }
};

export const IncidentStatusBadge: React.FC<Props> = ({
  status,
  size = 'md',
  showIcon = true
}) => {
  const config = getStatusConfig(status);
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 gap-2'
  }[size];

  const iconSizes = {
    sm: 'w-2.5 h-2.5',
    md: 'w-3 h-3',
    lg: 'w-4 h-4'
  }[size];

  const dotSizes = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-2.5 h-2.5'
  }[size];

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full border shadow-xs transition-colors ${config.bg} ${config.text} ${config.border} ${sizeClasses}`}
      title={config.description}
    >
      <span className={`rounded-full shrink-0 ${config.dot} ${dotSizes} ${status === 'In Progress' ? 'animate-pulse' : ''}`} />
      {showIcon && <Icon className={`${iconSizes} shrink-0`} />}
      <span>{config.label}</span>
    </span>
  );
};

