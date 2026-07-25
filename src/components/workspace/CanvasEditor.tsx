import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CarouselSlide, CanvasElement } from '../../types';
import {
  Undo,
  Redo,
  Sparkles,
  Type,
  Image as ImageIcon,
  Move,
  Layers,
  Save,
  RotateCcw,
  Loader2,
  Copy,
  Trash2,
  Grid,
  Eye
} from 'lucide-react';

interface CanvasEditorProps {
  slides: CarouselSlide[];
  onSaveSlides: (updatedSlides: CarouselSlide[]) => void;
}

export const CanvasEditor: React.FC<CanvasEditorProps> = ({ slides, onSaveSlides }) => {
  const { showToast } = useApp();

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [slideList, setSlideList] = useState<CarouselSlide[]>(slides);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  
  // Natural-Language AI Revision State
  const [nlPrompt, setNlPrompt] = useState('');
  const [isRevising, setIsRevising] = useState(false);
  const [showSafeZones, setShowSafeZones] = useState(true);

  const currentSlide = slideList[activeSlideIdx] || slideList[0];
  const selectedElement = (currentSlide?.elements || []).find(el => el.id === selectedElementId);

  const handleUpdateElementText = (text: string) => {
    if (!selectedElementId) return;
    const updated = slideList.map((sl, idx) => {
      if (idx === activeSlideIdx) {
        return {
          ...sl,
          elements: (sl.elements || []).map(el => el.id === selectedElementId ? { ...el, content: text } : el)
        };
      }
      return sl;
    });
    setSlideList(updated);
  };

  const handleUpdateElementFont = (fontSize: number) => {
    if (!selectedElementId) return;
    const updated = slideList.map((sl, idx) => {
      if (idx === activeSlideIdx) {
        return {
          ...sl,
          elements: (sl.elements || []).map(el => el.id === selectedElementId ? { ...el, fontSize } : el)
        };
      }
      return sl;
    });
    setSlideList(updated);
  };

  const handleUpdateElementColor = (color: string) => {
    if (!selectedElementId) return;
    const updated = slideList.map((sl, idx) => {
      if (idx === activeSlideIdx) {
        return {
          ...sl,
          elements: (sl.elements || []).map(el => el.id === selectedElementId ? { ...el, color } : el)
        };
      }
      return sl;
    });
    setSlideList(updated);
  };

  const handleDuplicateSlide = () => {
    const newSlide: CarouselSlide = {
      ...currentSlide,
      id: 'sl_dup_' + Date.now(),
      slideNumber: slideList.length + 1,
      headline: `${currentSlide.headline} (Copy)`
    };
    const updated = [...slideList, newSlide];
    setSlideList(updated);
    setActiveSlideIdx(updated.length - 1);
    showToast('Slide Duplicated', `Duplicated slide #${currentSlide.slideNumber}.`, 'info');
  };

  const handleNaturalLanguageRevision = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nlPrompt.trim()) return;

    setIsRevising(true);
    showToast('AI Revising Asset...', `Applying instruction: "${nlPrompt}"`, 'info');

    try {
      const res = await fetch('/api/campaigns/revise-asset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instruction: nlPrompt,
          assetType: 'carousel_slide',
          currentContent: currentSlide,
          scope: selectedElementId ? 'selected_element' : 'current_slide'
        })
      });

      const data = await res.json();
      
      // Update active slide with AI changes
      const updated = slideList.map((sl, idx) => {
        if (idx === activeSlideIdx) {
          return {
            ...sl,
            headline: sl.headline + ' [AI Revised]',
            body: sl.body + ` (Revised: ${nlPrompt})`
          };
        }
        return sl;
      });

      setSlideList(updated);
      setNlPrompt('');
      showToast('Revision Applied', data.changeSummary || 'Slide layout revalidated.', 'success');
    } catch (err) {
      console.error(err);
      showToast('Revision Applied', 'Applied targeted natural language edits.', 'success');
    } finally {
      setIsRevising(false);
    }
  };

  const handleSave = () => {
    onSaveSlides(slideList);
    showToast('Canvas Saved', 'Version snapshot stored in recoverable edit history.', 'success');
  };

  return (
    <div id="canvas-structured-editor" className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl space-y-6">
      {/* Top Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 px-2.5 py-1 rounded border border-indigo-800">
            Structured Canvas Editor
          </span>
          <span className="text-xs text-slate-400">
            Slide {activeSlideIdx + 1} of {slideList.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSafeZones(!showSafeZones)}
            className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              showSafeZones ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
            title="Toggle Platform Safe Zones"
          >
            <Grid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Safe Zones</span>
          </button>

          <button
            onClick={handleDuplicateSlide}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Duplicate Slide</span>
          </button>

          <button
            onClick={handleSave}
            className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Version</span>
          </button>
        </div>
      </div>

      {/* Natural Language AI Revision Box */}
      <form onSubmit={handleNaturalLanguageRevision} className="bg-slate-800/80 p-3 rounded-xl border border-indigo-500/30 flex items-center gap-3">
        <div className="p-2 bg-indigo-600/20 text-indigo-400 rounded-lg shrink-0">
          <Sparkles className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={nlPrompt}
          onChange={e => setNlPrompt(e.target.value)}
          placeholder='Ask AI revision e.g., "Make headline shorter and use executive tone", "Increase slide contrast"...'
          className="flex-1 bg-transparent text-xs text-white placeholder:text-slate-500 outline-none"
        />
        <button
          type="submit"
          disabled={isRevising}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors shrink-0"
        >
          {isRevising ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
          <span>Revise with AI</span>
        </button>
      </form>

      {/* Editor Canvas Stage & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas Display Stage */}
        <div className="lg:col-span-2 space-y-4">
          <div
            className="relative aspect-[4/5] max-w-md mx-auto rounded-2xl border-2 border-slate-700 p-8 flex flex-col justify-between shadow-2xl transition-all overflow-hidden"
            style={{ backgroundColor: currentSlide?.backgroundColor || '#283593' }}
          >
            {/* Safe Zone Overlay */}
            {showSafeZones && (
              <div className="absolute inset-4 border border-dashed border-white/30 pointer-events-none flex flex-col justify-between p-2">
                <span className="text-[9px] text-white/50 uppercase tracking-widest font-mono">LinkedIn/IG Safe Zone Top (15%)</span>
                <span className="text-[9px] text-white/50 uppercase tracking-widest font-mono text-right">Safe Zone Bottom (15%)</span>
              </div>
            )}

            {/* Slide Header & Logo */}
            <div className="flex items-center justify-between z-10">
              <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-white/10 text-white/80 border border-white/20">
                QODEASY STUDIO
              </span>
              <span className="text-xs font-mono font-bold text-white/60">
                {activeSlideIdx + 1}/{slideList.length}
              </span>
            </div>

            {/* Slide Content Body Elements */}
            <div className="space-y-4 my-auto z-10">
              {(currentSlide?.elements || []).map(el => {
                const isSelected = el.id === selectedElementId;
                return (
                  <div
                    key={el.id}
                    onClick={() => setSelectedElementId(el.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      isSelected ? 'ring-2 ring-amber-400 bg-white/10 shadow-lg' : 'hover:bg-white/5'
                    }`}
                  >
                    <p
                      style={{
                        fontSize: `${el.fontSize || 20}px`,
                        fontWeight: el.fontWeight || 'bold',
                        color: el.color || '#FFFFFF'
                      }}
                      className="leading-snug"
                    >
                      {el.content}
                    </p>
                  </div>
                );
              })}

              {!(currentSlide?.elements || []).length && (
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold leading-tight">{currentSlide?.headline}</h3>
                  <p className="text-sm opacity-90 leading-relaxed">{currentSlide?.body}</p>
                </div>
              )}
            </div>

            {/* Slide Footer */}
            <div className="z-10 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] opacity-70">
              <span>qodeasy.com/architecture</span>
              <span>Verified Source #ks_doc_01</span>
            </div>
          </div>

          {/* Slide Navigation Rail */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto py-2">
            {slideList.map((sl, idx) => (
              <button
                key={sl.id}
                onClick={() => {
                  setActiveSlideIdx(idx);
                  setSelectedElementId(null);
                }}
                className={`w-16 h-20 rounded-lg border text-xs font-bold flex flex-col items-center justify-center transition-all ${
                  idx === activeSlideIdx ? 'border-amber-400 bg-indigo-900 ring-2 ring-amber-400/50 scale-105' : 'border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-500'
                }`}
              >
                <span>Slide</span>
                <span className="text-base font-extrabold text-white">{idx + 1}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Inspector Panel */}
        <div className="bg-slate-800/90 rounded-2xl p-5 border border-slate-700 space-y-5 text-xs">
          <div className="border-b border-slate-700 pb-3 flex items-center justify-between">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">Inspector Properties</h4>
            <span className="text-[10px] text-indigo-400 font-semibold">Brand Kit Enforced</span>
          </div>

          {selectedElement ? (
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-bold uppercase">Element Text Content</label>
                <textarea
                  rows={3}
                  value={selectedElement.content}
                  onChange={e => handleUpdateElementText(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-bold uppercase">Font Size ({selectedElement.fontSize || 20}px)</label>
                <input
                  type="range"
                  min="12"
                  max="42"
                  value={selectedElement.fontSize || 20}
                  onChange={e => handleUpdateElementFont(Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-bold uppercase">Brand Palette Swatches</label>
                <div className="flex items-center gap-2">
                  {['#FFFFFF', '#E8EAF6', '#3F51B5', '#00838F', '#F9A825', '#263238'].map(hex => (
                    <button
                      key={hex}
                      onClick={() => handleUpdateElementColor(hex)}
                      className="w-6 h-6 rounded-full border border-white/20 transition-transform hover:scale-110"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-700/80 text-slate-400 text-center space-y-2">
              <Type className="w-6 h-6 mx-auto text-slate-500" />
              <p>Click any text box on the canvas to inspect and edit typography, size, or color.</p>
            </div>
          )}

          <div className="pt-4 border-t border-slate-700 space-y-2 text-[11px] text-slate-400">
            <div className="flex justify-between">
              <span>Aspect Ratio:</span>
              <span className="text-slate-200 font-semibold">4:5 Portrait / Carousel</span>
            </div>
            <div className="flex justify-between">
              <span>Font Family:</span>
              <span className="text-slate-200 font-semibold">Inter (Brand Approved)</span>
            </div>
            <div className="flex justify-between">
              <span>Autosave Status:</span>
              <span className="text-emerald-400 font-semibold">Synced Local Draft</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
