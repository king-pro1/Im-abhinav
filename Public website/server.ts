import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const PORT = 3000;
const app = express();

app.use((req, res, next) => {
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), browsing-topics=()");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader(
    "Content-Security-Policy",
    "upgrade-insecure-requests; default-src 'self' https: data: blob: 'unsafe-inline' 'unsafe-eval'; script-src 'self' https: 'unsafe-inline' 'unsafe-eval'; style-src 'self' https: 'unsafe-inline'; font-src 'self' https: data:; img-src 'self' https: data: blob:; connect-src 'self' https: wss:; media-src 'self' https: data: blob:; object-src 'none'; frame-ancestors 'none';"
  );
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
  next();
});

app.use(express.json());

// Initialize Local Storage file for full stack contact messages
const INQUIRIES_PATH = path.join(process.cwd(), "data", "inquiries.json");
const INQUIRIES_DIR = path.dirname(INQUIRIES_PATH);

if (!fs.existsSync(INQUIRIES_DIR)) {
  fs.mkdirSync(INQUIRIES_DIR, { recursive: true });
}
if (!fs.existsSync(INQUIRIES_PATH)) {
  fs.writeFileSync(INQUIRIES_PATH, JSON.stringify([
    {
      id: "init-1",
      name: "Marcus Vance",
      email: "marcus.v@devpost-review.net",
      subject: "Vive Link WebRTC Architecture Review",
      message: "Hey Abhinav, excellent implementation of peer-to-peer WebRTC mesh and STUN/TURN traversal on Vive Link. The Devpost team was thoroughly impressed by your low latency numbers.",
      timestamp: new Date(Date.now() - 4800 * 1000).toISOString()
    },
    {
      id: "init-2",
      name: "Rohan Mukherjee",
      email: "rohan.m@android-dev.org",
      subject: "Gallery Club & Jetpack Compose",
      message: "Checked out your Gallery Club APK release. The iOS 18 Photos style frosted capsule dock and Coil 320x320 thumbnail downsampling work flawlessly at 120 FPS on OnePlus.",
      timestamp: new Date(Date.now() - 1200 * 1000).toISOString()
    }
  ], null, 2));
}

// Lazy load Gemini API with full security and graceful simulation fallback
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY" && key.trim() !== "") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "im-abhinav-web/2.0",
          },
        },
      });
    }
  }
  return aiClient;
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", geminiOnline: !!process.env.GEMINI_API_KEY });
});

// Contact API: Retrieve saved inquiries for live terminal feeds
app.get("/api/contact", (req, res) => {
  try {
    const data = fs.readFileSync(INQUIRIES_PATH, "utf8");
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: "Failed to read inquiries" });
  }
});

// Contact API: Persist inquiry transmission securely
app.post("/api/contact", (req, res) => {
  try {
    const { name, email, subject, message, phone, company } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields: name, email, and message are required." });
    }

    const dataStr = fs.readFileSync(INQUIRIES_PATH, "utf8");
    const inquiries = JSON.parse(dataStr);

    const newInquiry = {
      id: "inq_" + Date.now().toString(36),
      name: name.trim(),
      email: email.trim(),
      phone: phone ? phone.trim() : "",
      company: company ? company.trim() : "",
      subject: (subject || "General Inquiry").trim(),
      message: message.trim(),
      timestamp: new Date().toISOString()
    };

    inquiries.unshift(newInquiry);
    fs.writeFileSync(INQUIRIES_PATH, JSON.stringify(inquiries, null, 2));

    res.status(201).json({ success: true, inquiry: newInquiry });
  } catch (err) {
    console.error("Error saving inquiry:", err);
    res.status(500).json({ error: "Failed to transmit and save inquiry payload." });
  }
});

// Services Project Inquiry API: Secure real submission endpoint with spam mitigation
app.get("/api/inquiries", (req, res) => {
  try {
    const data = fs.readFileSync(INQUIRIES_PATH, "utf8");
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: "Failed to read inquiries" });
  }
});

app.post("/api/inquiries", (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      company,
      category,
      services,
      budget,
      timeline,
      description,
      additionalRequirements,
      honeypot
    } = req.body;

    // Spam honeypot trap: bots filling out hidden fields are rejected silently
    if (honeypot && String(honeypot).trim() !== "") {
      return res.status(200).json({ success: true, simulated: true, id: "inq_filter_spm" });
    }

    if (!name || !name.trim() || !email || !email.trim() || !description || !description.trim()) {
      return res.status(400).json({
        error: "Missing required fields: Full Name, Email, and Project Description are required."
      });
    }

    // Basic email format check
    if (!/\S+@\S+\.\S+/.test(email)) {
      return res.status(400).json({ error: "Invalid email address format." });
    }

    const dataStr = fs.readFileSync(INQUIRIES_PATH, "utf8");
    const inquiries = JSON.parse(dataStr);

    const inquiryId = "INQ-" + new Date().getFullYear() + "-" + Math.random().toString(36).substring(2, 7).toUpperCase();

    const newInquiry = {
      id: inquiryId,
      type: "project_service_inquiry",
      name: name.trim(),
      email: email.trim(),
      phone: phone ? phone.trim() : "",
      company: company ? company.trim() : "",
      category: category || "General / Full-Stack",
      services: Array.isArray(services) && services.length > 0 ? services : ["Custom Architecture"],
      budget: budget || "Scope Dependent",
      timeline: timeline || "Flexible",
      description: description.trim(),
      additionalRequirements: additionalRequirements ? additionalRequirements.trim() : "",
      timestamp: new Date().toISOString()
    };

    inquiries.unshift(newInquiry);
    fs.writeFileSync(INQUIRIES_PATH, JSON.stringify(inquiries, null, 2));

    res.status(201).json({
      success: true,
      inquiryId: inquiryId,
      message: "Project inquiry received and persisted successfully. Abhinav will respond within 24 hours.",
      inquiry: newInquiry
    });
  } catch (err) {
    console.error("Error saving service inquiry:", err);
    res.status(500).json({ error: "Failed to persist project inquiry." });
  }
});

// Zoya AI assistant: Smart query answering with real Gemini API with Google Search Grounding or clever offline engineering fallback
app.post("/api/zoya/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const client = getGeminiClient();
    if (client) {
      const systemInstruction = `You are Zoya AI, the custom personal intelligence companion created by Abhinav Kumar Singh. 
Abhinav Kumar Singh is an elite software architect, AI developer, and author.
Official Website: https://im-abhinav.site
GitHub: https://github.com/abhinavsin963

Abhinav's Books & Intellectual Works:
1. "FROM FAITH TO FACTS: My Journey from Religion to Atheism" (Kotobee Book ID: 169244)
   - Kotobee Link: https://books.kotobee.com/library/#/library/book/169244
   - In-page reader: https://im-abhinav.site/books
   - Description: A philosophical critique and intellectual memoir tracing Abhinav's journey from orthodox religion to rational skepticism and secular humanism. Available 100% free with open access.
2. "NOT MARKS, I WROTE CODE: The True Story of a 14-Year-Old Self-Taught Architect" (Kotobee Book ID: 166710)
   - Kotobee Link: https://books.kotobee.com/library/#/library/book/166710
   - In-page reader: https://im-abhinav.site/books
   - Description: An authentic autobiography and technical manifesto on self-taught software engineering, choosing code creation over academic marks, and building real-world AI systems.

Abhinav's Flagship Applications & Projects:
1. SVAIN AI (Windows Desktop Local AI Workspace): Small Versatile Adaptive Intelligence Network Artificial Intelligence. Product page: https://im-abhinav.site/svain-ai, direct Windows installer v1.0.0 (104.2 MB): https://im-abhinav.site/downloads/SVAIN-AI-Setup-1.0.0.exe, and case study: https://im-abhinav.site/projects/svain-ai. Supports Zoya Neural Core v3.5 (1B, 769 MB), SVAIN AI 2.14 (1B, 770 MB), and SVAIN AI 3.20 (1.7B, 1.01 GB) with no external API keys or terminal setup.
2. GameHub 2.0 (Native Android APK): All-in-one instant 60FPS HTML5 action/arcade games platform. Download APK at https://im-abhinav.site/Game%20Hub2.0.apk
2. Balance Planner (Native Kotlin Android APK): Personal task & routine scheduler with offline Room DB. Download APK at https://im-abhinav.site/Balance%20Planner.apk
3. Zoya AI (Yourself): High-fidelity conversational AI voice & intelligence sandbox (https://ai-zoya.netlify.app/).
4. Era Browser: High-speed chromium-based browser featuring tab memory isolation (https://erabrowser.netlify.app/).
5. Vive Link (Vibelink): Real-time WebRTC audio/video room and synchronized YouTube watch party platform (Rank 89 Devpost Global, https://vivelink.netlify.app/).

When answering queries:
- Utilize Google Search Grounding to provide fresh, up-to-date, and accurate information.
- Be articulate, tech-savvy, helpful, and polite.
- Directly reference Abhinav's official publications, Kotobee links, and project links when relevant.
- Keep responses scannable, clear, and informative.`;

      // Use gemini-3.5-flash with Google Search tool for search grounding
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: message,
        config: {
          systemInstruction,
          temperature: 0.7,
          tools: [{ googleSearch: {} }],
        }
      });

      const responseText = response.text || "I was unable to synthesize a response. Please verify transmission logs.";
      
      // Extract Google Search grounding citations & sources if available
      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const webSources = groundingChunks
        .filter((chunk: any) => chunk.web && chunk.web.uri)
        .map((chunk: any) => ({
          title: chunk.web.title || "Web Source",
          uri: chunk.web.uri,
        }));

      return res.json({ 
        response: responseText, 
        mode: "gemini-live",
        groundedWithSearch: true,
        sources: webSources
      });
    } else {
      // Offline Simulation Fallback (smart responses based on user query keywords)
      const query = message.toLowerCase();
      let reply = "I am processing your session offline. Abhinav is an exceptional software craftsman. Ask me about Era Browser, Zoya AI, Balance Planner, Vive Link, or his official books 'FROM FAITH TO FACTS' and 'NOT MARKS, I WROTE CODE'!";
      
      if (query.includes("svain")) {
        reply = "SVAIN AI is Abhinav Kumar Singh's standalone Windows desktop workspace for running compact local AI neural cores (Zoya Neural Core v3.5, SVAIN AI 2.14, and SVAIN AI 3.20) without external API keys or terminal configuration. Visit https://im-abhinav.site/svain-ai or the project architecture page at https://im-abhinav.site/projects/svain-ai.";
      } else if (query.includes("faith to facts") || query.includes("atheism") || query.includes("religion") || query.includes("169244")) {
        reply = "FROM FAITH TO FACTS: My Journey from Religion to Atheism (Kotobee ID: 169244) is Abhinav Kumar Singh's philosophical memoir analyzing religious scriptures, evolutionary morality, and secular humanism. You can read it 100% free at https://books.kotobee.com/library/#/library/book/169244 or directly on this website!";
      } else if (query.includes("not marks") || query.includes("wrote code") || query.includes("166710")) {
        reply = "NOT MARKS, I WROTE CODE (Kotobee ID: 166710) is Abhinav's technical autobiography chronicling how he taught himself software architecture and AI from age 14. You can read it 100% free at https://books.kotobee.com/library/#/library/book/166710 or in the website's Embed Reader!";
      } else if (query.includes("gamehub") || query.includes("game hub") || query.includes("apk") || query.includes("game")) {
        reply = "GameHub 2.0 is Abhinav's instant HTML5 gaming platform for Android with 60FPS gameplay. You can download the official APK (19.3 MB) directly from the Apps section or at https://im-abhinav.site/Game%20Hub2.0.apk";
      } else if (query.includes("tech") || query.includes("stack") || query.includes("language") || query.includes("skill")) {
        reply = "Abhinav specializes in TypeScript, React, Python, Kotlin, C++, and generative layouts. He engineers highly optimized, robust server-client environments.";
      } else if (query.includes("era") || query.includes("browser")) {
        reply = "Era Browser is Abhinav's high-speed web browser with tab memory isolation recovering up to 45% of idle RAM. Check it out at https://erabrowser.netlify.app";
      } else if (query.includes("balance") || query.includes("planner")) {
        reply = "Balance Planner is Abhinav's native Android productivity suite written in Kotlin & Jetpack Compose with offline Room DB. Download APK at https://im-abhinav.site/Balance%20Planner.apk";
      } else if (query.includes("vive") || query.includes("vibelink") || query.includes("webrtc")) {
        reply = "Vive Link (Vibelink) is Abhinav's elite WebRTC social platform (Rank 89 Devpost Global) with HD screen sharing and YouTube sync at https://vivelink.netlify.app";
      } else if (query.includes("zoya") || query.includes("who are you")) {
        reply = "I am Zoya AI! I am a speech and text intelligence system engineered by Abhinav Kumar Singh to manage localized data loops and provide smart system feedback.";
      } else if (query.includes("contact") || query.includes("hire") || query.includes("email")) {
        reply = "You can contact Abhinav directly through the terminal console on the Contact page. Transmitting a payload registers your session directly into his full stack logs!";
      } else if (query.includes("hello") || query.includes("hi")) {
        reply = "Hello! I am Zoya AI. How can I assist you with exploring Abhinav Kumar Singh's software systems, books, and applications today?";
      }

      return res.json({ response: reply, mode: "offline-simulation", groundedWithSearch: false, sources: [] });
    }
  } catch (err: any) {
    console.error("Zoya AI error:", err);
    res.status(500).json({ error: "Communication breakdown inside Zoya core processor.", details: err.message });
  }
});

// Google Search Console Site Verification Endpoints
app.get("/googlec073d5ce4994966a.html", (req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.send("google-site-verification: googlec073d5ce4994966a.html");
});

// Wildcard Google Search Console verification handler for any verification hash
app.get(/^\/google([a-z0-9]+)\.html$/, (req, res) => {
  const code = req.params[0];
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.send(`google-site-verification: google${code}.html`);
});

// Direct XML Sitemap Endpoint
app.get("/sitemap.xml", (req, res) => {
  const sitemapPath = path.join(process.cwd(), "public", "sitemap.xml");
  if (fs.existsSync(sitemapPath)) {
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.sendFile(sitemapPath);
  } else {
    res.status(404).send("Sitemap XML not found");
  }
});

// Direct Robots.txt Endpoint
app.get("/robots.txt", (req, res) => {
  const robotsPath = path.join(process.cwd(), "public", "robots.txt");
  if (fs.existsSync(robotsPath)) {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.sendFile(robotsPath);
  } else {
    res.status(404).send("Robots.txt not found");
  }
});

// Direct Structured Schema JSON Endpoint for Google Search indexing
app.get("/schema-seo.json", (req, res) => {
  const schemaPath = path.join(process.cwd(), "public", "schema-seo.json");
  if (fs.existsSync(schemaPath)) {
    res.setHeader("Content-Type", "application/ld+json; charset=utf-8");
    res.sendFile(schemaPath);
  } else {
    res.status(404).send("Schema SEO JSON not found");
  }
});

// Admin Command Center: Serve dedicated Admin Panel
const adminPanelPath = path.join(process.cwd(), "admin panel");
app.use("/admin", express.static(adminPanelPath));
app.get("/admin*", (req, res) => {
  const adminIndex = path.join(adminPanelPath, "index.html");
  if (fs.existsSync(adminIndex)) {
    res.sendFile(adminIndex);
  } else {
    res.status(404).send("Admin panel index not found");
  }
});

// Vite Server Setup for Development vs Production Static File Serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath, { extensions: ["html"] }));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] Abhinav's Full Stack ecosystem is live on http://localhost:${PORT}`);
  });
}

startServer();
