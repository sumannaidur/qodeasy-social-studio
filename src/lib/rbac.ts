import { UserRole } from '../types';

export interface RoleInfo {
  role: UserRole;
  title: string;
  description: string;
  color: string;
  badgeBg: string;
  badgeText: string;
  permissions: string[];
}

export const ROLE_DEFINITIONS: Record<UserRole, RoleInfo> = {
  ADMIN: {
    role: 'ADMIN',
    title: 'Enterprise Admin',
    description: 'Full system control, global governance, user management, and security audit logs.',
    color: 'indigo',
    badgeBg: 'bg-indigo-100 border-indigo-300',
    badgeText: 'text-indigo-900',
    permissions: [
      'Manage global security & RBAC policies',
      'Approve & retire Brand Kits',
      'Override factual compliance claims',
      'Publish & schedule campaigns across all channels',
      'Delete campaigns & manage connected accounts',
      'View immutable audit logs & cost ledgers'
    ]
  },
  BRAND_MANAGER: {
    role: 'BRAND_MANAGER',
    title: 'Brand Manager',
    description: 'Campaign creation, brand kit rule enforcement, publication approval, and team workflow supervision.',
    color: 'emerald',
    badgeBg: 'bg-emerald-100 border-emerald-300',
    badgeText: 'text-emerald-900',
    permissions: [
      'Create & configure multi-format campaigns',
      'Review & submit Brand Kits for approval',
      'Manage knowledge sources & connected accounts',
      'Publish & schedule authorized campaigns',
      'Review quality findings & add feedback'
    ]
  },
  COPYWRITER: {
    role: 'COPYWRITER',
    title: 'Lead Copywriter',
    description: 'Content generation, platform copy tailoring, headline refinements, and slide text edits.',
    color: 'amber',
    badgeBg: 'bg-amber-100 border-amber-300',
    badgeText: 'text-amber-900',
    permissions: [
      'Create new campaign copy briefs',
      'Edit canvas slides & platform copy variants',
      'Add comments & suggestion notes',
      'View factual evidence & claims'
    ]
  },
  COMPLIANCE_OFFICER: {
    role: 'COMPLIANCE_OFFICER',
    title: 'Compliance Officer',
    description: 'Factual claim verification, risk evaluation, regulatory claim overrides, and brand rule auditing.',
    color: 'purple',
    badgeBg: 'bg-purple-100 border-purple-300',
    badgeText: 'text-purple-900',
    permissions: [
      'Verify & audit factual claims with source passages',
      'Execute official claim overrides with reasoning',
      'Review prohibited words & regulatory findings',
      'View compliance audit trail'
    ]
  },
  CREATOR: {
    role: 'CREATOR',
    title: 'Content Creator',
    description: 'Design canvas editing, carousel slide drafting, visual prompt generation, and social previewing.',
    color: 'blue',
    badgeBg: 'bg-blue-100 border-blue-300',
    badgeText: 'text-blue-900',
    permissions: [
      'Create & draft campaigns',
      'Design slides with Canvas Editor',
      'Preview social platform variants',
      'Submit campaigns for review'
    ]
  },
  VIEWER: {
    role: 'VIEWER',
    title: 'Read-Only Viewer',
    description: 'Stakeholder view-only access to campaign progress, publications calendar, and brand assets.',
    color: 'slate',
    badgeBg: 'bg-slate-100 border-slate-300',
    badgeText: 'text-slate-800',
    permissions: [
      'View active campaigns & workspace outputs',
      'Inspect publishing calendar',
      'Browse brand kits & knowledge sources'
    ]
  }
};

export type PermissionAction =
  | 'create_campaign'
  | 'edit_campaign'
  | 'delete_campaign'
  | 'approve_brand_kit'
  | 'override_claim'
  | 'publish_campaign'
  | 'manage_accounts'
  | 'access_admin_panel'
  | 'add_knowledge';

export function hasPermission(role: UserRole, action: PermissionAction): boolean {
  if (role === 'ADMIN') return true;

  switch (action) {
    case 'create_campaign':
      return ['BRAND_MANAGER', 'CREATOR', 'COPYWRITER'].includes(role);
    case 'edit_campaign':
      return ['BRAND_MANAGER', 'CREATOR', 'COPYWRITER'].includes(role);
    case 'delete_campaign':
      return false; // Only Admin
    case 'approve_brand_kit':
      return role === 'BRAND_MANAGER';
    case 'override_claim':
      return role === 'COMPLIANCE_OFFICER';
    case 'publish_campaign':
      return ['BRAND_MANAGER', 'CREATOR'].includes(role);
    case 'manage_accounts':
      return role === 'BRAND_MANAGER';
    case 'access_admin_panel':
      return false; // Only Admin
    case 'add_knowledge':
      return ['BRAND_MANAGER', 'COMPLIANCE_OFFICER'].includes(role);
    default:
      return false;
  }
}
