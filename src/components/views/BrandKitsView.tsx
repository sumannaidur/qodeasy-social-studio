import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BrandKit } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import {
  Palette,
  Plus,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  FileText,
  Lock,
  ChevronRight,
  Eye,
  Edit3
} from 'lucide-react';

export const BrandKitsView: React.FC = () => {
  const { brandKits, addBrandKit, updateBrandKit, currentUser, showToast } = useApp();
  const [selectedKitId, setSelectedKitId] = useState(brandKits[0]?.id || '');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // New Brand Kit form state
  const [newKitName, setNewKitName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#3F51B5');
  const [secondaryColor, setSecondaryColor] = useState('#283593');
  const [toneText, setToneText] = useState('Professional, data-backed, clear');
  const [prohibitedWords, setProhibitedWords] = useState('magic, unbeatable, guaranteed');

  const selectedKit = brandKits.find(k => k.id === selectedKitId) || brandKits[0];

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKitName.trim()) return;

    const isBrandMgr = currentUser.role === 'BRAND_MANAGER' || currentUser.role === 'ADMIN';

    const newKit: BrandKit = {
      id: 'bk_' + Date.now(),
      name: newKitName,
      version: 'v1.0 Draft',
      description: newDesc || 'Custom enterprise brand guidelines',
      status: isBrandMgr ? 'approved' : 'pending_approval',
      primaryColor,
      secondaryColor,
      accentColor: '#00838F',
      backgroundColor: '#F5F7FA',
      textColor: '#263238',
      fontFamily: 'Inter',
      headingFont: 'Inter',
      logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
      logoPlacement: 'Top-Right Corner (Padding 24px)',
      tone: toneText,
      preferredTerminology: ['Qodeasy Autonomous AI', 'Enterprise Governance'],
      prohibitedWords: prohibitedWords.split(',').map(w => w.trim()),
      legalDisclaimer: 'Confidential and Proprietary to Qodeasy Inc.',
      competitorsToAvoid: ['CompetitorX'],
      updatedAt: new Date().toISOString().substring(0, 10)
    };

    addBrandKit(newKit);
    setSelectedKitId(newKit.id);
    setShowCreateModal(false);
    setNewKitName('');
    setNewDesc('');
  };

  const handleApprovalAction = (kit: BrandKit, decision: 'approved' | 'rejected') => {
    updateBrandKit({
      ...kit,
      status: decision,
      approvedBy: `${currentUser.name} (${currentUser.role})`,
      approvedAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC'
    });
  };

  return (
    <div id="view-brand-kits" className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Brand Kit Governance</h1>
          <p className="text-xs text-slate-500 mt-1">
            Executable brand controls enforced across AI copywriting, typography, colors, logos, and prohibited terms.
          </p>
        </div>

        <button
          id="brand-kits-new-btn"
          onClick={() => setShowCreateModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs flex items-center gap-2 transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Brand Kit</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Brand Kit Library List */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Brand Kit Library ({brandKits.length})
          </h3>

          <div className="space-y-2">
            {brandKits.map(kit => {
              const isSelected = kit.id === selectedKitId;
              return (
                <div
                  key={kit.id}
                  onClick={() => setSelectedKitId(kit.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/40 ring-1 ring-indigo-600 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-slate-900 text-sm">{kit.name}</span>
                    <StatusBadge status={kit.status} size="sm" />
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-1">{kit.description}</p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
                    <span className="text-slate-400 font-medium">{kit.version}</span>
                    <div className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-full border border-slate-300" style={{ backgroundColor: kit.primaryColor }} />
                      <span className="w-3 h-3 rounded-full border border-slate-300" style={{ backgroundColor: kit.secondaryColor }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Kit Detail & Governance Controls */}
        <div className="lg:col-span-2 space-y-6">
          {selectedKit && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-extrabold text-slate-900">{selectedKit.name}</h2>
                    <StatusBadge status={selectedKit.status} size="md" />
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{selectedKit.description}</p>
                </div>

                {/* Approval Actions for Brand Manager / Admin */}
                {(currentUser.role === 'BRAND_MANAGER' || currentUser.role === 'ADMIN') && selectedKit.status === 'pending_approval' && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleApprovalAction(selectedKit, 'approved')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-xs"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Approve Brand Kit</span>
                    </button>
                    <button
                      onClick={() => handleApprovalAction(selectedKit, 'rejected')}
                      className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-xs"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Reject</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Color Swatches & Typography */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px] block">
                    Color Tokens Palette
                  </span>
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="w-10 h-10 rounded-lg border border-slate-300 shadow-2xs" style={{ backgroundColor: selectedKit.primaryColor }} />
                      <span className="text-[10px] font-mono text-slate-500 block mt-1">Primary {selectedKit.primaryColor}</span>
                    </div>
                    <div>
                      <div className="w-10 h-10 rounded-lg border border-slate-300 shadow-2xs" style={{ backgroundColor: selectedKit.secondaryColor }} />
                      <span className="text-[10px] font-mono text-slate-500 block mt-1">Secondary {selectedKit.secondaryColor}</span>
                    </div>
                    <div>
                      <div className="w-10 h-10 rounded-lg border border-slate-300 shadow-2xs" style={{ backgroundColor: selectedKit.accentColor }} />
                      <span className="text-[10px] font-mono text-slate-500 block mt-1">Accent {selectedKit.accentColor}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px] block">
                    Typography & Fonts
                  </span>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-500">UI Font:</span>
                      <span className="font-bold text-slate-800">{selectedKit.fontFamily}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Heading Font:</span>
                      <span className="font-bold text-slate-800">{selectedKit.headingFont}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Logo Placement:</span>
                      <span className="font-bold text-slate-800">{selectedKit.logoPlacement}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Prohibited Terms & Verbal Rules */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-xs">
                <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px] block">
                  Prohibited Words & Claims (Machine Enforced)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(selectedKit?.prohibitedWords || []).map(w => (
                    <span key={w} className="px-2.5 py-1 bg-rose-50 text-rose-800 rounded-lg font-bold text-xs border border-rose-200 flex items-center gap-1">
                      <XCircle className="w-3 h-3 text-rose-600" />
                      <span>{w}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Legal Disclaimer */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1 text-xs">
                <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px] block">
                  Mandatory Legal Disclaimer
                </span>
                <p className="font-mono text-slate-800 bg-white p-3 rounded-lg border border-slate-200 leading-relaxed">
                  {selectedKit.legalDisclaimer}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* New Brand Kit Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateSubmit}
            className="bg-white rounded-2xl border border-slate-200 p-6 max-w-lg w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Create Brand Kit Profile</h3>
              <button type="button" onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-600">
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Brand Kit Name</label>
                <input
                  type="text"
                  required
                  value={newKitName}
                  onChange={e => setNewKitName(e.target.value)}
                  placeholder="e.g. Qodeasy Enterprise Theme 2026"
                  className="w-full border border-slate-200 rounded-xl p-2.5 outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Description</label>
                <input
                  type="text"
                  value={newDesc}
                  onChange={e => setNewDesc(e.target.value)}
                  placeholder="e.g. Brand guidelines for enterprise product line"
                  className="w-full border border-slate-200 rounded-xl p-2.5 outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Primary Color</label>
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={e => setPrimaryColor(e.target.value)}
                    className="w-full h-10 p-1 border border-slate-200 rounded-xl cursor-pointer"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Secondary Color</label>
                  <input
                    type="color"
                    value={secondaryColor}
                    onChange={e => setSecondaryColor(e.target.value)}
                    className="w-full h-10 p-1 border border-slate-200 rounded-xl cursor-pointer"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Prohibited Words (Comma-separated)</label>
                <input
                  type="text"
                  value={prohibitedWords}
                  onChange={e => setProhibitedWords(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2.5 outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-xs"
              >
                Submit Brand Kit
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
