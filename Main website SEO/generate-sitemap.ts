import fs from 'fs';
import path from 'path';

/**
 * Auto-Generates public/sitemap.xml
 * Links to all clean canonical routes, downloadable binaries, and verified images:
 * - / (Front page)
 * - /svain-ai
 * - /projects/svain-ai
 * - /services
 * - /apps
 * - /projects
 * - /books
 * - /experience
 * - /achievements
 * - /contact
 * Plus SVAIN-AI-Setup-1.0.0.exe and native APK downloads.
 */
export function generateSitemap(): string {
  const BASE_URL = 'https://im-abhinav.site';
  const currentDate = new Date().toISOString().split('T')[0];

  const routes = [
    {
      path: '',
      fullUrl: `${BASE_URL}/`,
      changefreq: 'daily',
      priority: '1.0',
      images: [
        {
          loc: `${BASE_URL}/images/Developer-image.jpeg`,
          title: 'Abhinav Kumar Singh — AI Developer, Full Stack Engineer and Author',
          caption: 'Official developer portrait of Abhinav Kumar Singh on im-abhinav.site',
        },
        {
          loc: `${BASE_URL}/images/faith_to_facts_cover.jpg`,
          title: 'FROM FAITH TO FACTS: My Journey from Religion to Atheism by Abhinav Kumar Singh',
          caption: 'Official cover artwork for FROM FAITH TO FACTS by Abhinav Kumar Singh',
        },
        {
          loc: `${BASE_URL}/images/not-marks-i-wrote-code.jpg`,
          title: 'NOT MARKS, I WROTE CODE by Abhinav Kumar Singh',
          caption: 'Official book cover for NOT MARKS, I WROTE CODE by Abhinav Kumar Singh',
        },
        {
          loc: `${BASE_URL}/images/svain-ai-icon.png`,
          title: 'SVAIN AI Official Windows Desktop App Icon',
          caption: 'Official icon for SVAIN AI local AI desktop workspace by Abhinav Kumar Singh',
        },
        {
          loc: `${BASE_URL}/favicon.png`,
          title: 'I am Abhinav Official Site Mark',
          caption: 'Brand logo mark for Abhinav Kumar Singh',
        },
      ],
    },
    {
      path: 'svain-ai',
      fullUrl: `${BASE_URL}/svain-ai`,
      changefreq: 'weekly',
      priority: '0.99',
      images: [
        {
          loc: `${BASE_URL}/images/svain-ai-icon.png`,
          title: 'SVAIN AI Official Windows Desktop Application Icon',
          caption: 'Official icon representing SVAIN AI (Small Versatile Adaptive Intelligence Network AI)',
        },
        {
          loc: `${BASE_URL}/images/svain-ai-banner.jpg`,
          title: 'SVAIN AI — Your AI. Your PC. Your Control. Local AI for Windows',
          caption: 'SVAIN AI Windows desktop workspace running Zoya Neural Core v3.5, SVAIN AI 2.14, and SVAIN AI 3.20 locally',
        },
      ],
    },
    {
      path: 'books',
      fullUrl: `${BASE_URL}/books`,
      changefreq: 'daily',
      priority: '0.99',
      images: [
        {
          loc: `${BASE_URL}/images/faith_to_facts_cover.jpg`,
          title: 'FROM FAITH TO FACTS Book Cover — Abhinav Kumar Singh',
          caption: 'Digital edition cover of FROM FAITH TO FACTS: My Journey from Religion to Atheism',
        },
        {
          loc: `${BASE_URL}/images/not-marks-i-wrote-code.jpg`,
          title: 'NOT MARKS, I WROTE CODE Book Cover — Abhinav Kumar Singh',
          caption: 'Autobiography cover for NOT MARKS, I WROTE CODE: The True Story of a 14-Year-Old Self-Taught Architect',
        },
        {
          loc: `${BASE_URL}/images/cover_thumb.jpg`,
          title: 'NOT MARKS, I WROTE CODE Kotobee Library Thumbnail',
          caption: 'Official Kotobee Book 166710 cover thumbnail by Abhinav Kumar Singh',
        },
        {
          loc: 'https://kotobee-live-private.s3.eu-west-2.amazonaws.com/data/books/f7d204449f/EPUB/OEBPS/images/cover_thumb.jpg',
          title: 'FROM FAITH TO FACTS - Kotobee Book 169244 Free Online Reader',
          caption: 'Digital interactive edition of FROM FAITH TO FACTS by Abhinav Kumar Singh on Kotobee Library',
        },
      ],
    },
    {
      path: 'services',
      fullUrl: `${BASE_URL}/services`,
      changefreq: 'daily',
      priority: '0.98',
      images: [
        {
          loc: `${BASE_URL}/images/Developer-image.jpeg`,
          title: 'Abhinav Kumar Singh — Full Stack, AI & Automation Engineering Services',
          caption: 'Developer engineering services and annual maintenance plans by Abhinav Kumar Singh',
        },
      ],
    },
    {
      path: 'apps',
      fullUrl: `${BASE_URL}/apps`,
      changefreq: 'weekly',
      priority: '0.96',
      images: [
        {
          loc: `${BASE_URL}/images/galleryclub-logo.png`,
          title: 'Gallery Club Official Android App Icon — Apple Photos for Android',
          caption: 'High-speed 60/120 FPS photo-first Android gallery APK by Abhinav Kumar Singh',
        },
        {
          loc: `${BASE_URL}/images/galleryclub-showcase.png`,
          title: 'Gallery Club Android App Interface Showcase',
          caption: 'Apple Photos inspired Jetpack Compose gallery interface on Android',
        },
        {
          loc: `${BASE_URL}/images/gamehub_logo.jpg`,
          title: 'GameHub 2.0 Official Android App Logo',
          caption: 'Instant HTML5 60FPS gaming platform APK by Abhinav Kumar Singh',
        },
      ],
    },
    {
      path: 'projects',
      fullUrl: `${BASE_URL}/projects`,
      changefreq: 'weekly',
      priority: '0.95',
      images: [
        {
          loc: `${BASE_URL}/images/svain-ai-banner.jpg`,
          title: 'SVAIN AI — Local AI Desktop Workspace Project',
          caption: 'SVAIN AI Windows local AI application by Abhinav Kumar Singh',
        },
        {
          loc: `${BASE_URL}/images/svain-ai-icon.png`,
          title: 'SVAIN AI Official Application Icon',
          caption: 'Official SVAIN AI Windows icon in Abhinav Kumar Singh projects',
        },
        {
          loc: `${BASE_URL}/images/Developer-image.jpeg`,
          title: 'Abhinav Kumar Singh — Vive Link & Projects Architecture',
          caption: 'Project showcase by Abhinav Kumar Singh',
        },
      ],
    },
    {
      path: 'projects/svain-ai',
      fullUrl: `${BASE_URL}/projects/svain-ai`,
      changefreq: 'weekly',
      priority: '0.92',
      images: [
        {
          loc: `${BASE_URL}/images/svain-ai-banner.jpg`,
          title: 'SVAIN AI Architecture & Case Study — Abhinav Kumar Singh',
          caption: 'SVAIN AI local desktop inference architecture by Abhinav Kumar Singh',
        },
        {
          loc: `${BASE_URL}/images/svain-ai-icon.png`,
          title: 'SVAIN AI Official Windows Application Icon',
          caption: 'SVAIN AI desktop project icon by Abhinav Kumar Singh',
        },
      ],
    },
    {
      path: 'experience',
      fullUrl: `${BASE_URL}/experience`,
      changefreq: 'monthly',
      priority: '0.88',
    },
    {
      path: 'achievements',
      fullUrl: `${BASE_URL}/achievements`,
      changefreq: 'monthly',
      priority: '0.85',
      images: [
        {
          loc: `${BASE_URL}/images/certificates/google-cloud-vision-api-badge.png`,
          title: 'Google Cloud Skill Badge: Analyze Images with the Cloud Vision API - Abhinav Kumar Singh',
          caption: 'Official Google Cloud Skills Boost credential awarded to Abhinav Kumar Singh for Cloud Vision API mastery',
        },
        {
          loc: `${BASE_URL}/images/certificates/google-cloud-speech-api-badge.png`,
          title: 'Google Cloud Skill Badge: Using the Google Cloud Speech API - Abhinav Kumar Singh',
          caption: 'Official Google Cloud Skills Boost credential awarded to Abhinav Kumar Singh for Cloud Speech API mastery',
        },
        {
          loc: `${BASE_URL}/images/certificates/2862026.png`,
          title: 'Recognition in Indie AI Development | Creator of Zoya AI - Abhinav Kumar Singh',
          caption: 'Indie AI development milestone for creator of Zoya AI awarded to Abhinav Kumar Singh',
        },
        {
          loc: `${BASE_URL}/images/certificates/github-cloud-developer-badge.png`,
          title: 'GitHub & Cloud Developer Recognition — Abhinav Kumar Singh',
          caption: 'Verified developer recognition certificate for Abhinav Kumar Singh',
        },
        {
          loc: `${BASE_URL}/images/certificates/smart-india-hackathon-finalist.jpeg`,
          title: 'Smart India Hackathon Finalist Certificate - Abhinav Kumar Singh',
          caption: 'National AI-Driven Solutions & Systems Development Finalist Certificate',
        },
      ],
    },
    {
      path: 'contact',
      fullUrl: `${BASE_URL}/contact`,
      changefreq: 'monthly',
      priority: '0.82',
    },
    {
      path: 'downloads/SVAIN-AI-Setup-1.0.0.exe',
      fullUrl: `${BASE_URL}/downloads/SVAIN-AI-Setup-1.0.0.exe`,
      changefreq: 'monthly',
      priority: '0.94',
      images: [
        {
          loc: `${BASE_URL}/images/svain-ai-icon.png`,
          title: 'SVAIN AI v1.0.0 Windows Installer Icon',
          caption: 'Official SVAIN AI Windows Setup v1.0.0 (.exe) by Abhinav Kumar Singh',
        },
      ],
    },
    {
      path: 'GalleryClub-v1.0.0.apk',
      fullUrl: `${BASE_URL}/GalleryClub-v1.0.0.apk`,
      changefreq: 'monthly',
      priority: '0.90',
      images: [
        {
          loc: `${BASE_URL}/images/galleryclub-logo.png`,
          title: 'Gallery Club Official Android App Icon',
          caption: 'Gallery Club v1.0.0 APK by Abhinav Kumar Singh',
        },
      ],
    },
    {
      path: 'Game%20Hub2.0.apk',
      fullUrl: `${BASE_URL}/Game%20Hub2.0.apk`,
      changefreq: 'monthly',
      priority: '0.85',
      images: [
        {
          loc: `${BASE_URL}/images/gamehub_logo.jpg`,
          title: 'GameHub 2.0 Official Android App Logo',
          caption: 'GameHub 2.0 Android APK by Abhinav Kumar Singh',
        },
      ],
    },
    {
      path: 'Balance%20Planner.apk',
      fullUrl: `${BASE_URL}/Balance%20Planner.apk`,
      changefreq: 'monthly',
      priority: '0.80',
    },
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
  xml += `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"\n`;
  xml += `        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;

  for (const route of routes) {
    xml += `  <url>\n`;
    xml += `    <loc>${route.fullUrl}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>${route.changefreq}</changefreq>\n`;
    xml += `    <priority>${route.priority}</priority>\n`;

    if (route.images && route.images.length > 0) {
      for (const img of route.images) {
        xml += `    <image:image>\n`;
        xml += `      <image:loc>${img.loc}</image:loc>\n`;
        xml += `      <image:title>${img.title.replace(/&/g, '&amp;')}</image:title>\n`;
        xml += `      <image:caption>${img.caption.replace(/&/g, '&amp;')}</image:caption>\n`;
        xml += `    </image:image>\n`;
      }
    }

    xml += `  </url>\n`;
  }

  xml += `</urlset>\n`;

  const outputPath = path.join(process.cwd(), 'public', 'sitemap.xml');
  fs.writeFileSync(outputPath, xml, 'utf-8');
  console.log(`[Sitemap] Auto-generated successfully at: ${outputPath}`);
  return xml;
}

generateSitemap();
