export type ServiceCategoryKey =
  | 'web'
  | 'app'
  | 'hosting'
  | 'ai'
  | 'business'
  | 'workflow'
  | 'seo';

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategoryKey;
  startingPriceInr: number;
  billingCycle: 'one-time' | 'monthly' | 'yearly';
  description: string;
}

export interface CategoryInfo {
  key: ServiceCategoryKey;
  label: string;
  description: string;
}

export interface MaintenancePlan {
  title: string;
  annualPriceInr: number;
  monthlyEquivalentInr: number;
  summary: string;
  features: string[];
}

export interface ProjectInquiryPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  category: string;
  services: string[];
  budget?: string;
  timeline?: string;
  description: string;
  additionalRequirements?: string;
  honeypot?: string;
}

export const ANNUAL_MAINTENANCE_PLAN: MaintenancePlan = {
  title: 'Annual Website & Software Maintenance Plan (AMC)',
  annualPriceInr: 30000,
  monthlyEquivalentInr: 2500,
  summary:
    'Complete 365-day technical custody including 24/7 uptime surveillance, emergency SLA, regular security patching, backups, Core Web Vitals optimization, and monthly UI/bug updates.',
  features: [
    '24/7 uptime monitoring with sub-4-hour emergency SLA',
    'Regular security patching & dependency updates',
    'Automated off-site database & codebase backups',
    'SSL & domain renewal protection',
    'Monthly Core Web Vitals performance tuning',
    'Up to 5 hours/month of UI updates, text edits & bug fixes',
  ],
};

export const SERVICE_CATEGORIES: CategoryInfo[] = [
  {
    "key": "web",
    "label": "Web Development",
    "description": "Specialized web development engineered for performance and reliability."
  },
  {
    "key": "app",
    "label": "Application Development",
    "description": "Specialized application development engineered for performance and reliability."
  },
  {
    "key": "hosting",
    "label": "Hosting, Servers & Deployment",
    "description": "Specialized hosting, servers & deployment engineered for performance and reliability."
  },
  {
    "key": "ai",
    "label": "AI & Intelligent Systems",
    "description": "Specialized ai & intelligent systems engineered for performance and reliability."
  },
  {
    "key": "business",
    "label": "Business & Social Media Automation",
    "description": "Specialized business & social media automation engineered for performance and reliability."
  },
  {
    "key": "workflow",
    "label": "Advanced Workflow Automation",
    "description": "Specialized advanced workflow automation engineered for performance and reliability."
  },
  {
    "key": "seo",
    "label": "SEO & Digital Optimization",
    "description": "Specialized seo & digital optimization engineered for performance and reliability."
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    "id": "web-1",
    "name": "Static Website Development",
    "category": "web",
    "startingPriceInr": 5700,
    "billingCycle": "one-time",
    "description": "Ultra-fast, responsive JAMstack or clean HTML/Tailwind portfolio and landing pages with sub-1s loading speed."
  },
  {
    "id": "web-2",
    "name": "Business Website Development",
    "category": "web",
    "startingPriceInr": 11400,
    "billingCycle": "one-time",
    "description": "Conversion-engineered corporate and SME websites designed to establish authority and capture qualified client leads."
  },
  {
    "id": "web-3",
    "name": "Dynamic Website Development",
    "category": "web",
    "startingPriceInr": 23750,
    "billingCycle": "one-time",
    "description": "Interactive web experiences featuring headless CMS, content management, real-time search, and dynamic filtering."
  },
  {
    "id": "web-4",
    "name": "E-commerce Websites",
    "category": "web",
    "startingPriceInr": 28500,
    "billingCycle": "one-time",
    "description": "High-conversion digital storefronts with secure checkout, Razorpay / Stripe integrations, and product management."
  },
  {
    "id": "web-5",
    "name": "Custom Web Applications",
    "category": "web",
    "startingPriceInr": 57000,
    "billingCycle": "one-time",
    "description": "Bespoke web applications with robust authentication, relational database schema, role-based access control, and REST APIs."
  },
  {
    "id": "web-6",
    "name": "Advanced Full-Stack Platform & Dashboards",
    "category": "web",
    "startingPriceInr": 95000,
    "billingCycle": "one-time",
    "description": "Enterprise-grade full-stack SaaS platforms, real-time collaboration engines, data dashboards, and complex cloud microservices."
  },
  {
    "id": "app-1",
    "name": "Basic Android Application",
    "category": "app",
    "startingPriceInr": 28500,
    "billingCycle": "one-time",
    "description": "Native Android mobile apps with clean Material 3 / Jetpack Compose UI, 60/120 FPS performance, and local SQLite caching."
  },
  {
    "id": "app-2",
    "name": "Cross-Platform Application",
    "category": "app",
    "startingPriceInr": 47500,
    "billingCycle": "one-time",
    "description": "Unified iOS and Android mobile applications from a single clean codebase with native-level performance and fluid UI."
  },
  {
    "id": "app-3",
    "name": "Custom Software Development",
    "category": "app",
    "startingPriceInr": 38000,
    "billingCycle": "one-time",
    "description": "Specialized desktop utilities, internal tooling, automated CLI tools, or enterprise data processors."
  },
  {
    "id": "app-4",
    "name": "SaaS MVP Development",
    "category": "app",
    "startingPriceInr": 57000,
    "billingCycle": "one-time",
    "description": "Rapid time-to-market software-as-a-service minimum viable product designed to validate concepts with real paying customers."
  },
  {
    "id": "hosting-1",
    "name": "Annual Website & Software Maintenance Plan (AMC)",
    "category": "hosting",
    "startingPriceInr": 30000,
    "billingCycle": "yearly",
    "description": "Comprehensive 365-day technical custody, 24/7 uptime surveillance, regular security patching, daily backups, and ongoing bug fixes."
  },
  {
    "id": "hosting-2",
    "name": "Website Hosting & Deployment Setup",
    "category": "hosting",
    "startingPriceInr": 4750,
    "billingCycle": "one-time",
    "description": "Zero-downtime static or server-rendered deployment with custom domain, automated SSL, global edge CDN, and cache tuning."
  },
  {
    "id": "hosting-3",
    "name": "VPS & Server Configuration",
    "category": "hosting",
    "startingPriceInr": 9500,
    "billingCycle": "one-time",
    "description": "Hardened Linux Virtual Private Server (Ubuntu/Debian) setup with Nginx reverse proxy, firewall, and process daemonization."
  },
  {
    "id": "hosting-4",
    "name": "Backend Deployment & Database Setup",
    "category": "hosting",
    "startingPriceInr": 14250,
    "billingCycle": "one-time",
    "description": "Production deployment of Node.js/Python backends with managed PostgreSQL/MySQL database setup and connection pooling."
  },
  {
    "id": "hosting-5",
    "name": "Advanced Deployment & CI/CD Setup",
    "category": "hosting",
    "startingPriceInr": 19000,
    "billingCycle": "one-time",
    "description": "Automated continuous integration and continuous deployment pipelines with zero-downtime rollouts and automated testing."
  },
  {
    "id": "ai-1",
    "name": "Basic AI Integration",
    "category": "ai",
    "startingPriceInr": 9500,
    "billingCycle": "one-time",
    "description": "Integrate modern LLMs (Gemini, Claude, OpenAI) into your existing website or application for smart summaries and generation."
  },
  {
    "id": "ai-2",
    "name": "AI Chatbot Development",
    "category": "ai",
    "startingPriceInr": 19000,
    "billingCycle": "one-time",
    "description": "Context-aware conversational AI chatbots with custom knowledge base, dynamic chat UI, and retrieval mechanisms."
  },
  {
    "id": "ai-3",
    "name": "Custom AI Agent Development",
    "category": "ai",
    "startingPriceInr": 28500,
    "billingCycle": "one-time",
    "description": "Autonomous multi-tool AI agents capable of reasoning, searching databases, querying external APIs, and executing multi-step tasks."
  },
  {
    "id": "ai-4",
    "name": "Advanced AI Systems & Business Solutions",
    "category": "ai",
    "startingPriceInr": 47500,
    "billingCycle": "one-time",
    "description": "Enterprise-grade intelligent automation systems, multimodal document processing, custom fine-tuning pipelines, and intelligent support."
  },
  {
    "id": "business-1",
    "name": "WhatsApp Business Automation",
    "category": "business",
    "startingPriceInr": 14250,
    "billingCycle": "one-time",
    "description": "Official WhatsApp Cloud API automation for customer onboarding, automated order updates, interactive button menus, and 24/7 replies."
  },
  {
    "id": "business-2",
    "name": "Instagram DM Automation",
    "category": "business",
    "startingPriceInr": 14250,
    "billingCycle": "one-time",
    "description": "Compliant Instagram Messenger API automation to convert story mentions, post comments, and DMs into qualified leads automatically."
  },
  {
    "id": "business-3",
    "name": "Automated Lead Capture & Follow-ups",
    "category": "business",
    "startingPriceInr": 9500,
    "billingCycle": "one-time",
    "description": "Zero-loss lead generation system connecting landing forms to instant WhatsApp, email, and CRM notifications in under 30 seconds."
  },
  {
    "id": "business-4",
    "name": "CRM & Customer Support Automation",
    "category": "business",
    "startingPriceInr": 19000,
    "billingCycle": "one-time",
    "description": "Unified customer relationship automation uniting sales pipelines, ticket resolution, automated invoicing, and customer onboarding."
  },
  {
    "id": "workflow-1",
    "name": "Basic n8n Workflow",
    "category": "workflow",
    "startingPriceInr": 7600,
    "billingCycle": "one-time",
    "description": "Self-hosted or cloud n8n automation pipeline connecting multiple tools to eliminate repetitive manual data entry."
  },
  {
    "id": "workflow-2",
    "name": "Multi-Step Workflow Automation",
    "category": "workflow",
    "startingPriceInr": 14250,
    "billingCycle": "one-time",
    "description": "Complex business automations using Make.com, Zapier, or n8n with conditional branches, routers, and multi-app orchestration."
  },
  {
    "id": "workflow-3",
    "name": "Multi-Platform API & Database Integration",
    "category": "workflow",
    "startingPriceInr": 19000,
    "billingCycle": "one-time",
    "description": "Real-time two-way synchronization between databases, third-party SaaS APIs, Google Sheets, and internal business platforms."
  },
  {
    "id": "workflow-4",
    "name": "Advanced AI Agentic Workflows",
    "category": "workflow",
    "startingPriceInr": 28500,
    "billingCycle": "one-time",
    "description": "Autonomous multi-agent pipelines combining LLM reasoning, web scraping, document parsing, and automated action execution."
  },
  {
    "id": "workflow-5",
    "name": "Enterprise Automation Solutions",
    "category": "workflow",
    "startingPriceInr": 0,
    "billingCycle": "one-time",
    "description": "End-to-end organizational digital transformation, custom middleware, legacy system modernization, and dedicated high-availability automation servers."
  },
  {
    "id": "seo-1",
    "name": "Technical SEO Setup",
    "category": "seo",
    "startingPriceInr": 4750,
    "billingCycle": "one-time",
    "description": "Complete technical search foundation ensuring 100% crawlability, flawless Core Web Vitals, and indexation hygiene."
  },
  {
    "id": "seo-2",
    "name": "On-Page SEO Optimization",
    "category": "seo",
    "startingPriceInr": 7600,
    "billingCycle": "one-time",
    "description": "High-intent keyword targeting, semantic heading hierarchy, metadata refinement, and click-through-rate (CTR) optimization."
  },
  {
    "id": "seo-3",
    "name": "Comprehensive SEO Implementation",
    "category": "seo",
    "startingPriceInr": 14250,
    "billingCycle": "one-time",
    "description": "End-to-end search engine optimization combining deep technical fixes, full Schema.org structured data, and speed tuning."
  },
  {
    "id": "seo-4",
    "name": "Ongoing SEO & Content Optimization",
    "category": "seo",
    "startingPriceInr": 9500,
    "billingCycle": "monthly",
    "description": "Continuous monthly ranking growth, technical health monitoring, search query analysis, and content refresh for sustainable traffic."
  }
];
