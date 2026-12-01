import companyJson from '@datastore/company.json';
import brandJson from '@datastore/brand.json';
import navigationJson from '@datastore/navigation.json';
import heroJson from '@datastore/hero.json';
import statisticsJson from '@datastore/statistics.json';
import clientsJson from '@datastore/clients.json';
import featuresJson from '@datastore/features.json';
import workflowJson from '@datastore/workflow.json';
import industriesJson from '@datastore/industries.json';
import benefitsJson from '@datastore/benefits.json';
import integrationsJson from '@datastore/integrations.json';
import testimonialsJson from '@datastore/testimonials.json';
import ctaJson from '@datastore/cta.json';
import footerJson from '@datastore/footer.json';
import seoJson from '@datastore/seo.json';

import type {
  CompanyData,
  BrandData,
  NavigationData,
  HeroData,
  StatisticsData,
  ClientsData,
  FeaturesData,
  WorkflowData,
  IndustriesData,
  BenefitsData,
  IntegrationsData,
  TestimonialsData,
  CtaData,
  FooterData,
  SeoData,
} from '@/types/datastore';

function assertNonEmptyArray<T>(value: T[], name: string): T[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`Datastore validation error: "${name}" must be a non-empty array.`);
  }
  return value;
}

function assertNonEmptyString(value: string, name: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`Datastore validation error: "${name}" must be a non-empty string.`);
  }
  return value;
}

const companyData: CompanyData = {
  ...companyJson,
  name: assertNonEmptyString(companyJson.name, 'company.name'),
  socialLinks: companyJson.socialLinks as CompanyData['socialLinks'],
};

const brandData: BrandData = brandJson;
const navigationData: NavigationData = {
  ...navigationJson,
  items: assertNonEmptyArray(navigationJson.items, 'navigation.items'),
};

const heroData: HeroData = {
  ...heroJson,
  heading: assertNonEmptyString(heroJson.heading, 'hero.heading'),
  dashboardPreview: {
    ...heroJson.dashboardPreview,
    timeframes: assertNonEmptyArray(
      heroJson.dashboardPreview.timeframes as HeroData['dashboardPreview']['timeframes'],
      'hero.dashboardPreview.timeframes',
    ),
  },
};

const statisticsData: StatisticsData = {
  companyStats: assertNonEmptyArray(statisticsJson.companyStats, 'statistics.companyStats'),
  reviewRatings: assertNonEmptyArray(statisticsJson.reviewRatings, 'statistics.reviewRatings'),
};

const clientsData: ClientsData = {
  ...clientsJson,
  brands: assertNonEmptyArray(clientsJson.brands, 'clients.brands'),
};

const featuresData: FeaturesData = {
  ...featuresJson,
  items: assertNonEmptyArray(featuresJson.items as FeaturesData['items'], 'features.items'),
};

const workflowData: WorkflowData = {
  ...workflowJson,
  stages: assertNonEmptyArray(workflowJson.stages as WorkflowData['stages'], 'workflow.stages'),
};

const industriesData: IndustriesData = {
  ...industriesJson,
  items: assertNonEmptyArray(industriesJson.items as IndustriesData['items'], 'industries.items'),
};

const benefitsData: BenefitsData = {
  ...benefitsJson,
  items: assertNonEmptyArray(benefitsJson.items as BenefitsData['items'], 'benefits.items'),
};

const integrationsData: IntegrationsData = {
  ...integrationsJson,
  samplePrompts: assertNonEmptyArray(integrationsJson.samplePrompts, 'integrations.samplePrompts'),
};

const testimonialsData: TestimonialsData = {
  ...testimonialsJson,
  items: assertNonEmptyArray(testimonialsJson.items, 'testimonials.items'),
};

const ctaData: CtaData = ctaJson;
const footerData: FooterData = {
  columns: assertNonEmptyArray(footerJson.columns, 'footer.columns'),
  legalLinks: assertNonEmptyArray(footerJson.legalLinks, 'footer.legalLinks'),
};
const seoData: SeoData = seoJson;

export const datastore = {
  company: companyData,
  brand: brandData,
  navigation: navigationData,
  hero: heroData,
  statistics: statisticsData,
  clients: clientsData,
  features: featuresData,
  workflow: workflowData,
  industries: industriesData,
  benefits: benefitsData,
  integrations: integrationsData,
  testimonials: testimonialsData,
  cta: ctaData,
  footer: footerData,
  seo: seoData,
} as const;
