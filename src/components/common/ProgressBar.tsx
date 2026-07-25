import React from 'react';
import { GenerationStage } from '../../types';
import { Check, Loader2 } from 'lucide-react';

interface ProgressBarProps {
  currentStage: GenerationStage;
  progressPercent: number;
  stageMessage?: string;
}

const STAGES: { stage: GenerationStage; label: string }[] = [
  { stage: 'planning', label: 'Planning' },
  { stage: 'researching', label: 'Researching' },
  { stage: 'writing', label: 'Writing Copy' },
  { stage: 'designing', label: 'Designing' },
  { stage: 'rendering', label: 'Rendering' },
  { stage: 'validating', label: 'Validating QA' },
  { stage: 'adapting', label: 'Platform Variants' },
  { stage: 'ready', label: 'Review Ready' }
];

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentStage,
  progressPercent,
  stageMessage
}) => {
  const currentIdx = STAGES.findIndex(s => s.stage === currentStage);

  return (
    <div id="generation-progress-container" className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-ping" />
          <span className="text-sm font-semibold text-slate-800">
            Current Stage: <span className="text-indigo-600 capitalize">{currentStage.replace(/_/g, ' ')}</span>
          </span>
        </div>
        <span className="text-xs font-semibold text-slate-500">{progressPercent}% Completed</span>
      </div>

      {/* Progress Bar Track */}
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-gradient-to-r from-indigo-600 to-indigo-500 transition-all duration-500 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Stages Pipeline Steps */}
      <div className="hidden md:grid grid-cols-8 gap-1 pt-2 border-t border-slate-100">
        {STAGES.map((s, idx) => {
          const isDone = idx < currentIdx || currentStage === 'ready';
          const isCurrent = idx === currentIdx && currentStage !== 'ready';

          return (
            <div key={s.stage} className="flex flex-col items-center text-center">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mb-1 transition-colors ${
                  isDone
                    ? 'bg-emerald-600 text-white'
                    : isCurrent
                    ? 'bg-indigo-600 text-white ring-4 ring-indigo-100'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {isDone ? <Check className="w-3.5 h-3.5" /> : isCurrent ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : idx + 1}
              </div>
              <span
                className={`text-[11px] font-medium leading-tight ${
                  isDone ? 'text-slate-700' : isCurrent ? 'text-indigo-700 font-semibold' : 'text-slate-400'
                }`}
              >
                {s.label}
              </span>
            </div>
          );
        })}
      </div>

      {stageMessage && (
        <div className="mt-3 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-200/80 flex items-center justify-between">
          <span>{stageMessage}</span>
          <span className="text-[11px] text-slate-400">Deterministic check & evidence logging active</span>
        </div>
      )}
    </div>
  );
};
