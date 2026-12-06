# Keyword-to-Page Mapping & Anti-Cannibalization Plan

**Domain:** `https://im-abhinav.site/`  
**Objective:** Ensure **SVAIN AI** ranks via its dedicated product landing page (`/svain-ai`) without competing against the developer homepage (`/`) or the portfolio case study page (`/projects/svain-ai`).

---

## 1. Site-Wide Keyword Ownership Matrix

| Page URL | Role in Site Architecture | Primary Target Keywords | Secondary / Long-Tail Keywords | Search Intent |
|---|---|---|---|---|
| `https://im-abhinav.site/` | Developer Portfolio Homepage | `Abhinav Kumar Singh`, `I am Abhinav`, `Abhinav Kumar Singh AI Developer` | `Full Stack Engineer India`, `Abhinav Kumar Singh Author`, `Crafting fast private software` | Brand / Person Entity |
| `https://im-abhinav.site/svain-ai` | **Primary SVAIN AI Product & Download Page** | `SVAIN AI`, `SVAIN AI download`, `SVAIN AI for Windows`, `Local AI software for Windows` | `Offline AI chatbot for PC`, `Run AI locally on PC`, `Local LLM for Windows`, `AI chatbot without API key`, `Private AI chatbot for PC`, `Offline AI software for Windows 11`, `Lightweight local AI assistant`, `Local AI desktop application`, `PC mein offline AI kaise chalaye`, `कंप्यूटर में ऑफलाइन AI कैसे चलाएं` | Transactional / Product Download & Evaluation |
| `https://im-abhinav.site/projects/svain-ai` | **Projects & Apps Engineering Case Study** | `Abhinav Kumar Singh SVAIN AI`, `SVAIN AI architecture`, `SVAIN AI case study` | `Zoya Neural Core v3.5`, `SVAIN AI 2.14`, `SVAIN AI 3.20`, `Windows local AI runtime management` | Informational / Engineering Portfolio |
| `https://im-abhinav.site/projects` | Projects & Interactive Sandboxes Directory | `Abhinav Kumar Singh projects`, `Zoya AI`, `Era Browser`, `Vive Link` | `Interactive software sandboxes`, `Balance Planner`, `SVAIN AI portfolio entry` | Portfolio Exploration |
| `https://im-abhinav.site/apps` | Native Android APK Releases | `Gallery Club APK`, `GameHub 2.0 APK`, `Balance Planner APK` | `Apple Photos for Android`, `Kotlin Jetpack Compose Android apps` | Mobile APK Download |
| `https://im-abhinav.site/services` | Commercial Engineering & Automation Services | `Web development India INR`, `AI chatbot development services India` | `n8n workflow automation`, `WhatsApp Business automation`, `Annual Website AMC` | Commercial Services |
| `https://im-abhinav.site/books` | Open-Access Publications | `FROM FAITH TO FACTS`, `NOT MARKS I WROTE CODE` | `Kotobee Book 169244`, `Kotobee Book 166710` | Literary / Informational |
| `https://blog.im-abhinav.site/` *(external subdomain)* | Long-Form Guides & Articles | `How to run AI locally on Windows`, `Local AI vs Cloud AI`, `PC mein offline AI kaise chalayein` | `How to use AI without a cloud API key`, `What is a local LLM` | Informational / Hub-and-Spoke |

---

## 2. Anti-Cannibalization Guardrails Implemented

1. **Homepage (`/`) Does NOT Target "SVAIN AI" as Primary Keyword:**
   - Homepage `<title>` remains `I am Abhinav — AI Developer, Full Stack Engineer & Author`.
   - Homepage `<h1>` remains `Crafting fast, private software.`
   - Homepage includes a clean contextual link to `/svain-ai` inside the hero intro without duplicating SVAIN AI feature tables or download copy.
2. **Download Page (`/svain-ai`) vs. Project Detail Page (`/projects/svain-ai`):**
   - `/svain-ai` owns transactional & product-landing signals: `"SVAIN AI Download for Windows — Local AI Workspace"` in `<title>`, `SVAIN AI — Local AI Software for Windows.` in `<h1>`, download button/status block, system requirements, neural core comparison table, Hindi/Hinglish guides, and product FAQ.
   - `/projects/svain-ai` owns architectural/portfolio signals: `"SVAIN AI Project Architecture | Abhinav Kumar Singh"` in `<title>`, `SVAIN AI — Windows Local AI Workspace Architecture.` in `<h1>`, internal runtime management notes, developer attribution, and prominent CTA buttons pointing to `/svain-ai` as the canonical download destination.
3. **Internal Link Flow (Hub-and-Spoke Authority):**
   - `Navbar` -> `/svain-ai`
   - `Hero` (`/`) -> `/svain-ai`
   - `Projects` (`/projects`) -> `/projects/svain-ai` and `/svain-ai`
   - `Apps` (`/apps`) -> cross-discovery banner linking to `/svain-ai` and `/projects/svain-ai`
   - `Footer` (all pages) -> `/svain-ai` and `/projects/svain-ai`
   - `/projects/svain-ai` -> primary CTA linking to `/svain-ai`
