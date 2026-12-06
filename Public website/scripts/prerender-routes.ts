import fs from 'fs';
import path from 'path';
import {
  ROUTE_META,
  getCanonicalUrlForRoute,
  buildRouteJsonLd,
} from '../src/lib/seoConfig';
import {
  SVAIN_AI_PRODUCT,
  SVAIN_CAPABILITIES,
  SVAIN_FAQS,
  SVAIN_INSTALLER_CONFIG,
  SVAIN_INSTALL_STEPS,
  SVAIN_NEURAL_CORES,
  SVAIN_SYSTEM_REQUIREMENTS,
} from '../src/data/svainAiData';
import {
  ACHIEVEMENTS_DATA,
  APPS_DATA,
  BOOKS_DATA,
  EXPERIENCE_DATA,
  PROJECTS_DATA,
} from '../src/data';
import type { PageType } from '../src/lib/routing';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function replaceMetaTag(html: string, pattern: RegExp, replacement: string): string {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html.replace('</head>', `  ${replacement}\n  </head>`);
}

function buildSvainDownloadFallbackHtml(): string {
  const coreRows = SVAIN_NEURAL_CORES.map(
    (c) =>
      `<tr><td>${escapeHtml(c.name)}</td><td>${escapeHtml(c.role)}</td><td>${escapeHtml(
        c.parameters
      )}</td><td>${escapeHtml(c.approxSize)}</td></tr>`
  ).join('');

  const featureItems = SVAIN_CAPABILITIES.map(
    (f) => `<li><strong>${escapeHtml(f.title)}:</strong> ${escapeHtml(f.description)}</li>`
  ).join('');

  const stepItems = SVAIN_INSTALL_STEPS.map(
    (s) => `<li><strong>${escapeHtml(s.step)} — ${escapeHtml(s.title)}:</strong> ${escapeHtml(s.description)}</li>`
  ).join('');

  const reqItems = SVAIN_SYSTEM_REQUIREMENTS.map(
    (r) => `<li><strong>${escapeHtml(r.label)}:</strong> ${escapeHtml(r.value)} (${escapeHtml(r.note)})</li>`
  ).join('');

  const faqItems = SVAIN_FAQS.filter((q) => q.language === 'en')
    .slice(0, 5)
    .map((q) => `<section><h3>${escapeHtml(q.question)}</h3><p>${escapeHtml(q.answer)}</p></section>`)
    .join('');

  const downloadCta =
    SVAIN_INSTALLER_CONFIG.status === 'ready' && SVAIN_INSTALLER_CONFIG.installerUrl
      ? `<p><a href="${escapeHtml(SVAIN_INSTALLER_CONFIG.installerUrl)}" download="${escapeHtml(
          SVAIN_INSTALLER_CONFIG.expectedFilename
        )}">Download SVAIN AI for Windows (${escapeHtml(SVAIN_INSTALLER_CONFIG.fileSize)})</a></p>`
      : `<p>Windows installer status: ${escapeHtml(SVAIN_INSTALLER_CONFIG.notes)}</p>`;

  return `
  <main>
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>SVAIN AI</span></nav>
    <article>
      <header>
        <img src="${escapeHtml(SVAIN_AI_PRODUCT.iconPath)}" alt="SVAIN AI Official Windows Desktop Application Icon" width="256" height="256" />
        <h1>Your AI. Your PC. Your Control.</h1>
        <p><strong>${escapeHtml(SVAIN_AI_PRODUCT.name)}</strong> (${escapeHtml(
    SVAIN_AI_PRODUCT.fullName
  )}) is a standalone Windows desktop workspace by ${escapeHtml(
    SVAIN_AI_PRODUCT.developer
  )} for running compact local AI neural cores without external API keys or terminal configuration.</p>
        ${downloadCta}
        <img src="${escapeHtml(SVAIN_AI_PRODUCT.localImagePath)}" alt="SVAIN AI — Local AI Desktop Workspace for Windows by Abhinav Kumar Singh" width="1200" height="675" />
      </header>
      <section>
        <h2>Three Branded Neural Cores</h2>
        <table>
          <thead><tr><th>Model</th><th>Role</th><th>Parameters</th><th>Approximate Size</th></tr></thead>
          <tbody>${coreRows}</tbody>
        </table>
      </section>
      <section>
        <h2>Built for Simplicity</h2>
        <ul>${featureItems}</ul>
      </section>
      <section>
        <h2>How SVAIN AI Works &amp; System Requirements</h2>
        <ol>${stepItems}</ol>
        <ul>${reqItems}</ul>
      </section>
      <section>
        <h2>Frequently Asked Questions</h2>
        ${faqItems}
      </section>
      <footer>
        <p>Developed by <a href="/">${escapeHtml(SVAIN_AI_PRODUCT.developer)}</a> &middot; <a href="/projects/svain-ai">SVAIN AI Project Case Study</a> &middot; <a href="/projects">All Projects</a></p>
      </footer>
    </article>
  </main>`;
}

function buildSvainProjectFallbackHtml(): string {
  const coreItems = SVAIN_NEURAL_CORES.map(
    (c) =>
      `<li><strong>${escapeHtml(c.name)}</strong> (${escapeHtml(c.role)}, ${escapeHtml(
        c.parameters
      )}, ~${escapeHtml(c.approxSize)}): ${escapeHtml(c.summary)}</li>`
  ).join('');

  return `
  <main>
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/projects">Projects</a> / <span>SVAIN AI</span></nav>
    <article>
      <img src="${escapeHtml(SVAIN_AI_PRODUCT.iconPath)}" alt="SVAIN AI Official Desktop Icon" width="256" height="256" />
      <h1>SVAIN AI — Local AI Workspace Architecture.</h1>
      <p>${escapeHtml(SVAIN_AI_PRODUCT.shortDescription)}</p>
      <img src="${escapeHtml(SVAIN_AI_PRODUCT.localImagePath)}" alt="SVAIN AI Windows Desktop Architecture and Neural Cores by Abhinav Kumar Singh" width="1200" height="675" />
      <p><a href="/svain-ai">Official SVAIN AI Download Page</a> &middot; <a href="/projects">All Projects</a> &middot; <a href="/">Developer Portfolio</a></p>
      <section>
        <h2>Supported Neural Cores</h2>
        <ul>${coreItems}</ul>
      </section>
    </article>
  </main>`;
}

function getFallbackBody(route: Exclude<PageType, 'not-found'>, title: string, description: string): string {
  if (route === 'svain-ai') return buildSvainDownloadFallbackHtml();
  if (route === 'project-svain-ai') return buildSvainProjectFallbackHtml();

  if (route === 'projects') {
    const items = PROJECTS_DATA.map(
      (p) =>
        `<section><h2>${escapeHtml(p.title)} — ${escapeHtml(p.subtitle)}</h2><p>${escapeHtml(
          p.description
        )}</p>${
          p.imageUrl
            ? `<img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.title)} — ${escapeHtml(
                p.subtitle
              )} by Abhinav Kumar Singh" width="1200" height="675" />`
            : ''
        }${p.detailRoute ? `<p><a href="${escapeHtml(p.detailRoute)}">Case Study</a></p>` : ''}${
          p.downloadPageRoute ? `<p><a href="${escapeHtml(p.downloadPageRoute)}">Download Page</a></p>` : ''
        }</section>`
    ).join('');
    return `<main><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p>${items}</main>`;
  }

  if (route === 'apps') {
    const items = APPS_DATA.map(
      (a) =>
        `<section><h2>${escapeHtml(a.name)} (${escapeHtml(a.version)})</h2><p>${escapeHtml(
          a.description
        )}</p><img src="${escapeHtml(a.logoUrl)}" alt="${escapeHtml(
          a.name
        )} Official Android App Icon by Abhinav Kumar Singh" width="400" height="400" /><p><a href="${escapeHtml(
          a.downloadUrl
        )}" download>Download ${escapeHtml(a.name)} (${escapeHtml(a.fileSize)})</a></p></section>`
    ).join('');
    return `<main><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)} <a href="/svain-ai">SVAIN AI for Windows</a></p>${items}</main>`;
  }

  if (route === 'books') {
    const items = BOOKS_DATA.map(
      (b) =>
        `<section><h2>${escapeHtml(b.title)}: ${escapeHtml(b.subtitle)}</h2><p>${escapeHtml(
          b.description
        )}</p><img src="${escapeHtml(b.coverImage)}" alt="${escapeHtml(
          b.title
        )} Book Cover by Abhinav Kumar Singh" width="400" height="600" /></section>`
    ).join('');
    return `<main><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p>${items}</main>`;
  }

  if (route === 'achievements') {
    const items = ACHIEVEMENTS_DATA.map(
      (a) =>
        `<section><h2>${escapeHtml(a.title)}</h2><p>${escapeHtml(a.issuer)} &middot; ${escapeHtml(
          a.date
        )}</p>${
          a.imageUrl
            ? `<img src="${escapeHtml(a.imageUrl)}" alt="${escapeHtml(a.title)} — ${escapeHtml(
                a.issuer
              )} Certificate awarded to Abhinav Kumar Singh" width="640" height="480" />`
            : ''
        }</section>`
    ).join('');
    return `<main><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p>${items}</main>`;
  }

  if (route === 'experience') {
    const items = EXPERIENCE_DATA.map(
      (e) =>
        `<section><h2>${escapeHtml(e.role)} — ${escapeHtml(e.company)} (${escapeHtml(
          e.period
        )})</h2><p>${escapeHtml(e.description.join(' '))}</p></section>`
    ).join('');
    return `<main><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p>${items}</main>`;
  }

  return `
  <main>
    <h1>${escapeHtml(title)}</h1>
    <p>${escapeHtml(description)}</p>
    <nav><a href="/">Home</a> | <a href="/svain-ai">SVAIN AI</a> | <a href="/projects">Projects</a> | <a href="/apps">Apps</a> | <a href="/services">Services</a> | <a href="/books">Books</a> | <a href="/contact">Contact</a></nav>
  </main>`;
}

export function prerenderRoutes(): void {
  const distDir = path.join(process.cwd(), 'dist');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    throw new Error(`dist/index.html not found at ${templatePath}. Run vite build first.`);
  }

  const baseHtml = fs.readFileSync(templatePath, 'utf-8');

  const routesToRender: { route: Exclude<PageType, 'not-found'>; outputRelPath: string }[] = [
    { route: 'svain-ai', outputRelPath: 'svain-ai.html' },
    { route: 'project-svain-ai', outputRelPath: path.join('projects', 'svain-ai.html') },
    { route: 'services', outputRelPath: 'services.html' },
    { route: 'apps', outputRelPath: 'apps.html' },
    { route: 'projects', outputRelPath: 'projects.html' },
    { route: 'books', outputRelPath: 'books.html' },
    { route: 'experience', outputRelPath: 'experience.html' },
    { route: 'achievements', outputRelPath: 'achievements.html' },
    { route: 'contact', outputRelPath: 'contact.html' },
  ];

  for (const { route, outputRelPath } of routesToRender) {
    const meta = ROUTE_META[route];
    const canonicalUrl = getCanonicalUrlForRoute(route);
    let html = baseHtml;

    html = replaceMetaTag(html, /<title>.*?<\/title>/is, `<title>${escapeHtml(meta.title)}</title>`);
    html = replaceMetaTag(
      html,
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(meta.description)}" />`
    );
    html = replaceMetaTag(
      html,
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    );
    html = replaceMetaTag(
      html,
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
    );
    html = replaceMetaTag(
      html,
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
    );
    html = replaceMetaTag(
      html,
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
    );
    html = replaceMetaTag(
      html,
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escapeHtml(meta.ogImage)}" />`
    );
    html = replaceMetaTag(
      html,
      /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:secure_url" content="${escapeHtml(meta.ogImage)}" />`
    );
    html = replaceMetaTag(
      html,
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:alt" content="${escapeHtml(meta.ogImageAlt)}" />`
    );
    html = replaceMetaTag(
      html,
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`
    );
    html = replaceMetaTag(
      html,
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`
    );
    html = replaceMetaTag(
      html,
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`
    );
    html = replaceMetaTag(
      html,
      /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image:alt" content="${escapeHtml(meta.ogImageAlt)}" />`
    );

    const routeJsonLd = buildRouteJsonLd(route);
    if (routeJsonLd) {
      const jsonLdScript = `<script id="route-structured-data" type="application/ld+json">${JSON.stringify(
        routeJsonLd
      )}</script>`;
      const ldPattern = /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i;
      if (ldPattern.test(html)) {
        html = html.replace(ldPattern, jsonLdScript);
      } else {
        html = html.replace('</head>', `  ${jsonLdScript}\n  </head>`);
      }
    }

    const fallbackBody = getFallbackBody(route, meta.title, meta.description);
    html = html.replace('<div id="root"></div>', `<div id="root">${fallbackBody}</div>`);

    const outPath = path.join(distDir, outputRelPath);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf-8');
    console.log(`[Prerender] Generated ${outPath}`);
  }
}

prerenderRoutes();
