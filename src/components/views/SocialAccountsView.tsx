import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ConnectedAccount, PlatformCode } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import {
  Share2,
  CheckCircle2,
  Plus,
  RefreshCw,
  Power,
  ShieldCheck,
  Building2,
  UserCheck,
  Loader2
} from 'lucide-react';

export const SocialAccountsView: React.FC = () => {
  const { connectedAccounts, toggleAccountStatus, addConnectedAccount, currentUser, showToast } = useApp();
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [connectPlatform, setConnectPlatform] = useState<PlatformCode>('linkedin');
  const [accountScope, setAccountScope] = useState<'company' | 'personal'>('company');
  const [accountHandle, setAccountHandle] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountHandle.trim()) return;

    setIsConnecting(true);
    setTimeout(() => {
      const newAcc: ConnectedAccount = {
        id: 'acc_' + Date.now(),
        platform: connectPlatform,
        accountScope,
        accountName: accountHandle.startsWith('@') || accountHandle.includes('/') ? accountHandle : `@${accountHandle}`,
        accountHandle,
        avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
        healthStatus: 'connected',
        tokenExpiresInDays: 90,
        assignedUsers: [currentUser.name]
      };

      addConnectedAccount(newAcc);
      setIsConnecting(false);
      setShowConnectModal(false);
      setAccountHandle('');
    }, 1200);
  };

  return (
    <div id="view-social-accounts" className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Social Accounts Hub</h1>
          <p className="text-xs text-slate-500 mt-1">
            Connect and manage official company pages and personal publishing accounts across LinkedIn, Instagram, Facebook, X, YouTube, and Teams.
          </p>
        </div>

        <button
          id="social-accounts-connect-btn"
          onClick={() => setShowConnectModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs flex items-center gap-2 transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Connect Social Account</span>
        </button>
      </div>

      {/* Account Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {connectedAccounts.map(acc => (
          <div key={acc.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src={acc.avatarUrl}
                  alt={acc.accountName}
                  className="w-10 h-10 rounded-full border border-slate-200 object-cover"
                />
                <div>
                  <h3 className="text-sm font-bold text-slate-900 capitalize">{acc.platform}</h3>
                  <span className="text-[10px] text-slate-400 block">{acc.accountName}</span>
                </div>
              </div>

              <StatusBadge status={acc.healthStatus} size="sm" />
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Account Scope:</span>
                <span className="font-extrabold text-slate-800 capitalize">{acc.accountScope}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">OAuth Token Expiry:</span>
                <span className="font-semibold text-emerald-700">{acc.tokenExpiresInDays} days remaining</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Credential Isolation:</span>
                <span className="font-semibold text-indigo-700">OpenBao Vault</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <button
                onClick={() => toggleAccountStatus(acc.id)}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-colors ${
                  acc.healthStatus === 'connected'
                    ? 'border-slate-200 text-slate-600 hover:bg-slate-100'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                }`}
              >
                {acc.healthStatus === 'connected' ? 'Disconnect' : 'Reconnect'}
              </button>

              <span className="text-[10px] text-slate-400">Assigned: {acc.assignedUsers.length} Users</span>
            </div>
          </div>
        ))}
      </div>

      {/* Connect Account Modal */}
      {showConnectModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleConnectSubmit}
            className="bg-white rounded-2xl border border-slate-200 p-6 max-w-lg w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Connect Social Account</h3>
              <button type="button" onClick={() => setShowConnectModal(false)} className="text-slate-400 hover:text-slate-600">
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Platform</label>
                <select
                  value={connectPlatform}
                  onChange={e => setConnectPlatform(e.target.value as any)}
                  className="w-full border border-slate-200 rounded-xl p-2.5 font-semibold text-slate-800 outline-none"
                >
                  <option value="linkedin">LinkedIn (Company Page / Personal)</option>
                  <option value="instagram">Instagram Professional / Creator</option>
                  <option value="facebook">Facebook Page</option>
                  <option value="x">X (Twitter)</option>
                  <option value="youtube">YouTube Channel</option>
                  <option value="teams">Microsoft Teams Announcement Connector</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Account Scope</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAccountScope('company')}
                    className={`p-2.5 rounded-xl border font-bold text-xs ${
                      accountScope === 'company' ? 'border-indigo-600 bg-indigo-50 text-indigo-900' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Company Account
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccountScope('personal')}
                    className={`p-2.5 rounded-xl border font-bold text-xs ${
                      accountScope === 'personal' ? 'border-indigo-600 bg-indigo-50 text-indigo-900' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Personal Account
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Account Handle or Page Name</label>
                <input
                  type="text"
                  required
                  value={accountHandle}
                  onChange={e => setAccountHandle(e.target.value)}
                  placeholder="e.g. @qodeasy.studio or company/qodeasy"
                  className="w-full border border-slate-200 rounded-xl p-2.5 outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowConnectModal(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isConnecting}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-xs flex items-center gap-2"
              >
                {isConnecting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Share2 className="w-4 h-4" />}
                <span>Authorize & Connect OAuth</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
