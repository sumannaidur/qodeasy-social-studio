import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  UserRole,
  BrandKit,
  KnowledgeSource,
  ConnectedAccount,
  Campaign,
  AuditEvent,
  CampaignComment,
  PublicationJob,
  PlatformCode
} from '../types';
import {
  INITIAL_USER,
  INITIAL_BRAND_KITS,
  INITIAL_KNOWLEDGE_SOURCES,
  INITIAL_CONNECTED_ACCOUNTS,
  INITIAL_CAMPAIGNS,
  INITIAL_AUDIT_EVENTS
} from '../mockData';

export type ViewRoute = 
  | 'landing'
  | 'login'
  | 'home'
  | 'campaigns'
  | 'campaign-new'
  | 'campaign-detail'
  | 'brand-kits'
  | 'knowledge'
  | 'accounts'
  | 'calendar'
  | 'notifications'
  | 'admin';

interface Toast {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message?: string;
}

interface AppContextType {
  currentUser: UserProfile;
  setUserRole: (role: UserRole) => void;
  isAuthenticated: boolean;
  loginUser: (profile: UserProfile) => void;
  logoutUser: () => void;
  
  currentRoute: ViewRoute;
  setCurrentRoute: (route: ViewRoute) => void;
  selectedCampaignId: string | null;
  setSelectedCampaignId: (id: string | null) => void;
  activeCampaignTab: string;
  setActiveCampaignTab: (tab: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;

  campaigns: Campaign[];
  addCampaign: (campaign: Campaign) => void;
  updateCampaign: (updated: Campaign) => void;
  deleteCampaign: (id: string) => void;
  
  brandKits: BrandKit[];
  addBrandKit: (kit: BrandKit) => void;
  updateBrandKit: (kit: BrandKit) => void;

  knowledgeSources: KnowledgeSource[];
  addKnowledgeSource: (source: KnowledgeSource) => void;

  connectedAccounts: ConnectedAccount[];
  toggleAccountStatus: (id: string) => void;
  addConnectedAccount: (account: ConnectedAccount) => void;

  auditEvents: AuditEvent[];
  addAuditEvent: (action: string, resourceType: string, resourceId: string, outcome?: 'SUCCESS' | 'DENIED' | 'FAILURE' | 'WARNING', details?: object) => void;

  toasts: Toast[];
  showToast: (title: string, message?: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
  dismissToast: (id: string) => void;

  // Actions
  addCommentToCampaign: (campaignId: string, commentText: string, targetRef?: string) => void;
  publishCampaignNow: (campaignId: string, platforms: PlatformCode[]) => void;
  scheduleCampaign: (campaignId: string, publications: PublicationJob[]) => void;
  acceptClaimOverride: (campaignId: string, claimId: string, userReason: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('qodeasy_auth') === 'true';
  });

  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('qodeasy_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [currentRoute, setCurrentRoute] = useState<ViewRoute>(() => {
    return localStorage.getItem('qodeasy_auth') === 'true' ? 'home' : 'landing';
  });

  const loginUser = (profile: UserProfile) => {
    setCurrentUser(profile);
    setIsAuthenticated(true);
    localStorage.setItem('qodeasy_user', JSON.stringify(profile));
    localStorage.setItem('qodeasy_auth', 'true');
    setCurrentRoute('home');
    showToast('Signed In', `Welcome back, ${profile.name} (${profile.role})!`, 'success');
  };

  const logoutUser = () => {
    setIsAuthenticated(false);
    localStorage.setItem('qodeasy_auth', 'false');
    setCurrentRoute('landing');
    showToast('Signed Out', 'You have been safely signed out.', 'info');
  };
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>('cmp_001_q3_ai_launch');
  const [activeCampaignTab, setActiveCampaignTab] = useState<string>('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const [campaigns, setCampaigns] = useState<Campaign[]>(() => {
    const saved = localStorage.getItem('qodeasy_campaigns');
    return saved ? JSON.parse(saved) : INITIAL_CAMPAIGNS;
  });

  const [brandKits, setBrandKits] = useState<BrandKit[]>(() => {
    const saved = localStorage.getItem('qodeasy_brand_kits');
    return saved ? JSON.parse(saved) : INITIAL_BRAND_KITS;
  });

  const [knowledgeSources, setKnowledgeSources] = useState<KnowledgeSource[]>(() => {
    const saved = localStorage.getItem('qodeasy_knowledge_sources');
    return saved ? JSON.parse(saved) : INITIAL_KNOWLEDGE_SOURCES;
  });

  const [connectedAccounts, setConnectedAccounts] = useState<ConnectedAccount[]>(() => {
    const saved = localStorage.getItem('qodeasy_connected_accounts');
    return saved ? JSON.parse(saved) : INITIAL_CONNECTED_ACCOUNTS;
  });

  const [auditEvents, setAuditEventState] = useState<AuditEvent[]>(() => {
    const saved = localStorage.getItem('qodeasy_audit_events');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_EVENTS;
  });

  const [toasts, setToasts] = useState<Toast[]>([]);

  // Persist state updates to localStorage
  useEffect(() => {
    localStorage.setItem('qodeasy_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('qodeasy_campaigns', JSON.stringify(campaigns));
  }, [campaigns]);

  useEffect(() => {
    localStorage.setItem('qodeasy_brand_kits', JSON.stringify(brandKits));
  }, [brandKits]);

  useEffect(() => {
    localStorage.setItem('qodeasy_knowledge_sources', JSON.stringify(knowledgeSources));
  }, [knowledgeSources]);

  useEffect(() => {
    localStorage.setItem('qodeasy_connected_accounts', JSON.stringify(connectedAccounts));
  }, [connectedAccounts]);

  useEffect(() => {
    localStorage.setItem('qodeasy_audit_events', JSON.stringify(auditEvents));
  }, [auditEvents]);

  const setUserRole = (role: UserRole) => {
    setCurrentUser(prev => ({ ...prev, role }));
    showToast(`Role switched to ${role}`, `UI views updated according to permissions.`, 'info');
    addAuditEvent('user.role_change', 'user', currentUser.id, 'SUCCESS', { newRole: role });
  };

  const showToast = (title: string, message?: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const id = 'toast_' + Date.now() + Math.random().toString(36).substring(2, 5);
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 5000);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addAuditEvent = (action: string, resourceType: string, resourceId: string, outcome: 'SUCCESS' | 'DENIED' | 'FAILURE' | 'WARNING' = 'SUCCESS', details: object = {}) => {
    const newEvent: AuditEvent = {
      id: 'aud_' + Date.now(),
      actorName: currentUser.name,
      actorRole: currentUser.role,
      action,
      resourceType,
      resourceId,
      outcome,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC',
      detailsJson: JSON.stringify(details)
    };
    setAuditEventState(prev => [newEvent, ...prev]);
  };

  const addCampaign = (newCmp: Campaign) => {
    setCampaigns(prev => [newCmp, ...prev]);
    showToast('Campaign created successfully', `Campaign "${newCmp.title}" created.`, 'success');
    addAuditEvent('campaign.create', 'campaign', newCmp.id, 'SUCCESS', { title: newCmp.title });
  };

  const updateCampaign = (updated: Campaign) => {
    setCampaigns(prev => prev.map(c => c.id === updated.id ? updated : c));
  };

  const deleteCampaign = (id: string) => {
    const campaign = campaigns.find(c => c.id === id);
    setCampaigns(prev => prev.filter(c => c.id !== id));
    showToast('Campaign deleted', `Removed draft "${campaign?.title || id}".`, 'info');
    addAuditEvent('campaign.delete', 'campaign', id, 'SUCCESS');
  };

  const addBrandKit = (kit: BrandKit) => {
    setBrandKits(prev => [kit, ...prev]);
    showToast('Brand Kit Created', `Brand kit "${kit.name}" submitted.`, 'success');
    addAuditEvent('brand_kit.create', 'brand_kit', kit.id, 'SUCCESS', { name: kit.name });
  };

  const updateBrandKit = (updatedKit: BrandKit) => {
    setBrandKits(prev => prev.map(k => k.id === updatedKit.id ? updatedKit : k));
    showToast('Brand Kit Updated', `Brand kit "${updatedKit.name}" status updated to ${updatedKit.status}.`, 'info');
    addAuditEvent('brand_kit.update', 'brand_kit', updatedKit.id, 'SUCCESS', { status: updatedKit.status });
  };

  const addKnowledgeSource = (source: KnowledgeSource) => {
    setKnowledgeSources(prev => [source, ...prev]);
    showToast('Knowledge Source Added', `Source "${source.name}" ingested and indexed.`, 'success');
    addAuditEvent('knowledge.add', 'knowledge_source', source.id, 'SUCCESS', { name: source.name });
  };

  const toggleAccountStatus = (id: string) => {
    setConnectedAccounts(prev => prev.map(acc => {
      if (acc.id === id) {
        const nextStatus = acc.healthStatus === 'connected' ? 'disconnected' : 'connected';
        showToast('Account Status Changed', `${acc.accountName} is now ${nextStatus}.`, nextStatus === 'connected' ? 'success' : 'warning');
        return { ...acc, healthStatus: nextStatus };
      }
      return acc;
    }));
  };

  const addConnectedAccount = (account: ConnectedAccount) => {
    setConnectedAccounts(prev => [account, ...prev]);
    showToast('Social Account Connected', `Connected ${account.accountName} (${account.platform}).`, 'success');
    addAuditEvent('account.connect', 'social_account', account.id, 'SUCCESS', { platform: account.platform });
  };

  const addCommentToCampaign = (campaignId: string, commentText: string, targetRef?: string) => {
    const newComment: CampaignComment = {
      id: 'cm_' + Date.now(),
      authorName: `${currentUser.name} (${currentUser.role})`,
      authorAvatar: currentUser.avatarUrl,
      text: commentText,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC',
      targetRef,
      isResolved: false
    };

    setCampaigns(prev => prev.map(c => {
      if (c.id === campaignId) {
        return {
          ...c,
          comments: [...(c.comments || []), newComment]
        };
      }
      return c;
    }));

    showToast('Comment Posted', 'Comment attached to campaign activity timeline.', 'info');
    addAuditEvent('campaign.comment', 'campaign', campaignId, 'SUCCESS', { commentText });
  };

  const publishCampaignNow = (campaignId: string, platforms: PlatformCode[]) => {
    setCampaigns(prev => prev.map(c => {
      if (c.id === campaignId) {
        const updatedPubs: PublicationJob[] = (c.publications || []).map(p => {
          if (platforms.includes(p.platform)) {
            return {
              ...p,
              status: 'PUBLISHED' as const,
              publishedUrl: `https://${p.platform}.com/posts/qodeasy-${c.id.substring(0, 8)}-${p.platform}`,
              attemptsCount: p.attemptsCount + 1,
              lastAttemptAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC'
            };
          }
          return p;
        });

        // Add missing publication jobs if not present
        platforms.forEach(plat => {
          if (!updatedPubs.find(p => p.platform === plat)) {
            updatedPubs.push({
              id: 'pub_' + plat + '_' + Date.now(),
              platform: plat,
              accountName: `Qodeasy ${plat.toUpperCase()} Account`,
              scheduledTime: 'Immediate',
              timezone: currentUser.timezone,
              isRecurring: false,
              status: 'PUBLISHED',
              publishedUrl: `https://${plat}.com/posts/qodeasy-${c.id.substring(0, 8)}-${plat}`,
              idempotencyKey: `idem_${plat}_${c.id}_${Date.now()}`,
              attemptsCount: 1,
              lastAttemptAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC'
            });
          }
        });

        return {
          ...c,
          status: 'published' as const,
          publications: updatedPubs
        };
      }
      return c;
    }));

    showToast('Published Successfully!', `Campaign published to ${platforms.join(', ')}.`, 'success');
    addAuditEvent('publication.publish_now', 'campaign', campaignId, 'SUCCESS', { platforms });
  };

  const scheduleCampaign = (campaignId: string, publications: PublicationJob[]) => {
    setCampaigns(prev => prev.map(c => {
      if (c.id === campaignId) {
        return {
          ...c,
          status: 'scheduled' as const,
          publications
        };
      }
      return c;
    }));

    showToast('Campaign Scheduled', `Publications scheduled across ${publications.length} platform(s).`, 'success');
    addAuditEvent('publication.schedule', 'campaign', campaignId, 'SUCCESS', { publicationCount: publications.length });
  };

  const acceptClaimOverride = (campaignId: string, claimId: string, userReason: string) => {
    setCampaigns(prev => prev.map(c => {
      if (c.id === campaignId && c.claims) {
        const updatedClaims = c.claims.map(cl => {
          if (cl.id === claimId) {
            return {
              ...cl,
              validationStatus: 'overridden' as const,
              validatorNotes: `Overridden by ${currentUser.name} (${currentUser.role}): ${userReason}`,
              overrideHistory: [
                ...(cl.overrideHistory || []),
                {
                  user: currentUser.name,
                  date: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC',
                  reason: userReason
                }
              ]
            };
          }
          return cl;
        });

        return {
          ...c,
          claims: updatedClaims
        };
      }
      return c;
    }));

    showToast('Warning Overridden', `Recorded non-critical override for claim ${claimId}.`, 'warning');
    addAuditEvent('claim.override', 'factual_claim', claimId, 'SUCCESS', { userReason });
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setUserRole,
        isAuthenticated,
        loginUser,
        logoutUser,
        currentRoute,
        setCurrentRoute,
        selectedCampaignId,
        setSelectedCampaignId,
        activeCampaignTab,
        setActiveCampaignTab,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        campaigns,
        addCampaign,
        updateCampaign,
        deleteCampaign,
        brandKits,
        addBrandKit,
        updateBrandKit,
        knowledgeSources,
        addKnowledgeSource,
        connectedAccounts,
        toggleAccountStatus,
        addConnectedAccount,
        auditEvents,
        addAuditEvent,
        toasts,
        showToast,
        dismissToast,
        addCommentToCampaign,
        publishCampaignNow,
        scheduleCampaign,
        acceptClaimOverride
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
