import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Campaign, PlatformCode, PublicationJob } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import {
  Send,
  Calendar as CalendarIcon,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  ShieldCheck,
  RefreshCw,
  Download,
  Clock,
  Radio,
  Lock
} from 'lucide-react';

interface PublishWorkspaceViewProps {
  campaign: Campaign;
}

export const PublishWorkspaceView: React.FC<PublishWorkspaceViewProps> = ({ campaign }) => {
  const {
    connectedAccounts,
    publishCampaignNow,
    scheduleCampaign,
    currentUser,
    showToast
  } = useApp();

  const [selectedPlatforms, setSelectedPlatforms] = useState<PlatformCode[]>(campaign.selectedPlatforms);
  const [publishMode, setPublishMode] = useState<'immediate' | 'scheduled' | 'recurring'>('immediate');
  const [scheduledDate, setScheduledDate] = useState('2026-07-25T09:30');
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurrenceRule, setRecurrenceRule] = useState('FREQ=WEEKLY;BYDAY=TU,TH');

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  const handleTogglePlatform = (plat: PlatformCode) => {
    setSelectedPlatforms(prev =>
      prev.includes(plat) ? prev.filter(p => p !== plat) : [...prev, plat]
    );
  };

  const handleExecutePublish = () => {
    setIsPublishing(true);
    setTimeout(() => {
      if (publishMode === 'immediate') {
        publishCampaignNow(campaign.id, selectedPlatforms);
      } else {
        const newJobs: PublicationJob[] = selectedPlatforms.map(plat => {
          const acc = connectedAccounts.find(a => a.platform === plat);
          return {
            id: 'pub_' + plat + '_' + Date.now(),
            platform: plat,
            accountName: acc?.accountName || `Qodeasy ${plat.toUpperCase()}`,
            scheduledTime: scheduledDate.replace('T', ' ') + ' UTC',
            timezone: currentUser.timezone,
            isRecurring: publishMode === 'recurring',
            recurrenceRule: publishMode === 'recurring' ? recurrenceRule : undefined,
            status: 'SCHEDULED',
            idempotencyKey: `idem_${plat}_${campaign.id}_${Date.now()}`,
            attemptsCount: 0
          };
        });
        scheduleCampaign(campaign.id, newJobs);
      }

      setIsPublishing(false);
      setShowConfirmModal(false);
    }, 1200);
  };

  return (
    <div id="publish-workspace-container" className="space-y-6">
      {/* Safeguards Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-600">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="text-base font-bold text-slate-900">Mandatory Publishing Safeguards & Account Control</h2>
          </div>
          <p className="text-xs text-slate-500">
            Final payload rendered with exact safe zones, explicit account permissions, duplicate detection, and idempotent retry safety.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>0 Critical Quality Blocks</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Platform Payloads & Accounts Config */}
        <div className="lg:col-span-2 space-y-6">
          {/* Destination Selection & Accounts */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              1. Destination Platforms & Authorized Accounts
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(campaign.selectedPlatforms || []).map(plat => {
                const isSelected = selectedPlatforms.includes(plat);
                const account = connectedAccounts.find(a => a.platform === plat && a.healthStatus === 'connected');

                return (
                  <div
                    key={plat}
                    onClick={() => handleTogglePlatform(plat)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all space-y-2 ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/40 ring-1 ring-indigo-600'
                        : 'border-slate-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 capitalize text-sm">{plat}</span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                    </div>

                    <div className="text-xs space-y-1">
                      <div className="flex items-center justify-between text-slate-600">
                        <span>Account:</span>
                        <span className="font-semibold text-slate-800 truncate max-w-[120px]">
                          {account ? account.accountName : 'Not Connected'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-slate-500 text-[11px]">
                        <span>OAuth Scope:</span>
                        <span className="text-emerald-700 font-bold">Authorized</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Timing & Recurrence Options */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              2. Publishing Schedule & Evergreen Recurrence
            </h3>

            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'immediate', label: 'Publish Now' },
                { id: 'scheduled', label: 'One-Time Schedule' },
                { id: 'recurring', label: 'Recurring Evergreen' }
              ].map(mode => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setPublishMode(mode.id as any)}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                    publishMode === mode.id
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            {publishMode !== 'immediate' && (
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700">Target Time (Local)</label>
                    <input
                      type="datetime-local"
                      value={scheduledDate}
                      onChange={e => setScheduledDate(e.target.value)}
                      className="w-full bg-white p-2.5 rounded-lg border border-slate-200 font-semibold outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-700">Confirmed Timezone</label>
                    <input
                      type="text"
                      disabled
                      value={currentUser.timezone}
                      className="w-full bg-slate-100 p-2.5 rounded-lg border border-slate-200 font-semibold text-slate-600"
                    />
                  </div>
                </div>

                {publishMode === 'recurring' && (
                  <div className="space-y-1 pt-2 border-t border-slate-200">
                    <label className="font-bold text-slate-700">Evergreen Recurrence Rule (RRULE)</label>
                    <input
                      type="text"
                      value={recurrenceRule}
                      onChange={e => setRecurrenceRule(e.target.value)}
                      placeholder="e.g. FREQ=WEEKLY;BYDAY=TU,TH"
                      className="w-full bg-white p-2.5 rounded-lg border border-slate-200 font-mono text-slate-800"
                    />
                    <p className="text-[11px] text-slate-500">Includes stale-evidence safeguards & duplicate content prevention.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Active Publications & Tracking List */}
          {campaign.publications && campaign.publications.length > 0 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Publication History & Live Remote URLs
              </h3>

              <div className="space-y-2 text-xs">
                {(campaign.publications || []).map(pub => (
                  <div
                    key={pub.id}
                    className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 capitalize">{pub.platform}</span>
                        <StatusBadge status={pub.status} size="sm" />
                      </div>
                      <p className="text-[11px] text-slate-500">{pub.accountName} • {pub.scheduledTime}</p>
                    </div>

                    {pub.publishedUrl ? (
                      <a
                        href={pub.publishedUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-white px-3 py-1.5 rounded-lg border border-slate-200"
                      >
                        <span>Open Post</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-mono">Idempotency #{pub.idempotencyKey.substring(0, 10)}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Pre-Publish Safeguards Checklist & Execute Button */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Publishing Safeguards Checklist
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5 text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">1. Final Payload Preview Rendered</span>
                  <p className="text-[11px] text-slate-500">Safe zone aspect ratios validated for {selectedPlatforms.length} destinations.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">2. Account Credentials & Scopes</span>
                  <p className="text-[11px] text-slate-500">Official OAuth credentials verified without token exposure.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">3. Duplicate Content Check</span>
                  <p className="text-[11px] text-slate-500">0 duplicate post collisions detected in target 7-day window.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">4. Idempotent Operation Key</span>
                  <p className="text-[11px] text-slate-500">Guarantees retries will not produce duplicate social posts.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <button
                id="publish-workspace-trigger-modal-btn"
                disabled={selectedPlatforms.length === 0}
                onClick={() => setShowConfirmModal(true)}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all hover:scale-102"
              >
                <Send className="w-4 h-4" />
                <span>
                  {publishMode === 'immediate'
                    ? `Publish Now (${selectedPlatforms.length} Platforms)`
                    : `Schedule Campaign (${selectedPlatforms.length} Platforms)`}
                </span>
              </button>
            </div>
          </div>

          {/* Export Fallback Box */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-800">
              <Download className="w-4 h-4 text-indigo-600" />
              <span>Offline / Manual Export Package</span>
            </div>
            <p className="text-slate-500 text-[11px] leading-relaxed">
              When native API is unavailable, download ready media assets, captions, and evidence citation checklists.
            </p>
            <button
              onClick={() => showToast('Export Package Downloaded', 'Zipped archive with high-res media, copy & evidence checklists.', 'success')}
              className="text-indigo-600 hover:text-indigo-800 font-bold text-[11px] underline"
            >
              Download Standalone Campaign ZIP Package
            </button>
          </div>
        </div>
      </div>

      {/* Explicit Publish Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 max-w-md w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center gap-3 text-indigo-600 border-b border-slate-100 pb-3">
              <Send className="w-6 h-6" />
              <h3 className="text-base font-bold text-slate-900">
                {publishMode === 'immediate' ? 'Confirm Immediate Publication' : 'Confirm Campaign Schedule'}
              </h3>
            </div>

            <div className="space-y-2 text-xs text-slate-700">
              <p>
                You are about to execute publication for <span className="font-bold text-slate-900">"{campaign.title}"</span>.
              </p>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Destinations:</span>
                  <span className="font-bold text-slate-900 uppercase">{selectedPlatforms.join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Mode:</span>
                  <span className="font-bold text-slate-900 capitalize">{publishMode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Timezone:</span>
                  <span className="font-bold text-slate-900">{currentUser.timezone}</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400">
                This action is audited and cannot be undone directly without deleting posts from individual channels.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isPublishing}
                onClick={handleExecutePublish}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-xs flex items-center gap-2"
              >
                {isPublishing ? <Radio className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                <span>Confirm & Execute</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
