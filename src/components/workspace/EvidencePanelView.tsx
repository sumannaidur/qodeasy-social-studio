import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FactualClaim } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import {
  FileText,
  ShieldCheck,
  AlertTriangle,
  ExternalLink,
  Lock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ShieldAlert,
  Send
} from 'lucide-react';

interface EvidencePanelViewProps {
  claims: FactualClaim[];
  campaignId: string;
}

export const EvidencePanelView: React.FC<EvidencePanelViewProps> = ({ claims, campaignId }) => {
  const { acceptClaimOverride, currentUser, showToast } = useApp();

  const [selectedClaimId, setSelectedClaimId] = useState<string>(claims[0]?.id || '');
  const [overrideModalClaim, setOverrideModalClaim] = useState<FactualClaim | null>(null);
  const [overrideReason, setOverrideReason] = useState('');

  const selectedClaim = claims.find(c => c.id === selectedClaimId) || claims[0];

  const handleConfirmOverride = (e: React.FormEvent) => {
    e.preventDefault();
    if (!overrideModalClaim) return;
    if (!overrideReason.trim()) {
      showToast('Reason Required', 'Please explain why this non-critical warning is acceptable.', 'warning');
      return;
    }

    acceptClaimOverride(campaignId, overrideModalClaim.id, overrideReason);
    setOverrideModalClaim(null);
    setOverrideReason('');
  };

  return (
    <div id="evidence-panel-workspace" className="space-y-6">
      {/* Evidence Top Summary Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">100% Traceable Evidence & Claim Links</h2>
          </div>
          <p className="text-xs text-slate-500">
            Every factual statement used in generated copy or visuals is linked directly to approved internal documents or verified external research.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-xs">
          <span className="font-semibold text-slate-700">Precedence Order:</span>
          <span className="text-indigo-600 font-bold">1. Brand Kit → 2. Admin Internal → 3. External Web</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Claims List Column */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Verified Claims ({(claims || []).length})
          </h3>

          <div className="space-y-2">
            {(claims || []).map(c => {
              const isSelected = c.id === selectedClaimId;
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedClaimId(c.id)}
                  className={`p-4 rounded-xl border text-xs cursor-pointer transition-all space-y-2 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/50 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <StatusBadge status={c.validationStatus} size="sm" />
                    <span className="font-mono text-[10px] text-slate-400">
                      Confidence {(c.confidenceScore * 100).toFixed(0)}%
                    </span>
                  </div>

                  <p className="font-bold text-slate-800 line-clamp-2">{c.claimText}</p>

                  <div className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1 border-t border-slate-100">
                    <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{c.location.sourceName}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Claim Detail & Passage Viewer */}
        <div className="lg:col-span-2 space-y-6">
          {selectedClaim ? (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
              {/* Claim Title & Status */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                    Statement Used in {selectedClaim.affectedAssetRef}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900 mt-1">{selectedClaim.claimText}</h3>
                </div>

                <StatusBadge status={selectedClaim.validationStatus} size="lg" />
              </div>

              {/* Source Passage Highlight Box */}
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-indigo-600" />
                    <span className="font-bold text-slate-800">{selectedClaim.location.sourceName}</span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-600">{selectedClaim.location.pageOrSection}</span>
                </div>

                <blockquote className="p-3.5 bg-white rounded-lg border-l-4 border-indigo-600 text-xs text-slate-800 font-mono leading-relaxed shadow-2xs">
                  "{selectedClaim.evidencePassage}"
                </blockquote>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <span>Category: {selectedClaim.sourceCategory.replace(/_/g, ' ').toUpperCase()}</span>
                  <span>Retrieved: {selectedClaim.retrievedAt}</span>
                </div>
              </div>

              {/* Validator Notes & Actions */}
              <div className="p-4 bg-indigo-50/40 rounded-xl border border-indigo-100 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-indigo-900">
                  <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  <span>Validator Evaluation Notes</span>
                </div>
                <p className="text-slate-700 leading-relaxed">{selectedClaim.validatorNotes}</p>
              </div>

              {/* Override History if any */}
              {selectedClaim.overrideHistory && selectedClaim.overrideHistory.length > 0 && (
                <div className="p-4 bg-purple-50/60 rounded-xl border border-purple-200 space-y-2 text-xs">
                  <span className="font-bold text-purple-900 uppercase tracking-wider text-[10px]">
                    Recorded Override Audit Log
                  </span>
                  {selectedClaim.overrideHistory.map((ov, idx) => (
                    <div key={idx} className="text-purple-950 font-medium">
                      Accepted by <span className="font-bold">{ov.user}</span> on {ov.date}: "{ov.reason}"
                    </div>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-xs text-slate-400">
                  {selectedClaim.validationStatus === 'passed'
                    ? '100% verified against internal source precedence.'
                    : 'Requires review or override before final publishing.'}
                </span>

                {selectedClaim.validationStatus === 'warning' && (
                  <button
                    onClick={() => setOverrideModalClaim(selectedClaim)}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs flex items-center gap-2 transition-colors"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>Override Warning</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-400 space-y-2">
              <FileText className="w-8 h-8 mx-auto text-slate-300" />
              <p>Select a factual claim from the list to inspect source passages and evidence locations.</p>
            </div>
          )}
        </div>
      </div>

      {/* Override Request Modal */}
      {overrideModalClaim && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmOverride}
            className="bg-white rounded-2xl border border-slate-200 p-6 max-w-lg w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center gap-3 text-purple-700 border-b border-slate-100 pb-3">
              <ShieldAlert className="w-6 h-6" />
              <h3 className="text-base font-bold text-slate-900">Record Non-Critical Claim Override</h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              You are overriding a non-critical warning for claim: <br />
              <span className="font-bold text-slate-900">"{overrideModalClaim.claimText}"</span>
            </p>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Audited Reason for Acceptance
              </label>
              <textarea
                rows={3}
                value={overrideReason}
                onChange={e => setOverrideReason(e.target.value)}
                placeholder="State why this source freshness or external research is acceptable for publication..."
                className="w-full border border-slate-200 rounded-xl p-3 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setOverrideModalClaim(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-xs"
              >
                Confirm & Record Override
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
