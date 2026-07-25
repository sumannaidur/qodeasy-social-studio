import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AuditEvent } from '../../types';
import {
  SlidersHorizontal,
  Users,
  ShieldCheck,
  FileCode,
  DollarSign,
  Activity,
  Code2,
  Lock,
  Search,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export const AdminView: React.FC = () => {
  const { auditEvents, currentUser } = useApp();
  const [activeAdminTab, setActiveAdminTab] = useState<'users' | 'policies' | 'audit' | 'health'>('audit');
  const [selectedAuditEvent, setSelectedAuditEvent] = useState<AuditEvent | null>(auditEvents[0] || null);
  const [searchTerm, setSearchTerm] = useState('');

  const adminTabs = [
    { id: 'audit' as const, label: 'Audit Explorer', icon: <FileCode className="w-4 h-4" /> },
    { id: 'users' as const, label: 'Users & Roles', icon: <Users className="w-4 h-4" /> },
    { id: 'policies' as const, label: 'Policies & Guardrails', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'health' as const, label: 'System Health', icon: <Activity className="w-4 h-4" /> }
  ];

  const filteredAudit = auditEvents.filter(a =>
    a.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.actorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.resourceId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id="view-admin-governance" className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Enterprise Administration & Governance</h1>
          <p className="text-xs text-slate-500 mt-1">
            Global role assignments, credential isolation policies, budget guardrails, immutable audit explorer, and worker queue health.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded-xl text-xs font-bold text-indigo-900 self-start sm:self-auto">
          <Lock className="w-4 h-4 text-indigo-600" />
          <span>Privileged Admin Scope</span>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-1 overflow-x-auto">
        {adminTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveAdminTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeAdminTab === tab.id
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB: AUDIT EXPLORER */}
      {activeAdminTab === 'audit' && (
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center gap-3">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search audit records by actor, action verb, or resource ID..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full text-xs text-slate-800 bg-transparent outline-none"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Audit Log Table */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Action Verb</th>
                    <th className="py-3 px-4">Actor</th>
                    <th className="py-3 px-4">Outcome</th>
                    <th className="py-3 px-4">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
                  {filteredAudit.map(evt => (
                    <tr
                      key={evt.id}
                      onClick={() => setSelectedAuditEvent(evt)}
                      className={`hover:bg-slate-50 transition-colors cursor-pointer ${
                        selectedAuditEvent?.id === evt.id ? 'bg-indigo-50/60 font-bold' : ''
                      }`}
                    >
                      <td className="py-3.5 px-4 text-slate-900 font-bold">{evt.action}</td>
                      <td className="py-3.5 px-4 text-slate-700">{evt.actorName}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold text-[10px] border border-emerald-200">
                          {evt.outcome}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500">{evt.timestamp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Audit Record JSON Details */}
            <div className="bg-slate-900 text-slate-200 p-5 rounded-2xl border border-slate-800 space-y-4 font-mono text-xs shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-amber-400 font-bold uppercase tracking-wider text-[11px]">
                  Immutable Record Payload
                </span>
                <span className="text-[10px] text-slate-400">PostgreSQL Hash Chain Verified</span>
              </div>

              {selectedAuditEvent ? (
                <div className="space-y-3">
                  <div>
                    <span className="text-slate-500 text-[10px] uppercase block">Event ID</span>
                    <span className="text-white font-bold">{selectedAuditEvent.id}</span>
                  </div>

                  <div>
                    <span className="text-slate-500 text-[10px] uppercase block">Details JSON</span>
                    <pre className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-emerald-400 text-[11px] overflow-x-auto whitespace-pre-wrap leading-relaxed">
                      {JSON.stringify(JSON.parse(selectedAuditEvent.detailsJson || '{}'), null, 2)}
                    </pre>
                  </div>
                </div>
              ) : (
                <p className="text-slate-500">Select an audit event from the table to view raw JSON payload.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB: USERS & ROLES */}
      {activeAdminTab === 'users' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-slate-900">User Access & Role Catalogue</h3>
          <div className="divide-y divide-slate-100 text-xs">
            {[
              { name: 'Suman Naidu', email: 'suman@qodeasy.com', role: 'CREATOR', status: 'Active' },
              { name: 'Alex Morgan', email: 'alex@qodeasy.com', role: 'BRAND_MANAGER', status: 'Active' },
              { name: 'Security Admin', email: 'admin@qodeasy.com', role: 'ADMIN', status: 'Active' }
            ].map((u, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">{u.name}</span>
                  <span className="text-[11px] text-slate-500">{u.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-bold rounded-lg border border-indigo-200 uppercase text-[10px]">
                    {u.role}
                  </span>
                  <span className="text-emerald-700 font-bold text-[11px]">{u.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: SYSTEM HEALTH */}
      {activeAdminTab === 'health' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Temporal Worker Queues</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-slate-900">10 Active</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-[11px] text-slate-400">Model, render, video & publish workers healthy.</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">OpenBao Credential Vault</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-slate-900">Protected</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-[11px] text-slate-400">0 secrets exposed to client browser.</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">PostgreSQL + pgvector</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-slate-900">Operational</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-[11px] text-slate-400">RLS & tenant security policies active.</p>
          </div>
        </div>
      )}
    </div>
  );
};
