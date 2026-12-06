export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  tags: string[];
  link?: string;
  linkText?: string;
  detailRoute?: string;
  detailRouteText?: string;
  downloadPageRoute?: string;
  downloadPageText?: string;
  isDownload?: boolean;
  iconName: string; // Lucide icon lookup name
  imageUrl?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  issuer: string;
  details: string[];
  ownerProvided: boolean;
  category: 'Award' | 'Certificate' | 'Competition' | 'Milestone';
  imageUrl?: string;
  verificationUrl?: string;
  description?: string;
}

export interface SkillCategory {
  name: string;
  iconName: string;
  skills: { name: string; proficiency: number }[];
}

export interface BookChapter {
  number: string;
  title: string;
  desc: string;
}

export interface Book {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  coverImage: string;
  description: string;
  readLink: string;
  pdfUrl?: string;
  publisher?: string;
  publishedDate?: string;
  pages?: string;
  language?: string;
  format?: string;
  genres?: string[];
  highlights: string[];
  quotes?: string[];
  targetAudience?: string;
  isFeatured?: boolean;
  recommendation?: string;
  chapters?: BookChapter[];
  authorNote?: string;
}

export interface AppItem {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  version: string;
  fileSize: string;
  fileType: string;
  downloadUrl: string;
  downloadFilename: string;
  logoUrl: string;
  description: string;
  extendedDescription: string;
  callToAction: string;
  highlights: string[];
  categories: string[];
  specs: Record<string, string>;
  isFeatured?: boolean;
}

export type { ServiceItem, ServiceCategoryKey, CategoryInfo, ProjectInquiryPayload, MaintenancePlan } from './data/servicesData';
export { ANNUAL_MAINTENANCE_PLAN } from './data/servicesData';

