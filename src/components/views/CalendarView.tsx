import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../common/StatusBadge';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Filter,
  Plus,
  RefreshCw,
  Play,
  Pause,
  Layers,
  ExternalLink
} from 'lucide-react';

export const CalendarView: React.FC = () => {
  const { campaigns, setCurrentRoute, setSelectedCampaignId, showToast } = useApp();
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'list'>('month');

  // Gather all publication jobs across campaigns
  const allPublications = campaigns.flatMap(c =>
    (c.publications || []).map(p => ({
      ...p,
      campaignTitle: c.title,
      campaignId: c.id
    }))
  );

  return (
    <div id="view-calendar-workspace" className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Campaign Publication Calendar</h1>
          <p className="text-xs text-slate-500 mt-1">
            View, reschedule, pause/resume evergreen series, and track published posts across timezones.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
            {(['month', 'week', 'list'] as const).map(m => (
              <button
                key={m}
                onClick={() => setViewMode(m)}
                className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                  viewMode === m ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentRoute('campaign-new')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Schedule Campaign</span>
          </button>
        </div>
      </div>

      {/* Publications Stream List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="font-bold text-xs text-slate-700 uppercase tracking-wider">
            Scheduled & Recurring Posts ({allPublications.length})
          </span>
          <span className="text-xs text-slate-500">Confirmed Timezone: Asia/Kolkata (GMT+5:30)</span>
        </div>

        {allPublications.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2">
            <CalendarIcon className="w-8 h-8 mx-auto text-slate-300" />
            <p className="text-xs font-semibold">No publications scheduled yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 text-xs">
            {allPublications.map(pub => (
              <div
                key={pub.id}
                onClick={() => {
                  setSelectedCampaignId(pub.campaignId);
                  setCurrentRoute('campaign-detail');
                }}
                className="p-4 hover:bg-slate-50/80 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-900 capitalize">{pub.platform}</span>
                    <StatusBadge status={pub.status} size="sm" />
                    {pub.isRecurring && (
                      <span className="text-[10px] bg-sky-50 text-sky-700 font-bold px-2 py-0.5 rounded border border-sky-200">
                        Evergreen Series
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-slate-800 text-xs">{pub.campaignTitle}</h4>
                  <p className="text-[11px] text-slate-500">{pub.accountName} • Scheduled: {pub.scheduledTime}</p>
                </div>

                <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
                  {pub.publishedUrl ? (
                    <a
                      href={pub.publishedUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 transition-colors"
                    >
                      <span>View Live Post</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      onClick={() => showToast('Publication Updated', 'Schedule timing updated.', 'info')}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-1.5 rounded-lg text-xs"
                    >
                      Reschedule
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
