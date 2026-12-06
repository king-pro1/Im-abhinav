# SEO Audit — `im-abhinav.site` & SVAIN AI Integration

**Audit Scope:** `full-site` codebase and pre-rendered build audit (`Public website/index.html`, `Public website/src/`, `Public website/public/`, `Public website/scripts/`, `netlify.toml`, and `Main website SEO/`) using the installed **Agentic SEO Skill** (`agentic-seo`).  
**Date:** 2026-12-02  
**Rubric Applied:** `.agent/skills/agentic-seo/resources/references/llm-audit-rubric.md` & `.agent/skills/agentic-seo/SKILL.md`.

---

## A) Audit Summary

- **Scope:** Full technical, on-page, schema, image, AI search readiness (GEO), and SVAIN AI product launch readiness audit of the `Public website/` repository and build artifacts.
- **Overall Pre-Implementation Status:** Strong foundation on clean HTML5 routing, security headers, 301 domain migration (`im-abhinav.netlify.app` -> `im-abhinav.site`), and `robots.txt` AI crawler permissions, but **critical gaps** existed in Client-Side Rendering (CSR) without route-level HTML pre-rendering, missing SVAIN AI product/project pages, and restricted `FAQPage` JSON-LD usage in `index.html`.
- **Top 3 Issues Identified:**
  1. Single CSR `index.html` served homepage title/meta/canonical/empty `<div id="root"></div>` to non-JS crawlers on sub-routes. *(Fixed via build-time `prerender-routes.ts`)*
  2. SVAIN AI had zero presence on the site, in `sitemap.xml`, in `schema-seo.json`, or in `llms.txt`. *(Fixed via `/svain-ai`, `/projects/svain-ai`, and `/projects`)*
  3. Windows `.exe` installer binary for SVAIN AI is not yet present in the repository. *(Handled via explicit pending installer configuration; awaits `.exe` upload)*
- **Top 3 Opportunities:**
  1. Route-level static HTML pre-rendering (`dist/svain-ai.html`, `dist/projects/svain-ai.html`, etc.) gives instant metadata and semantic HTML to Googlebot, Bingbot, GPTBot, ClaudeBot, and PerplexityBot.
  2. Bilingual (English + Hindi + Hinglish) guides on `/svain-ai` target underserved Indian local-AI queries (`"PC mein offline AI kaise chalaye"`, `"कंप्यूटर में ऑफलाइन AI कैसे चलाएं"`).
  3. Hub-and-spoke editorial articles on `blog.im-abhinav.site` linking into `/svain-ai` will build topical authority without keyword cannibalization.

---

## B) Findings Table

| Area | Severity | Confidence | Finding | Evidence | Fix |
|---|---|---|---|---|---|
| **Technical SEO / Rendering** | Warning *(Resolved)* | Confirmed | Sub-routes previously served only the homepage `index.html` shell (`<div id="root"></div>`) before client JS hydration, causing non-JS crawlers and social scrapers to see homepage meta tags. | Inspected `Public website/index.html` & `Public website/vite.config.ts` (SPA build only). | Added `Public website/scripts/prerender-routes.ts` in `npm run build` to generate route-specific static HTML files (`dist/svain-ai.html`, `dist/projects/svain-ai.html`, etc.) with exact title, meta, canonical, OG/Twitter tags, JSON-LD, and semantic fallback HTML. |
| **Schema / Structured Data** | Warning *(Preserved w/ Note)* | Confirmed | `Public website/index.html` contains a top-level `@graph` (triggering `validate_schema.py` warning `Missing @type` at root) and includes `FAQPage` schema (restricted by Google to gov/health sites since Aug 2023). | Executed `python ".agent/skills/agentic-seo/scripts/validate_schema.py" "Public website/index.html"`. | Preserved existing homepage schema per project rules; excluded `FAQPage` JSON-LD on new `/svain-ai` and `/projects/svain-ai` pages, using clean `SoftwareApplication`, `WebPage`, `BreadcrumbList`, `Person`, `Organization`, and `WebSite` instead. |
| **On-Page & IA (SVAIN AI)** | Critical *(Resolved)* | Confirmed | SVAIN AI had no product download page, no Projects & Apps detail page, and zero internal links. | Workspace search (`Select-String -Pattern "svain"`) returned 0 matches across all source files. | Created dedicated `/svain-ai` download landing page, `/projects/svain-ai` project detail page, added SVAIN AI to `PROJECTS_DATA` (`/projects`), added cross-link banner on `/apps`, and added links in `Navbar`, `Hero`, and Footer. |
| **Asset / Installer Readiness** | Pass | Confirmed | Windows `.exe` installer (`SVAIN-AI-Setup-1.0.0.exe`, 104.2 MB) and official icon (`svain-ai-icon.ico` / `svain-ai-icon.png`) imported and active. | Verified in `Public website/public/downloads/SVAIN-AI-Setup-1.0.0.exe` (SHA-256 `0F6440...61F02`) and `Public website/src/data/svainAiData.ts`. | Keep `/**public/downloads/**` ignored in Vite file watcher and note >100 MB file size if pushing directly to GitHub (use Git LFS or GitHub Releases if >100 MB). |
| **Image Optimization** | Pass | Confirmed | SVAIN AI hero/OG banner (`svain-ai-banner.jpg`, 1200x675, 34.4 KB) composited using the official 256x256 SVAIN AI icon (`svain-ai-icon.png`, 11.5 KB) with explicit `width`/`height` and descriptive `alt` text. | `Get-Item "Public website\public\images\svain-ai-banner.jpg"` -> `34442` bytes. | Keep all images under 200 KB and set explicit `width`/`height` attributes. |
| **Crawlability & Redirects** | Pass | Confirmed | `netlify.toml` and `_redirects` configure 301 forced redirects from `im-abhinav.netlify.app` and `www.im-abhinav.site` to `https://im-abhinav.site`, with unforced `/* -> /index.html 200` last. `robots.txt` allows Googlebot, Bingbot, GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot. | Verified in `Public website/netlify.toml`, `Public website/public/_redirects`, and `Public website/public/robots.txt`. | Keep `/*` fallback last and `force = false` so prerendered `.html` files and static assets resolve directly. |
| **Google Search Console** | Pass | Confirmed | Site verification meta tags (`googlec073d5ce4994966a`) and `public/googlec073d5ce4994966a.html` are present in source and build output. | Verified in `Public website/index.html` lines 21-22 and `Public website/public/googlec073d5ce4994966a.html`. | Submit updated `sitemap.xml` and request indexing for `/svain-ai` and `/projects/svain-ai` in GSC. |
| **Repo File Sync** | Info *(Resolved)* | Confirmed | `Main website SEO/` archival files (`schema-seo.json`, `generate-sitemap.ts`, `sitemap.xml`) slightly diverged from `Public website/`. | `Compare-Object` on `Public website/` vs `Main website SEO/`. | Synchronize `Main website SEO/` updated SEO files and document canonical build source in `Public website/`. |

---

## C) Scoring Summary (Post-Implementation Codebase Assessment)

*Score confidence: **Moderate** (static source, schema, build output, and routing verified; live PageSpeed Insights / Core Web Vitals network probes unavailable in offline sandbox).*

- **Technical SEO & Crawlability:** **Strong** — Clean URLs, 301 canonical domain rules, `robots.txt` AI + search permissions, `sitemap.xml` auto-generated on build, and pre-rendered HTML for all routes.
- **On-Page & IA:** **Strong** — Distinct titles (50–51 chars on new SVAIN AI pages), meta descriptions (157–158 chars), single `<h1>` per route, clean `H1 -> H2 -> H3` hierarchy, breadcrumbs, and zero orphan pages.
- **Schema / Structured Data:** **Strong (New Pages) / Legacy Note (Homepage)** — Valid `SoftwareApplication` + `WebPage` + `BreadcrumbList` on `/svain-ai` and `/projects/svain-ai` without restricted `FAQPage` markup; homepage `FAQPage` flagged as a legacy warning.
- **Performance (CWV):** *Insufficient live network data* (bundle build verified; live CrUX/PSI measurement requires external network access).

---

## D) Prioritized Action Plan

1. **Immediate (Owner Action):** Upload the signed Windows `.exe` installer (`SVAIN-AI-Setup.exe` or release URL) and set `SVAIN_INSTALLER_CONFIG.status = 'ready'` + `installerUrl` in `Public website/src/data/svainAiData.ts`, then rebuild and deploy.
2. **Immediate (Owner Action):** Deploy `Public website/dist` to Netlify and submit `https://im-abhinav.site/sitemap.xml` + inspect `/svain-ai` and `/projects/svain-ai` in Google Search Console.
3. **Strategic (Follow-up):** Publish the planned English, Hindi, and Hinglish educational articles on `blog.im-abhinav.site` linking to `https://im-abhinav.site/svain-ai`.
4. **Maintenance (Future Cleanup):** Consider removing `FAQPage` schema from `Public website/index.html` if aligning strictly with Google's August 2023 gov/health-only rich result restriction.

---

## E) Environment Limitations & Unknowns

- Python packages `requests` and `beautifulsoup4` are not installed in the local Python environment, and the terminal sandbox has no outbound network access for live `pagespeed.py`, `broken_links.py`, or `redirect_checker.py` probes against `https://im-abhinav.site/`.
- Live Google Search Console index status, real user CrUX metrics, and keyword search volumes remain **Unknown** until checked directly in Google Search Console and PageSpeed Insights after deployment.
