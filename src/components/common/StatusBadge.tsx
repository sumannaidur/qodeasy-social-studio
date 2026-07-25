import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  ShieldAlert,
  RotateCcw,
  Sparkles,
  Info,
  Lock,
  Radio
} from 'lucide-react';
import { CampaignStatus, ValidationStatus, AccountStatus, QualitySeverity } from '../../types';

interface StatusBadgeProps {
  status: CampaignStatus | ValidationStatus | AccountStatus | QualitySeverity | string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md', showIcon = true }) => {
  const norm = String(status).toLowerCase();

  let bgClass = 'bg-slate-100 text-slate-700 border-slate-200';
  let icon = <Info className="w-3.5 h-3.5" />;
  let label = status;

  if (['passed', 'published', 'connected', 'approved', 'ready', 'ready_to_publish', 'success'].includes(norm)) {
    bgClass = 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800';
    icon = <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
    label = norm === 'ready_to_publish' ? 'Ready to Publish' : norm;
  } else if (['warning', 'action_required', 'needs_input', 'limited', 'pending_approval'].includes(norm)) {
    bgClass = 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800';
    icon = <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />;
    label = norm === 'action_required' ? 'Action Required' : norm === 'needs_input' ? 'Needs Decision' : norm;
  } else if (['failed', 'error', 'critical', 'blocked', 'disconnected', 'suspended', 'rejected', 'failed_final'].includes(norm)) {
    bgClass = 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800';
    icon = <XCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />;
    label = norm;
  } else if (['overridden', 'override'].includes(norm)) {
    bgClass = 'bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800';
    icon = <ShieldAlert className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />;
    label = 'Overridden';
  } else if (['generating', 'publishing', 'processing', 'running'].includes(norm)) {
    bgClass = 'bg-indigo-50 text-indigo-800 border-indigo-200 animate-pulse dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800';
    icon = <Radio className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 animate-spin" />;
    label = norm === 'generating' ? 'Generating AI...' : norm;
  } else if (['scheduled', 'queued'].includes(norm)) {
    bgClass = 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800';
    icon = <Clock className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />;
    label = norm;
  } else if (['draft', 'clarifying'].includes(norm)) {
    bgClass = 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300';
    icon = <Sparkles className="w-3.5 h-3.5 text-slate-500" />;
    label = norm;
  }

  const sizeClasses = size === 'sm' ? 'px-1.5 py-0.5 text-xs' : size === 'lg' ? 'px-3 py-1 text-sm' : 'px-2.5 py-1 text-xs';

  return (
    <span id={`status-badge-${norm}`} className={`inline-flex items-center gap-1.5 font-medium capitalize rounded-full border ${bgClass} ${sizeClasses}`}>
      {showIcon && icon}
      <span>{label.replace(/_/g, ' ')}</span>
    </span>
  );
};
