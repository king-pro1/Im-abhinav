export interface NeuralCoreSpec {
  id: string;
  name: string;
  role: string;
  parameters: string;
  approxSize: string;
  bestFor: string;
  summary: string;
}

export interface SvainCapability {
  id: string;
  title: string;
  description: string;
  category: 'Setup' | 'Inference' | 'Workspace' | 'Architecture';
}

export interface SvainFaqItem {
  question: string;
  answer: string;
  language?: 'en' | 'hinglish' | 'hi';
}

export interface SvainInstallerConfig {
  status: 'pending' | 'ready';
  installerUrl: string | null;
  expectedFilename: string;
  version: string;
  fileSize: string;
  sha256: string;
  platform: string;
  format: string;
  notes: string;
}

/**
 * Centralized Windows installer configuration for SVAIN AI.
 */
export const SVAIN_INSTALLER_CONFIG: SvainInstallerConfig = {
  status: 'ready',
  installerUrl: '/downloads/SVAIN-AI-Setup-1.0.0.exe',
  expectedFilename: 'SVAIN-AI-Setup-1.0.0.exe',
  version: 'v1.0.0',
  fileSize: '104.2 MB',
  sha256: 'CC35E9A75E4700E0C8946AA5413EA485525A5BDADB57F1038E3FF749AE88BDB3',
  platform: 'Windows 10 / 11 (x64 Desktop)',
  format: 'Windows .exe Installer',
  notes: 'Official SVAIN AI Windows v1.0.0 standalone desktop installer.',
};

export const SVAIN_AI_PRODUCT = {
  name: 'SVAIN AI',
  fullName: 'Small Versatile Adaptive Intelligence Network Artificial Intelligence',
  tagline: 'Your AI. Your PC. Your Control.',
  alternateTaglines: [
    'Local AI, made simple.',
    'Bring AI directly to your desktop.',
    'A simpler way to run AI locally.',
    'Your personal local AI workspace.',
  ],
  developer: 'Abhinav Kumar Singh',
  developerUrl: 'https://im-abhinav.site/',
  downloadPagePath: '/svain-ai',
  downloadPageUrl: 'https://im-abhinav.site/svain-ai',
  projectDetailPath: '/projects/svain-ai',
  projectDetailUrl: 'https://im-abhinav.site/projects/svain-ai',
  iconPath: '/images/svain-ai-icon.png',
  iconUrl: 'https://im-abhinav.site/images/svain-ai-icon.png',
  icoPath: '/images/svain-ai-icon.ico',
  ogImage: 'https://im-abhinav.site/images/svain-ai-banner.jpg',
  localImagePath: '/images/svain-ai-banner.jpg',
  shortDescription:
    'SVAIN AI is a simple, self-contained Windows desktop workspace for running compact AI models locally without external API keys or terminal setup.',
  suggestedDescription:
    'Meet SVAIN AI, your local AI desktop workspace for Windows. Install the application, download a supported neural core from inside the app, and start chatting with AI running on your own computer. Explore local conversations, real-time response streaming and file context in one desktop experience.',
  targetAudiences: [
    'Students',
    'Developers',
    'AI enthusiasts',
    'Windows PC users',
    'Privacy-conscious users',
    'Beginners interested in local AI',
  ],
};

export const SVAIN_NEURAL_CORES: NeuralCoreSpec[] = [
  {
    id: 'zoya-neural-core-v3-5',
    name: 'Zoya Neural Core v3.5',
    role: 'Flagship Core',
    parameters: '1B',
    approxSize: '769 MB',
    bestFor: 'Balanced everyday desktop chat, quick writing drafts, and responsive local assistance',
    summary:
      'Primary 1B-parameter flagship core tuned for everyday desktop conversations and fast local response streaming in a ~769 MB footprint.',
  },
  {
    id: 'svain-ai-2-14',
    name: 'SVAIN AI 2.14',
    role: 'Adaptive Core',
    parameters: '1B',
    approxSize: '770 MB',
    bestFor: 'Flexible multi-topic sessions, general Q&A, and lightweight laptop workflows',
    summary:
      'Compact 1B-parameter adaptive core (~770 MB) built for versatile day-to-day prompts and smooth local inference on Windows.',
  },
  {
    id: 'svain-ai-3-20',
    name: 'SVAIN AI 3.20',
    role: 'Analytical Core',
    parameters: '1.7B',
    approxSize: '1.01 GB',
    bestFor: 'Code review, document context analysis, and structured technical reasoning',
    summary:
      'Higher-capacity 1.7B-parameter analytical core (~1.01 GB) suited for deeper code and document attachment workflows.',
  },
];

export const SVAIN_CAPABILITIES: SvainCapability[] = [
  {
    id: 'windows-installer',
    title: 'Standalone Windows .exe Installer',
    description:
      'Package-first desktop installation built for normal Windows users—no Python environments, manual CUDA toolkits, or separate dependency hunting.',
    category: 'Setup',
  },
  {
    id: 'no-api-keys',
    title: 'No External AI API Keys Required',
    description:
      'Run compact neural cores directly on your computer without subscribing to cloud API providers or pasting paid API keys.',
    category: 'Inference',
  },
  {
    id: 'no-terminal',
    title: 'Zero Terminal Configuration',
    description:
      'Manage models, switch themes, and chat inside a clean desktop GUI without opening Command Prompt or PowerShell.',
    category: 'Setup',
  },
  {
    id: 'local-inference',
    title: 'Local On-Device Inference',
    description:
      'Prompts, replies, and active sessions are processed locally on your own Windows hardware once your neural core is installed.',
    category: 'Inference',
  },
  {
    id: 'in-app-core-manager',
    title: 'In-App Neural Core Manager',
    description:
      'Download, verify, and install Zoya Neural Core v3.5, SVAIN AI 2.14, or SVAIN AI 3.20 directly inside the application.',
    category: 'Architecture',
  },
  {
    id: 'persistent-history',
    title: 'Persistent Local Conversation History',
    description:
      'Keep your past threads and engineering notes stored locally on your machine so you can resume work across sessions.',
    category: 'Workspace',
  },
  {
    id: 'token-streaming',
    title: 'Real-Time Token Streaming & Telemetry',
    description:
      'Watch answers generate word-by-word with live tokens-per-second (tok/s) throughput feedback during inference.',
    category: 'Inference',
  },
  {
    id: 'file-attachments',
    title: 'Code & Document Attachment Context',
    description:
      'Attach source code files and documents directly into conversations to ask questions and analyze local text context.',
    category: 'Workspace',
  },
  {
    id: 'themes',
    title: 'Dark & Light Desktop Themes',
    description:
      'Switch comfortably between high-contrast dark mode and crisp light mode to match your Windows workspace.',
    category: 'Workspace',
  },
  {
    id: 'runtime-management',
    title: 'Internal Runtime Management',
    description:
      'SVAIN AI coordinates its local inference runtime internally so users do not have to maintain background CLI daemons manually.',
    category: 'Architecture',
  },
  {
    id: 'developer-profile-sync',
    title: 'Live-Synced Developer Profile',
    description:
      'Optional developer-profile synchronisation keeps creator metadata and ecosystem details connected when online.',
    category: 'Architecture',
  },
];

export const SVAIN_INSTALL_STEPS = [
  {
    step: '01',
    title: 'Install SVAIN AI on Windows',
    description:
      'Run the standalone Windows .exe installer and launch SVAIN AI directly from your desktop or Start menu—no command-line setup required.',
  },
  {
    step: '02',
    title: 'Download & Verify a Neural Core In-App',
    description:
      'Connect to the internet inside the built-in core manager to download and verify Zoya Neural Core v3.5 (769 MB), SVAIN AI 2.14 (770 MB), or SVAIN AI 3.20 (1.01 GB).',
  },
  {
    step: '03',
    title: 'Chat Locally & Attach Files',
    description:
      'Once your core is installed, run local AI inference on your own PC with real-time token streaming, persistent local chat history, and code or document context.',
  },
];

export const SVAIN_SYSTEM_REQUIREMENTS = [
  {
    label: 'Operating System',
    value: 'Windows 10 / Windows 11 (64-bit desktop or laptop)',
    note: 'Distributed as a standalone Windows .exe desktop installer.',
  },
  {
    label: 'Disk Storage',
    value: '~769 MB to ~1.01 GB per neural core + application footprint',
    note: 'Zoya Neural Core v3.5 (~769 MB), SVAIN AI 2.14 (~770 MB), SVAIN AI 3.20 (~1.01 GB).',
  },
  {
    label: 'Model Size Range',
    value: '1B to 1.7B compact parameters',
    note: 'Designed for compact desktop inference rather than massive multi-GPU server models.',
  },
  {
    label: 'Internet Requirement',
    value: 'Required for core downloads & optional profile sync',
    note: 'Local chat inference and local conversation history run on-device after core installation.',
  },
];

export const SVAIN_FAQS: SvainFaqItem[] = [
  {
    language: 'en',
    question: 'What is SVAIN AI?',
    answer:
      'SVAIN AI (Small Versatile Adaptive Intelligence Network Artificial Intelligence) is a standalone Windows desktop application created by Abhinav Kumar Singh. It provides a graphical workspace to download, verify, and run compact local AI neural cores on your own computer without external AI API keys or terminal commands.',
  },
  {
    language: 'en',
    question: 'Does SVAIN AI require an API key or paid cloud subscription?',
    answer:
      'No. SVAIN AI does not require external AI API keys. Once you download one of the supported neural cores inside the app, inference runs locally on your own Windows PC.',
  },
  {
    language: 'en',
    question: 'Do I need internet access to use SVAIN AI?',
    answer:
      'An internet connection is required to download neural cores inside the app and for optional developer-profile synchronisation. After a neural core is downloaded and verified on your PC, chat inference and local conversation history run locally without sending your prompts to a cloud AI API.',
  },
  {
    language: 'en',
    question: 'Which neural cores are available in SVAIN AI?',
    answer:
      'SVAIN AI supports three officially branded compact neural cores: Zoya Neural Core v3.5 (Flagship Core, 1B parameters, ~769 MB), SVAIN AI 2.14 (Adaptive Core, 1B parameters, ~770 MB), and SVAIN AI 3.20 (Analytical Core, 1.7B parameters, ~1.01 GB).',
  },
  {
    language: 'en',
    question: 'Do I need to use Command Prompt, PowerShell, or Python to set up SVAIN AI?',
    answer:
      'No. SVAIN AI is designed with a standalone Windows .exe installer, internal runtime management, and an in-app neural core manager so normal users never need terminal configuration.',
  },
  {
    language: 'hinglish',
    question: 'PC mein offline AI bina API key aur bina terminal ke kaise chalayein?',
    answer:
      'SVAIN AI Windows ke liye ek standalone desktop workspace hai jisme command line ya API key ki zaroorat nahi hoti. App install karne ke baad aap in-app manager se Zoya Neural Core v3.5 (769 MB), SVAIN AI 2.14 (770 MB), ya SVAIN AI 3.20 (1.01 GB) download karke apne computer par locally AI chat chala sakte hain. Core download hone ke baad inference aapke PC par local chalta hai.',
  },
  {
    language: 'hi',
    question: 'अपने कंप्यूटर या लैपटॉप पर बिना API के लोकल AI कैसे चलाएं?',
    answer:
      'SVAIN AI विंडोज़ के लिए एक सरल डेस्कटॉप एप्लिकेशन है। इसमें टर्मिनल या किसी बाहरी AI API कुंजी की आवश्यकता नहीं होती। बस विंडोज़ इंस्टॉलर से ऐप इंस्टॉल करें, ऐप के अंदर से अपना पसंदीदा न्यूरल कोर (जैसे Zoya Neural Core v3.5 या SVAIN AI 3.20) डाउनलोड करें, और अपने ही कंप्यूटर पर लोकल AI चैट, कोड व डॉक्यूमेंट संदर्भ का उपयोग करें।',
  },
];

export const SVAIN_MULTILINGUAL_GUIDES = [
  {
    langLabel: 'Hinglish Guide',
    heading: 'PC aur Laptop Mein Local AI Kaise Chalayein (Bina API Key)',
    body: 'Agar aap apne Windows 10 ya Windows 11 laptop par bina terminal setup aur bina cloud API key ke personal AI assistant chalana chahte hain, toh SVAIN AI isi kaam ke liye design kiya gaya hai. Pehle standalone Windows .exe installer se app setup karein, phir internet se in-app neural core manager ke zariye Zoya Neural Core v3.5 (~769 MB), SVAIN AI 2.14 (~770 MB), ya SVAIN AI 3.20 (~1.01 GB) download aur verify karein. Uske baad aapki chat inference aur conversation history aapke apne PC par locally chalti hai.',
  },
  {
    langLabel: 'Hindi Guide (हिन्दी)',
    heading: 'विंडोज़ कंप्यूटर के लिए लोकल और प्राइवेट AI डेस्कटॉप ऐप',
    body: 'SVAIN AI (Small Versatile Adaptive Intelligence Network Artificial Intelligence) विंडोज़ पीसी उपयोगकर्ताओं, छात्रों और डेवलपर्स के लिए एक हल्का लोकल AI सॉफ्टवेयर है। इसमें आपको किसी कमांड लाइन या बाहरी API की जरूरत नहीं पड़ती। एक बार इन-ऐप मैनेजर से न्यूरल कोर डाउनलोड और वेरिफाई हो जाने के बाद, आप अपने कंप्यूटर पर रियल-टाइम टोकन स्ट्रीमिंग, लोकल चैट हिस्ट्री और कोड/डॉक्यूमेंट अटैचमेंट के साथ काम कर सकते हैं।',
  },
];
