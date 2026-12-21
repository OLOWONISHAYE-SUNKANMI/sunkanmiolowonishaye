import { spawn } from "node:child_process";
import assert from "node:assert/strict";

const PORT = 3099;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const PUBLIC_ROUTES = [
  "/",
  "/services",
  "/services/custom-software-development",
  "/services/saas-development",
  "/services/mobile-development",
  "/services/ai-automation",
  "/services/construction-technology",
  "/services/website-development",
  "/services/software-audit",
  "/services/fractional-cto",
  "/projects",
  "/projects/construction-intelligence-platform",
  "/projects/field-chatops-construction-saas",
  "/projects/enterprise-client-rbac-suite",
  "/projects/sk-projects-agency",
  "/projects/construction-branding-systems",
  "/insights",
  "/insights/saas-mvp-architecture-and-scope-planning",
  "/insights/whatsapp-telegram-construction-field-reporting-tradeoffs",
  "/insights/software-rescue-and-relaunch-checklist",
  "/insights/evaluating-ai-workflow-automation-in-operations",
  "/resources",
  "/resources/project-estimator",
  "/workflow",
  "/workflow/construction-branding",
  "/workflow/construction-systems",
  "/workflow/project-management",
  "/partnership",
  "/agency",
  "/about",
  "/contact",
  "/privacy",
];

const STATIC_ASSETS = [
  "/sitemap.xml",
  "/robots.txt",
  "/llms.txt",
  "/llms-full.txt",
  "/manifest.webmanifest",
];

const FORBIDDEN_NDA_PATTERN = /nexucon|civora|amijad|orr solutions|orr-solutions/i;

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // keep polling until ready
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Server did not become ready within ${timeoutMs}ms`);
}

async function run() {
  const server = spawn("npx", ["next", "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: ["ignore", "pipe", "pipe"],
  });

  try {
    await waitForServer(BASE_URL);
    console.log(`[QA] Local production server ready on ${BASE_URL}`);

    // 1. Verify security headers on homepage
    const homeRes = await fetch(BASE_URL);
    assert.equal(homeRes.status, 200);
    assert.equal(homeRes.headers.get("x-content-type-options"), "nosniff");
    assert.equal(homeRes.headers.get("x-frame-options"), "SAMEORIGIN");
    assert.equal(homeRes.headers.get("referrer-policy"), "origin-when-cross-origin");
    assert.ok(homeRes.headers.get("strict-transport-security")?.includes("max-age=63072000"));
    assert.ok(homeRes.headers.get("permissions-policy")?.includes("camera=()"));
    console.log("[QA] Security headers verified: PASS");

    // 2. Verify all 32 public HTML routes
    for (const route of PUBLIC_ROUTES) {
      const res = await fetch(`${BASE_URL}${route}`);
      assert.equal(res.status, 200, `Expected 200 for ${route}, got ${res.status}`);
      const html = await res.text();

      assert.ok(html.includes('id="main-content"'), `Missing #main-content on ${route}`);
      assert.ok(html.includes('rel="canonical"'), `Missing canonical tag on ${route}`);
      assert.ok(
        !html.includes("| Sunkanmi Olowonishaye | Sunkanmi Olowonishaye"),
        `Duplicate title suffix detected on ${route}`
      );
      assert.ok(
        !FORBIDDEN_NDA_PATTERN.test(html),
        `Forbidden NDA reference found on ${route}`
      );
    }
    console.log(`[QA] All ${PUBLIC_ROUTES.length} public HTML routes verified (200, canonical, #main-content, no duplicate title, NDA-clean): PASS`);

    // 3. Verify accessible form labels on /contact
    const contactHtml = await (await fetch(`${BASE_URL}/contact`)).text();
    for (const id of ["contact-name", "contact-email", "contact-subject", "contact-message"]) {
      assert.ok(contactHtml.includes(`for="${id}"`), `Missing label for="${id}"`);
      assert.ok(contactHtml.includes(`id="${id}"`), `Missing input id="${id}"`);
    }
    assert.ok(contactHtml.includes('href="/privacy"'), "Missing /privacy link on /contact");
    console.log("[QA] Contact form labels & privacy link verified: PASS");

    // 4. Verify SEO/GEO static endpoints
    for (const asset of STATIC_ASSETS) {
      const res = await fetch(`${BASE_URL}${asset}`);
      assert.equal(res.status, 200, `Expected 200 for ${asset}`);
      const body = await res.text();
      assert.ok(!FORBIDDEN_NDA_PATTERN.test(body), `Forbidden NDA reference found in ${asset}`);
    }
    console.log(`[QA] All ${STATIC_ASSETS.length} SEO/GEO endpoints verified: PASS`);

    // 5. Verify /api/contact error & honeypot guards (ZERO real Resend emails sent!)
    const badJson = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{bad-json",
    });
    assert.equal(badJson.status, 400);

    const invalidFields = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "A", email: "bad", subject: "", message: "hi" }),
    });
    assert.equal(invalidFields.status, 422);
    const invalidJson = await invalidFields.json();
    assert.equal(invalidJson.code, "INVALID");
    assert.ok(invalidJson.fieldErrors?.email);

    const oversized = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "x".repeat(20000) }),
    });
    assert.equal(oversized.status, 413);

    const honeypot = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        website: "https://bot.example",
        name: "Bot",
        email: "bot@example.com",
        subject: "Test",
        message: "Synthetic honeypot check without triggering email.",
      }),
    });
    assert.equal(honeypot.status, 200);
    console.log("[QA] /api/contact guards (400, 422, 413, honeypot 200 — zero live emails sent): PASS");

    console.log("\nALL PHASE 7 SMOKE & SECURITY CHECKS PASSED!");
  } finally {
    server.kill("SIGTERM");
  }
}

run().catch((err) => {
  console.error("[QA] FAILED:", err);
  process.exit(1);
});
