export type UserRole = 'ADMIN' | 'BRAND_MANAGER' | 'COPYWRITER' | 'COMPLIANCE_OFFICER' | 'CREATOR' | 'VIEWER';

export type PlatformCode = 'linkedin' | 'instagram' | 'facebook' | 'x' | 'youtube' | 'teams';

export type SourceType = 'upload' | 'sharepoint' | 'onedrive' | 'google_drive' | 'confluence' | 'notion' | 'website';

export type CampaignStatus = 
  | 'draft'
  | 'clarifying'
  | 'brief_ready'
  | 'queued'
  | 'generating'
  | 'needs_input'
  | 'review'
  | 'ready_to_publish'
  | 'scheduled'
  | 'publishing'
  | 'published'
  | 'partially_published'
  | 'paused'
  | 'blocked'
  | 'failed'
  | 'archived';

export type GenerationStage = 
  | 'planning'
  | 'researching'
  | 'writing'
  | 'designing'
  | 'rendering'
  | 'validating'
  | 'adapting'
  | 'ready';

export type ValidationStatus = 'passed' | 'warning' | 'failed' | 'overridden';

export type QualitySeverity = 'info' | 'warning' | 'error' | 'critical';

export type AssetType = 'carousel' | 'image' | 'video' | 'copy';

export type AccountScope = 'company' | 'personal';

export type AccountStatus = 'connected' | 'action_required' | 'limited' | 'suspended' | 'disconnected';

export type BrandKitStatus = 'draft' | 'pending_approval' | 'approved' | 'rejected' | 'retired';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  timezone: string;
}

export interface BrandKit {
  id: string;
  name: string;
  version: string;
  description: string;
  status: BrandKitStatus;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
  headingFont: string;
  logoUrl: string;
  logoPlacement: string;
  tone: string;
  preferredTerminology: string[];
  prohibitedWords: string[];
  legalDisclaimer: string;
  competitorsToAvoid: string[];
  approvedBy?: string;
  approvedAt?: string;
  updatedAt: string;
}

export interface KnowledgeSource {
  id: string;
  name: string;
  sourceType: SourceType;
  externalLocator?: string;
  status: 'ready' | 'processing' | 'warning' | 'error';
  fileSize?: string;
  pageCount?: number;
  ocrConfidence: number; // 0-100
  extractedUnitsCount: number;
  uploadedBy: string;
  uploadedAt: string;
  accessClassification: 'public' | 'internal' | 'confidential' | 'restricted';
}

export interface ClarificationQuestion {
  id: string;
  question: string;
  contextReason: string;
  options: string[];
  suggestedAnswer: string;
  userAnswer?: string;
}

export interface CampaignBrief {
  objective: string;
  targetAudience: string;
  tone: string;
  narrativeStructure: string;
  slideSceneCount: number;
  researchMode: 'internal_first' | 'web_supplemented' | 'brand_only';
  freshnessWindowDays: number;
  callToAction: string;
  estimatedCostUsd: number;
  estimatedTimeMin: number;
  constraints: string[];
}

export interface CanvasElement {
  id: string;
  type: 'text' | 'image' | 'shape';
  content: string; // text string or image URL/SVG
  x: number; // percentage or px
  y: number;
  width: number;
  height: number;
  fontSize?: number;
  fontWeight?: string;
  color?: string;
  backgroundColor?: string;
  borderRadius?: number;
  zIndex: number;
  isLocked?: boolean;
}

export interface CarouselSlide {
  id: string;
  slideNumber: number;
  headline: string;
  body: string;
  visualPrompt: string;
  backgroundColor: string;
  elements: CanvasElement[];
}

export interface StaticImageVariant {
  id: string;
  aspectRatio: '1:1' | '9:16' | '16:9' | '4:5';
  title: string;
  subtitle: string;
  imageUrl: string;
  visualPrompt: string;
  safeZoneNotice?: string;
  elements: CanvasElement[];
}

export interface VideoScene {
  id: string;
  sceneNumber: number;
  durationSec: number;
  headline: string;
  narrationScript: string;
  visualDescription: string;
  backgroundMediaUrl: string;
  captionText: string;
}

export interface AnimatedVideoAsset {
  id: string;
  title: string;
  aspectRatio: '9:16' | '1:1' | '16:9';
  totalDurationSec: number;
  fps: number;
  resolution: string;
  audioTrack: string;
  hasNarrator: boolean;
  scenes: VideoScene[];
}

export interface PlatformCopyVariant {
  platform: PlatformCode;
  postTitle?: string;
  postBody: string;
  hashtags: string[];
  characterCount: number;
  characterLimit: number;
  sourcePlacement: string;
  formatNote: string;
  isValid: boolean;
}

export interface MasterCampaignAssets {
  masterCopy: {
    hook: string;
    body: string;
    cta: string;
  };
  carousel?: CarouselSlide[];
  staticImages?: StaticImageVariant[];
  video?: AnimatedVideoAsset;
  platformVariants: PlatformCopyVariant[];
}

export interface FactualClaim {
  id: string;
  claimText: string;
  sourceCategory: 'internal' | 'official_external' | 'third_party_external';
  evidencePassage: string;
  location: {
    sourceName: string;
    pageOrSection: string;
    cellOrUrl?: string;
  };
  retrievedAt: string;
  confidenceScore: number; // 0-1.0
  validationStatus: ValidationStatus;
  affectedAssetRef: string;
  validatorNotes: string;
  overrideHistory?: {
    user: string;
    date: string;
    reason: string;
  }[];
}

export interface QualityFinding {
  id: string;
  category: 'Factual Accuracy' | 'Brand Compliance' | 'Visual Layout' | 'Accessibility' | 'Licensing & Provenance' | 'Platform Limits';
  ruleCode: string;
  message: string;
  severity: QualitySeverity;
  affectedItem: string;
  actionRequired: string;
  isResolved: boolean;
}

export interface CostEntry {
  id: string;
  task: string;
  category: 'LLM Strategy' | 'Image Generation' | 'Voice/Speech' | 'Video Render' | 'Web Research' | 'Publishing API';
  provider: string;
  units: string;
  amountUsd: number;
}

export interface ConnectedAccount {
  id: string;
  platform: PlatformCode;
  accountScope: AccountScope;
  accountName: string;
  accountHandle: string;
  avatarUrl?: string;
  healthStatus: AccountStatus;
  tokenExpiresInDays: number;
  assignedUsers: string[];
}

export interface PublicationJob {
  id: string;
  platform: PlatformCode;
  accountName: string;
  scheduledTime: string;
  timezone: string;
  isRecurring: boolean;
  recurrenceRule?: string;
  status: 'DRAFT' | 'PREVIEW_READY' | 'SCHEDULED' | 'PUBLISHING' | 'PUBLISHED' | 'FAILED_RETRYABLE' | 'FAILED_FINAL' | 'CANCELLED';
  publishedUrl?: string;
  idempotencyKey: string;
  attemptsCount: number;
  lastAttemptAt?: string;
  errorMessage?: string;
}

export interface CampaignComment {
  id: string;
  authorName: string;
  authorAvatar?: string;
  text: string;
  createdAt: string;
  targetRef?: string; // slide #, claim #, or asset
  isResolved: boolean;
}

export interface Campaign {
  id: string;
  title: string;
  originalPrompt: string;
  voiceTranscript?: string;
  brandKitId: string;
  brandKitName: string;
  selectedPlatforms: PlatformCode[];
  requestedFormats: AssetType[];
  knowledgeSourceIds: string[];
  status: CampaignStatus;
  currentStage: GenerationStage;
  stageProgressPercent: number;
  stageMessage: string;
  creatorName: string;
  createdAt: string;
  updatedAt: string;
  brief?: CampaignBrief;
  clarifications?: ClarificationQuestion[];
  assets?: MasterCampaignAssets;
  claims?: FactualClaim[];
  qualityFindings?: QualityFinding[];
  costEntries?: CostEntry[];
  totalCostUsd: number;
  costBudgetUsd: number;
  publications?: PublicationJob[];
  comments?: CampaignComment[];
  versionNumber: number;
}

export interface AuditEvent {
  id: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  resourceType: string;
  resourceId: string;
  outcome: 'SUCCESS' | 'DENIED' | 'FAILURE' | 'WARNING';
  timestamp: string;
  detailsJson: string;
}
