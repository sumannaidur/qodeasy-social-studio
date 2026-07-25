import React from 'react';
import { useApp } from '../../context/AppContext';
import { Bell, CheckCircle2, AlertTriangle, ShieldAlert, MessageSquare, Info } from 'lucide-react';

export const NotificationsView: React.FC = () => {
  const { setCurrentRoute, setSelectedCampaignId } = useApp();

  const mockNotifications = [
    {
      id: 'notif_1',
      title: 'Action Required: Claim Verification Warning',
      message: 'Claim #clm_103 in Autonomous AI Whitepaper relies on external web research older than 30 days. Accept override or refresh source.',
      type: 'warning',
      timestamp: '10 mins ago',
      campaignId: 'cmp_001_q3_ai_launch',
      tab: 'evidence'
    },
    {
      id: 'notif_2',
      title: 'Campaign Review Ready',
      message: 'All 4 requested formats (Carousel, Video, Images, Copy) for Autonomous AI Whitepaper are review ready.',
      type: 'success',
      timestamp: '1 hour ago',
      campaignId: 'cmp_001_q3_ai_launch',
      tab: 'overview'
    },
    {
      id: 'notif_3',
      title: 'New Collaboration Comment',
      message: 'Alex Morgan commented on Carousel Slide 3: "Please double-check headline contrast..."',
      type: 'info',
      timestamp: '2 hours ago',
      campaignId: 'cmp_001_q3_ai_launch',
      tab: 'activity'
    }
  ];

  return (
    <div id="view-notifications-inbox" className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 max-w-4xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Notification Center</h1>
        <p className="text-xs text-slate-500 mt-1">
          Actionable alerts, campaign review status, governance approvals, and team comments.
        </p>
      </div>

      <div className="space-y-3">
        {mockNotifications.map(n => (
          <div
            key={n.id}
            onClick={() => {
              if (n.campaignId) {
                setSelectedCampaignId(n.campaignId);
                setCurrentRoute('campaign-detail');
              }
            }}
            className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs hover:border-indigo-300 cursor-pointer transition-all flex items-start gap-3"
          >
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl shrink-0 mt-0.5">
              <Bell className="w-4 h-4" />
            </div>

            <div className="flex-1 space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900">{n.title}</h3>
                <span className="text-[10px] text-slate-400">{n.timestamp}</span>
              </div>
              <p className="text-slate-600 leading-relaxed">{n.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
