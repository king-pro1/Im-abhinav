import type { PageType } from './routing';
import { getCleanRoutePath } from './routing';

export interface RouteSeoMeta {
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  ogType?: string;
}

export const SITE_BASE_URL = 'https://im-abhinav.site';
export const DEFAULT_OG_IMAGE = 'https://im-abhinav.site/images/Developer-image.jpeg';

export const ROUTE_META: Record<PageType, RouteSeoMeta> = {
  about: {
    title: 'I am Abhinav — AI Developer, Full Stack Engineer & Author',
    description:
      'Official portfolio of Abhinav Kumar Singh — AI systems architect, Full Stack Engineer, creator of SVAIN AI, Gallery Club & GameHub 2.0, and author of FROM FAITH TO FACTS and NOT MARKS, I WROTE CODE.',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Abhinav Kumar Singh — Official Portfolio & Publications',
  },
  'svain-ai': {
    title: 'SVAIN AI Download for Windows — Local AI Workspace',
    description:
      'Download SVAIN AI v1.0.0 for Windows (.exe) by Abhinav Kumar Singh. Run local AI neural cores on your PC without API keys or terminal setup.',
    ogImage: 'https://im-abhinav.site/images/svain-ai-banner.jpg',
    ogImageAlt: 'SVAIN AI — Your AI. Your PC. Your Control. Local AI Desktop Workspace for Windows',
  },
  'project-svain-ai': {
    title: 'SVAIN AI Project Architecture | Abhinav Kumar Singh',
    description:
      'Explore the SVAIN AI Windows desktop architecture by Abhinav Kumar Singh, featuring internal runtime management, Zoya Neural Core v3.5, SVAIN AI 2.14, and 3.20.',
    ogImage: 'https://im-abhinav.site/images/svain-ai-banner.jpg',
    ogImageAlt: 'SVAIN AI Project Case Study and Architecture by Abhinav Kumar Singh',
  },
  services: {
    title: 'Developer Services & Pricing — Web, Android, AI & Automation | Abhinav Kumar Singh',
    description:
      'Transparent INR engineering services by Abhinav Kumar Singh: web apps, native Android APKs, AI chatbots, WhatsApp Business automation, n8n workflows, VPS setup, and technical SEO.',
    ogImage: 'https://im-abhinav.site/images/galleryclub-showcase.png',
    ogImageAlt: 'Software Engineering and AI Automation Services by Abhinav Kumar Singh',
  },
  apps: {
    title: 'Native Android Apps — Gallery Club & GameHub 2.0 APK | Abhinav Kumar Singh',
    description:
      'Download Gallery Club APK, GameHub 2.0 APK, and Balance Planner APK engineered by Abhinav Kumar Singh for fluid 60/120 FPS performance and offline-first privacy.',
    ogImage: 'https://im-abhinav.site/images/galleryclub-showcase.png',
    ogImageAlt: 'Native Android Applications by Abhinav Kumar Singh',
  },
  projects: {
    title: 'Projects & Systems — SVAIN AI, Zoya AI, Era Browser | Abhinav Kumar Singh',
    description:
      'Explore live interactive sandboxes and desktop/web architectures built by Abhinav Kumar Singh, including SVAIN AI, Zoya AI, Era Browser, Balance Planner, and Vive Link.',
    ogImage: 'https://im-abhinav.site/images/svain-ai-banner.jpg',
    ogImageAlt: 'Flagship Software Projects by Abhinav Kumar Singh',
  },
  books: {
    title: 'Books — FROM FAITH TO FACTS & NOT MARKS, I WROTE CODE | Abhinav Kumar Singh',
    description:
      'Read FROM FAITH TO FACTS: My Journey from Religion to Atheism and NOT MARKS, I WROTE CODE 100% free online or download open-access editions by Abhinav Kumar Singh.',
    ogImage: 'https://im-abhinav.site/images/faith_to_facts_cover.jpg',
    ogImageAlt: 'Books by Abhinav Kumar Singh',
  },
  experience: {
    title: 'Tech Stack & Engineering Experience | Abhinav Kumar Singh',
    description:
      'Full technical stack and engineering timeline of Abhinav Kumar Singh across TypeScript, React, Python ML, Kotlin Jetpack Compose, WebRTC, and PostgreSQL.',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Engineering Experience of Abhinav Kumar Singh',
  },
  achievements: {
    title: 'Verified Credentials & Hackathon Awards | Abhinav Kumar Singh',
    description:
      'Verified Google Cloud Skills Boost badges, GitHub Indie AI recognition, and Smart India Hackathon finalist credentials earned by Abhinav Kumar Singh.',
    ogImage: 'https://im-abhinav.site/images/certificates/smart-india-hackathon-finalist.jpeg',
    ogImageAlt: 'Verified Credentials and Hackathon Awards of Abhinav Kumar Singh',
  },
  contact: {
    title: 'Contact & Project Dispatch — WhatsApp & Email | Abhinav Kumar Singh',
    description:
      'Connect directly with Abhinav Kumar Singh on WhatsApp (+91 74881 57384) or email (abhinavsin963@gmail.com) for software engineering, AI consulting, and AMC support.',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Contact Abhinav Kumar Singh',
  },
  'not-found': {
    title: '404 — Page Not Found | I am Abhinav',
    description: 'The requested page could not be found on im-abhinav.site.',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'I am Abhinav',
  },
};

export function getCanonicalUrlForRoute(route: Exclude<PageType, 'not-found'>): string {
  const cleanPath = getCleanRoutePath(route);
  return cleanPath === '/' ? `${SITE_BASE_URL}/` : `${SITE_BASE_URL}${cleanPath}`;
}

export function buildRouteJsonLd(route: Exclude<PageType, 'not-found'>): Record<string, unknown> | null {
  const personNode = {
    '@type': 'Person',
    '@id': `${SITE_BASE_URL}/#person`,
    name: 'Abhinav Kumar Singh',
    url: `${SITE_BASE_URL}/`,
    image: `${SITE_BASE_URL}/images/Developer-image.jpeg`,
    jobTitle: 'AI Developer & Full Stack Engineer',
  };

  const orgNode = {
    '@type': 'Organization',
    '@id': `${SITE_BASE_URL}/#organization`,
    name: 'I am Abhinav',
    url: `${SITE_BASE_URL}/`,
    logo: `${SITE_BASE_URL}/favicon.png`,
    founder: { '@id': `${SITE_BASE_URL}/#person` },
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${SITE_BASE_URL}/#website`,
    name: 'I am Abhinav',
    url: `${SITE_BASE_URL}/`,
    publisher: { '@id': `${SITE_BASE_URL}/#organization` },
  };

  const svainIconObject = {
    '@type': 'ImageObject',
    '@id': `${SITE_BASE_URL}/#svain-ai-icon`,
    url: `${SITE_BASE_URL}/images/svain-ai-icon.png`,
    contentUrl: `${SITE_BASE_URL}/images/svain-ai-icon.png`,
    width: 256,
    height: 256,
    name: 'SVAIN AI Official Windows Desktop App Icon',
    caption: 'Official SVAIN AI application icon designed for Windows desktop',
    creator: { '@id': `${SITE_BASE_URL}/#person` },
  };

  const svainBannerObject = {
    '@type': 'ImageObject',
    '@id': `${SITE_BASE_URL}/#svain-ai-banner`,
    url: `${SITE_BASE_URL}/images/svain-ai-banner.jpg`,
    contentUrl: `${SITE_BASE_URL}/images/svain-ai-banner.jpg`,
    width: 1200,
    height: 675,
    name: 'SVAIN AI — Local AI Desktop Workspace Banner',
    caption: 'SVAIN AI — Your AI. Your PC. Your Control. Local AI for Windows',
    creator: { '@id': `${SITE_BASE_URL}/#person` },
    representativeOfPage: true,
  };

  const svainSoftwareNode = {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_BASE_URL}/#svain-ai`,
    name: 'SVAIN AI',
    alternateName: [
      'Small Versatile Adaptive Intelligence Network Artificial Intelligence',
      'SVAIN AI for Windows',
      'SVAIN AI Desktop Workspace',
    ],
    operatingSystem: 'Windows 10, Windows 11',
    applicationCategory: 'UtilitiesApplication, DeveloperApplication',
    applicationSubCategory: 'Local AI Desktop Application',
    softwareVersion: '1.0.0',
    fileSize: '104.2 MB',
    url: `${SITE_BASE_URL}/svain-ai`,
    downloadUrl: `${SITE_BASE_URL}/downloads/SVAIN-AI-Setup-1.0.0.exe`,
    mainEntityOfPage: `${SITE_BASE_URL}/svain-ai`,
    image: [
      `${SITE_BASE_URL}/images/svain-ai-icon.png`,
      `${SITE_BASE_URL}/images/svain-ai-banner.jpg`,
    ],
    description:
      'SVAIN AI is a standalone Windows desktop workspace for running compact neural cores locally—Zoya Neural Core v3.5 (1B, 769 MB), SVAIN AI 2.14 (1B, 770 MB), and SVAIN AI 3.20 (1.7B, 1.01 GB)—without external AI API keys or terminal configuration.',
    author: { '@id': `${SITE_BASE_URL}/#person` },
    publisher: { '@id': `${SITE_BASE_URL}/#organization` },
    featureList: [
      'Standalone Windows .exe installer (SVAIN-AI-Setup-1.0.0.exe)',
      'No external AI API keys required',
      'No terminal or command-line setup required',
      'Local AI inference on user PC',
      'In-app neural core download, verification and installation',
      'Zoya Neural Core v3.5 (Flagship Core, 1B, ~769 MB)',
      'SVAIN AI 2.14 (Adaptive Core, 1B, ~770 MB)',
      'SVAIN AI 3.20 (Analytical Core, 1.7B, ~1.01 GB)',
      'Persistent local conversation history',
      'Real-time token streaming with tokens-per-second telemetry',
      'Code and document attachment context',
      'Dark and light desktop themes',
      'Internal runtime management',
      'Live-synced developer profile',
    ],
  };

  const cleanPath = getCleanRoutePath(route);
  const canonicalUrl = cleanPath === '/' ? `${SITE_BASE_URL}/` : `${SITE_BASE_URL}${cleanPath}`;
  const meta = ROUTE_META[route];

  if (route === 'svain-ai') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        personNode,
        orgNode,
        websiteNode,
        svainIconObject,
        svainBannerObject,
        {
          '@type': 'WebPage',
          '@id': `${SITE_BASE_URL}/svain-ai#webpage`,
          url: `${SITE_BASE_URL}/svain-ai`,
          name: meta.title,
          description: meta.description,
          inLanguage: 'en',
          isPartOf: { '@id': `${SITE_BASE_URL}/#website` },
          about: { '@id': `${SITE_BASE_URL}/#svain-ai` },
          primaryImageOfPage: { '@id': `${SITE_BASE_URL}/#svain-ai-banner` },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', 'header p'],
          },
        },
        svainSoftwareNode,
        {
          '@type': 'BreadcrumbList',
          '@id': `${SITE_BASE_URL}/svain-ai#breadcrumbs`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'SVAIN AI', item: `${SITE_BASE_URL}/svain-ai` },
          ],
        },
      ],
    };
  }

  if (route === 'project-svain-ai') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        personNode,
        orgNode,
        websiteNode,
        svainIconObject,
        svainBannerObject,
        {
          '@type': 'WebPage',
          '@id': `${SITE_BASE_URL}/projects/svain-ai#webpage`,
          url: `${SITE_BASE_URL}/projects/svain-ai`,
          name: meta.title,
          description: meta.description,
          inLanguage: 'en',
          isPartOf: { '@id': `${SITE_BASE_URL}/#website` },
          mainEntity: { '@id': `${SITE_BASE_URL}/#svain-ai` },
          primaryImageOfPage: { '@id': `${SITE_BASE_URL}/#svain-ai-banner` },
          author: { '@id': `${SITE_BASE_URL}/#person` },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', 'header p'],
          },
        },
        svainSoftwareNode,
        {
          '@type': 'BreadcrumbList',
          '@id': `${SITE_BASE_URL}/projects/svain-ai#breadcrumbs`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_BASE_URL}/projects` },
            { '@type': 'ListItem', position: 3, name: 'SVAIN AI', item: `${SITE_BASE_URL}/projects/svain-ai` },
          ],
        },
      ],
    };
  }

  if (route === 'about') {
    return null;
  }

  const routeLabelMap: Record<Exclude<PageType, 'not-found' | 'about' | 'svain-ai' | 'project-svain-ai'>, string> = {
    services: 'Services',
    apps: 'Apps',
    projects: 'Projects',
    books: 'Books',
    experience: 'Experience',
    achievements: 'Credentials',
    contact: 'Contact',
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      personNode,
      orgNode,
      websiteNode,
      {
        '@type': 'ImageObject',
        '@id': `${canonicalUrl}#primary-image`,
        url: meta.ogImage,
        contentUrl: meta.ogImage,
        name: meta.ogImageAlt,
        caption: meta.description,
        creator: { '@id': `${SITE_BASE_URL}/#person` },
        representativeOfPage: true,
      },
      {
        '@type': route === 'contact' ? 'ContactPage' : 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_BASE_URL}/#website` },
        about: { '@id': `${SITE_BASE_URL}/#person` },
        primaryImageOfPage: { '@id': `${canonicalUrl}#primary-image` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', 'header p'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: routeLabelMap[route], item: canonicalUrl },
        ],
      },
    ],
  };
}
