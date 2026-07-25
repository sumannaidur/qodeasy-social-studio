import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../common/StatusBadge';
import {
  Layers,
  Search,
  Filter,
  Plus,
  Copy,
  Trash2,
  Calendar,
  ExternalLink,
  SlidersHorizontal,
  DollarSign
} from 'lucide-react';

export const CampaignListView: React.FC = () => {
  const {
    campaigns,
    setCurrentRoute,
    setSelectedCampaignId,
    deleteCampaign,
    addCampaign,
    showToast
  } = useApp();

  const [searchTerm, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [platformFilter, setPlatformFilter] = useState<string>('all');

  const filtered = campaigns.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.originalPrompt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchesPlatform = platformFilter === 'all' || c.selectedPlatforms.includes(platformFilter as any);
    return matchesSearch && matchesStatus && matchesPlatform;
  });

  const handleDuplicate = (cmp: typeof campaigns[0]) => {
    const dup = {
      ...cmp,
      id: 'cmp_' + Date.now(),
      title: `${cmp.title} (Copy)`,
      status: 'draft' as const,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC',
      updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC'
    };
    addCampaign(dup);
    showToast('Campaign Duplicated', `Created draft copy "${dup.title}".`, 'info');
  };

  return (
    <div id="view-campaign-list" className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Campaign Operations</h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage, edit, schedule, and review master campaign assets across all platforms.
          </p>
        </div>

        <button
          id="campaign-list-create-btn"
          onClick={() => setCurrentRoute('campaign-new')}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Campaign</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search campaigns by title, prompt or topic..."
            value={searchTerm}
            onChange={e => setSearchText(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Status Filter */}
          <div className="flex items-center gap-2 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="ready_to_publish">Ready to Publish</option>
              <option value="scheduled">Scheduled</option>
              <option value="published">Published</option>
              <option value="draft">Drafts</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>

          {/* Platform Filter */}
          <select
            value={platformFilter}
            onChange={e => setPlatformFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 outline-none"
          >
            <option value="all">All Destinations</option>
            <option value="linkedin">LinkedIn</option>
            <option value="instagram">Instagram</option>
            <option value="facebook">Facebook</option>
            <option value="x">X (Twitter)</option>
            <option value="youtube">YouTube</option>
            <option value="teams">Microsoft Teams</option>
          </select>
        </div>
      </div>

      {/* Campaigns Table / Cards */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <Layers className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-sm font-bold text-slate-800">No campaigns found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your search or filters, or start a new campaign to see autonomous generation in action.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Campaign Title & Prompt</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Brand Kit</th>
                  <th className="py-3 px-4">Platforms</th>
                  <th className="py-3 px-4">Cost Ledger</th>
                  <th className="py-3 px-4">Updated</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(cmp => (
                  <tr
                    key={cmp.id}
                    className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                    onClick={() => {
                      setSelectedCampaignId(cmp.id);
                      setCurrentRoute('campaign-detail');
                    }}
                  >
                    <td className="py-4 px-4 max-w-xs">
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors text-xs block">
                          {cmp.title}
                        </span>
                        <p className="text-[11px] text-slate-500 line-clamp-1">{cmp.originalPrompt}</p>
                      </div>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <StatusBadge status={cmp.status} size="sm" />
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap font-medium text-slate-700">
                      {cmp.brandKitName}
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {(cmp.selectedPlatforms || []).map(p => (
                          <span
                            key={p}
                            className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold capitalize border border-slate-200"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap font-mono text-slate-700">
                      ${cmp.totalCostUsd.toFixed(2)}
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap text-slate-500 text-[11px]">
                      {cmp.updatedAt}
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap text-right" onClick={e => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleDuplicate(cmp)}
                          className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                          title="Duplicate Campaign"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteCampaign(cmp.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Delete Draft"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedCampaignId(cmp.id);
                            setCurrentRoute('campaign-detail');
                          }}
                          className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold px-3 py-1.5 rounded-lg text-[11px] transition-colors"
                        >
                          Open Workspace
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
