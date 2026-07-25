import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  PlatformCode,
  AssetType,
  ClarificationQuestion,
  CampaignBrief,
  Campaign
} from '../../types';
import {
  Sparkles,
  Mic,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  FileText,
  ShieldCheck,
  DollarSign,
  Clock,
  Layers,
  HelpCircle,
  Loader2,
  Share2
} from 'lucide-react';

export const CampaignCreateView: React.FC = () => {
  const {
    brandKits,
    knowledgeSources,
    addCampaign,
    setSelectedCampaignId,
    setCurrentRoute,
    showToast
  } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);

  // Step 1 Form
  const [prompt, setPrompt] = useState(() => {
    return sessionStorage.getItem('qodeasy_intake_prompt') || '';
  });
  const [isRecording, setIsRecording] = useState(false);
  const [selectedBrandKitId, setSelectedBrandKitId] = useState('bk_qodeasy_default');
  const [selectedPlatforms, setSelectedPlatforms] = useState<PlatformCode[]>(['linkedin', 'instagram', 'x', 'teams']);
  const [requestedFormats, setRequestedFormats] = useState<AssetType[]>(['carousel', 'image', 'video', 'copy']);
  const [selectedKnowledgeIds, setSelectedKnowledgeIds] = useState<string[]>(['ks_doc_01', 'ks_doc_02']);

  // Step 2 Clarification Questions
  const [clarifications, setClarifications] = useState<ClarificationQuestion[]>([]);

  // Step 3 Structured Brief
  const [brief, setBrief] = useState<CampaignBrief>({
    objective: 'Drive enterprise IT and brand leadership engagement.',
    targetAudience: 'Enterprise CTOs, VPs of Marketing, Brand Officers',
    tone: 'Confident, authoritative, data-backed, executive',
    narrativeStructure: 'Hook -> Workflow Problem -> Governed Solution -> Verified Evidence -> CTA',
    slideSceneCount: 5,
    researchMode: 'internal_first',
    freshnessWindowDays: 30,
    callToAction: 'Learn more at qodeasy.com',
    estimatedCostUsd: 1.85,
    estimatedTimeMin: 3,
    constraints: ['Strict Brand Kit enforcement', 'Require 100% evidence citation for claims']
  });

  useEffect(() => {
    // Clear session storage item after initial pick up
    sessionStorage.removeItem('qodeasy_intake_prompt');
  }, []);

  const handleVoiceToggle = () => {
    if (!isRecording) {
      setIsRecording(true);
      showToast('Recording Voice Intake...', 'Speak your campaign goals clearly.', 'info');
      setTimeout(() => {
        setPrompt('Create an enterprise launch campaign for Qodeasy Autonomous AI Architecture whitepaper. Target LinkedIn, Instagram, X, and Teams with PDF carousels, static graphics, and a 30s animated short video.');
        setIsRecording(false);
        showToast('Voice Transcribed', 'Transcription updated in prompt box.', 'success');
      }, 2500);
    } else {
      setIsRecording(false);
    }
  };

  const handlePlatformToggle = (plat: PlatformCode) => {
    setSelectedPlatforms(prev =>
      prev.includes(plat) ? prev.filter(p => p !== plat) : [...prev, plat]
    );
  };

  const handleFormatToggle = (fmt: AssetType) => {
    setRequestedFormats(prev =>
      prev.includes(fmt) ? prev.filter(f => f !== fmt) : [...prev, fmt]
    );
  };

  const handleKnowledgeToggle = (id: string) => {
    setSelectedKnowledgeIds(prev =>
      prev.includes(id) ? prev.filter(k => k !== id) : [...prev, id]
    );
  };

  // Step 1 Submit -> Call AI / Clarification Server API
  const handleIntakeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      showToast('Prompt Required', 'Please provide a campaign request or recording.', 'warning');
      return;
    }
    if (selectedPlatforms.length === 0) {
      showToast('Select Destination', 'Please select at least one target platform.', 'warning');
      return;
    }

    setLoading(true);
    const activeKit = brandKits.find(b => b.id === selectedBrandKitId);

    try {
      const res = await fetch('/api/campaigns/clarify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          brandKitName: activeKit?.name,
          selectedPlatforms,
          sources: selectedKnowledgeIds
        })
      });

      const data = await res.json();
      if (data.questions && data.questions.length > 0) {
        setClarifications(data.questions);
        setStep(2); // move to clarification step
      } else {
        setStep(3); // move directly to brief
      }
    } catch (err) {
      console.error(err);
      // Fallback
      setClarifications([
        {
          id: 'q1',
          question: 'What is the primary call to action or conversion goal?',
          contextReason: 'Determines button label and headline urgency.',
          options: ['Whitepaper Download', 'Request Demo', 'Event Registration'],
          suggestedAnswer: 'Whitepaper Download'
        },
        {
          id: 'q2',
          question: 'Which target audience reading level is preferred?',
          contextReason: 'Adapts vocabulary and slide body length.',
          options: ['Executive / C-Suite', 'Engineering Practitioner', 'General Business'],
          suggestedAnswer: 'Executive / C-Suite'
        }
      ]);
      setStep(2);
    } finally {
      setLoading(false);
    }
  };

  // Step 2 Submit Clarification -> Generate Brief
  const handleClarificationSubmit = () => {
    setStep(3);
  };

  // Step 3 Final Brief Confirmation -> Create Campaign & Queue
  const handleFinalConfirmAndGenerate = () => {
    setLoading(true);
    const selectedKit = brandKits.find(b => b.id === selectedBrandKitId) || brandKits[0];

    const newCampaignId = 'cmp_' + Date.now();
    const newCampaign: Campaign = {
      id: newCampaignId,
      title: prompt.substring(0, 50) + (prompt.length > 50 ? '...' : ''),
      originalPrompt: prompt,
      brandKitId: selectedKit.id,
      brandKitName: selectedKit.name,
      selectedPlatforms,
      requestedFormats,
      knowledgeSourceIds: selectedKnowledgeIds,
      status: 'ready_to_publish',
      currentStage: 'ready',
      stageProgressPercent: 100,
      stageMessage: 'Generation complete! Review master assets and platform variants.',
      creatorName: 'Suman Naidu',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC',
      updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC',
      versionNumber: 1,
      totalCostUsd: brief.estimatedCostUsd,
      costBudgetUsd: 10.00,
      brief,
      assets: {
        masterCopy: {
          hook: `Discover how ${prompt.substring(0, 40)} transforms enterprise social execution.`,
          body: 'Qodeasy Social Studio turns raw topic briefs into verified, multi-format campaigns with machine-validated brand governance.',
          cta: brief.callToAction
        },
        carousel: [
          {
            id: 'sl_new_1',
            slideNumber: 1,
            headline: prompt.substring(0, 40),
            body: brief.objective,
            visualPrompt: 'Minimalist brand cover slide with dark indigo accents',
            backgroundColor: '#283593',
            elements: [
              { id: 'el_n1', type: 'text', content: prompt.substring(0, 40), x: 10, y: 30, width: 80, height: 20, fontSize: 24, fontWeight: '700', color: '#FFFFFF', zIndex: 2 }
            ]
          },
          {
            id: 'sl_new_2',
            slideNumber: 2,
            headline: 'Target Audience & Vision',
            body: brief.targetAudience,
            visualPrompt: 'Structured diagram showing audience personas and key value propositions',
            backgroundColor: '#3F51B5',
            elements: [
              { id: 'el_n2', type: 'text', content: 'Target Audience & Vision', x: 10, y: 30, width: 80, height: 20, fontSize: 22, fontWeight: '700', color: '#FFFFFF', zIndex: 2 }
            ]
          }
        ],
        platformVariants: selectedPlatforms.map(p => ({
          platform: p,
          postTitle: `Campaign Announcement (${p.toUpperCase()})`,
          postBody: `${prompt}\n\nGenerated for ${p.toUpperCase()} following Qodeasy Brand Kit rules.\n\n🔗 ${brief.callToAction}`,
          hashtags: ['#Qodeasy', '#EnterpriseAI', '#MarketingOps'],
          characterCount: 220,
          characterLimit: p === 'x' ? 280 : 3000,
          sourcePlacement: 'Caption footer',
          formatNote: 'Auto-adapted platform layout',
          isValid: true
        }))
      },
      claims: [
        {
          id: 'clm_gen_01',
          claimText: 'Qodeasy Social Studio eliminates cross-tool friction for enterprise marketing teams.',
          sourceCategory: 'internal',
          evidencePassage: 'Extracted from uploaded knowledge source specifications.',
          location: { sourceName: 'Qodeasy_AI_Architecture_Whitepaper_Q3_2026.pdf', pageOrSection: 'Section 1.2' },
          retrievedAt: 'Just now',
          confidenceScore: 0.99,
          validationStatus: 'passed',
          affectedAssetRef: 'Carousel Slide 1',
          validatorNotes: 'Grounding verified against attached internal knowledge document.'
        }
      ],
      qualityFindings: [
        {
          id: 'qf_gen_01',
          category: 'Brand Compliance',
          ruleCode: 'FR-BRD-004',
          message: 'All logos, color contrast, and prohibited word checks passed cleanly.',
          severity: 'info',
          affectedItem: selectedKit.name,
          actionRequired: 'No action required.',
          isResolved: true
        }
      ],
      costEntries: [
        { id: 'ce_1', task: 'Planning & Brief', category: 'LLM Strategy', provider: 'Gemini 2.5 Flash', units: '8,000 tokens', amountUsd: 0.03 },
        { id: 'ce_2', task: 'RAG Knowledge Search', category: 'Web Research', provider: 'pgvector', units: '12 chunks', amountUsd: 0.01 },
        { id: 'ce_3', task: 'Asset Rendering', category: 'Image Generation', provider: 'Imagen 3 Studio', units: '3 slides', amountUsd: 0.30 }
      ],
      publications: []
    };

    setTimeout(() => {
      addCampaign(newCampaign);
      setSelectedCampaignId(newCampaignId);
      setCurrentRoute('campaign-detail');
      setLoading(false);
    }, 1500);
  };

  const allPlatforms: { code: PlatformCode; name: string }[] = [
    { code: 'linkedin', name: 'LinkedIn' },
    { code: 'instagram', name: 'Instagram' },
    { code: 'facebook', name: 'Facebook' },
    { code: 'x', name: 'X (Twitter)' },
    { code: 'youtube', name: 'YouTube' },
    { code: 'teams', name: 'Microsoft Teams' }
  ];

  return (
    <div id="view-campaign-create" className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6 sm:space-y-8">
      {/* Header & Step Wizard Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <button
            onClick={() => setCurrentRoute('campaigns')}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Campaigns</span>
          </button>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Create New Campaign</h1>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-semibold overflow-x-auto pb-1 sm:pb-0">
          <span className={`px-2.5 py-1 rounded-full whitespace-nowrap ${step === 1 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
            1. Intake
          </span>
          <span className="text-slate-300">•</span>
          <span className={`px-2.5 py-1 rounded-full whitespace-nowrap ${step === 2 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
            2. Clarify
          </span>
          <span className="text-slate-300">•</span>
          <span className={`px-2.5 py-1 rounded-full whitespace-nowrap ${step === 3 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
            3. Brief
          </span>
        </div>
      </div>

      {/* STEP 1: INTAKE & CONFIGURATION */}
      {step === 1 && (
        <form onSubmit={handleIntakeSubmit} className="space-y-6 bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-xs">
          {/* Prompt & Voice */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              1. Topic or Campaign Goal (Text / Voice)
            </label>
            <div className="relative">
              <textarea
                rows={4}
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder="State what you want to communicate, key claims, and desired CTAs..."
                className="w-full rounded-xl border border-slate-200 p-4 text-sm text-slate-800 focus:ring-2 focus:ring-indigo-600 outline-none shadow-inner"
              />
              <button
                type="button"
                onClick={handleVoiceToggle}
                className={`absolute right-3 bottom-3 p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  isRecording ? 'bg-rose-600 text-white animate-pulse' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Mic className="w-4 h-4" />
                <span>{isRecording ? 'Recording...' : 'Dictate'}</span>
              </button>
            </div>
          </div>

          {/* Brand Kit Chooser */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              2. Select Approved Brand Kit
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {brandKits.map(kit => (
                <div
                  key={kit.id}
                  onClick={() => setSelectedBrandKitId(kit.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    selectedBrandKitId === kit.id
                      ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">{kit.name}</span>
                    <span className="text-[11px] text-slate-500">{kit.version}</span>
                  </div>
                  {selectedBrandKitId === kit.id && <CheckCircle2 className="w-5 h-5 text-indigo-600" />}
                </div>
              ))}
            </div>
          </div>

          {/* Target Platforms Toggles */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              3. Target Platforms
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {allPlatforms.map(p => {
                const isSel = selectedPlatforms.includes(p.code);
                return (
                  <button
                    type="button"
                    key={p.code}
                    onClick={() => handlePlatformToggle(p.code)}
                    className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
                      isSel ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-bold' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{p.name}</span>
                    {isSel && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-400">Note: TikTok is excluded from milestone one according to product specifications.</p>
          </div>

          {/* Asset Formats */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              4. Requested Output Asset Formats
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { type: 'copy' as AssetType, name: 'Platform Copy' },
                { type: 'carousel' as AssetType, name: 'PDF Carousel' },
                { type: 'image' as AssetType, name: 'Static Graphics' },
                { type: 'video' as AssetType, name: 'Animated Video' }
              ].map(f => {
                const isSel = requestedFormats.includes(f.type);
                return (
                  <button
                    type="button"
                    key={f.type}
                    onClick={() => handleFormatToggle(f.type)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                      isSel ? 'border-indigo-600 bg-indigo-600 text-white font-bold' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    {f.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Knowledge Sources Attachment */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              5. Attach Internal Knowledge Sources (RAG Grounding)
            </label>
            <div className="space-y-2">
              {knowledgeSources.map(ks => {
                const isSel = selectedKnowledgeIds.includes(ks.id);
                return (
                  <div
                    key={ks.id}
                    onClick={() => handleKnowledgeToggle(ks.id)}
                    className={`p-3 rounded-xl border text-xs flex items-center justify-between cursor-pointer transition-all ${
                      isSel ? 'border-indigo-600 bg-indigo-50/40' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-indigo-600" />
                      <div>
                        <span className="font-bold text-slate-800">{ks.name}</span>
                        <span className="text-[10px] text-slate-400 block">{ks.fileSize} • OCR {ks.ocrConfidence}%</span>
                      </div>
                    </div>
                    {isSel && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            <span>Analyze Intake & Enrich with Planning Agent</span>
          </button>
        </form>
      )}

      {/* STEP 2: CLARIFICATION QUESTIONS (MAX 3) */}
      {step === 2 && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-indigo-600">
              <HelpCircle className="w-5 h-5" />
              <h2 className="text-base font-bold text-slate-900">Planning Agent Clarifications</h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Answer up to 3 targeted questions to enrich campaign quality, or accept suggested recommendations.
            </p>
          </div>

          <div className="space-y-6">
            {clarifications.map((q, idx) => (
              <div key={q.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                      Question {idx + 1}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 mt-1">{q.question}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{q.contextReason}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map(opt => {
                    const isSel = q.userAnswer === opt || (!q.userAnswer && opt === q.suggestedAnswer);
                    return (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => {
                          setClarifications(prev =>
                            prev.map(item => item.id === q.id ? { ...item, userAnswer: opt } : item)
                          );
                        }}
                        className={`p-2.5 rounded-lg border text-xs font-semibold text-left transition-all ${
                          isSel ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opt} {opt === q.suggestedAnswer && <span className="text-[10px] opacity-80">(Recommended)</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              Back to Intake
            </button>

            <button
              type="button"
              onClick={handleClarificationSubmit}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-xs flex items-center gap-2"
            >
              <span>Generate Campaign Brief</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: BRIEF CONFIRMATION */}
      {step === 3 && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">Campaign Brief Confirmation</h2>
              <p className="text-xs text-slate-500">Review and edit inferred campaign strategy before launching multi-agent generation.</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <ShieldCheck className="w-4 h-4" />
              <span>Grounded & Compliant</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <label className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Objective</label>
              <textarea
                rows={2}
                value={brief.objective}
                onChange={e => setBrief({ ...brief, objective: e.target.value })}
                className="w-full bg-white p-2 rounded-lg border border-slate-200 font-semibold text-slate-800 outline-none"
              />
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <label className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Target Audience</label>
              <textarea
                rows={2}
                value={brief.targetAudience}
                onChange={e => setBrief({ ...brief, targetAudience: e.target.value })}
                className="w-full bg-white p-2 rounded-lg border border-slate-200 font-semibold text-slate-800 outline-none"
              />
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <label className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Tone & Voice</label>
              <input
                type="text"
                value={brief.tone}
                onChange={e => setBrief({ ...brief, tone: e.target.value })}
                className="w-full bg-white p-2 rounded-lg border border-slate-200 font-semibold text-slate-800 outline-none"
              />
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <label className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Call to Action (CTA)</label>
              <input
                type="text"
                value={brief.callToAction}
                onChange={e => setBrief({ ...brief, callToAction: e.target.value })}
                className="w-full bg-white p-2 rounded-lg border border-slate-200 font-semibold text-slate-800 outline-none"
              />
            </div>
          </div>

          {/* Cost & Generation Time Forecast */}
          <div className="p-4 bg-indigo-50/60 rounded-xl border border-indigo-200/80 flex items-center justify-between text-xs">
            <div className="flex items-center gap-4">
              <div>
                <span className="text-slate-500 block">Forecast Cost:</span>
                <span className="font-extrabold text-indigo-900 text-sm">${brief.estimatedCostUsd.toFixed(2)}</span>
              </div>
              <div className="h-6 w-px bg-indigo-200" />
              <div>
                <span className="text-slate-500 block">Est. Duration:</span>
                <span className="font-extrabold text-indigo-900 text-sm">~{brief.estimatedTimeMin} mins</span>
              </div>
            </div>

            <span className="text-[11px] text-indigo-700 font-medium hidden sm:inline">
              Within budget ceiling ($10.00 max)
            </span>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              Back to Clarifications
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={handleFinalConfirmAndGenerate}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-6 py-3.5 rounded-xl shadow-md flex items-center gap-2 transition-all hover:scale-102"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>Confirm Brief & Generate Master Campaign</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
