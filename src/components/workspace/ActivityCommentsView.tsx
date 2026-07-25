import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CampaignComment } from '../../types';
import {
  MessageSquare,
  Send,
  UserCheck,
  CheckCircle2,
  Clock,
  GitBranch,
  ShieldCheck,
  Tag
} from 'lucide-react';

interface ActivityCommentsViewProps {
  comments: CampaignComment[];
  campaignId: string;
}

export const ActivityCommentsView: React.FC<ActivityCommentsViewProps> = ({ comments, campaignId }) => {
  const { addCommentToCampaign, currentUser } = useApp();
  const [commentText, setCommentText] = useState('');
  const [targetRef, setTargetRef] = useState('General Campaign');

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addCommentToCampaign(campaignId, commentText, targetRef);
    setCommentText('');
  };

  return (
    <div id="activity-comments-workspace" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left 2 Columns: Threaded Comments & Annotations */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-indigo-600" />
              <h2 className="text-base font-bold text-slate-900">Threaded Collaboration & Comments</h2>
            </div>
            <span className="text-xs text-slate-400 font-semibold">{comments.length} Comment(s)</span>
          </div>

          {/* New Comment Input Box */}
          <form onSubmit={handlePostComment} className="space-y-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 font-bold uppercase text-[10px]">Anchor to Target:</span>
              <select
                value={targetRef}
                onChange={e => setTargetRef(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 font-semibold text-slate-700 outline-none"
              >
                <option value="General Campaign">General Campaign</option>
                <option value="Carousel Slide 1">Carousel Slide 1</option>
                <option value="Carousel Slide 2">Carousel Slide 2</option>
                <option value="Carousel Slide 3">Carousel Slide 3</option>
                <option value="Claim #clm_101">Claim #clm_101</option>
                <option value="LinkedIn Variant">LinkedIn Variant</option>
              </select>
            </div>

            <div className="relative">
              <textarea
                rows={3}
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder="Leave feedback, mention teammates with @name, or request revisions..."
                className="w-full border border-slate-200 rounded-xl p-3.5 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-indigo-600 shadow-inner"
              />
              <button
                type="submit"
                className="absolute right-3 bottom-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-xs transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Post Comment</span>
              </button>
            </div>
          </form>

          {/* Comment Stream */}
          <div className="space-y-3 pt-3">
            {(comments || []).map(cm => (
              <div key={cm.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{cm.authorName}</span>
                    {cm.targetRef && (
                      <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded border border-indigo-200">
                        {cm.targetRef}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400">{cm.createdAt}</span>
                </div>

                <p className="text-slate-800 leading-relaxed">{cm.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Version Lineage & Milestones */}
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <GitBranch className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base font-bold text-slate-900">Immutable Version Lineage</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-200 space-y-1">
              <div className="flex items-center justify-between font-bold text-indigo-900">
                <span>Version 1 (Current)</span>
                <span className="text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded">Active</span>
              </div>
              <p className="text-slate-600 text-[11px]">Master campaign generated from confirmed brief v1.</p>
              <div className="text-[10px] text-slate-400 pt-1">SHA-256: 7f8a92b...e41c</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
