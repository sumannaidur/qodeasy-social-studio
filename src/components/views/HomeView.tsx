import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../common/StatusBadge';
import {
  Sparkles,
  Plus,
  Mic,
  ArrowRight,
  Layers,
  Calendar as CalendarIcon,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Clock,
  ExternalLink,
  ChevronRight,
  Send
} from 'lucide-react';

export const HomeView: React.FC = () => {
  const {
    currentUser,
    setCurrentRoute,
    setSelectedCampaignId,
    campaigns,
    brandKits,
    connectedAccounts,
    showToast
  } = useApp();

  const [promptText, setPromptText] = useState('');
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);

  const activeDrafts = campaigns.filter(c => ['draft', 'clarifying', 'brief_ready'].includes(c.status));
  const reviewReadyCampaigns = campaigns.filter(c => ['review', 'ready_to_publish'].includes(c.status));

  const handleStartCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptText.trim()) {
      showToast('Enter a Prompt', 'Please state your campaign idea or record speech.', 'warning');
      return;
    }
    // Store prompt in session for CampaignCreateView
    sessionStorage.setItem('qodeasy_intake_prompt', promptText);
    setCurrentRoute('campaign-new');
  };

  const handleVoiceSimulate = () => {
    if (!isRecordingVoice) {
      setIsRecordingVoice(true);
      showToast('Listening...', 'Simulating voice dictation transcript.', 'info');
      setTimeout(() => {
        setPromptText('Launch campaign for Qodeasy Enterprise AI Security whitepaper across LinkedIn, Instagram, and Teams with carousel and short video.');
        setIsRecordingVoice(false);
        showToast('Speech Transcribed', 'Transcribed audio into text composer.', 'success');
      }, 2500);
    } else {
      setIsRecordingVoice(false);
    }
  };

  return (
    <div id="view-home-dashboard" className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 max-w-7xl mx-auto">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-indigo-900 via-indigo-800 to-indigo-950 p-4 sm:p-6 rounded-2xl text-white shadow-lg border border-indigo-700/50">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 text-xs font-bold uppercase tracking-wider border border-indigo-400/30">
              Qodeasy Social Studio
            </span>
            <span className="text-xs text-indigo-300">Milestone One Release</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Welcome back, {currentUser.name}</h1>
          <p className="text-xs text-indigo-200 max-w-2xl leading-relaxed">
            Autonomous multi-format campaign generation with source-backed evidence, executable brand rules, and native publishing.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="home-quick-new-btn"
            onClick={() => setCurrentRoute('campaign-new')}
            className="flex items-center gap-2 bg-white text-indigo-900 hover:bg-indigo-50 font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all hover:scale-102"
          >
            <Plus className="w-4 h-4 text-indigo-600" />
            <span>Create Campaign</span>
          </button>
        </div>
      </div>

      {/* Main Command Layer - Quick Intake Box */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Start a New Campaign</h2>
              <p className="text-xs text-slate-500">Enter a brief description or use voice intake. The Planning Agent will handle research and formatting.</p>
            </div>
          </div>
          <span className="text-[11px] font-medium text-slate-400">Max 3 clarification questions</span>
        </div>

        <form onSubmit={handleStartCampaign} className="space-y-3">
          <div className="relative">
            <textarea
              id="home-prompt-composer"
              rows={3}
              value={promptText}
              onChange={e => setPromptText(e.target.value)}
              placeholder="e.g. Create a campaign announcing our new SOC2 Type II compliance renewal for LinkedIn, Instagram, and Teams. Citing internal whitepaper specs with carousels and short videos."
              className="w-full rounded-xl border border-slate-200 p-4 text-sm text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all shadow-inner resize-none pr-24"
            />
            
            <div className="absolute right-3 bottom-3 flex items-center gap-2">
              <button
                type="button"
                id="home-voice-intake-btn"
                onClick={handleVoiceSimulate}
                className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  isRecordingVoice
                    ? 'bg-rose-600 text-white animate-pulse'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
                title="Voice Recording Intake"
              >
                <Mic className="w-4 h-4" />
                <span className="hidden sm:inline">{isRecordingVoice ? 'Recording...' : 'Voice'}</span>
              </button>

              <button
                type="submit"
                id="home-submit-prompt-btn"
                className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-lg font-bold text-xs flex items-center justify-center transition-colors shadow-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-500">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-slate-700">Quick Prompts:</span>
              <button
                type="button"
                onClick={() => setPromptText('Q3 Product Update introducing Autonomous AI Campaign Orchestration with PDF carousel for LinkedIn')}
                className="hover:text-indigo-600 underline decoration-indigo-200"
              >
                Product Update Carousel
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => setPromptText('Enterprise Security Announcement highlighting SOC2 Type II cert for LinkedIn & Teams')}
                className="hover:text-indigo-600 underline decoration-indigo-200"
              >
                Security Announcement
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Grounded by Qodeasy Brand Kit & Internal RAG Knowledge</span>
            </div>
          </div>
        </form>
      </div>

      {/* Role-Specific Dashboard Modules Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Module 1: Campaigns Needing Attention / Review Ready */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-600" />
              <h3 className="text-base font-bold text-slate-900">Campaigns Ready for Review</h3>
            </div>
            <button
              onClick={() => setCurrentRoute('campaigns')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {(campaigns || []).map(cmp => (
              <div
                key={cmp.id}
                onClick={() => {
                  setSelectedCampaignId(cmp.id);
                  setCurrentRoute('campaign-detail');
                }}
                className="p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-slate-50/80 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {cmp.title}
                    </h4>
                    <StatusBadge status={cmp.status} size="sm" />
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-1">{cmp.originalPrompt}</p>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 pt-1">
                    <span>Brand: {cmp.brandKitName}</span>
                    <span>•</span>
                    <span>Platforms: {(cmp.selectedPlatforms || []).join(', ')}</span>
                    <span>•</span>
                    <span>Cost: ${(cmp.totalCostUsd || 0).toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button className="text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
                    <span>Open Workspace</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Module 2: System Health & Governance Column */}
        <div className="space-y-6">
          {/* Brand Kit & Governance Status */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-slate-900">Brand Kit Governance</h3>
              </div>
              <button
                onClick={() => setCurrentRoute('brand-kits')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              >
                Manage
              </button>
            </div>

            <div className="space-y-3">
              {(brandKits || []).map(kit => (
                <div key={kit.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-800">{kit.name}</span>
                    <p className="text-[11px] text-slate-500">{kit.version}</p>
                  </div>
                  <StatusBadge status={kit.status} size="sm" />
                </div>
              ))}
            </div>
          </div>

          {/* Social Accounts Status */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-sky-600" />
                <h3 className="text-base font-bold text-slate-900">Connected Accounts</h3>
              </div>
              <button
                onClick={() => setCurrentRoute('accounts')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              >
                Accounts Hub
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {(connectedAccounts || []).slice(0, 4).map(acc => (
                <div key={acc.id} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200/80 flex flex-col justify-between">
                  <span className="font-bold text-slate-800 capitalize">{acc.platform}</span>
                  <span className="text-[10px] text-slate-500 truncate">{acc.accountName}</span>
                  <div className="mt-2">
                    <StatusBadge status={acc.healthStatus} size="sm" showIcon={false} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
