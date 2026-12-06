# I Am Abhinav — Public Website, SVAIN AI Showcase & SEO/GEO Suite

**Official Live Website:** [https://im-abhinav.site/](https://im-abhinav.site/)  
**Legacy Domain Redirect:** `https://im-abhinav.netlify.app/*` -> `HTTP 301` -> `https://im-abhinav.site/:splat`  
**Creator & Developer:** Abhinav Kumar Singh  
**Repository Scope:** Recovered & verified public web application (`Public website/`), static/binary release assets, Express API server, prerendering pipeline, and SEO/GEO documentation (`Main website SEO/`). *(Note: Legacy `Admin panel/` and `Supabase/` SQL directories were intentionally excluded during recovery.)*

---

## 1. Project Overview & Architecture

This workspace powers **Abhinav Kumar Singh's** developer portfolio, commercial software engineering catalogue, native Android APK downloads, open-access books, interactive system previews, and the **SVAIN AI** (Small Versatile Adaptive Intelligence Network Artificial Intelligence) Windows desktop product & architecture pages.

### Runtime & Delivery Model
1. **Frontend SPA + Prerendered Routes:** Built with **React 19**, **TypeScript 5.8**, **Vite 6**, and **Tailwind CSS v4**. Client routing supports clean paths (`/`, `/svain-ai`, `/projects/svain-ai`, `/services`, `/apps`, `/projects`, `/books`, `/experience`, `/achievements`, `/contact`) plus legacy hash/alias normalization.
2. **Build-Time Static SEO / GEO Pipeline:**
   - `scripts/generate-sitemap.ts` outputs `public/sitemap.xml` with canonical routes, binary download entries, and `<image:image>` metadata.
   - `scripts/prerender-routes.ts` emits route-specific static HTML files in `dist/` with unique `<title>`, meta descriptions, canonical tags, Open Graph/Twitter cards, per-route JSON-LD `@graph`, and semantic fallback markup for crawlers.
3. **Full-Stack Express Server (`server.ts`):**
   - Serves Vite middleware in development and `dist/` static assets in production on port `3000`.
   - Provides `GET/POST /api/contact` and `GET/POST /api/inquiries` (honeypot-protected, persisted to `Public website/data/inquiries.json`).
   - Provides `POST /api/zoya/chat` using `@google/genai` (`gemini-3.5-flash` with Google Search grounding) when `GEMINI_API_KEY` is configured, or deterministic offline responses otherwise.
   - Exposes verification and crawler endpoints (`/robots.txt`, `/sitemap.xml`, `/schema-seo.json`, `/googlec073d5ce4994966a.html`).

---

## 2. Folder & File Structure

```text
.
├── .gitignore                        # Excludes node_modules, dist build outputs, logs, and .env secrets
├── package.json                      # Root orchestration scripts delegating to Public website/
├── package-lock.json                 # Root dependency lockfile
├── netlify.toml                      # Netlify security headers, 301 canonical redirects, and SPA fallback
├── README.md                         # This repository guide
│
├── Main website SEO/                 # SEO audits, keyword research, GEO strategy & reference specs
│   ├── INFO.me                       # Master site/SEO architecture overview
│   ├── Keyword Mapping.md            # Route-to-keyword mapping & cannibalization safeguards
│   ├── marketing.md                  # SVAIN AI brand messaging & positioning guidelines
│   ├── meta_tags_audit.md            # Social & canonical metadata checklist
│   ├── ranking.md                    # Target SERP positioning & strategy
│   ├── competitor_SEO.md             # Competitor benchmark analysis
│   ├── SEO Audit.md                  # Technical & on-page SEO audit report
│   ├── SEO Implementation Report.md  # Implemented SEO/GEO summary & verification checklist
│   ├── SEO Keywords.md               # Primary, Hindi, Hinglish, and branded keyword clusters
│   ├── generate-sitemap.ts           # Reference copy of sitemap generator
│   └── sitemap.xml                   # Synced copy of generated XML sitemap
│
└── Public website/                   # Main web application, server, and public binary/media assets
    ├── index.html                    # Root HTML shell with global JSON-LD @graph & meta tags
    ├── netlify.toml                  # Public website Netlify deployment config
    ├── package.json                  # App & server dependencies and scripts
    ├── package-lock.json             # App lockfile
    ├── tsconfig.json                 # TypeScript configuration
    ├── vite.config.ts                # Vite + Tailwind v4 config (ignores public/downloads & dist)
    ├── server.ts                     # Express API + Vite dev / production static server
    ├── data/
    │   └── inquiries.json            # Persistent inquiry storage for /api/contact and /api/inquiries
    ├── scripts/
    │   ├── generate-sitemap.ts       # Generates public/sitemap.xml (14 URLs + image nodes)
    │   └── prerender-routes.ts       # Generates 9 route-specific HTML snapshots in dist/
    ├── public/                       # Static files copied directly to dist/ at build time
    │   ├── _redirects                # Netlify 301 legacy domain/www redirects + /* -> /index.html 200
    │   ├── robots.txt                # Search & AI crawler permissions
    │   ├── sitemap.xml               # Generated XML sitemap (14 URLs)
    │   ├── schema-seo.json           # Standalone 23-node Schema.org JSON-LD graph
    │   ├── llms.txt                  # Concise AI-engine summary (AEO/GEO)
    │   ├── llms-full.txt             # Detailed AI-engine technical reference
    │   ├── googlec073d5ce4994966a.html # Google Search Console verification file
    │   ├── favicon.png / apple-touch-icon.png
    │   ├── Balance Planner.apk       # Native Kotlin Android APK
    │   ├── GalleryClub-v1.0.0.apk    # Native Android APK
    │   ├── Game Hub2.0.apk           # Instant gaming Android APK
    │   ├── GameHub2.0.apk            # Alternate Android APK filename
    │   ├── downloads/
    │   │   ├── SVAIN-AI-Setup-1.0.0.exe                  # Windows x64 SVAIN AI installer (104.2 MB)
    │   │   ├── From_Faith_to_Facts_Abhinav_Kumar_Singh.txt
    │   │   └── Not_Marks_I_Wrote_Code_Abhinav_Kumar_Singh.txt
    │   └── images/                   # Portfolio covers, app icons, banners & certificates/ badges
    └── src/
        ├── App.tsx                   # Top-level page router, layout shell & metadata updater
        ├── main.tsx                  # React DOM entry point
        ├── index.css                 # Tailwind CSS v4 entry & theme tokens
        ├── data.ts                   # Core portfolio data (projects, apps, books, achievements)
        ├── types.ts                  # Shared TypeScript domain interfaces
        ├── components/               # UI sections & dedicated product/service pages
        ├── data/
        │   ├── svainAiData.ts        # SVAIN AI installer SHA-256, neural cores, capabilities & FAQ
        │   └── servicesData.ts       # 32 INR-priced services + Annual Maintenance Plan (AMC)
        └── lib/
            ├── routing.ts            # Clean URL path resolution & alias normalization
            ├── seoConfig.ts          # Per-route metadata & JSON-LD builders
            ├── supabaseClient.ts     # Optional read-only Supabase REST loader with local fallback
            └── theme.ts              # Light/dark theme persistence helper
```

---

## 3. Technologies, Frameworks & Dependencies

- **Core UI:** `react` (`^19.0.1`), `react-dom` (`^19.0.1`), `lucide-react` (`^0.546.0`), `motion` (`^12.23.24`)
- **Build & Styling:** `vite` (`^6.2.3`), `@vitejs/plugin-react` (`^5.0.4`), `tailwindcss` (`^4.1.14`), `@tailwindcss/vite` (`^4.1.14`), `autoprefixer` (`^10.4.21`)
- **Language & Tooling:** `typescript` (`~5.8.2`), `tsx` (`^4.21.0`), `esbuild` (`^0.25.0`)
- **Backend & AI Integration:** `express` (`^4.21.2`), `dotenv` (`^17.2.3`), `@google/genai` (`^2.4.0`)

---

## 4. Installation & Local Development

> **Windows PowerShell note:** If `npm` is blocked by PowerShell script execution policy, invoke `npm.cmd` instead.

### 1. Clone & Install Dependencies
```bash
# Clone repository
git clone https://github.com/king-pro1/Im-abhinav.git
cd Im-abhinav

# Install root dependencies
npm install

# Install Public website dependencies
npm --prefix "Public website" install
```

*(Optional for full local distribution mirror: download `SVAIN-AI-Setup-1.0.0.exe` from the repository's GitHub Releases `v1.0.0` and place it at `Public website/public/downloads/SVAIN-AI-Setup-1.0.0.exe`.)*

### 2. Run Locally
```bash
# Start full-stack Express + Vite dev server on http://localhost:3000
npm run dev
```

### 3. TypeScript Verification
```bash
# Typecheck Public website without emitting files
npm run lint
```

---

## 5. Production Build & Deployment

Running `npm run build` from the root (or inside `Public website/`) executes the full release pipeline:

```bash
npm run build
```

Under the hood (`Public website/package.json`):
1. `tsx scripts/generate-sitemap.ts` -> regenerates `Public website/public/sitemap.xml`
2. `vite build` -> compiles client assets and copies `public/` into `Public website/dist/`
3. `tsx scripts/prerender-routes.ts` -> generates 9 crawlable HTML files inside `Public website/dist/`
4. `esbuild server.ts ... --outfile=dist/server.cjs` -> bundles the Node/Express production server

To run the production Node server locally after building:
```bash
npm run start
```

### Netlify Static + SPA Deployment
- Publish directory: `Public website/dist`
- Build command: `npm run build`
- Configured via `netlify.toml` and `Public website/public/_redirects`:
  - Applies strict HTTP security headers (`Strict-Transport-Security`, `CSP`, `X-Frame-Options`, etc.)
  - Forces HTTP `301` redirects from `im-abhinav.netlify.app` and `www.im-abhinav.site` to `https://im-abhinav.site/:splat`
  - Uses an **unforced** (`force = false` / `200`) SPA fallback so static files (`.apk`, `.exe`, `.xml`, `.json`, `.txt`, prerendered `.html`) resolve directly.

---

## 6. Available Routes, Applications & Downloadable Assets

### Public Web Routes (`src/lib/routing.ts` & `scripts/prerender-routes.ts`)
| Route | Prerendered Output | Purpose |
|---|---|---|
| `/` | `dist/index.html` | Developer homepage, bio, hero, highlights, and FAQ |
| `/svain-ai` | `dist/svain-ai.html` | Official SVAIN AI Windows `.exe` download & neural core specs |
| `/projects/svain-ai` | `dist/projects/svain-ai.html` | Deep-dive SVAIN AI desktop architecture & telemetry overview |
| `/projects` | `dist/projects.html` | Interactive system demos (SVAIN AI, Zoya AI, Era Browser, Vive Link) |
| `/apps` | `dist/apps.html` | Native Android APK showcase & downloads |
| `/services` | `dist/services.html` | 32 INR-priced services, AMC plan, and custom inquiry form |
| `/books` | `dist/books.html` | Open-access books (*FROM FAITH TO FACTS*, *NOT MARKS, I WROTE CODE*) |
| `/experience` | `dist/experience.html` | Engineering timeline & technical stack |
| `/achievements` | `dist/achievements.html` | Google Cloud badges, GitHub recognition & SIH finalist credentials |
| `/contact` | `dist/contact.html` | Terminal contact console, WhatsApp (`+91 74881 57384`) & email |

### Downloadable Binaries & Publications (`Public website/public/`)
- **SVAIN AI Windows Installer (v1.0.0):** `/downloads/SVAIN-AI-Setup-1.0.0.exe` (`104.2 MB`, SHA-256 `CC35E9A75E4700E0C8946AA5413EA485525A5BDADB57F1038E3FF749AE88BDB3`)
  - Supported in-app neural cores: `Zoya Neural Core v3.5` (1B, ~769 MB), `SVAIN AI 2.14` (1B, ~770 MB), `SVAIN AI 3.20` (1.7B, ~1.01 GB)
- **Android APKs:**
  - `/GalleryClub-v1.0.0.apk`
  - `/Game%20Hub2.0.apk` and `/GameHub2.0.apk`
  - `/Balance%20Planner.apk`
- **Book Text Editions:**
  - `/downloads/From_Faith_to_Facts_Abhinav_Kumar_Singh.txt`
  - `/downloads/Not_Marks_I_Wrote_Code_Abhinav_Kumar_Singh.txt`

---

## 7. SEO & GEO Configuration

- **Structured Data:** Embedded in `Public website/index.html`, mirrored in `Public website/public/schema-seo.json` (23-node `@graph`), and dynamically updated per route via `Public website/src/lib/seoConfig.ts`.
- **Crawler & AI Indexing Files:** `Public website/public/robots.txt`, `sitemap.xml` (14 URLs with `<image:image>` tags), `llms.txt`, and `llms-full.txt`.
- **Strategy & Research Docs:** Maintained under `Main website SEO/`. Keep `Public website/public/sitemap.xml` and `Main website SEO/sitemap.xml` synchronized whenever routes or indexed media change.

---

## 8. Environment Variables (Never Commit Real Secrets)

Create a local `.env` (already excluded by `.gitignore`) only if enabling optional integrations:

| Variable | Scope | Required? | Purpose |
|---|---|---|---|
| `GEMINI_API_KEY` | Server (`server.ts`) | Optional | Enables live Gemini search-grounded replies on `POST /api/zoya/chat`. Without it, Zoya falls back to offline mode. |
| `VITE_SUPABASE_URL` | Client (`supabaseClient.ts`) | Optional | Overrides the Supabase REST base URL for live config/certificate fetches. |
| `VITE_SUPABASE_ANON_KEY` | Client (`supabaseClient.ts`) | Optional | Public Supabase anon key for fetching live `site_config` / `certificates` rows. Falls back cleanly to static data when unset. |
| `DISABLE_HMR` | Vite (`vite.config.ts`) | Optional | Set to `true` to disable Vite HMR file watching during automated edits. |

---

## 9. Guide for Future Developers & AI Coding Agents

1. **Preserve Static SEO Parity:** Whenever editing routes, titles, image URLs, or installer metadata (`svainAiData.ts`, `servicesData.ts`), also check `src/lib/seoConfig.ts`, `index.html`, `public/schema-seo.json`, `public/llms.txt`, `public/llms-full.txt`, and `scripts/generate-sitemap.ts`.
2. **Never Break Static Downloads on Netlify:** In `netlify.toml` and `public/_redirects`, keep `/* -> /index.html (200)` **last** and unforced (`force = false`) so `.apk`, `.exe`, `.xml`, and `.json` files are never hijacked by the SPA shell.
3. **Always Verify After Edits:** Run `npm run lint` and `npm run build` in full and verify prerendered outputs in `Public website/dist/`.
4. **Large Binary Handling (>100 MB):** `Public website/public/downloads/SVAIN-AI-Setup-1.0.0.exe` (`104.2 MB`, SHA-256 `CC35E9A75E4700E0C8946AA5413EA485525A5BDADB57F1038E3FF749AE88BDB3`) exceeds GitHub's `100 MB` standard Git blob limit and is excluded from Git objects via `.gitignore`, with **GitHub Releases (`v1.0.0`)** designated as its external backup/distribution asset. All four Android APKs (`7.17 MB` – `25.90 MB`) are committed directly in `Public website/public/`.
5. **Keep Recovery Scope Clean:** `dist/`, `node_modules/`, and `.env*` must remain gitignored; never commit API keys or temporary logs.
