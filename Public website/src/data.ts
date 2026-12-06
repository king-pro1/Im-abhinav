import { Project, Experience, Achievement, SkillCategory, Book, AppItem } from './types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'svain-ai',
    title: 'SVAIN AI',
    subtitle: 'Windows Local AI Desktop Workspace',
    description:
      'Small Versatile Adaptive Intelligence Network Artificial Intelligence — a standalone Windows desktop application for running compact neural cores locally with no external AI API keys or terminal configuration. Features in-app neural core management, real-time token streaming telemetry, persistent local chat history, and code/document attachments.',
    features: [
      'Windows .exe Installer',
      'No API Keys or Terminal Setup',
      'Zoya Neural Core v3.5, SVAIN AI 2.14 & 3.20',
      'Real-Time Token Streaming & File Context',
    ],
    tags: ['Windows Desktop', 'Local AI Inference', 'Neural Core Manager', 'Dark & Light Themes', 'Token Streaming'],
    detailRoute: '/projects/svain-ai',
    detailRouteText: 'Project Case Study',
    downloadPageRoute: '/svain-ai',
    downloadPageText: 'SVAIN AI Download Page',
    iconName: 'Cpu',
    imageUrl: '/images/svain-ai-banner.jpg',
  },
  {
    id: 'zoya-ai',
    title: 'Zoya AI',
    subtitle: 'Personal AI Assistant',
    description: 'A world-class, human-centric conversational and voice intelligence interface. Built using modern LLM capabilities to deliver context-aware smart dialogs, low-latency audio processing, and an immersive, fluid responsive web environment.',
    features: ['AI Reasoning Engine', 'Modern Interface', 'Voice Interaction', 'Smart Conversations'],
    tags: ['React', 'TypeScript', 'Web Speech API', 'Gemini API', 'Tailwind CSS', 'Motion'],
    link: 'https://ai-zoya.netlify.app/',
    linkText: 'Launch Zoya AI',
    iconName: 'Sparkles',
    imageUrl: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgsvIwIXaDA6WzfOTZvjPL9tuoQsXYEJOtQxBDLXc_iqUIKUex8SpiNxsTIzQ3Wxwp86QtgJmBnUpkxZSzHdujGCLNJy6C3THUj6fn5tuhVfv68uJ1FmgisanawQiBzemMnZdA2aYyhFQuTVaX6qPKonPCmosWmKTW5luQVgLzS-syG_VnDJsF1Us8_FUcb/s1254/ChatGPT%20Image%20Jun%2025,%202026,%2009_19_51%20PM.png'
  },
  {
    id: 'era-browser',
    title: 'Era Browser',
    subtitle: 'Cross-platform Web Browser',
    description: 'A custom-engineered, lightning-fast web browser built on a secure architecture with native modern layouts, visual minimalism, and advanced tab memory isolation. Crafted to support elite workflows on both desktop and mobile platforms.',
    features: ['Windows & Mobile Releases', 'Privacy Guard Core', 'High-Speed Rendering', 'Hardware Accelerated UI'],
    tags: ['Electron', 'React', 'C++ Shell Core', 'Tailwind CSS', 'Vite'],
    link: 'https://erabrowser.netlify.app',
    linkText: 'Download Era Browser',
    iconName: 'Globe',
    imageUrl: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhTdP7Ae6DynSmoiQOR3p2lPQiiWLRDg3YuV_zGDUkRyPz7cLRB8jS5cQEH3u7V8EBk4lXTwPpLbRtr8jlGt57bpabSMmrJpKfEk-UoXD6YqYetnL0_1zm-pqOWgbX9U0EXEZAklDHedIDv9itHRbhMPS1dfLUtREFbbkCPMUXteuGR0Bch4uUzvxbfTec0/s320/78.png'
  },
  {
    id: 'balance-planner',
    title: 'Balance Planner',
    subtitle: 'Android Productivity Suite',
    description: 'An elite daily planning and cognitive health organizer for Android. Leverages localized high-durability databases to keep user schedules, routine streak trackers, task management systems, and historical productivity logs completely secure and accessible.',
    features: [
      'Manage daily tasks',
      'Track completed tasks',
      'Track overdue tasks',
      'Daily productivity',
      'Simple planning',
      'Task history'
    ],
    tags: ['Kotlin', 'Android SDK', 'Jetpack Compose', 'Room DB', 'Material You'],
    link: '/Balance Planner.apk',
    linkText: 'Download Balance Planner APK',
    isDownload: true,
    iconName: 'Calendar'
  },
  {
    id: 'vive-link',
    title: 'Vive Link',
    subtitle: 'Real-time WebRTC Collaboration',
    description: 'A next-generation, high-performance real-time social communication and WebRTC collaboration platform. Built with a zero-clutter philosophy, it allows global users to create secure audio/video rooms, share HD screens, host synchronized YouTube watch parties, and engage in real-time persistent messaging without any lag or artificial paywalls.',
    features: [
      'P2P Audio & Video',
      'HD Screen Sharing',
      'YouTube Sync Engine',
      'Supabase Real-time',
      'Cloudinary CDN Proxy',
      'Search & Open Graph Optimized'
    ],
    tags: ['React', 'TypeScript', 'WebRTC', 'Supabase', 'PostgreSQL', 'Cloudinary', 'Tailwind CSS', 'Motion'],
    link: 'https://vivelink.netlify.app/',
    linkText: 'Launch Vive Link',
    iconName: 'Video',
    imageUrl: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjvR4WbdG7DecPgEbhbRT55H12306oJv8zdxlzVCPy7TMmbcTqE_g0XLfHWJDH_BNAyNZSaMbqSSgmEVoPXSPl3fT-GnWNwPSsgejuTwwhNKw3RUnFQZ8IucDZmERv0hw9fppSNKPVoZhcA3IZ7SVkebB0-3dI1LAb9hCbbv50uyTbM9F7zwZTsivSopa5Y/s597/1000020982.png'
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    name: 'Artificial Intelligence & Systems',
    iconName: 'Brain',
    skills: [
      { name: 'Machine Learning', proficiency: 88 },
      { name: 'Python', proficiency: 92 },
      { name: 'C / C++', proficiency: 85 },
      { name: 'Java', proficiency: 87 }
    ]
  },
  {
    name: 'Frontend & Web Architectures',
    iconName: 'Code2',
    skills: [
      { name: 'React / Vite', proficiency: 95 },
      { name: 'TypeScript', proficiency: 94 },
      { name: 'JavaScript', proficiency: 95 },
      { name: 'HTML5 & CSS3', proficiency: 98 }
    ]
  },
  {
    name: 'Mobile Development',
    iconName: 'Smartphone',
    skills: [
      { name: 'Kotlin / Android', proficiency: 90 },
      { name: 'Flutter', proficiency: 85 },
      { name: 'React Native', proficiency: 82 }
    ]
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 'exp-1',
    company: 'Independent AI & Mobile Architect',
    role: 'Lead Developer & Creator',
    period: '2024 - Present',
    description: [
      'Architected and deployed Zoya AI, achieving low-latency voice interactions and highly fluent conversational flows using Google Gemini models.',
      'Designed and engineered the cross-platform Era Browser, delivering rapid webpage loading, advanced memory-saving tab isolation, and high-performance layouts.',
      'Developed and launched Balance Planner on the Android Play Ecosystem, implementing Jetpack Compose, localized Room architecture, and beautiful productivity trackers.'
    ],
    skills: ['Kotlin', 'React', 'TypeScript', 'C++', 'Python', 'AI Architectures']
  },
  {
    id: 'exp-2',
    company: 'NextGen Solutions',
    role: 'Full Stack & Mobile Developer Intern',
    period: '2023 - 2024',
    description: [
      'Engineered cross-platform mobile products using Flutter and React Native, increasing performance by 25% through optimized asset handling.',
      'Built and integrated highly reliable REST APIs using Node.js and TypeScript, handling over 50,000 daily requests safely.',
      'Collaborated closely with design leads to implement pristine, pixel-perfect UI dashboards following Apple HIG and Material Design.'
    ],
    skills: ['React Native', 'Flutter', 'TypeScript', 'Express', 'Tailwind CSS']
  },
  {
    id: 'exp-3',
    company: 'Open Source Ecosystem',
    role: 'Key Contributor',
    period: '2022 - Present',
    description: [
      'Contributed custom utility features to prominent terminal wrappers and package managers.',
      'Maintained various developer-oriented automation scripts written in Python, Kotlin, and bash, improving script performance globally.'
    ],
    skills: ['Python', 'Kotlin', 'Bash', 'Git', 'Linux Systems']
  }
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: 'ach-cloud-vision',
    title: 'Analyze Images with the Cloud Vision API',
    subtitle: 'Google Cloud Certified Skill Badge',
    date: '21 Oct 2026',
    issuer: 'Google Cloud Skills Boost',
    details: [
      'Demonstrated hands-on proficiency in computer vision, automated feature extraction, OCR label detection, and image analysis using Google Cloud Vision API.',
      'Constructed scalable vision pipelines for image classification, landmark detection, and content safety filtering.'
    ],
    ownerProvided: true,
    category: 'Certificate',
    imageUrl: '/images/certificates/google-cloud-vision-api-badge.png',
    verificationUrl: 'https://www.skills.google/public_profiles/64913447-ea55-4cdb-9020-48521e02e5ef/badges/29020114'
  },
  {
    id: 'ach-cloud-speech',
    title: 'Using the Google Cloud Speech API',
    subtitle: 'Google Cloud Certified Skill Badge',
    date: '23 Oct 2026',
    issuer: 'Google Cloud Skills Boost',
    details: [
      'Demonstrated hands-on expertise in cloud speech recognition, synchronous and streaming audio transcription, and custom speech context configurations.',
      'Engineered speech analysis algorithms with low-latency audio processing pipelines.'
    ],
    ownerProvided: true,
    category: 'Certificate',
    imageUrl: '/images/certificates/google-cloud-speech-api-badge.png',
    verificationUrl: 'https://www.skills.google/public_profiles/64913447-ea55-4cdb-9020-48521e02e5ef/badges/29054992'
  },
  {
    id: 'ach-1',
    title: 'Recognition in Indie AI Development | Creator of Zoya AI',
    subtitle: 'Independent AI Development & Innovation Milestone',
    date: '28 June 2026',
    issuer: 'GitHub Partner & Indie AI Community',
    description: `Proud to share this milestone in my journey as an Independent AI Developer!

As the creator of Zoya AI, my vision has always been to explore the possibilities of artificial intelligence and build technology that makes AI more accessible, practical, and useful across different devices.

This certificate represents my dedication to independent development, continuous learning, innovation, and pushing beyond conventional boundaries at a young age.

For me, this is not the destination — it's just the beginning.

Build. Innovate. Empower. Impact.

🌐 Project: https://ai-zoya.netlify.app

#ZoyaAI #ArtificialIntelligence #IndieDeveloper #AIInnovation #GitHub #YoungDeveloper #MachineLearning #BuildingTheFuture`,
    details: [
      'Proud to share this milestone in my journey as an Independent AI Developer!',
      'As the creator of Zoya AI, dedicated to building technology that makes AI practical and accessible across devices.',
      'Recognized for innovation, continuous learning, and pushing beyond conventional boundaries at a young age.',
      'Build. Innovate. Empower. Impact. — Project: https://ai-zoya.netlify.app'
    ],
    ownerProvided: true,
    category: 'Certificate',
    imageUrl: '/images/certificates/2862026.png',
    verificationUrl: 'https://ai-zoya.netlify.app'
  },
  {
    id: 'ach-2',
    title: 'Smart India Hackathon Finalist',
    subtitle: 'National AI-Driven Solutions & Systems Development',
    date: '5 April 2026',
    issuer: 'Ministry of Education & DevPost Team',
    details: [
      'Competed in a national engineering tournament to craft intelligent algorithmic solutions for severe civil planning issues.',
      'Demonstrated high-performance Python architectures for model sorting, UI integration, and database planning in front of elite industry judges.'
    ],
    ownerProvided: true,
    category: 'Award',
    imageUrl: '/images/certificates/smart-india-hackathon-finalist.jpeg'
  },
  {
    id: 'ach-3',
    title: 'Advanced React Native & Flutter Specialization',
    subtitle: 'Mobile Engineering Certification',
    date: 'May 2024',
    issuer: 'Meta / Coursera Academy',
    details: [
      'Completed comprehensive training covering state structures, low-level multi-threading, custom render trees, and platform-specific native modules.',
      'Designed over 15 responsive native layouts with exceptional touch target spacing and buttery-smooth gestures.'
    ],
    ownerProvided: true,
    category: 'Certificate'
  }
];

export const BOOKS_DATA: Book[] = [
  {
    id: 'from-faith-to-facts',
    title: 'FROM FAITH TO FACTS',
    subtitle: 'My Journey from Religion to Atheism',
    author: 'Abhinav Kumar Singh',
    coverImage: 'https://kotobee-live-private.s3.eu-west-2.amazonaws.com/data/books/f7d204449f/EPUB/OEBPS/images/cover_thumb.jpg',
    description: 'An unflinching intellectual memoir and philosophical critique by teenage developer Abhinav Kumar Singh. Tracing his evolution from a devout traditional Hindu upbringing to rational skepticism and atheism, this book examines ancient Sanskrit scriptures, the political history of epic texts like the Ramayana and Manusmriti, the legal records of prominent godmen, the multibillion-rupee temple economy, evolutionary morality, and the beauty of secular humanism.',
    readLink: 'https://books.kotobee.com/library/#/library/book/169244',
    pdfUrl: '/downloads/From_Faith_to_Facts_Abhinav_Kumar_Singh.txt',
    publisher: 'Kotobee Digital Library / Open Access Public Edition',
    publishedDate: 'September 2026',
    pages: '170+ Pages (21 Comprehensive Chapters + Research Notes)',
    language: 'English (with Sanskrit Textual Analyses & Citations)',
    format: 'Open Access E-Book (In-App Reader, Kotobee Digital Library, Offline E-Text)',
    genres: ['Philosophy of Religion', 'Intellectual Memoir', 'Rational Skepticism', 'Indian Epics & Textual Criticism', 'Evolutionary Ethics'],
    highlights: [
      'The Geography of Salvation: How postal codes and birthplaces determine religious dogma far more than truth or evidence.',
      'Textual Forensics: Examining original Sanskrit passages in the Manusmriti (8.267-272, 9.3) and Gita 9.32 beyond sanitized translations.',
      'The Case of Shambuka: Tracing the Baroda Critical Edition, Father Camille Bulcke’s research, and why Tulsidas omitted the execution.',
      'The Developer’s Altar: Why creating an AI system like Zoya AI doesn’t entitle a creator to worship, and why biology looks like legacy code.',
      'The Economics of Darshan: Inside the ₹5,450+ crore temple economy of Tirumala Tirupati and surge-pricing for spiritual access.',
      'Morality Without Gods: How Frans de Waal’s primate studies, mirror neurons, and evolutionary game theory establish human empathy.'
    ],
    quotes: [
      'Question the idea, not the person.',
      'A theory that predicts every possible outcome predicts nothing.',
      'An inherited belief is not a truth; it is simply a cultural habit you have not had the courage to question.',
      'If there is a God who values truth, an honest question can never be a sin. And if there is no God—then our honest questions are the only light this universe will ever have.'
    ],
    recommendation: 'A must-read for students, developers, rationalists, and anyone raised in traditional dogma who has ever felt an uncomfortable doubt burning in their chest. With exceptional courage, deep academic citations (from the Baroda Critical Edition to evolutionary game theory), and profound warmth toward believers and family, Abhinav proves that reason does not extinguish love—it illuminates it.',
    targetAudience: 'Free thinkers, university students, young coders, seekers of truth, philosophy scholars, and anyone interested in rational skepticism and Indian secular discourse.',
    isFeatured: true,
    chapters: [
      { number: '01', title: 'The Scent of Camphor', desc: 'Growing up immersed in northern Indian rituals, prayers, and sensory warmth.' },
      { number: '02', title: 'The First Cracks (Late 2024)', desc: 'A hospital ICU corridor where prayer, medical science, and confirmation bias collided.' },
      { number: '03', title: 'The Geography of Salvation', desc: 'Why our deepest cosmic convictions are almost entirely an accident of birth coordinates.' },
      { number: '04', title: 'Conversations Over Chai', desc: 'Debating coder friends in Noida on quantum mysticism, circular logic, and comfort.' },
      { number: '05', title: 'The Burden of Proof and the God Exception', desc: 'Why the theist carries the evidentiary obligation and Carl Sagan’s dragon in the garage.' },
      { number: '06', title: 'Opening the Ancient Pages', desc: 'Reading the Manusmriti and Bhagavad Gita in authoritative critical editions.' },
      { number: '07', title: 'The Case of Shambuka', desc: 'A philological journey into the Baroda Critical Edition and the Uttara Kanda.' },
      { number: '08', title: 'The Translation Trap', desc: 'Dismantling the Sanskrit smoke screen, Vedic animal sacrifices, and motivated reinterpretation.' },
      { number: '09', title: 'Who Speaks for God?', desc: 'The psychological machinery of guru worship, parasocial power, and obedience.' },
      { number: '10', title: 'The Prison and the Deity', desc: 'Investigating Premanand Maharaj’s discourse on Asaram Bapu and Guru-Bhakti.' },
      { number: '11', title: 'What Kind of People Do We Make Our Gurus?', desc: 'Documented judicial records, authority bias, and the psychology of denial.' },
      { number: '12', title: 'Osho and the Art of Deconditioning', desc: 'Using an intellectual sledgehammer against ancestral guilt without joining a new cult.' },
      { number: '13', title: "The Developer's Altar", desc: 'Building Zoya AI, the absurdity of creator worship, and evolutionary legacy code.' },
      { number: '14', title: 'The Economics of Darshan', desc: 'Inside the ₹5,450+ crore temple economy of Tirupati and dynamic surge-pricing for grace.' },
      { number: '15', title: 'Faith Among the Ruins', desc: 'Dignity for the impoverished vs. predatory rural debt and post-funeral feasts.' },
      { number: '16', title: 'The Sacred Cow and the Silent Calf', desc: 'The documented industrial reality of Indian dairy, unwanted male calves, and beef export.' },
      { number: '17', title: 'Can We Be Good Without God?', desc: 'Evolutionary biology, primate empathy, mirror neurons, and Plato’s Euthyphro dilemma.' },
      { number: '18', title: 'The Strongest Cases for God', desc: 'Steel-manning theism: Kalam cosmological argument, fine-tuning, qualia, and rebuttals.' },
      { number: '19', title: 'Losing God, Finding Reality (2025–2026)', desc: 'The existential vertigo of deconversion and why meaning is created, not discovered.' },
      { number: '20', title: 'Question the Idea, Not the Person', desc: 'Lighting Diwali diyas with family, separating heritage from dogma, and unconditional love.' },
      { number: '21', title: 'The Freedom of Uncertainty', desc: 'Three quiet words that liberate the human spirit: "I don\'t know."' }
    ],
    authorNote: "This book is not written from an ivory tower. It is written by a teenage student and developer who dared to ask questions that adults told him not to ask. It is distributed 100% free of cost because knowledge, honest questioning, and the search for truth should never be restricted by financial barriers."
  },
  {
    id: 'not-marks-i-wrote-code',
    title: 'NOT MARKS, I WROTE CODE',
    subtitle: 'The True Story of a 14-Year-Old Self-Taught Architect',
    author: 'Abhinav Kumar Singh',
    coverImage: '/images/not-marks-i-wrote-code.jpg',
    description: 'An authentic autobiography and technical manifesto by Abhinav Kumar Singh. Moving beyond conventional academic grade-chasing, this book chronicles the inspiring journey of learning computer science from scratch, mastering deep architectural patterns, designing real-world AI systems, and building production applications at age 14.',
    readLink: 'https://books.kotobee.com/library/#/library/book/166710',
    pdfUrl: '/downloads/Not_Marks_I_Wrote_Code_Abhinav_Kumar_Singh.txt',
    publisher: 'Kotobee Digital Library / Self-Published',
    publishedDate: '2026',
    pages: 'Digital Interactive Edition',
    language: 'English',
    format: 'Interactive E-Book (Web, Mobile & Tablet Reader)',
    genres: ['Technology & Coding', 'Autobiography / Memoir', 'Self-Taught Engineering', 'Computer Science'],
    highlights: [
      'The Shift: Choosing deep software craftsmanship over passive memorization and rote exam marks.',
      'Self-Taught Mastery: Real-world methodology for learning C++, Python, TypeScript, React, and Android from scratch.',
      'System Architecture: Hands-on lessons learned while building Zoya AI, Era Browser, and real-time collaboration engines.',
      'Blueprint for Next-Gen Creators: Mindsets and workflows for young engineers striving to build impactful technology.'
    ],
    quotes: [
      'Code gave me a canvas when marks felt like constraints.',
      'Real engineering is measured by what you build, not by what you memorize.',
      'Curiosity paired with consistency outpaces traditional curriculums every single time.'
    ],
    recommendation: 'Essential reading for every ambitious student and young coder feeling stifled by standardized grading systems. Abhinav’s authentic journey is a blueprint for hands-on, self-driven mastery.',
    targetAudience: 'Aspiring programmers, students, parents, tech educators, and anyone passionate about self-driven learning and software engineering.',
    isFeatured: true,
    chapters: [
      { number: '01', title: 'The Illusion of Rote Memorization', desc: 'Why grade-chasing limits engineering creativity and how real curiosity sparks innovation.' },
      { number: '02', title: 'First Lines of Logic', desc: 'From basic loops to building full desktop utilities and mobile architectures at age 14.' },
      { number: '03', title: 'Designing Zoya AI & Era Browser', desc: 'Real architectural breakthroughs, state management, and full-stack performance tuning.' },
      { number: '04', title: 'Mental Models for Modern Builders', desc: 'Systems thinking, self-directed research, and cultivating deep problem-solving skills.' }
    ],
    authorNote: "I wrote this book for every creator and student who has ever looked at an outdated curriculum and thought: there has to be more to learning than just chasing percentiles."
  }
];

export const APPS_DATA: AppItem[] = [
  {
    id: 'gallery-club',
    name: 'Gallery Club',
    badge: 'Official Gallery Platform',
    tagline: 'A Clean, Photo-First Android Gallery Inspired by Apple Photos',
    version: 'v1.0.0',
    fileSize: '25.6 MB',
    fileType: 'Android APK',
    downloadUrl: '/GalleryClub-v1.0.0.apk',
    downloadFilename: 'GalleryClub-v1.0.0.apk',
    logoUrl: '/images/galleryclub-logo.png',
    description: 'Welcome to Gallery Club, your all-in-one destination for instant, frictionless photo and video browsing! Built natively with Jetpack Compose for Android, Gallery Club brings the fluid minimalism, photo-first focus, and clean aesthetic of Apple Photos to Android devices without unnecessary bloat, ads, or cloud lock-in.',
    extendedDescription: 'From high-resolution photo inspection and seamless edge-to-edge 120Hz scrolling to instant 0ms heart-favoriting, authentic MediaStore file deletion, and native full-screen pinch-to-zoom slide navigation, Gallery Club is engineered to handle thousands of media items effortlessly. Designed with an adaptive OLED-neutral dark theme and crisp light theme, Gallery Club delivers a genuine 60/120 FPS gallery experience across phones and tablets.',
    callToAction: 'Experience the fluid, photo-first gallery built for speed, privacy, and simplicity!',
    highlights: [
      'iOS 18 Photos Design Language — Floating Frosted Glass Capsule Dock, Large Title, & Collections',
      'Seamless Slide & Swipe Navigation — 1-finger horizontal paging & smooth pinch-to-zoom up to 4x',
      '0ms Reactive Heart & Like System — Instant optimistic toggle with Room database sync',
      'Real Device Storage Deletion — Authentic Android MediaStore delete contracts & Recently Deleted trash',
      'Default Image & Video Opener — System-wide ACTION_VIEW intent handler for all photos & videos',
      '60 / 120 FPS Fluid Optimizations — Coil downsampling, debounced observers, & Dispatchers.Default',
      '100% Offline Privacy Guarantee — Local-only operations with zero tracking or cloud sync'
    ],
    categories: ['Photo & Video', 'Tools & Utilities', 'Productivity'],
    specs: {
      'Operating System': 'Android 7.0+ (Nougat through Android 15)',
      'UI Framework': 'Jetpack Compose (Material 3)',
      'Package Identifier': 'com.galleryclub.app',
      'Display Rate': '60 / 120 FPS Fluid Native Acceleration',
      'Storage Footprint': '25.6 MB',
      'Local Database': 'Room Database 2.8.4 (Offline First)',
      'Image Loading Engine': 'Coil 2.7.0 (Downsampled Thumbnails)',
      'Video Engine': 'AndroidX Media3 ExoPlayer 1.4.1',
      'Privacy Standard': '100% Offline (Zero Cloud Tracking)'
    },
    isFeatured: true
  },
  {
    id: 'gamehub-2',
    name: 'GameHub 2.0',
    badge: 'Official Game Platform',
    tagline: 'Instant, Frictionless Gaming Platform',
    version: 'v2.0.0',
    fileSize: '19.3 MB',
    fileType: 'Android APK',
    downloadUrl: '/Game%20Hub2.0.apk',
    downloadFilename: 'Game Hub 2.0.apk',
    logoUrl: '/images/gamehub_logo.jpg',
    description: 'Welcome to GameHub 2.0, your all-in-one destination for instant, frictionless gaming! We believe gaming should be fast, fun, and accessible to everyone. With GameHub, there are no heavy downloads, no installs, and zero waiting time — just tap and play your favorite curated HTML5 games directly in your browser or mobile screen.',
    extendedDescription: 'From pulse-pounding action and retro arcade classics to relaxing puzzles and brain teasers, our library is continuously updated with fresh, handpicked titles. Designed with a vibrant, playful interface and full support for both Dark and Light modes, GameHub 2.0 is built to deliver smooth 60FPS gaming across phones, tablets, and desktops.',
    callToAction: 'Jump in, challenge your high scores, and start playing today!',
    highlights: [
      'Instant Zero-Wait Launch — Tap and play directly without long install sequences',
      'Curated HTML5 Game Library across action, retro arcade, and puzzles',
      'Silky Smooth 60FPS rendering performance on mobile and tablet screens',
      'Full Dark and Light mode theme support with dynamic contrast styling',
      'Frictionless lightweight native APK footprint (19.3 MB)'
    ],
    categories: ['Action & Arcade', 'Retro Classics', 'Puzzles & Brain Teasers', 'Casual & Quickplay'],
    specs: {
      'Operating System': 'Android 7.0+ (Nougat through Android 15)',
      'Display Rate': 'Smooth 60 FPS Native Acceleration',
      'Storage Footprint': '19.3 MB',
      'Architecture': 'Universal APK (arm64-v8a, armeabi-v7a, x86_64)',
      'Offline Access': 'Cached offline engine support',
      'Theme Mode': 'Dynamic Dark & Light Modes'
    },
    isFeatured: true
  },
  {
    id: 'balance-planner-app',
    name: 'Balance Planner',
    badge: 'Productivity Suite',
    tagline: 'Android Productivity & Cognitive Routine Suite',
    version: 'v1.4.2',
    fileSize: '6.8 MB',
    fileType: 'Android APK',
    downloadUrl: '/Balance%20Planner.apk',
    downloadFilename: 'Balance Planner.apk',
    logoUrl: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhTdP7Ae6DynSmoiQOR3p2lPQiiWLRDg3YuV_zGDUkRyPz7cLRB8jS5cQEH3u7V8EBk4lXTwPpLbRtr8jlGt57bpabSMmrJpKfEk-UoXD6YqYetnL0_1zm-pqOWgbX9U0EXEZAklDHedIDv9itHRbhMPS1dfLUtREFbbkCPMUXteuGR0Bch4uUzvxbfTec0/s320/78.png',
    description: 'An elite daily planning and cognitive health organizer for Android. Leverages localized high-durability Room databases to keep schedules, routine streak trackers, task management systems, and historical productivity logs completely secure and accessible.',
    extendedDescription: 'Built with Kotlin and Jetpack Compose, Balance Planner offers seamless local data safety, smart overdue task alerts, customizable daily timelines, and zero cloud tracking.',
    callToAction: 'Organize your day with zero friction and total offline privacy.',
    highlights: [
      'Manage daily tasks & track completions with smart streak analytics',
      'Track overdue tasks and recurring habit routines seamlessly',
      '100% offline-first localized Room database architecture',
      'Material You dynamic theming and high-contrast night mode'
    ],
    categories: ['Productivity', 'Daily Routine', 'Time Management'],
    specs: {
      'Operating System': 'Android 8.0+',
      'Storage Footprint': '6.8 MB',
      'Database': 'Local Room SQLite (Offline First)',
      'UI Framework': 'Jetpack Compose & Material 3'
    },
    isFeatured: false
  }
];
