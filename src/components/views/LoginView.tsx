import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { ROLE_DEFINITIONS } from '../../lib/rbac';
import { UserRole, UserProfile } from '../../types';
import { QodeasyLogo } from '../common/QodeasyLogo';
import {
  ShieldCheck,
  Lock,
  ArrowLeft,
  CheckCircle2,
  Key,
  User,
  Building2,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const MOCK_ROLE_PROFILES: Record<UserRole, UserProfile> = {
  ADMIN: {
    id: 'usr_admin_01',
    name: 'Alexandra Vance',
    email: 'alexandra.vance@qodeasy.com',
    role: 'ADMIN',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    timezone: 'America/New_York'
  },
  BRAND_MANAGER: {
    id: 'usr_brand_02',
    name: 'Marcus Chen',
    email: 'marcus.chen@qodeasy.com',
    role: 'BRAND_MANAGER',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    timezone: 'America/Los_Angeles'
  },
  COPYWRITER: {
    id: 'usr_copy_03',
    name: 'Sophia Patel',
    email: 'sophia.patel@qodeasy.com',
    role: 'COPYWRITER',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    timezone: 'Europe/London'
  },
  COMPLIANCE_OFFICER: {
    id: 'usr_comp_04',
    name: 'David Reynolds',
    email: 'david.reynolds@qodeasy.com',
    role: 'COMPLIANCE_OFFICER',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    timezone: 'America/Chicago'
  },
  CREATOR: {
    id: 'usr_creator_05',
    name: 'Elena Rostova',
    email: 'elena.rostova@qodeasy.com',
    role: 'CREATOR',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    timezone: 'Europe/Berlin'
  },
  VIEWER: {
    id: 'usr_viewer_06',
    name: 'Jordan Miller',
    email: 'jordan.miller@qodeasy.com',
    role: 'VIEWER',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    timezone: 'America/Denver'
  }
};

export const LoginView: React.FC = () => {
  const { setCurrentRoute, loginUser } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole>('BRAND_MANAGER');
  const [email, setEmail] = useState('marcus.chen@qodeasy.com');
  const [password, setPassword] = useState('••••••••••••');

  const activeRoleDef = ROLE_DEFINITIONS[selectedRole];
  const activeProfile = MOCK_ROLE_PROFILES[selectedRole];

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    const profile = MOCK_ROLE_PROFILES[role];
    setEmail(profile.email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginUser(activeProfile);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Top Bar Navigation */}
      <div className="max-w-4xl mx-auto w-full mb-6 flex items-center justify-between">
        <button
          onClick={() => setCurrentRoute('landing')}
          className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Product Overview</span>
        </button>

        <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Role-Based Access Control (RBAC)</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto w-full bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Column: Role Selector */}
        <div className="md:col-span-5 bg-slate-900 p-6 sm:p-8 text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <QodeasyLogo size={32} />
              <div>
                <span className="font-extrabold text-white tracking-tight text-base">Qodeasy AI Studio</span>
                <p className="text-[10px] text-slate-400">Select RBAC Identity</p>
              </div>
            </div>

            <h2 className="text-lg font-bold text-white mb-2">Select Your Access Role</h2>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Experience the studio under different privilege scopes with automated enforcement.
            </p>

            <div className="space-y-2">
              {(Object.keys(ROLE_DEFINITIONS) as UserRole[]).map(role => {
                const def = ROLE_DEFINITIONS[role];
                const isSelected = selectedRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleRoleSelect(role)}
                    className={`w-full text-left p-3 rounded-xl transition-all border flex items-center justify-between ${
                      isSelected
                        ? 'bg-indigo-600 border-indigo-400 text-white shadow-md'
                        : 'bg-slate-800/60 hover:bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs">{def.title}</span>
                        {isSelected && <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded font-mono">ACTIVE</span>}
                      </div>
                      <p className="text-[10px] text-slate-300/80 truncate max-w-[200px] mt-0.5">{def.description}</p>
                    </div>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-white shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-indigo-400" />
            <span>End-to-end credential isolation & audit logging</span>
          </div>
        </div>

        {/* Right Column: Authentication Form & Permissions Preview */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img
                src={activeProfile.avatarUrl}
                alt={activeProfile.name}
                className="w-12 h-12 rounded-full border-2 border-indigo-600 object-cover shadow-sm"
              />
              <div>
                <h3 className="text-base font-extrabold text-slate-900">{activeProfile.name}</h3>
                <p className="text-xs text-slate-500">{activeProfile.email}</p>
                <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 uppercase">
                  <span>Scope: {activeRoleDef.title}</span>
                </div>
              </div>
            </div>

            {/* Role Permissions Box */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 mb-6 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                  Granted RBAC Permissions
                </span>
                <span className="text-[10px] text-slate-500 font-bold"> Enforced by Policy</span>
              </div>
              <div className="space-y-1.5">
                {activeRoleDef.permissions.map((perm, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{perm}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Work Email</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:bg-white outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Key className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-indigo-600 focus:bg-white outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <span>Authenticate as {activeRoleDef.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
            <span>Qodeasy Studio v2.4 Enterprise</span>
            <span>Single Sign-On (SSO) Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};
