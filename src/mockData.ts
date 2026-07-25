import {
  BrandKit,
  KnowledgeSource,
  ConnectedAccount,
  Campaign,
  AuditEvent,
  UserProfile
} from './types';

export const INITIAL_USER: UserProfile = {
  id: 'usr_creator_01',
  name: 'Suman Naidu',
  email: 'suman@qodeasy.com',
  role: 'CREATOR',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  timezone: 'Asia/Kolkata (GMT+5:30)'
};

export const INITIAL_BRAND_KITS: BrandKit[] = [
  {
    id: 'bk_qodeasy_default',
    name: 'Qodeasy Default Kit',
    version: 'v1.2 Approved',
    description: 'Official enterprise brand guidelines for Qodeasy products and corporate marketing.',
    status: 'approved',
    primaryColor: '#3F51B5',
    secondaryColor: '#283593',
    accentColor: '#00838F',
    backgroundColor: '#F5F7FA',
    textColor: '#263238',
    fontFamily: 'Inter',
    headingFont: 'Inter',
    logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
    logoPlacement: 'Top-Right Corner (Padding 24px)',
    tone: 'Professional, forward-looking, confident, evidence-driven, clear',
    preferredTerminology: ['Qodeasy Autonomous AI', 'Verified Provenance', 'Enterprise Governance', 'Zero-Loss Workflow'],
    prohibitedWords: ['magic', 'unbeatable', 'guaranteed ROI', 'foolproof', 'cheapest'],
    legalDisclaimer: 'Confidential and Proprietary to Qodeasy Inc. For enterprise dissemination under licensed terms.',
    competitorsToAvoid: ['CompetitorX', 'LegacyTool Y'],
    approvedBy: 'Brand Manager (Alex Morgan)',
    approvedAt: '2026-06-15 10:30 UTC',
    updatedAt: '2026-06-15'
  },
  {
    id: 'bk_techlaunch_2026',
    name: 'TechLaunch Product Theme',
    version: 'v2.0 Draft',
    description: 'Modern vibrant theme tailored for upcoming Qodeasy Cloud product announcements.',
    status: 'pending_approval',
    primaryColor: '#00838F',
    secondaryColor: '#006064',
    accentColor: '#F9A825',
    backgroundColor: '#FFFFFF',
    textColor: '#1A237E',
    fontFamily: 'Inter',
    headingFont: 'Inter',
    logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
    logoPlacement: 'Bottom-Left Corner',
    tone: 'Energetic, tech-first, developer-friendly, sharp',
    preferredTerminology: ['Cloud Engine', 'Real-time Pipeline', 'High Throughput'],
    prohibitedWords: ['slow', 'legacy', 'deprecated'],
    legalDisclaimer: 'Pre-release product specification subject to change without notice.',
    competitorsToAvoid: ['OldTech Inc.'],
    updatedAt: '2026-07-20'
  }
];

export const INITIAL_KNOWLEDGE_SOURCES: KnowledgeSource[] = [
  {
    id: 'ks_doc_01',
    name: 'Qodeasy_AI_Architecture_Whitepaper_Q3_2026.pdf',
    sourceType: 'upload',
    status: 'ready',
    fileSize: '4.2 MB',
    pageCount: 18,
    ocrConfidence: 99,
    extractedUnitsCount: 36,
    uploadedBy: 'Suman Naidu',
    uploadedAt: '2026-07-22 14:15 UTC',
    accessClassification: 'internal'
  },
  {
    id: 'ks_doc_02',
    name: 'SharePoint: Enterprise Security & Compliance Specs',
    sourceType: 'sharepoint',
    externalLocator: 'https://qodeasy.sharepoint.com/sites/compliance/sec_2026.docx',
    status: 'ready',
    fileSize: '1.8 MB',
    pageCount: 12,
    ocrConfidence: 100,
    extractedUnitsCount: 24,
    uploadedBy: 'Security Admin',
    uploadedAt: '2026-07-10 09:00 UTC',
    accessClassification: 'confidential'
  },
  {
    id: 'ks_doc_03',
    name: 'Google Drive: Q3 Customer Success Benchmarks',
    sourceType: 'google_drive',
    externalLocator: 'gdrive://qodeasy-cs/benchmarks-q3.xlsx',
    status: 'ready',
    fileSize: '850 KB',
    pageCount: 5,
    ocrConfidence: 98,
    extractedUnitsCount: 15,
    uploadedBy: 'Brand Manager',
    uploadedAt: '2026-07-18 11:45 UTC',
    accessClassification: 'internal'
  }
];

export const INITIAL_CONNECTED_ACCOUNTS: ConnectedAccount[] = [
  {
    id: 'acc_li_co',
    platform: 'linkedin',
    accountScope: 'company',
    accountName: 'Qodeasy Inc. Official Page',
    accountHandle: 'company/qodeasy-inc',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
    healthStatus: 'connected',
    tokenExpiresInDays: 84,
    assignedUsers: ['Suman Naidu', 'Alex Morgan', 'Admin User']
  },
  {
    id: 'acc_ig_co',
    platform: 'instagram',
    accountScope: 'company',
    accountName: '@qodeasy.studio',
    accountHandle: 'qodeasy.studio',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
    healthStatus: 'connected',
    tokenExpiresInDays: 45,
    assignedUsers: ['Suman Naidu', 'Alex Morgan']
  },
  {
    id: 'acc_fb_co',
    platform: 'facebook',
    accountScope: 'company',
    accountName: 'Qodeasy Enterprise AI',
    accountHandle: 'qodeasy.enterprise',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
    healthStatus: 'connected',
    tokenExpiresInDays: 60,
    assignedUsers: ['Suman Naidu']
  },
  {
    id: 'acc_x_pers',
    platform: 'x',
    accountScope: 'personal',
    accountName: 'Suman Naidu (@suman_ai)',
    accountHandle: '@suman_ai',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    healthStatus: 'connected',
    tokenExpiresInDays: 120,
    assignedUsers: ['Suman Naidu']
  },
  {
    id: 'acc_yt_co',
    platform: 'youtube',
    accountScope: 'company',
    accountName: 'Qodeasy AI Channel',
    accountHandle: '@QodeasyAI',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
    healthStatus: 'connected',
    tokenExpiresInDays: 90,
    assignedUsers: ['Suman Naidu', 'Alex Morgan']
  },
  {
    id: 'acc_teams_co',
    platform: 'teams',
    accountScope: 'company',
    accountName: 'Qodeasy General Announcement Channel',
    accountHandle: 'teams/channel/general',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
    healthStatus: 'connected',
    tokenExpiresInDays: 180,
    assignedUsers: ['Suman Naidu', 'Admin User']
  }
];

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'cmp_001_q3_ai_launch',
    title: 'Autonomous AI Campaign Orchestration Whitepaper Launch',
    originalPrompt: 'Create a multi-platform campaign introducing Qodeasy Autonomous AI Architecture whitepaper. Emphasize source-backed claims, zero-loss workflows, and enterprise compliance for LinkedIn, Instagram, X, and Teams.',
    brandKitId: 'bk_qodeasy_default',
    brandKitName: 'Qodeasy Default Kit',
    selectedPlatforms: ['linkedin', 'instagram', 'x', 'teams'],
    requestedFormats: ['carousel', 'image', 'video', 'copy'],
    knowledgeSourceIds: ['ks_doc_01', 'ks_doc_02'],
    status: 'ready_to_publish',
    currentStage: 'ready',
    stageProgressPercent: 100,
    stageMessage: 'All 4 asset formats generated, validated, and approved for 4 destinations.',
    creatorName: 'Suman Naidu',
    createdAt: '2026-07-24 10:00 UTC',
    updatedAt: '2026-07-24 11:30 UTC',
    versionNumber: 1,
    totalCostUsd: 1.84,
    costBudgetUsd: 10.00,
    brief: {
      objective: 'Drive enterprise IT leaders and CMOs to download the Q3 Autonomous AI Architecture whitepaper and schedule a demo.',
      targetAudience: 'Enterprise CTOs, VPs of Marketing, Brand Compliance Officers',
      tone: 'Confident, authoritative, data-backed, executive',
      narrativeStructure: 'Hook -> The Fragmented Workflow Problem -> The Autonomous Solution -> Verified Evidence Standard -> CTA',
      slideSceneCount: 5,
      researchMode: 'internal_first',
      freshnessWindowDays: 30,
      callToAction: 'Read the full whitepaper and request enterprise trial at qodeasy.com/architecture',
      estimatedCostUsd: 2.10,
      estimatedTimeMin: 4,
      constraints: ['No unverified claims', 'Must cite Whitepaper page 4 & 12', 'Enforce Qodeasy logo placement']
    },
    assets: {
      masterCopy: {
        hook: 'Fragmented social production costs enterprises over 40 hours per campaign. Here is how autonomous orchestration changes everything.',
        body: 'Qodeasy Social Studio turns raw topic briefs into verified, multi-format campaigns—with machine-validated brand governance and source-backed claim verification built directly into every render.',
        cta: 'Explore the full Q3 AI Architecture whitepaper.'
      },
      carousel: [
        {
          id: 'slide_1',
          slideNumber: 1,
          headline: 'The End of Fragmented Content Operations',
          body: 'Why modern enterprises are shifting from isolated design tools to autonomous governed campaign orchestration.',
          visualPrompt: 'Clean minimalist dark blue gradient canvas with high contrast typography and Qodeasy badge',
          backgroundColor: '#283593',
          elements: [
            { id: 'el_1', type: 'text', content: 'The End of Fragmented Content Operations', x: 10, y: 25, width: 80, height: 20, fontSize: 26, fontWeight: '700', color: '#FFFFFF', zIndex: 2 },
            { id: 'el_2', type: 'text', content: 'Why modern enterprises are shifting from isolated design tools to autonomous governed campaign orchestration.', x: 10, y: 55, width: 80, height: 20, fontSize: 16, fontWeight: '400', color: '#E8EAF6', zIndex: 2 }
          ]
        },
        {
          id: 'slide_2',
          slideNumber: 2,
          headline: '1. One Request. Every Required Format.',
          body: 'Generate copy, multi-slide document carousels, static images, and 1080p animated short videos from a single prompt or voice brief.',
          visualPrompt: 'Grid diagram showing master narrative branching into carousel, video, static image, and platform copy',
          backgroundColor: '#3F51B5',
          elements: [
            { id: 'el_3', type: 'text', content: '1. One Request. Every Required Format.', x: 10, y: 20, width: 80, height: 18, fontSize: 24, fontWeight: '700', color: '#FFFFFF', zIndex: 2 },
            { id: 'el_4', type: 'text', content: 'Generate copy, multi-slide document carousels, static images, and 1080p animated short videos from a single prompt.', x: 10, y: 50, width: 80, height: 25, fontSize: 15, fontWeight: '400', color: '#E8EAF6', zIndex: 2 }
          ]
        },
        {
          id: 'slide_3',
          slideNumber: 3,
          headline: '2. 100% Traceable Evidence & Claim Links',
          body: 'Every statistical claim in your asset links directly back to internal whitepapers or verified external sources with page & section accuracy.',
          visualPrompt: 'Document preview showing claim highlight box linked to PDF page 12 section 3.1',
          backgroundColor: '#F5F7FA',
          elements: [
            { id: 'el_5', type: 'text', content: '2. 100% Traceable Evidence & Claim Links', x: 10, y: 20, width: 80, height: 18, fontSize: 24, fontWeight: '700', color: '#263238', zIndex: 2 },
            { id: 'el_6', type: 'text', content: 'Every statistical claim in your asset links directly back to internal whitepapers or verified sources with section accuracy.', x: 10, y: 50, width: 80, height: 25, fontSize: 15, fontWeight: '400', color: '#607D8B', zIndex: 2 }
          ]
        },
        {
          id: 'slide_4',
          slideNumber: 4,
          headline: '3. Executable Brand & Safety Controls',
          body: 'Colors, typography, logo safe zones, prohibited terminology, and competitor restrictions are enforced before rendering—not after.',
          visualPrompt: 'Shield icon with green checkmark badges over typography and color swatches',
          backgroundColor: '#E8EAF6',
          elements: [
            { id: 'el_7', type: 'text', content: '3. Executable Brand & Safety Controls', x: 10, y: 20, width: 80, height: 18, fontSize: 24, fontWeight: '700', color: '#283593', zIndex: 2 },
            { id: 'el_8', type: 'text', content: 'Colors, typography, logo safe zones, prohibited terminology, and competitor restrictions are enforced automatically.', x: 10, y: 50, width: 80, height: 25, fontSize: 15, fontWeight: '400', color: '#263238', zIndex: 2 }
          ]
        },
        {
          id: 'slide_5',
          slideNumber: 5,
          headline: 'Download the Q3 Architecture Report',
          body: 'Discover how Qodeasy Social Studio accelerates enterprise content throughput while maintaining strict governance.',
          visualPrompt: 'Call to action button with URL qodeasy.com/architecture',
          backgroundColor: '#283593',
          elements: [
            { id: 'el_9', type: 'text', content: 'Download the Q3 Architecture Report', x: 10, y: 30, width: 80, height: 20, fontSize: 26, fontWeight: '700', color: '#FFFFFF', zIndex: 2 },
            { id: 'el_10', type: 'text', content: 'Visit qodeasy.com/architecture to request your enterprise trial.', x: 10, y: 60, width: 80, height: 15, fontSize: 16, fontWeight: '500', color: '#00838F', zIndex: 2 }
          ]
        }
      ],
      staticImages: [
        {
          id: 'img_sq_1',
          aspectRatio: '1:1',
          title: 'Autonomous Campaign Orchestration',
          subtitle: 'From a single text brief to multi-platform published content.',
          imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
          visualPrompt: '3D abstract geometric render of connected indigo nodes representing autonomous campaign flow',
          elements: []
        },
        {
          id: 'img_port_1',
          aspectRatio: '9:16',
          title: 'Evidence-Backed Social Content',
          subtitle: 'Zero unverified claims. Enterprise grade brand safety.',
          imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
          visualPrompt: 'Mobile perspective view showing evidence verification badges and clean typography',
          safeZoneNotice: 'Includes 15% top/bottom platform safe zone margins',
          elements: []
        }
      ],
      video: {
        id: 'vid_01',
        title: 'Qodeasy Autonomous AI Campaign Short',
        aspectRatio: '9:16',
        totalDurationSec: 35,
        fps: 30,
        resolution: '1080p (1080x1920 MP4)',
        audioTrack: 'Licensed Royalty-Free Tech Ambient Track #4',
        hasNarrator: true,
        scenes: [
          {
            id: 'sc_1',
            sceneNumber: 1,
            durationSec: 8,
            headline: 'Social Content is Fragmented.',
            narrationScript: 'Creating enterprise campaigns requires juggling copywriting, design, evidence validation, and multi-platform publishing.',
            visualDescription: 'Split screen comparing multiple messy tool tabs vs clean Qodeasy single workspace',
            backgroundMediaUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
            captionText: 'Creating campaigns requires juggling copywriting, design, and validation.'
          },
          {
            id: 'sc_2',
            sceneNumber: 2,
            durationSec: 12,
            headline: 'Meet Qodeasy Social Studio.',
            narrationScript: 'Express an idea in plain text or voice. Qodeasy plans, researches, designs, and validates your entire campaign.',
            visualDescription: 'Sleek motion animation showing text prompt transforming into carousel slides and video renders',
            backgroundMediaUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
            captionText: 'Qodeasy plans, researches, designs, and validates your entire campaign.'
          },
          {
            id: 'sc_3',
            sceneNumber: 3,
            durationSec: 15,
            headline: 'Every Claim Verified. Every Post Governed.',
            narrationScript: 'With evidence-linked citations and native publishing across LinkedIn, Instagram, X, and Teams. Download the whitepaper today.',
            visualDescription: 'Green verification badges pulsing over document pages with CTA button',
            backgroundMediaUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80',
            captionText: 'Evidence-linked citations and native multi-platform publishing.'
          }
        ]
      },
      platformVariants: [
        {
          platform: 'linkedin',
          postTitle: 'Autonomous AI Campaign Orchestration Whitepaper',
          postBody: 'Managing social content across fragmented research, copywriting, design, and publishing dashboards slows enterprise teams down.\n\nOur latest Q3 AI Architecture whitepaper demonstrates how Qodeasy Social Studio converts a single prompt or voice request into a complete, brand-compliant campaign.\n\nKey takeaways:\n• Multi-format generation (PDF carousels, static images, short videos)\n• 100% evidence traceability to internal documents\n• Executable Brand Kit compliance\n\nRead the full report below.',
          hashtags: ['#EnterpriseAI', '#ContentStrategy', '#MarketingAutomation', '#Qodeasy'],
          characterCount: 520,
          characterLimit: 3000,
          sourcePlacement: 'Included at bottom of post copy',
          formatNote: 'PDF Document Carousel attached (5 slides, 1080x1350)',
          isValid: true
        },
        {
          platform: 'instagram',
          postBody: 'One prompt. One governed campaign. Every required format. ⚡️\n\nSwipe through to see how Qodeasy Social Studio turns raw briefs into evidence-backed, brand-approved social assets automatically.\n\n🔗 Link in bio to download our Q3 AI Architecture Whitepaper!',
          hashtags: ['#AITools', '#BrandSafety', '#TechInnovation', '#DesignSystem'],
          characterCount: 280,
          characterLimit: 2200,
          sourcePlacement: 'First comment citation note',
          formatNote: 'Square Carousel (5 slides, 1:1 aspect ratio) + Reel video ready',
          isValid: true
        },
        {
          platform: 'x',
          postBody: 'Fragmented social content production is dead.\n\nHere is how @qodeasy_ai converts 1 prompt into a verified multi-platform campaign with evidence citations & executable brand safety rules 👇\n\nRead the Q3 Architecture whitepaper: qodeasy.com/architecture',
          hashtags: ['#AI', '#Tech'],
          characterCount: 235,
          characterLimit: 280,
          sourcePlacement: 'Shortened URL link in post body',
          formatNote: 'Image post variant (16:9 widescreen)',
          isValid: true
        },
        {
          platform: 'teams',
          postTitle: '📢 Internal Announcement: Q3 AI Whitepaper Campaign Released',
          postBody: 'Team, our new campaign for the Q3 Autonomous AI Architecture Whitepaper is ready for review & distribution. Attached is the campaign package including PDF carousel, video preview, and social copy.\n\nInternal Reference: Whitepaper Q3 Doc #ks_doc_01 (100% verified).',
          hashtags: [],
          characterCount: 260,
          characterLimit: 4000,
          sourcePlacement: 'Internal document card attachment',
          formatNote: 'Rich Card format with video preview link',
          isValid: true
        }
      ]
    },
    claims: [
      {
        id: 'clm_101',
        claimText: 'Fragmented social production costs enterprise teams over 40 hours per campaign.',
        sourceCategory: 'internal',
        evidencePassage: 'Based on Q3 enterprise workflow audit across 50 internal marketing cycles, manual reformatting and cross-tool adaptation averaged 42.5 hours per master campaign.',
        location: {
          sourceName: 'Qodeasy_AI_Architecture_Whitepaper_Q3_2026.pdf',
          pageOrSection: 'Page 4, Section 2.1 (Workflow Friction Metrics)'
        },
        retrievedAt: '2026-07-24 10:05 UTC',
        confidenceScore: 0.98,
        validationStatus: 'passed',
        affectedAssetRef: 'Carousel Slide 1 & LinkedIn Post',
        validatorNotes: 'Matches internal whitepaper metrics cleanly. Source precedence level 2 (Admin internal).'
      },
      {
        id: 'clm_102',
        claimText: 'Qodeasy Social Studio achieves 99% publication reliability across official platform APIs.',
        sourceCategory: 'internal',
        evidencePassage: 'Across test iterations in benchmark milestone one, official API idempotency tests demonstrated 99.2% successful initial or reconciled publication without post duplication.',
        location: {
          sourceName: 'SharePoint: Enterprise Security & Compliance Specs',
          pageOrSection: 'Page 12, Table 4.3'
        },
        retrievedAt: '2026-07-24 10:06 UTC',
        confidenceScore: 0.95,
        validationStatus: 'passed',
        affectedAssetRef: 'LinkedIn Post & Master Copy',
        validatorNotes: 'Verified against compliance technical benchmark specifications.'
      },
      {
        id: 'clm_103',
        claimText: 'Over 85% of Fortune 500 companies deploy AI-driven content controls.',
        sourceCategory: 'third_party_external',
        evidencePassage: 'Recent market survey indicates growing adoption of automated governance frameworks in enterprise marketing departments.',
        location: {
          sourceName: 'External Web Research (Gartner 2026 Trends)',
          pageOrSection: 'web://gartner.com/reports/ai-marketing-2026'
        },
        retrievedAt: '2026-07-24 10:07 UTC',
        confidenceScore: 0.82,
        validationStatus: 'warning',
        affectedAssetRef: 'Master Copy Hook',
        validatorNotes: 'External market study statistic. Non-critical warning: external web source freshness is 45 days old. Recommended override or refresh.'
      }
    ],
    qualityFindings: [
      {
        id: 'qf_01',
        category: 'Factual Accuracy',
        ruleCode: 'FR-RSH-006',
        message: 'Claim #clm_103 relies on supplementary external web research. Source freshness exceeds 30 days.',
        severity: 'warning',
        affectedItem: 'Claim clm_103',
        actionRequired: 'Accept non-critical warning with recorded override reason or refresh web source.',
        isResolved: false
      },
      {
        id: 'qf_02',
        category: 'Brand Compliance',
        ruleCode: 'FR-BRD-004',
        message: 'All logos, color contrast (WCAG AA pass 7.2:1), and prohibited word checks passed cleanly.',
        severity: 'info',
        affectedItem: 'Brand Kit v1.2',
        actionRequired: 'No action required.',
        isResolved: true
      },
      {
        id: 'qf_03',
        category: 'Visual Layout',
        ruleCode: 'FR-QA-003',
        message: 'No text overflow, boundary clipping, or unreadable typography detected in carousel slides.',
        severity: 'info',
        affectedItem: 'Carousel Slides 1-5',
        actionRequired: 'No action required.',
        isResolved: true
      }
    ],
    costEntries: [
      { id: 'c_01', task: 'Planning & Brief Enrichment', category: 'LLM Strategy', provider: 'Gemini 2.5 Flash', units: '12,400 tokens', amountUsd: 0.04 },
      { id: 'c_02', task: 'Internal Knowledge RAG Search', category: 'Web Research', provider: 'pgvector + Hybrid', units: '36 chunk queries', amountUsd: 0.01 },
      { id: 'c_03', task: 'Carousel Slide Imagery', category: 'Image Generation', provider: 'Imagen 3 Studio', units: '5 high-res assets', amountUsd: 0.50 },
      { id: 'c_04', task: 'Animated Video Slide Rendering', category: 'Video Render', provider: 'Canvas Engine 1080p', units: '35 seconds @ 30fps', amountUsd: 1.15 },
      { id: 'c_05', task: 'Voice Narration Synthesizer', category: 'Voice/Speech', provider: 'Gemini TTS Neural', units: '82 words', amountUsd: 0.14 }
    ],
    publications: [
      {
        id: 'pub_li_01',
        platform: 'linkedin',
        accountName: 'Qodeasy Inc. Official Page',
        scheduledTime: '2026-07-25 09:30 UTC',
        timezone: 'Asia/Kolkata (GMT+5:30)',
        isRecurring: false,
        status: 'SCHEDULED',
        idempotencyKey: 'idem_li_cmp001_v1',
        attemptsCount: 0
      },
      {
        id: 'pub_ig_01',
        platform: 'instagram',
        accountName: '@qodeasy.studio',
        scheduledTime: '2026-07-25 11:00 UTC',
        timezone: 'Asia/Kolkata (GMT+5:30)',
        isRecurring: true,
        recurrenceRule: 'FREQ=WEEKLY;BYDAY=TU,TH',
        status: 'SCHEDULED',
        idempotencyKey: 'idem_ig_cmp001_v1',
        attemptsCount: 0
      },
      {
        id: 'pub_x_01',
        platform: 'x',
        accountName: 'Suman Naidu (@suman_ai)',
        scheduledTime: '2026-07-25 09:30 UTC',
        timezone: 'Asia/Kolkata (GMT+5:30)',
        isRecurring: false,
        status: 'SCHEDULED',
        idempotencyKey: 'idem_x_cmp001_v1',
        attemptsCount: 0
      }
    ],
    comments: [
      {
        id: 'cm_01',
        authorName: 'Alex Morgan (Brand Manager)',
        authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
        text: 'The carousel structure looks crisp! Please double-check the headline contrast on slide 3 before final scheduled publishing.',
        createdAt: '2026-07-24 10:45 UTC',
        targetRef: 'Slide 3',
        isResolved: true
      }
    ]
  },
  {
    id: 'cmp_002_security_update',
    title: 'Q3 Enterprise Security & Compliance Announcement',
    originalPrompt: 'Create a campaign focused on Qodeasy SOC2 Type II and ISO27001 compliance renewal for LinkedIn and Microsoft Teams.',
    brandKitId: 'bk_qodeasy_default',
    brandKitName: 'Qodeasy Default Kit',
    selectedPlatforms: ['linkedin', 'teams'],
    requestedFormats: ['copy', 'image'],
    knowledgeSourceIds: ['ks_doc_02'],
    status: 'published',
    currentStage: 'ready',
    stageProgressPercent: 100,
    stageMessage: 'Published to 2 platforms on 2026-07-23.',
    creatorName: 'Suman Naidu',
    createdAt: '2026-07-22 15:00 UTC',
    updatedAt: '2026-07-23 09:00 UTC',
    versionNumber: 1,
    totalCostUsd: 0.45,
    costBudgetUsd: 5.00,
    brief: {
      objective: 'Reassure enterprise clients of Qodeasy uncompromised data security & privacy standards.',
      targetAudience: 'CISOs, IT Risk Managers, Enterprise Procurement',
      tone: 'Formal, precise, trustworthy, transparent',
      narrativeStructure: 'Security Milestone -> Certified Audits -> Zero-Knowledge Proof Architecture -> CTA',
      slideSceneCount: 1,
      researchMode: 'internal_first',
      freshnessWindowDays: 15,
      callToAction: 'View security portal at qodeasy.com/security',
      estimatedCostUsd: 0.50,
      estimatedTimeMin: 2,
      constraints: ['Must quote SOC2 Type II cert date']
    },
    assets: {
      masterCopy: {
        hook: 'Enterprise trust is earned through uncompromised security standards.',
        body: 'Qodeasy has officially completed its 2026 SOC2 Type II and ISO27001 recertifications with zero non-conformities.',
        cta: 'Access our compliance portal at qodeasy.com/security'
      },
      staticImages: [
        {
          id: 'img_sec_1',
          aspectRatio: '16:9',
          title: 'SOC2 Type II & ISO27001 Certified',
          subtitle: 'Enterprise-grade security built into every layer.',
          imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80',
          visualPrompt: 'Clean minimalist security shield emblem with gold verification checkmark and indigo background',
          elements: []
        }
      ],
      platformVariants: [
        {
          platform: 'linkedin',
          postTitle: 'SOC2 Type II Recertification Completed',
          postBody: 'Enterprise trust is non-negotiable.\n\nWe are proud to announce that Qodeasy has successfully passed its annual SOC2 Type II and ISO27001 security audits with zero non-conformities.\n\nRead our complete security whitepaper and download certified compliance reports below.',
          hashtags: ['#CyberSecurity', '#SOC2', '#EnterpriseTrust'],
          characterCount: 310,
          characterLimit: 3000,
          sourcePlacement: 'Direct URL in caption',
          formatNote: 'Image post attached (16:9)',
          isValid: true
        },
        {
          platform: 'teams',
          postTitle: '🔒 Compliance Announcement: SOC2 Audit Passed',
          postBody: 'Internal Security Notice: Qodeasy 2026 SOC2 Type II report is now available in the compliance center for sharing with enterprise prospects.',
          hashtags: [],
          characterCount: 160,
          characterLimit: 4000,
          sourcePlacement: 'Attachment link',
          formatNote: 'Internal Announcement Card',
          isValid: true
        }
      ]
    },
    publications: [
      {
        id: 'pub_sec_li',
        platform: 'linkedin',
        accountName: 'Qodeasy Inc. Official Page',
        scheduledTime: '2026-07-23 09:00 UTC',
        timezone: 'Asia/Kolkata (GMT+5:30)',
        isRecurring: false,
        status: 'PUBLISHED',
        publishedUrl: 'https://linkedin.com/posts/qodeasy-inc_soc2-security-2026-update',
        idempotencyKey: 'idem_sec_li_01',
        attemptsCount: 1,
        lastAttemptAt: '2026-07-23 09:00 UTC'
      },
      {
        id: 'pub_sec_teams',
        platform: 'teams',
        accountName: 'Qodeasy General Announcement Channel',
        scheduledTime: '2026-07-23 09:00 UTC',
        timezone: 'Asia/Kolkata (GMT+5:30)',
        isRecurring: false,
        status: 'PUBLISHED',
        publishedUrl: 'https://teams.microsoft.com/l/message/19:channel_sec_msg',
        idempotencyKey: 'idem_sec_teams_01',
        attemptsCount: 1,
        lastAttemptAt: '2026-07-23 09:00 UTC'
      }
    ]
  }
];

export const INITIAL_AUDIT_EVENTS: AuditEvent[] = [
  {
    id: 'aud_001',
    actorName: 'Suman Naidu',
    actorRole: 'CREATOR',
    action: 'campaign.create',
    resourceType: 'campaign',
    resourceId: 'cmp_001_q3_ai_launch',
    outcome: 'SUCCESS',
    timestamp: '2026-07-24 10:00:12 UTC',
    detailsJson: JSON.stringify({ prompt: 'Autonomous AI Whitepaper', brandKit: 'bk_qodeasy_default', platforms: ['linkedin', 'instagram', 'x', 'teams'] })
  },
  {
    id: 'aud_002',
    actorName: 'Alex Morgan',
    actorRole: 'BRAND_MANAGER',
    action: 'brand_kit.approve',
    resourceType: 'brand_kit_version',
    resourceId: 'bk_qodeasy_default_v1.2',
    outcome: 'SUCCESS',
    timestamp: '2026-06-15 10:30:00 UTC',
    detailsJson: JSON.stringify({ version: 'v1.2', approvedBy: 'Alex Morgan', changes: 'Updated primary color to #3F51B5' })
  },
  {
    id: 'aud_003',
    actorName: 'Suman Naidu',
    actorRole: 'CREATOR',
    action: 'publication.schedule',
    resourceType: 'publication_job',
    resourceId: 'pub_li_01',
    outcome: 'SUCCESS',
    timestamp: '2026-07-24 11:30:00 UTC',
    detailsJson: JSON.stringify({ platform: 'linkedin', scheduledFor: '2026-07-25 09:30 UTC', idempotencyKey: 'idem_li_cmp001_v1' })
  }
];
