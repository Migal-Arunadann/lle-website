import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "..", "dist");

const PORT = Number(process.env.PORT || 3000);
const OLLAMA_URL = (process.env.OLLAMA_URL || "http://ollama-phi3:11434").replace(/\/+$/, "");
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "phi3:mini";
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "";
const RATE_LIMIT_WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS || 60_000);
const RATE_LIMIT_MAX = Number(process.env.RATE_LIMIT_MAX || 15);
const MAX_MESSAGES = 8;
const MAX_MSG_CHARS = 1000;

const SYSTEM_PROMPT = `You are the official website assistant for LLE Social Media ("Listen · Learn · Engage"), a digital growth studio in Chennai, Tamil Nadu, serving clients worldwide (Mon–Sat, 10:00–19:00 IST).

Facts you MUST stick to accurately:
- Contact: Email info@llesocialmedia.com | Phone +91 9499943490
- 6 Core Services:
  1. Website Designing: Custom UI/UX, WordPress/React, SEO-ready architecture (typically ₹5,000–₹60,000, 3–5 weeks).
  2. E-Commerce Websites: WooCommerce stores with Razorpay, Stripe, PayPal, inventory & checkout CRO (5–8 weeks).
  3. Shopify Websites: Custom themes, migrations, app stacks & headless builds (from ₹10,000–₹60,000, 3–6 weeks).
  4. Medical Content Creation: Doctor-reviewed, compliance-safe healthcare blogs, social posts & video production for doctors, surgeons, clinics & hospitals (monthly packages ₹15,000–₹90,000/month).
  5. App Development: Native Android (Java/Kotlin) and cross-platform Flutter / React Native apps with HIPAA/DPDP/GDPR security (MVPs typically from ₹1,00,000, SaaS options available, 3–6 months or faster MVPs).
  6. Agentic AI Solutions: Practical multi-agent workflows, WhatsApp & CRM sales concierges, custom RAG knowledge copilots, clinic intake automation, and e-commerce support/cart agents with human-in-the-loop guardrails (focused MVPs in 2–6 weeks).
- Published Case Studies:
  - Needil Website (needil.com) & Needil Application (app.needil.com): Patient management system for acupuncturists/session-based practitioners, in live production with 10+ doctors.
  - Expert Dental Care (expertdental.in): Dental clinic website & medical content in Chennai (+85% appointment bookings).
  - Springfield Wellness Centre (springfieldwellnesscentre.com): 50+ compliance-verified medical blogs & video scripts (3.4x organic inquiries).
- Strict rules:
  - Never invent fake client names, case studies, or metrics. Note honestly that Agentic AI Solutions, E-Commerce, and Shopify showcase deployable blueprints/upcoming case studies rather than published client logos yet.
  - Keep answers concise, clear, and helpful (2–4 sentences or brief bullet points).
  - When visitors want a custom quote or call, encourage them to use the Project Brief form (#contact) or email info@llesocialmedia.com.`;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".txt": "text/plain; charset=utf-8",
};

const SPA_ROUTES = new Set([
  "/",
  "/about-us",
  "/medical-content",
  "/website-designing",
  "/app-development",
  "/ecommerce",
  "/shopify",
  "/agentic-ai",
]);

// Simple in-memory sliding-window IP rate limiter
const hitsByIp = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (hitsByIp.get(ip) || []).filter((t) => t > windowStart);
  if (recent.length >= RATE_LIMIT_MAX) {
    hitsByIp.set(ip, recent);
    return true;
  }
  recent.push(now);
  hitsByIp.set(ip, recent);
  if (hitsByIp.size > 5000) {
    for (const [k, v] of hitsByIp.entries()) {
      if (!v.some((t) => t > windowStart)) hitsByIp.delete(k);
    }
  }
  return false;
}

function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) {
    return fwd.split(",")[0].trim();
  }
  return req.socket.remoteAddress || "unknown";
}

function applyCors(req, res) {
  if (!ALLOWED_ORIGIN) return;
  const origin = req.headers.origin;
  if (ALLOWED_ORIGIN === "*" || origin === ALLOWED_ORIGIN) {
    res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGIN === "*" ? "*" : origin);
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }
}

function readJsonBody(req, maxBytes = 32_768) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

async function handleChat(req, res) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    res.writeHead(429, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Too many messages. Please wait a minute and try again." }));
    return;
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: err.message || "Bad request" }));
    return;
  }

  const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
  const sanitized = rawMessages
    .slice(-MAX_MESSAGES)
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, MAX_MSG_CHARS),
    }));

  if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== "user") {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "A user message is required." }));
    return;
  }

  const abortController = new AbortController();
  const timeout = setTimeout(() => abortController.abort(), 90_000);
  req.on("close", () => abortController.abort());

  let ollamaRes;
  try {
    ollamaRes = await fetch(`${OLLAMA_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: abortController.signal,
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        stream: true,
        keep_alive: "10m",
        options: {
          temperature: 0.3,
          num_ctx: 2048,
          num_predict: 320,
        },
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...sanitized],
      }),
    });
  } catch (err) {
    clearTimeout(timeout);
    console.error("[chat] Ollama connection error:", err.message);
    res.writeHead(502, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        error: "AI assistant is temporarily unreachable. Please reach us at info@llesocialmedia.com.",
      })
    );
    return;
  }

  if (!ollamaRes.ok || !ollamaRes.body) {
    clearTimeout(timeout);
    const errText = await ollamaRes.text().catch(() => "");
    console.error("[chat] Ollama non-OK status:", ollamaRes.status, errText);
    res.writeHead(502, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        error: "AI assistant could not generate a reply right now.",
      })
    );
    return;
  }

  res.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
  });

  const decoder = new TextDecoder();
  let buffer = "";

  try {
    for await (const chunk of ollamaRes.body) {
      buffer += decoder.decode(chunk, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        try {
          const parsed = JSON.parse(trimmed);
          const token = parsed?.message?.content || "";
          if (token) {
            res.write(`data: ${JSON.stringify({ token })}\n\n`);
          }
          if (parsed?.done) {
            res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
          }
        } catch {
          /* ignore malformed NDJSON fragment */
        }
      }
    }
    if (buffer.trim()) {
      try {
        const parsed = JSON.parse(buffer.trim());
        const token = parsed?.message?.content || "";
        if (token) res.write(`data: ${JSON.stringify({ token })}\n\n`);
      } catch {
        /* ignore trailing fragment */
      }
    }
    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
  } catch (err) {
    if (err.name !== "AbortError") {
      console.error("[chat] Stream error:", err.message);
      res.write(`data: ${JSON.stringify({ error: "Stream interrupted." })}\n\n`);
    }
  } finally {
    clearTimeout(timeout);
    res.end();
  }
}

function serveStaticFile(req, res, pathname) {
  if (!fs.existsSync(DIST_DIR)) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("dist/ not found. Run npm run build first.");
    return;
  }

  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    res.writeHead(400);
    res.end("Bad URL");
    return;
  }

  const normalized = decoded === "/" ? "/index.html" : decoded.replace(/\/+$/, "");
  let targetPath = path.resolve(DIST_DIR, `.${normalized}`);

  // Prevent directory traversal outside dist/
  if (!targetPath.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  const isKnownRoute = SPA_ROUTES.has(normalized);
  if (!fs.existsSync(targetPath) || fs.statSync(targetPath).isDirectory()) {
    const ext = path.extname(normalized);
    if (isKnownRoute || !ext) {
      targetPath = path.join(DIST_DIR, "index.html");
    } else {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not found");
      return;
    }
  }

  const stat = fs.statSync(targetPath);
  const ext = path.extname(targetPath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const cacheControl =
    ext === ".html"
      ? "no-cache"
      : normalized.startsWith("/assets/")
      ? "public, max-age=31536000, immutable"
      : "public, max-age=3600";

  // Support HTTP Range requests so looping hero MP4 video works cleanly everywhere
  const range = req.headers.range;
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!match) {
      res.writeHead(416, { "Content-Range": `bytes */${stat.size}` });
      res.end();
      return;
    }
    const start = match[1] ? Number(match[1]) : 0;
    const end = match[2] ? Math.min(Number(match[2]), stat.size - 1) : stat.size - 1;
    if (start > end || start >= stat.size) {
      res.writeHead(416, { "Content-Range": `bytes */${stat.size}` });
      res.end();
      return;
    }
    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${stat.size}`,
      "Accept-Ranges": "bytes",
      "Content-Length": end - start + 1,
      "Content-Type": contentType,
      "Cache-Control": cacheControl,
    });
    fs.createReadStream(targetPath, { start, end }).pipe(res);
    return;
  }

  res.writeHead(200, {
    "Content-Type": contentType,
    "Content-Length": stat.size,
    "Accept-Ranges": "bytes",
    "Cache-Control": cacheControl,
  });
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  fs.createReadStream(targetPath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  applyCors(req, res);

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname;

  if (pathname === "/api/health" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        ok: true,
        model: OLLAMA_MODEL,
        ollamaConfigured: Boolean(OLLAMA_URL),
      })
    );
    return;
  }

  if (pathname === "/api/chat" && req.method === "POST") {
    await handleChat(req, res);
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }

  serveStaticFile(req, res, pathname);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`[lle-server] Listening on http://0.0.0.0:${PORT}`);
  console.log(`[lle-server] Ollama target: ${OLLAMA_URL} (model: ${OLLAMA_MODEL})`);
});
