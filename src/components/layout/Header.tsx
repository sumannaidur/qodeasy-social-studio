import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { QodeasyLogo } from '../common/QodeasyLogo';
import {
  Sparkles,
  Plus,
  Bell,
  ChevronDown,
  ShieldCheck,
  UserCheck,
  Building2,
  Check,
  Menu,
  X,
  LogOut,
  FileText,
  ShieldAlert,
  Eye
} from 'lucide-react';

export const Header: React.FC = () => {
  const { currentUser, setUserRole, setCurrentRoute, brandKits, isMobileMenuOpen, setIsMobileMenuOpen, logoutUser } = useApp();
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const activeKit = brandKits.find(k => k.status === 'approved') || brandKits[0];

  const roles: { role: UserRole; title: string; desc: string; icon: React.ReactNode }[] = [
    {
      role: 'ADMIN',
      title: 'Enterprise Admin',
      desc: 'Full system control, global policies & audit logs',
      icon: <ShieldCheck className="w-4 h-4 text-indigo-600" />
    },
    {
      role: 'BRAND_MANAGER',
      title: 'Brand Manager',
      desc: 'Campaign creation, brand rule enforcement & publishing',
      icon: <Building2 className="w-4 h-4 text-emerald-600" />
    },
    {
      role: 'COPYWRITER',
      title: 'Lead Copywriter',
      desc: 'Content drafting, canvas text edits & platform variants',
      icon: <FileText className="w-4 h-4 text-amber-600" />
    },
    {
      role: 'COMPLIANCE_OFFICER',
      title: 'Compliance Officer',
      desc: 'Factual claim verification & regulatory overrides',
      icon: <ShieldAlert className="w-4 h-4 text-purple-600" />
    },
    {
      role: 'CREATOR',
      title: 'Content Creator',
      desc: 'Design canvas editing, carousel drafting & prompts',
      icon: <UserCheck className="w-4 h-4 text-blue-600" />
    },
    {
      role: 'VIEWER',
      title: 'Read-Only Viewer',
      desc: 'Stakeholder view-only dashboard & calendar access',
      icon: <Eye className="w-4 h-4 text-slate-500" />
    }
  ];

  return (
    <header id="app-global-header" className="h-16 bg-white border-b border-slate-200 px-3 sm:px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Mobile menu toggle & Brand */}
      <div className="flex items-center gap-2 sm:gap-6">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5 text-indigo-600" /> : <Menu className="w-5 h-5" />}
        </button>

        <div
          onClick={() => setCurrentRoute('home')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="group-hover:scale-105 transition-transform shrink-0">
            <QodeasyLogo size={32} />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-slate-900 tracking-tight text-sm sm:text-base">Qodeasy AI</span>
              <span className="text-[9px] sm:text-[10px] font-bold px-1 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 uppercase tracking-wide">
                STUDIO
              </span>
            </div>
            <p className="hidden sm:block text-[11px] text-slate-500 font-medium">Social Asset & Publishing Platform</p>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-slate-500 font-medium">Active Brand Kit:</span>
          <span className="font-semibold text-slate-800">{activeKit?.name || 'Qodeasy Default'}</span>
          <span className="text-[10px] text-slate-400">({activeKit?.version || 'v1.2'})</span>
        </div>
      </div>

      {/* Action Controls & Role Switcher */}
      <div className="flex items-center gap-1.5 sm:gap-3">
        {/* Create Campaign CTA */}
        <button
          id="header-create-campaign-btn"
          onClick={() => {
            setCurrentRoute('campaign-new');
            setIsMobileMenuOpen(false);
          }}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg text-xs font-semibold shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden xs:inline sm:inline">New Campaign</span>
        </button>

        {/* Notifications Icon */}
        <button
          id="header-notifications-btn"
          onClick={() => {
            setCurrentRoute('notifications');
            setIsMobileMenuOpen(false);
          }}
          className="relative p-1.5 sm:p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
        </button>

        {/* Role Selector Dropdown */}
        <div className="relative">
          <button
            id="role-switcher-dropdown-btn"
            onClick={() => setRoleMenuOpen(!roleMenuOpen)}
            className="flex items-center gap-1 sm:gap-2 bg-slate-100 hover:bg-slate-200/80 px-2 sm:px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-indigo-600 shrink-0" />
            <span className="capitalize hidden sm:inline">{currentUser.role.replace(/_/g, ' ')} Mode</span>
            <span className="capitalize sm:hidden text-[11px]">{currentUser.role === 'BRAND_MANAGER' ? 'Brand' : currentUser.role}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {roleMenuOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-1.5 border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Switch Role Context
              </div>
              {roles.map(r => (
                <button
                  key={r.role}
                  onClick={() => {
                    setUserRole(r.role);
                    setRoleMenuOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 flex items-start gap-3 hover:bg-slate-50 transition-colors ${
                    currentUser.role === r.role ? 'bg-indigo-50/60' : ''
                  }`}
                >
                  <div className="mt-0.5">{r.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800">{r.title}</span>
                      {currentUser.role === r.role && <Check className="w-3.5 h-3.5 text-indigo-600" />}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{r.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Profile Avatar & Menu */}
        <div className="relative pl-1.5 sm:pl-2 border-l border-slate-200">
          <button
            onClick={() => setProfileMenuOpen(!profileMenuOpen)}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer text-left"
          >
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-slate-200 object-cover"
            />
            <div className="hidden lg:block">
              <p className="text-xs font-bold text-slate-800 leading-tight">{currentUser.name}</p>
              <p className="text-[10px] text-slate-500">{currentUser.email}</p>
            </div>
          </button>

          {profileMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-2 border-b border-slate-100">
                <p className="text-xs font-extrabold text-slate-900">{currentUser.name}</p>
                <p className="text-[10px] text-slate-500 truncate">{currentUser.email}</p>
                <span className="inline-block mt-1 px-2 py-0.5 rounded text-[9px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {currentUser.role}
                </span>
              </div>

              <button
                onClick={() => {
                  setProfileMenuOpen(false);
                  setCurrentRoute('login');
                }}
                className="w-full text-left px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                <span>Switch RBAC Account</span>
              </button>

              <button
                onClick={() => {
                  setProfileMenuOpen(false);
                  logoutUser();
                }}
                className="w-full text-left px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer border-t border-slate-100 mt-1"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-600" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
