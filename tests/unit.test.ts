import test from "node:test";
import assert from "node:assert/strict";
import {
  checkRateLimit,
  getIdempotentResult,
  storeIdempotentResult,
  validateInquiryPayload,
} from "../src/lib/inquiryValidation.ts";
import {
  calculateScopeEstimate,
} from "../src/lib/scopeEstimator.ts";
import {
  buildAdminInquiryEmail,
  buildSenderConfirmationEmail,
} from "../src/lib/emailTemplates.ts";

test("validateInquiryPayload accepts valid synthetic inquiry and strips header injection", () => {
  const result = validateInquiryPayload({
    requestId: "req_test_123456",
    name: "Jane\r\nFounder",
    email: "  JANE@Example.COM ",
    company: "Acme Corp",
    subject: "SaaS Platform\nDevelopment",
    budget: "5000-10000",
    timeline: "30-days",
    projectSlug: "construction-intelligence-platform",
    source: "service_saas-development",
    message: "We are planning a multi-tenant SaaS MVP with RBAC and automated reporting.",
    consentMarketing: false,
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.name, "Jane Founder");
    assert.equal(result.data.email, "jane@example.com");
    assert.equal(result.data.subject, "SaaS Platform Development");
    assert.equal(result.data.budget, "5000-10000");
    assert.equal(result.data.timeline, "30-days");
    assert.equal(result.data.consentMarketing, false);
  }
});

test("validateInquiryPayload rejects missing fields, bad email, and short message", () => {
  const result = validateInquiryPayload({
    name: "A",
    email: "not-an-email",
    subject: "",
    message: "short",
  });

  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.fieldErrors.name);
    assert.ok(result.fieldErrors.email);
    assert.ok(result.fieldErrors.subject);
    assert.ok(result.fieldErrors.message);
  }
});

test("validateInquiryPayload detects honeypot submissions cleanly", () => {
  const result = validateInquiryPayload({
    website: "https://spam-bot.example",
    name: "Bot",
    email: "bot@example.com",
    subject: "Spam",
    message: "Spam payload content here.",
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.isHoneypot, true);
  }
});

test("checkRateLimit allows 5 requests per window and throttles the 6th", () => {
  const testKey = `qa_client_${Date.now()}`;
  for (let i = 0; i < 5; i++) {
    const check = checkRateLimit(testKey);
    assert.equal(check.allowed, true);
  }
  const blocked = checkRateLimit(testKey);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSec > 0);
});

test("idempotency store deduplicates identical retry and flags conflicting payload", () => {
  const reqId = `req_idem_${Date.now()}`;
  const fp = "jane@example.com|SaaS|42";
  assert.equal(getIdempotentResult(reqId, fp).hit, false);

  storeIdempotentResult(reqId, fp, "SO-261221-TEST1", "email_123");

  const same = getIdempotentResult(reqId, fp);
  assert.equal(same.hit, true);
  if (same.hit) {
    assert.equal(same.conflict, false);
    assert.equal(same.entry?.referenceId, "SO-261221-TEST1");
  }

  const conflict = getIdempotentResult(reqId, "other@example.com|Other|99");
  assert.equal(conflict.hit, true);
  if (conflict.hit) {
    assert.equal(conflict.conflict, true);
  }
});

test("calculateScopeEstimate increases monotonically across complexity and capabilities without hardcoded dollar quotes", () => {
  const low = calculateScopeEstimate({
    projectType: "software-audit",
    complexity: "standard",
    capabilities: [],
  });
  const high = calculateScopeEstimate({
    projectType: "construction-tech",
    complexity: "enterprise",
    capabilities: ["rbac", "integrations", "chatops", "offline_mobile"],
  });

  assert.match(low.tierName, /Tier 1/);
  assert.match(high.tierName, /Tier 4/);
  assert.ok(low.assumptions.length >= 3);
  assert.doesNotMatch(low.tierName, /\$/);
  assert.doesNotMatch(high.tierName, /\$/);
});

test("email templates escape HTML tags to prevent injection", () => {
  const payload = {
    name: "<script>alert(1)</script>",
    email: "safe@example.com",
    subject: "<b>Bold</b> Scope",
    message: "Hello <img src=x onerror=alert(1)>",
    submittedAt: "Mon, 21 Dec 2026 00:00:00 GMT",
    referenceId: "SO-261221-QA001",
  };

  const admin = buildAdminInquiryEmail(payload);
  const sender = buildSenderConfirmationEmail(payload);

  assert.ok(!admin.html.includes("<script>alert(1)</script>"));
  assert.ok(admin.html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"));
  assert.ok(!sender.html.includes("<img src=x"));
  assert.ok(sender.html.includes("SO-261221-QA001"));
});
