import React from 'react';
import { useApp, ViewRoute } from '../../context/AppContext';
import {
  LayoutDashboard,
  Layers,
  Calendar,
  Palette,
  FileText,
  Share2,
  Bell,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';

interface NavItem {
  route: ViewRoute;
  label: string;
  icon: React.ReactNode;
  badge?: number | string;
  allowedRoles?: string[];
}

export const Sidebar: React.FC = () => {
  const { currentRoute, setCurrentRoute, currentUser, campaigns, brandKits, connectedAccounts, isMobileMenuOpen, setIsMobileMenuOpen } = useApp();

  const pendingApprovalsCount = brandKits.filter(b => b.status === 'pending_approval').length;
  const campaignsNeedingAttention = campaigns.filter(c => ['ready_to_publish', 'blocked', 'needs_input'].includes(c.status)).length;
  const accountActionCount = connectedAccounts.filter(a => a.healthStatus === 'action_required').length;

  const navItems: NavItem[] = [
    {
      route: 'home',
      label: 'Home',
      icon: <LayoutDashboard className="w-4 h-4" />
    },
    {
      route: 'campaigns',
      label: 'Campaigns',
      icon: <Layers className="w-4 h-4" />,
      badge: campaignsNeedingAttention > 0 ? campaignsNeedingAttention : undefined
    },
    {
      route: 'calendar',
      label: 'Calendar & Schedules',
      icon: <Calendar className="w-4 h-4" />
    },
    {
      route: 'brand-kits',
      label: 'Brand Kits',
      icon: <Palette className="w-4 h-4" />,
      badge: pendingApprovalsCount > 0 ? `${pendingApprovalsCount} pending` : undefined
    },
    {
      route: 'knowledge',
      label: 'Knowledge Sources',
      icon: <FileText className="w-4 h-4" />
    },
    {
      route: 'accounts',
      label: 'Social Accounts',
      icon: <Share2 className="w-4 h-4" />,
      badge: accountActionCount > 0 ? accountActionCount : undefined
    },
    {
      route: 'notifications',
      label: 'Notifications',
      icon: <Bell className="w-4 h-4" />
    },
    {
      route: 'admin',
      label: 'Administration',
      icon: <SlidersHorizontal className="w-4 h-4" />,
      allowedRoles: ['ADMIN', 'BRAND_MANAGER']
    }
  ];

  const handleNavigate = (route: ViewRoute) => {
    setCurrentRoute(route);
    setIsMobileMenuOpen(false);
  };

  const navContent = (
    <div className="flex flex-col justify-between h-full p-4">
      <div className="space-y-1">
        <div className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          Workspace Navigation
        </div>

        {navItems.map(item => {
          if (item.allowedRoles && !item.allowedRoles.includes(currentUser.role)) {
            return null; // hide forbidden items
          }

          const isActive = currentRoute === item.route || (item.route === 'campaigns' && currentRoute === 'campaign-detail');

          return (
            <button
              key={item.route}
              id={`nav-link-${item.route}`}
              onClick={() => handleNavigate(item.route)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200/80 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={isActive ? 'text-indigo-600' : 'text-slate-400'}>{item.icon}</span>
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Role Footer Card */}
      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 mt-6">
        <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1">
          <span>{currentUser.role.replace(/_/g, ' ')} Access</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed">
          {currentUser.role === 'ADMIN'
            ? 'Full organizational & governance permissions.'
            : currentUser.role === 'BRAND_MANAGER'
            ? 'Brand Kits governance & approval authority.'
            : 'Authorized creator for campaigns & publishing.'}
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Permanent Sidebar */}
      <aside id="app-global-sidebar" className="hidden md:flex w-60 bg-white border-r border-slate-200 flex-col justify-between shrink-0 min-h-[calc(100vh-4rem)]">
        {navContent}
      </aside>

      {/* Mobile Slide-Over Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative w-72 max-w-[80vw] bg-white h-full shadow-2xl z-10 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-left duration-200">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
};
