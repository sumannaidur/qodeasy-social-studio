import React, { useState } from 'react';
import { MasterCampaignAssets, PlatformCode, PlatformCopyVariant } from '../../types';
import {
  Share2,
  CheckCircle2,
  AlertTriangle,
  Copy,
  ExternalLink,
  Layers,
  Sparkles,
  Maximize2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface VariantComparisonViewProps {
  assets: MasterCampaignAssets;
}

export const VariantComparisonView: React.FC<VariantComparisonViewProps> = ({ assets }) => {
  const { showToast } = useApp();
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformCode>('linkedin');

  const activeVariant = assets.platformVariants.find(v => v.platform === selectedPlatform) || assets.platformVariants[0];

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast('Copied to Clipboard', `${label} copied.`, 'info');
  };

  return (
    <div id="variant-comparison-view" className="space-y-6">
      {/* Header Info */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">Platform-Specific Variants & Adaptation</h2>
          <p className="text-xs text-slate-500">
            Platform copy, aspect ratios, character constraints, and hashtag rules derived from master campaign assets.
          </p>
        </div>

        {/* Platform Tabs Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto bg-slate-100 p-1.5 rounded-xl border border-slate-200">
          {(assets?.platformVariants || []).map(v => (
            <button
              key={v.platform}
              onClick={() => setSelectedPlatform(v.platform)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all whitespace-nowrap ${
                selectedPlatform === v.platform
                  ? 'bg-white text-indigo-700 shadow-xs border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {v.platform}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Grid: Master vs Active Variant */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Master Source Reference Column */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Master Campaign Source Narrative
            </span>
            <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded border border-indigo-200">
              Canonical Baseline
            </span>
          </div>

          <div className="space-y-4 text-xs">
            <div className="space-y-1">
              <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Master Hook</span>
              <p className="p-3 bg-slate-50 rounded-xl border border-slate-200 font-semibold text-slate-800">
                {assets.masterCopy.hook}
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Master Narrative Body</span>
              <p className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-700 leading-relaxed">
                {assets.masterCopy.body}
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Master Call To Action</span>
              <p className="p-3 bg-slate-50 rounded-xl border border-slate-200 font-semibold text-indigo-900">
                {assets.masterCopy.cta}
              </p>
            </div>
          </div>
        </div>

        {/* Selected Platform Variant Column */}
        {activeVariant && (
          <div className="bg-white p-6 rounded-2xl border border-indigo-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-indigo-900 text-sm uppercase tracking-wider">
                  {activeVariant.platform} Adaptation
                </span>
                <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold border border-emerald-200">
                  Validated
                </span>
              </div>

              <button
                onClick={() => handleCopyText(activeVariant.postBody, `${activeVariant.platform} post copy`)}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-indigo-50 px-2.5 py-1 rounded-lg"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Text</span>
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {activeVariant.postTitle && (
                <div className="space-y-1">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Post Title</span>
                  <h4 className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 font-bold text-slate-900">
                    {activeVariant.postTitle}
                  </h4>
                </div>
              )}

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                  <span className="text-slate-500">Adapted Platform Copy</span>
                  <span className={activeVariant.characterCount > activeVariant.characterLimit ? 'text-rose-600 font-extrabold' : 'text-slate-400'}>
                    {activeVariant.characterCount} / {activeVariant.characterLimit} chars
                  </span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-slate-800 whitespace-pre-wrap leading-relaxed">
                  {activeVariant.postBody}
                </div>
              </div>

              {(activeVariant?.hashtags || []).length > 0 && (
                <div className="space-y-1">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Hashtags</span>
                  <div className="flex flex-wrap gap-1.5">
                    {(activeVariant?.hashtags || []).map(h => (
                      <span key={h} className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded font-semibold text-[11px] border border-indigo-200">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-3 bg-slate-100/70 rounded-xl border border-slate-200 text-[11px] space-y-1 text-slate-600">
                <div className="flex justify-between">
                  <span>Source Citation Placement:</span>
                  <span className="font-semibold text-slate-800">{activeVariant.sourcePlacement}</span>
                </div>
                <div className="flex justify-between">
                  <span>Layout Format Note:</span>
                  <span className="font-semibold text-slate-800">{activeVariant.formatNote}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
