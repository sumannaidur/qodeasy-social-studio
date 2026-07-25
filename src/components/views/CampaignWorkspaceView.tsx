import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../common/StatusBadge';
import { ProgressBar } from '../common/ProgressBar';
import { CanvasEditor } from '../workspace/CanvasEditor';
import { EvidencePanelView } from '../workspace/EvidencePanelView';
import { VariantComparisonView } from '../workspace/VariantComparisonView';
import { CostLedgerView } from '../workspace/CostLedgerView';
import { PublishWorkspaceView } from '../workspace/PublishWorkspaceView';
import { ActivityCommentsView } from '../workspace/ActivityCommentsView';
import {
  ArrowLeft,
  Layout,
  Image as ImageIcon,
  Video,
  FileText,
  ShieldCheck,
  DollarSign,
  Send,
  MessageSquare,
  Edit3,
  Sparkles,
  ChevronRight,
  Play,
  Pause,
  Maximize2,
  Volume2,
  VolumeX,
  Layers,
  Copy,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Radio
} from 'lucide-react';

export const CampaignWorkspaceView: React.FC = () => {
  const {
    selectedCampaignId,
    campaigns,
    activeCampaignTab,
    setActiveCampaignTab,
    setCurrentRoute,
    updateCampaign,
    showToast
  } = useApp();

  const campaign = campaigns.find(c => c.id === selectedCampaignId) || campaigns[0];

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [isMutedVideo, setIsMutedVideo] = useState(false);
  const [videoAspect, setVideoAspect] = useState<'9:16' | '1:1' | '16:9'>('9:16');

  if (!campaign) {
    return (
      <div className="p-12 text-center text-slate-500">
        Campaign not found.{' '}
        <button onClick={() => setCurrentRoute('campaigns')} className="text-indigo-600 underline font-bold">
          Back to campaigns
        </button>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Layout className="w-4 h-4" /> },
    { id: 'assets', label: 'Master Assets', icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'editor', label: 'Canvas Editor', icon: <Edit3 className="w-4 h-4" /> },
    { id: 'variants', label: 'Platform Variants', icon: <Layers className="w-4 h-4" /> },
    { id: 'evidence', label: 'Evidence Panel', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'cost', label: 'Costs Ledger', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'publish', label: 'Publish & Schedule', icon: <Send className="w-4 h-4" /> },
    { id: 'activity', label: 'Activity & Comments', icon: <MessageSquare className="w-4 h-4" /> }
  ];

  return (
    <div id="view-campaign-workspace" className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 max-w-7xl mx-auto">
      {/* Top Header & Context Breadcrumb */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="space-y-1">
          <button
            onClick={() => setCurrentRoute('campaigns')}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Campaigns</span>
          </button>

          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{campaign.title}</h1>
            <StatusBadge status={campaign.status} size="md" />
            <span className="text-xs font-mono font-semibold text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded border border-slate-200">
              v{campaign.versionNumber}.0
            </span>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveCampaignTab('publish')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs flex items-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>Publish / Schedule</span>
          </button>
        </div>
      </div>

      {/* Campaign Workspace Nav Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-200 pb-1 scrollbar-none">
        {tabs.map(tab => {
          const isActive = activeCampaignTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveCampaignTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeCampaignTab === 'overview' && (
        <div className="space-y-6">
          <ProgressBar
            currentStage={campaign.currentStage}
            progressPercent={campaign.stageProgressPercent}
            stageMessage={campaign.stageMessage}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Columns: Brief & Assets Summary */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Original Brief & Prompt
                </h3>
                <p className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium leading-relaxed">
                  "{campaign.originalPrompt}"
                </p>

                {campaign.brief && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                      <span className="font-bold text-slate-500 uppercase text-[10px] block">Objective</span>
                      <span className="font-semibold text-slate-800">{campaign.brief.objective}</span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                      <span className="font-bold text-slate-500 uppercase text-[10px]">Target Audience</span>
                      <span className="font-semibold text-slate-800 block">{campaign.brief.targetAudience}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Master Copy Summary Card */}
              {campaign.assets?.masterCopy && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Master Narrative Copy
                  </h3>
                  <div className="space-y-3 text-xs">
                    <div className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100">
                      <span className="text-[10px] font-bold text-indigo-700 uppercase block">Hook</span>
                      <p className="font-semibold text-indigo-950 mt-0.5">{campaign.assets.masterCopy.hook}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                      <span className="text-[10px] font-bold text-slate-500 uppercase block">Body Narrative</span>
                      <p className="text-slate-800 leading-relaxed mt-0.5">{campaign.assets.masterCopy.body}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Key Stats & Quality Gates */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Quality Gates & Validation Results
                </h3>

                <div className="space-y-2 text-xs">
                  {campaign.qualityFindings?.map(qf => (
                    <div key={qf.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800">{qf.category}</span>
                        <StatusBadge status={qf.severity === 'info' ? 'passed' : qf.severity} size="sm" />
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug">{qf.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MASTER ASSETS */}
      {activeCampaignTab === 'assets' && campaign.assets && (
        <div className="space-y-8">
          {/* Carousel Viewer Section */}
          {campaign.assets.carousel && campaign.assets.carousel.length > 0 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-indigo-600" />
                  <h2 className="text-base font-bold text-slate-900">Multi-Slide PDF Document Carousel</h2>
                </div>
                <button
                  onClick={() => setActiveCampaignTab('editor')}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Open Visual Editor</span>
                </button>
              </div>

              {/* Active Carousel Slide Card */}
              <div className="max-w-md mx-auto aspect-[4/5] bg-gradient-to-b from-indigo-900 to-indigo-950 rounded-2xl p-8 text-white flex flex-col justify-between shadow-xl my-4 border border-indigo-700">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="px-2 py-0.5 rounded bg-white/10 uppercase tracking-widest text-[10px]">
                    Qodeasy Studio
                  </span>
                  <span>
                    Slide {activeSlideIdx + 1} / {campaign.assets?.carousel?.length || 0}
                  </span>
                </div>

                <div className="space-y-3 my-auto">
                  <h3 className="text-2xl font-extrabold leading-tight">
                    {campaign.assets?.carousel?.[activeSlideIdx]?.headline}
                  </h3>
                  <p className="text-sm opacity-90 leading-relaxed">
                    {campaign.assets?.carousel?.[activeSlideIdx]?.body}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] opacity-70">
                  <span>qodeasy.com/architecture</span>
                  <span>Verified Claim #101</span>
                </div>
              </div>

              {/* Carousel Slide Thumbnails Navigation */}
              <div className="flex items-center justify-center gap-2 pt-2">
                {(campaign.assets?.carousel || []).map((sl, idx) => (
                  <button
                    key={sl.id}
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      idx === activeSlideIdx
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Slide {idx + 1}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Animated Video Asset Player */}
          {campaign.assets.video && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Video className="w-5 h-5 text-indigo-600" />
                  <h2 className="text-base font-bold text-slate-900">
                    Animated Short Video (30-60s 1080p MP4)
                  </h2>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-500 font-bold uppercase text-[10px]">Aspect Ratio:</span>
                  <select
                    value={videoAspect}
                    onChange={e => setVideoAspect(e.target.value as any)}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-800 outline-none"
                  >
                    <option value="9:16">9:16 Vertical Reel</option>
                    <option value="1:1">1:1 Square</option>
                    <option value="16:9">16:9 Widescreen</option>
                  </select>
                </div>
              </div>

              {/* Video Mock Player Container */}
              <div className="max-w-sm mx-auto aspect-[9/16] bg-slate-950 rounded-2xl overflow-hidden relative shadow-2xl flex flex-col justify-between p-6 text-white border border-slate-800">
                {/* Background Image / Render */}
                <img
                  src={campaign.assets.video.scenes[0]?.backgroundMediaUrl}
                  alt="Video background"
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                />

                <div className="relative z-10 flex items-center justify-between text-xs font-bold">
                  <span className="px-2 py-0.5 rounded bg-black/50 backdrop-blur-xs text-[10px] uppercase">
                    1080p 30 FPS
                  </span>
                  <span className="px-2 py-0.5 rounded bg-black/50 backdrop-blur-xs text-[10px]">
                    {campaign.assets.video.totalDurationSec}s
                  </span>
                </div>

                {/* Subtitle / Caption Overlay */}
                <div className="relative z-10 space-y-2 text-center bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10 my-auto">
                  <h4 className="font-extrabold text-lg text-white">
                    {campaign.assets.video.scenes[0]?.headline}
                  </h4>
                  <p className="text-xs text-amber-300 font-mono font-medium">
                    "{campaign.assets.video.scenes[0]?.captionText}"
                  </p>
                </div>

                {/* Video Controls Bar */}
                <div className="relative z-10 flex items-center justify-between bg-black/60 backdrop-blur-md p-2.5 rounded-xl border border-white/10">
                  <button
                    onClick={() => setIsPlayingVideo(!isPlayingVideo)}
                    className="p-1.5 bg-white text-slate-900 rounded-lg hover:bg-slate-200 transition-colors"
                  >
                    {isPlayingVideo ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>

                  <div className="flex-1 mx-3 h-1 bg-white/30 rounded-full overflow-hidden">
                    <div className={`h-full bg-indigo-500 ${isPlayingVideo ? 'w-2/3 animate-pulse' : 'w-1/3'}`} />
                  </div>

                  <button
                    onClick={() => setIsMutedVideo(!isMutedVideo)}
                    className="p-1.5 text-white/80 hover:text-white"
                  >
                    {isMutedVideo ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: STRUCTURED CANVAS EDITOR */}
      {activeCampaignTab === 'editor' && campaign.assets?.carousel && (
        <CanvasEditor
          slides={campaign.assets.carousel}
          onSaveSlides={updatedSlides => {
            if (campaign.assets) {
              updateCampaign({
                ...campaign,
                assets: {
                  ...campaign.assets,
                  carousel: updatedSlides
                }
              });
            }
          }}
        />
      )}

      {/* TAB 4: PLATFORM VARIANTS */}
      {activeCampaignTab === 'variants' && campaign.assets && (
        <VariantComparisonView assets={campaign.assets} />
      )}

      {/* TAB 5: EVIDENCE PANEL */}
      {activeCampaignTab === 'evidence' && campaign.claims && (
        <EvidencePanelView claims={campaign.claims} campaignId={campaign.id} />
      )}

      {/* TAB 6: COST LEDGER */}
      {activeCampaignTab === 'cost' && campaign.costEntries && (
        <CostLedgerView
          costEntries={campaign.costEntries}
          totalCostUsd={campaign.totalCostUsd}
          costBudgetUsd={campaign.costBudgetUsd}
        />
      )}

      {/* TAB 7: PUBLISH WORKSPACE */}
      {activeCampaignTab === 'publish' && (
        <PublishWorkspaceView campaign={campaign} />
      )}

      {/* TAB 8: ACTIVITY & COMMENTS */}
      {activeCampaignTab === 'activity' && (
        <ActivityCommentsView
          comments={campaign.comments || []}
          campaignId={campaign.id}
        />
      )}
    </div>
  );
};
