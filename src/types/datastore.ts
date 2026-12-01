export interface LinkItem {
  label: string;
  href: string;
}

export interface OfficeLocation {
  region: string;
  address: string;
}

export type SocialPlatformIcon = 'linkedin' | 'twitter' | 'youtube' | 'facebook' | 'instagram';

export interface SocialLink {
  platform: string;
  href: string;
  icon: SocialPlatformIcon;
}

export interface CompanyData {
  name: string;
  legalEntity: string;
  copyrightYear: number;
  foundedYear: number;
  tagline: string;
  description: string;
  websiteUrl: string;
  supportEmail: string;
  offices: OfficeLocation[];
  certifications: string[];
  socialLinks: SocialLink[];
}

export interface BrandData {
  colors: {
    primaryBlue: string;
    deepNavy: string;
    skyBlue: string;
    lightBlue: string;
    darkText: string;
    mutedText: string;
    background: string;
    accentTeal: string;
    white: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    monoFont: string;
  };
  logoAlt: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface NavigationData {
  items: NavItem[];
  secondaryAction: LinkItem;
  primaryCta: LinkItem;
}

export interface HeroKpi {
  label: string;
  value: string;
  delta: string;
  trend: 'up' | 'shield';
}

export interface HeroTimeframe {
  id: string;
  label: string;
  kpis: HeroKpi[];
  chartPoints: number[];
  chartLabels: string[];
}

export interface HeroTopPartner {
  name: string;
  channel: string;
  cvr: string;
  payout: string;
}

export interface HeroData {
  eyebrow: string;
  heading: string;
  description: string;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
  highlights: string[];
  dashboardPreview: {
    workspaceName: string;
    statusLabel: string;
    timeframes: HeroTimeframe[];
    topPartners: HeroTopPartner[];
    floatingBadges: {
      payoutStatus: {
        title: string;
        subtitle: string;
        metric: string;
      };
      fraudShield: {
        title: string;
        subtitle: string;
        metric: string;
      };
    };
  };
}

export interface CompanyStat {
  value: string;
  label: string;
  detail: string;
}

export interface ReviewRating {
  platform: string;
  score: string;
  scale: string;
  badge: string;
}

export interface StatisticsData {
  companyStats: CompanyStat[];
  reviewRatings: ReviewRating[];
}

export interface ClientBrand {
  id: string;
  name: string;
  category: string;
}

export interface ClientsData {
  eyebrow: string;
  heading: string;
  brands: ClientBrand[];
}

export type FeatureIconName = 'layers' | 'bar-chart-3' | 'wallet' | 'workflow' | 'shield-check';

export interface FeatureCapability {
  title: string;
  description: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  shortLabel: string;
  icon: FeatureIconName;
  summary: string;
  capabilities: FeatureCapability[];
  previewMetric: {
    label: string;
    value: string;
    status: string;
  };
}

export interface FeaturesData {
  eyebrow: string;
  heading: string;
  description: string;
  items: FeatureItem[];
}

export type WorkflowIconName =
  | 'building-2'
  | 'megaphone'
  | 'users'
  | 'crosshair'
  | 'check-circle-2'
  | 'line-chart'
  | 'landmark';

export interface WorkflowStage {
  id: string;
  step: string;
  label: string;
  icon: WorkflowIconName;
  summary: string;
  technicalTag: string;
}

export interface WorkflowData {
  eyebrow: string;
  heading: string;
  description: string;
  stages: WorkflowStage[];
}

export type IndustryIconName = 'shopping-bag' | 'trending-up' | 'landmark' | 'plane' | 'radio' | 'cloud';

export interface IndustryItem {
  id: string;
  name: string;
  icon: IndustryIconName;
  description: string;
  highlight: string;
  href: string;
}

export interface IndustriesData {
  eyebrow: string;
  heading: string;
  description: string;
  items: IndustryItem[];
}

export type BenefitIconName =
  | 'target'
  | 'activity'
  | 'sliders-horizontal'
  | 'shield-alert'
  | 'plug-zap'
  | 'sparkles';

export interface BenefitItem {
  id: string;
  title: string;
  icon: BenefitIconName;
  description: string;
}

export interface BenefitsData {
  eyebrow: string;
  heading: string;
  description: string;
  items: BenefitItem[];
  complianceBanner: {
    title: string;
    badges: string[];
    href: string;
  };
}

export interface McpSampleRow {
  entity: string;
  clicks: string;
  conversions: string;
  profit: string;
}

export interface McpSamplePrompt {
  id: string;
  category: string;
  prompt: string;
  toolCall: string;
  assistantSummary: string;
  rows: McpSampleRow[];
}

export interface IntegrationsData {
  eyebrow: string;
  heading: string;
  description: string;
  learnMoreHref: string;
  learnMoreLabel: string;
  clients: { name: string; badge: string }[];
  pillars: { title: string; description: string }[];
  samplePrompts: McpSamplePrompt[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  industry: string;
}

export interface TestimonialsData {
  eyebrow: string;
  heading: string;
  description: string;
  items: TestimonialItem[];
}

export interface CtaData {
  eyebrow: string;
  heading: string;
  description: string;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
  assurances: string[];
}

export interface FooterColumn {
  title: string;
  links: LinkItem[];
}

export interface FooterData {
  columns: FooterColumn[];
  legalLinks: LinkItem[];
}

export interface SeoData {
  title: string;
  description: string;
  canonicalUrl: string;
  keywords: string[];
}
