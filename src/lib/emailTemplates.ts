export interface InquiryEmailPayload {
  name: string;
  email: string;
  company?: string;
  subject: string;
  budgetLabel?: string;
  timelineLabel?: string;
  projectSlug?: string;
  source?: string;
  consentMarketing?: boolean;
  message: string;
  submittedAt: string;
  referenceId: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatMessageHtml(message: string): string {
  return escapeHtml(message).replace(/\r\n|\r|\n/g, "<br />");
}

function wrapBrandedLayout({
  preheader,
  badgeText,
  badgeColor,
  badgeBg,
  headline,
  subheadline,
  bodyHtml,
  footerNote,
}: {
  preheader: string;
  badgeText: string;
  badgeColor: string;
  badgeBg: string;
  headline: string;
  subheadline: string;
  bodyHtml: string;
  footerNote: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="dark" />
  <meta name="supported-color-schemes" content="dark" />
  <title>${escapeHtml(headline)}</title>
</head>
<body style="margin:0;padding:0;background-color:#09090b;color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <!-- Hidden Inbox Preheader -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    ${escapeHtml(preheader)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#09090b;padding:36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;background-color:#121216;border:1px solid #27272a;border-radius:16px;overflow:hidden;">
          <!-- Top Brand Accent Bar -->
          <tr>
            <td style="height:4px;background:linear-gradient(90deg,#f59e0b 0%,#fbbf24 50%,#06b6d4 100%);background-color:#f59e0b;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Header -->
          <tr>
            <td style="padding:28px 32px 24px;background-color:#0c0c0f;border-bottom:1px solid #27272a;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td valign="middle">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="width:42px;height:42px;background-color:#f4f4f5;color:#09090b;border-radius:10px;text-align:center;vertical-align:middle;font-weight:800;font-size:15px;letter-spacing:1.5px;">
                          SO
                        </td>
                        <td style="padding-left:12px;vertical-align:middle;">
                          <div style="font-size:15px;font-weight:700;color:#fafafa;line-height:1.2;">
                            Sunkanmi Olowonishaye
                          </div>
                          <div style="font-size:11px;color:#a1a1aa;margin-top:2px;">
                            Construction Software Engineer &amp; CTO &bull; SK PROJECTS
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;background-color:${badgeBg};color:${badgeColor};border:1px solid ${badgeColor};font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;padding:5px 10px;border-radius:999px;">
                      ${escapeHtml(badgeText)}
                    </span>
                  </td>
                </tr>
              </table>

              <h1 style="margin:22px 0 6px;font-size:22px;font-weight:800;line-height:1.25;color:#ffffff;letter-spacing:-0.01em;">
                ${headline}
              </h1>
              <p style="margin:0;font-size:13px;line-height:1.5;color:#a1a1aa;">
                ${subheadline}
              </p>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding:28px 32px;">
              ${bodyHtml}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:22px 32px;background-color:#0c0c0f;border-top:1px solid #27272a;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="font-size:12px;color:#a1a1aa;line-height:1.6;">
                    <strong style="color:#e4e4e7;">Sunkanmi Olowonishaye</strong> &mdash; Construction &amp; Enterprise SaaS Architect<br />
                    <a href="https://www.sunkanmiolowonishaye.dev" style="color:#fbbf24;text-decoration:none;">www.sunkanmiolowonishaye.dev</a>
                    &nbsp;&bull;&nbsp;
                    <a href="https://skprojects.tech" style="color:#a1a1aa;text-decoration:none;">skprojects.tech</a>
                    &nbsp;&bull;&nbsp;
                    <a href="https://www.upwork.com/freelancers/~016e0112602d07ca42" style="color:#a1a1aa;text-decoration:none;">Upwork</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top:10px;font-size:11px;color:#71717a;line-height:1.5;">
                    ${escapeHtml(footerNote)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildAdminInquiryEmail(payload: InquiryEmailPayload) {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessageHtml = formatMessageHtml(payload.message);
  const safeDate = escapeHtml(payload.submittedAt);
  const safeRef = escapeHtml(payload.referenceId);

  const optionalRows = [
    payload.company
      ? `<tr><td style="padding:6px 0;color:#71717a;font-weight:600;text-transform:uppercase;font-size:11px;letter-spacing:0.06em;">Company</td><td style="padding:6px 0;color:#e4e4e7;">${escapeHtml(payload.company)}</td></tr>`
      : "",
    payload.budgetLabel
      ? `<tr><td style="padding:6px 0;color:#71717a;font-weight:600;text-transform:uppercase;font-size:11px;letter-spacing:0.06em;">Budget Band</td><td style="padding:6px 0;color:#34d399;font-weight:600;">${escapeHtml(payload.budgetLabel)}</td></tr>`
      : "",
    payload.timelineLabel
      ? `<tr><td style="padding:6px 0;color:#71717a;font-weight:600;text-transform:uppercase;font-size:11px;letter-spacing:0.06em;">Timeline</td><td style="padding:6px 0;color:#e4e4e7;">${escapeHtml(payload.timelineLabel)}</td></tr>`
      : "",
    payload.projectSlug
      ? `<tr><td style="padding:6px 0;color:#71717a;font-weight:600;text-transform:uppercase;font-size:11px;letter-spacing:0.06em;">Ref. Case</td><td style="padding:6px 0;color:#a1a1aa;font-family:ui-monospace,monospace;font-size:12px;">${escapeHtml(payload.projectSlug)}</td></tr>`
      : "",
    payload.source
      ? `<tr><td style="padding:6px 0;color:#71717a;font-weight:600;text-transform:uppercase;font-size:11px;letter-spacing:0.06em;">Source</td><td style="padding:6px 0;color:#a1a1aa;font-family:ui-monospace,monospace;font-size:12px;">${escapeHtml(payload.source)}</td></tr>`
      : "",
    `<tr><td style="padding:6px 0;color:#71717a;font-weight:600;text-transform:uppercase;font-size:11px;letter-spacing:0.06em;">Updates Opt-In</td><td style="padding:6px 0;color:#a1a1aa;font-size:12px;">${payload.consentMarketing ? "Yes (explicitly opted in)" : "No (transactional reply only)"}</td></tr>`,
  ].join("");

  const bodyHtml = `
    <!-- Inquiry Metadata Table -->
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#09090b;border:1px solid #27272a;border-radius:12px;margin-bottom:22px;">
      <tr>
        <td style="padding:16px 20px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size:13px;">
            <tr>
              <td style="padding:6px 0;color:#71717a;width:115px;font-weight:600;text-transform:uppercase;font-size:11px;letter-spacing:0.06em;">Sender</td>
              <td style="padding:6px 0;color:#fafafa;font-weight:700;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#71717a;font-weight:600;text-transform:uppercase;font-size:11px;letter-spacing:0.06em;">Reply Email</td>
              <td style="padding:6px 0;"><a href="mailto:${safeEmail}" style="color:#fbbf24;text-decoration:none;font-weight:600;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#71717a;font-weight:600;text-transform:uppercase;font-size:11px;letter-spacing:0.06em;">Project Scope</td>
              <td style="padding:6px 0;color:#38bdf8;font-weight:600;">${safeSubject}</td>
            </tr>
            ${optionalRows}
            <tr>
              <td style="padding:6px 0;color:#71717a;font-weight:600;text-transform:uppercase;font-size:11px;letter-spacing:0.06em;">Reference ID</td>
              <td style="padding:6px 0;color:#a1a1aa;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;">${safeRef}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#71717a;font-weight:600;text-transform:uppercase;font-size:11px;letter-spacing:0.06em;">Timestamp</td>
              <td style="padding:6px 0;color:#a1a1aa;font-size:12px;">${safeDate}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    <!-- Message Body -->
    <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#a1a1aa;margin-bottom:8px;">
      Project Brief / Message
    </div>
    <div style="background-color:#09090b;border:1px solid #27272a;border-left:3px solid #f59e0b;border-radius:10px;padding:18px 20px;font-size:14px;line-height:1.7;color:#e4e4e7;">
      ${safeMessageHtml}
    </div>

    <!-- Primary CTA -->
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:26px;">
      <tr>
        <td align="center">
          <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: ${payload.subject} [${payload.referenceId}]`)}" style="display:inline-block;background-color:#f59e0b;color:#09090b;font-weight:800;font-size:13px;letter-spacing:0.04em;text-transform:uppercase;padding:13px 26px;border-radius:10px;text-decoration:none;">
            Reply to ${safeName} &rarr;
          </a>
        </td>
      </tr>
    </table>
  `;

  return {
    subject: `[New Inquiry] ${payload.subject} — ${payload.name}`,
    text: `NEW PORTFOLIO INQUIRY (${payload.referenceId})\n\nSender: ${payload.name}\nEmail: ${payload.email}\nProject Scope: ${payload.subject}\nReceived: ${payload.submittedAt}\n\nMessage:\n${payload.message}\n\n---\nReply directly to ${payload.email}`,
    html: wrapBrandedLayout({
      preheader: `New ${payload.subject} inquiry from ${payload.name} (${payload.email})`,
      badgeText: "New Lead",
      badgeColor: "#fbbf24",
      badgeBg: "rgba(245,158,11,0.12)",
      headline: safeSubject,
      subheadline: `Submitted via sunkanmiolowonishaye.dev by ${safeName}`,
      bodyHtml,
      footerNote:
        "You received this notification because someone submitted the contact form on your portfolio.",
    }),
  };
}

export function buildSenderConfirmationEmail(payload: InquiryEmailPayload) {
  const safeName = escapeHtml(payload.name);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessageHtml = formatMessageHtml(payload.message);
  const safeRef = escapeHtml(payload.referenceId);

  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#d4d4d8;">
      Hi <strong style="color:#ffffff;">${safeName}</strong>,
    </p>
    <p style="margin:0 0 22px;font-size:14px;line-height:1.7;color:#d4d4d8;">
      Thank you for reaching out. Your inquiry regarding <strong style="color:#fbbf24;">${safeSubject}</strong> has been logged under reference <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#fafafa;background-color:#1f1f24;padding:2px 6px;border-radius:4px;font-size:12px;">${safeRef}</span>. I personally review all engineering, CTO advisory, and branding briefs and will respond within <strong style="color:#ffffff;">24 hours</strong>.
    </p>

    <!-- What Happens Next -->
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#09090b;border:1px solid #27272a;border-radius:12px;margin-bottom:22px;">
      <tr>
        <td style="padding:18px 20px;">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#fbbf24;margin-bottom:12px;">
            What Happens Next
          </div>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size:13px;color:#d4d4d8;line-height:1.55;">
            <tr>
              <td valign="top" style="width:26px;padding-bottom:8px;color:#fbbf24;font-weight:800;font-family:ui-monospace,monospace;">01</td>
              <td style="padding-bottom:8px;"><strong style="color:#fafafa;">Scope &amp; Architecture Review</strong> &mdash; I review your technical requirements, timeline, and goals.</td>
            </tr>
            <tr>
              <td valign="top" style="width:26px;padding-bottom:8px;color:#fbbf24;font-weight:800;font-family:ui-monospace,monospace;">02</td>
              <td style="padding-bottom:8px;"><strong style="color:#fafafa;">Direct Response (&lt;24h)</strong> &mdash; You&apos;ll receive a tailored reply from <span style="color:#fbbf24;">info@sunkanmiolowonishaye.dev</span>.</td>
            </tr>
            <tr>
              <td valign="top" style="width:26px;color:#fbbf24;font-weight:800;font-family:ui-monospace,monospace;">03</td>
              <td><strong style="color:#fafafa;">Discovery Call or Proposal</strong> &mdash; We align on milestones via Upwork or SK PROJECTS.</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    <!-- Copy of Sent Message -->
    <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#a1a1aa;margin-bottom:8px;">
      Summary of Your Message
    </div>
    <div style="background-color:#09090b;border:1px solid #27272a;border-left:3px solid #06b6d4;border-radius:10px;padding:16px 18px;font-size:13px;line-height:1.65;color:#d4d4d8;margin-bottom:24px;">
      ${safeMessageHtml}
    </div>

    <!-- Direct Channels Strip -->
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#18181b;border:1px solid #27272a;border-radius:12px;">
      <tr>
        <td style="padding:16px 20px;">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#a1a1aa;margin-bottom:10px;">
            Need an Urgent Response?
          </div>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size:13px;">
            <tr>
              <td style="padding:4px 0;color:#a1a1aa;">Direct Call:</td>
              <td align="right" style="padding:4px 0;"><a href="tel:+2348031680058" style="color:#38bdf8;text-decoration:none;font-weight:600;font-family:ui-monospace,monospace;">+234 803 168 0058</a></td>
            </tr>
            <tr>
              <td style="padding:4px 0;color:#a1a1aa;">WhatsApp (Messages Only):</td>
              <td align="right" style="padding:4px 0;"><a href="https://wa.me/2348158896523" style="color:#34d399;text-decoration:none;font-weight:600;font-family:ui-monospace,monospace;">+234 815 889 6523</a></td>
            </tr>
            <tr>
              <td style="padding:4px 0;color:#a1a1aa;">Direct Email:</td>
              <td align="right" style="padding:4px 0;"><a href="mailto:info@sunkanmiolowonishaye.dev" style="color:#fbbf24;text-decoration:none;font-weight:600;">info@sunkanmiolowonishaye.dev</a></td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  `;

  return {
    subject: `Inquiry Received: ${payload.subject} [${payload.referenceId}]`,
    text: `Hi ${payload.name},\n\nThank you for reaching out via sunkanmiolowonishaye.dev. Your inquiry regarding "${payload.subject}" has been received (Ref: ${payload.referenceId}).\n\nI review all inquiries personally and will reply within 24 hours from info@sunkanmiolowonishaye.dev.\n\nCopy of your message:\n${payload.message}\n\nUrgent contact:\n- Direct Call: +234 803 168 0058\n- WhatsApp: +234 815 889 6523\n- Email: info@sunkanmiolowonishaye.dev\n\nBest regards,\nSunkanmi Olowonishaye\nConstruction Software Engineer & CTO\nhttps://www.sunkanmiolowonishaye.dev`,
    html: wrapBrandedLayout({
      preheader: `Thanks ${payload.name} — we received your inquiry (${payload.referenceId}) and will respond within 24 hours.`,
      badgeText: "Confirmed",
      badgeColor: "#34d399",
      badgeBg: "rgba(16,185,129,0.12)",
      headline: "We Received Your Inquiry",
      subheadline: `Reference ${safeRef} &bull; Expected reply within 24 hours`,
      bodyHtml,
      footerNote:
        "You received this automated confirmation because you submitted an inquiry on sunkanmiolowonishaye.dev. Simply reply to this email to add more details.",
    }),
  };
}
