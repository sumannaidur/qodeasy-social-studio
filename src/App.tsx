import React from 'react';
import { AppProvider, useApp, ViewRoute } from './context/AppContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { ToastContainer } from './components/common/ToastContainer';
import {
  LayoutDashboard,
  Layers,
  Plus,
  Calendar,
  Palette
} from 'lucide-react';

// Views
import { LandingView } from './components/views/LandingView';
import { LoginView } from './components/views/LoginView';
import { HomeView } from './components/views/HomeView';
import { CampaignListView } from './components/views/CampaignListView';
import { CampaignCreateView } from './components/views/CampaignCreateView';
import { CampaignWorkspaceView } from './components/views/CampaignWorkspaceView';
import { BrandKitsView } from './components/views/BrandKitsView';
import { KnowledgeView } from './components/views/KnowledgeView';
import { SocialAccountsView } from './components/views/SocialAccountsView';
import { CalendarView } from './components/views/CalendarView';
import { NotificationsView } from './components/views/NotificationsView';
import { AdminView } from './components/views/AdminView';

const MainContent: React.FC = () => {
  const { currentRoute } = useApp();

  return (
    <main id="app-main-content" className="flex-1 bg-[#F5F7FA] overflow-y-auto pb-20 md:pb-6 min-h-[calc(100vh-4rem)]">
      {currentRoute === 'home' && <HomeView />}
      {currentRoute === 'campaigns' && <CampaignListView />}
      {currentRoute === 'campaign-new' && <CampaignCreateView />}
      {currentRoute === 'campaign-detail' && <CampaignWorkspaceView />}
      {currentRoute === 'brand-kits' && <BrandKitsView />}
      {currentRoute === 'knowledge' && <KnowledgeView />}
      {currentRoute === 'accounts' && <SocialAccountsView />}
      {currentRoute === 'calendar' && <CalendarView />}
      {currentRoute === 'notifications' && <NotificationsView />}
      {currentRoute === 'admin' && <AdminView />}
    </main>
  );
};

const MobileBottomBar: React.FC = () => {
  const { currentRoute, setCurrentRoute, setIsMobileMenuOpen } = useApp();

  const handleNav = (route: ViewRoute) => {
    setCurrentRoute(route);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-2 py-1.5 z-40 flex items-center justify-around shadow-lg">
      <button
        onClick={() => handleNav('home')}
        className={`flex flex-col items-center gap-0.5 p-1.5 rounded-lg text-[10px] font-semibold transition-colors ${
          currentRoute === 'home' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        <LayoutDashboard className="w-5 h-5" />
        <span>Home</span>
      </button>

      <button
        onClick={() => handleNav('campaigns')}
        className={`flex flex-col items-center gap-0.5 p-1.5 rounded-lg text-[10px] font-semibold transition-colors ${
          currentRoute === 'campaigns' || currentRoute === 'campaign-detail' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        <Layers className="w-5 h-5" />
        <span>Campaigns</span>
      </button>

      <button
        onClick={() => handleNav('campaign-new')}
        className="flex flex-col items-center justify-center -mt-4 w-11 h-11 bg-indigo-600 text-white rounded-full shadow-md hover:bg-indigo-700 transition-colors"
        title="New Campaign"
      >
        <Plus className="w-6 h-6" />
      </button>

      <button
        onClick={() => handleNav('calendar')}
        className={`flex flex-col items-center gap-0.5 p-1.5 rounded-lg text-[10px] font-semibold transition-colors ${
          currentRoute === 'calendar' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        <Calendar className="w-5 h-5" />
        <span>Calendar</span>
      </button>

      <button
        onClick={() => handleNav('brand-kits')}
        className={`flex flex-col items-center gap-0.5 p-1.5 rounded-lg text-[10px] font-semibold transition-colors ${
          currentRoute === 'brand-kits' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        <Palette className="w-5 h-5" />
        <span>Brand Kits</span>
      </button>
    </div>
  );
};

const AppInner: React.FC = () => {
  const { currentRoute } = useApp();

  if (currentRoute === 'landing') {
    return (
      <>
        <LandingView />
        <ToastContainer />
      </>
    );
  }

  if (currentRoute === 'login') {
    return (
      <>
        <LoginView />
        <ToastContainer />
      </>
    );
  }

  return (
    <div id="qodeasy-studio-app-root" className="min-h-screen bg-[#F5F7FA] font-sans text-slate-800 flex flex-col antialiased">
      <Header />
      <div className="flex-1 flex overflow-hidden relative">
        <Sidebar />
        <MainContent />
      </div>
      <MobileBottomBar />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
