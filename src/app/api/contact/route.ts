import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("[/api/contact] Missing RESEND_API_KEY environment variable.");
      return NextResponse.json(
        { error: "Email service is not configured. Please try again later." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject =
      typeof body.subject === "string" && body.subject.trim()
        ? body.subject.trim()
        : "General Project Inquiry";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const honeypot = typeof body.website === "string" ? body.website.trim() : "";

    // Silently accept honeypot bot submissions without sending email
    if (honeypot) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // Validate required fields
    if (!name || name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: "Please enter a valid name (2–120 characters)." },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email) || email.length > 200) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 10 || message.length > 5000) {
      return NextResponse.json(
        { error: "Please enter a message between 10 and 5,000 characters." },
        { status: 400 }
      );
    }

    const resend = new Resend(apiKey);
    const cleanEnvValue = (val?: string) =>
      (val || "").trim().replace(/^["']+|["']+$/g, "").trim();

    const rawFrom = cleanEnvValue(process.env.CONTACT_FROM_EMAIL);
    const rawTo = cleanEnvValue(process.env.CONTACT_TO_EMAIL);

    const isValidFrom =
      EMAIL_REGEX.test(rawFrom) || /^[^<>]+<[^\s@]+@[^\s@]+\.[^\s@]+>$/.test(rawFrom);

    const fromAddress = isValidFrom
      ? rawFrom
      : "Sunkanmi Olowonishaye <info@sunkanmiolowonishaye.dev>";
    const toAddress = EMAIL_REGEX.test(rawTo)
      ? rawTo
      : "info@sunkanmiolowonishaye.dev";

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessageHtml = escapeHtml(message).replace(/\n/g, "<br />");
    const submittedAt = new Date().toUTCString();

    // 1. Send receiving notification email to info@sunkanmiolowonishaye.dev
    const adminEmailResult = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      replyTo: email,
      subject: `[New Inquiry] ${subject} — ${name}`,
      text: `New Portfolio Inquiry\n\nFrom: ${name} (${email})\nSubject: ${subject}\nDate: ${submittedAt}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #09090b; color: #f4f4f5; padding: 32px 20px;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #18181b; border: 1px solid #27272a; border-radius: 14px; overflow: hidden;">
            <div style="background-color: #09090b; padding: 24px 28px; border-bottom: 1px solid #27272a;">
              <span style="display: inline-block; background-color: #f59e0b; color: #09090b; font-weight: 800; font-size: 12px; letter-spacing: 0.08em; padding: 4px 10px; border-radius: 6px; text-transform: uppercase;">
                New Portfolio Inquiry
              </span>
              <h1 style="margin: 12px 0 0; font-size: 20px; color: #fafafa;">
                ${safeSubject}
              </h1>
            </div>
            <div style="padding: 28px;">
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa; width: 100px;">Sender</td>
                  <td style="padding: 6px 0; color: #fafafa; font-weight: 600;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa;">Email</td>
                  <td style="padding: 6px 0;"><a href="mailto:${safeEmail}" style="color: #fbbf24; text-decoration: none;">${safeEmail}</a></td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa;">Received</td>
                  <td style="padding: 6px 0; color: #d4d4d8;">${submittedAt}</td>
                </tr>
              </table>

              <div style="background-color: #09090b; border: 1px solid #27272a; border-radius: 10px; padding: 18px; font-size: 14px; line-height: 1.65; color: #e4e4e7;">
                ${safeMessageHtml}
              </div>

              <div style="margin-top: 24px; text-align: center;">
                <a href="mailto:${safeEmail}?subject=Re:%20${encodeURIComponent(subject)}" style="display: inline-block; background-color: #f59e0b; color: #09090b; font-weight: 700; font-size: 13px; padding: 10px 22px; border-radius: 8px; text-decoration: none;">
                  Reply Directly to ${safeName}
                </a>
              </div>
            </div>
          </div>
        </div>
      `,
    });

    if (adminEmailResult.error) {
      console.error("[/api/contact] Resend admin email error:", adminEmailResult.error);
      return NextResponse.json(
        {
          error:
            adminEmailResult.error.message ||
            "Failed to deliver inquiry. Please try emailing info@sunkanmiolowonishaye.dev directly.",
        },
        { status: 502 }
      );
    }

    // 2. Send confirmation auto-reply email to the sender
    const confirmationResult = await resend.emails.send({
      from: fromAddress,
      to: [email],
      replyTo: toAddress,
      subject: `Inquiry Received: ${subject} — Sunkanmi Olowonishaye`,
      text: `Hi ${name},\n\nThank you for reaching out via sunkanmiolowonishaye.dev. Your inquiry regarding "${subject}" has been received.\n\nI review all project and CTO advisory messages directly and will respond within 24 hours.\n\nFor urgent discussions:\n- Direct Call: +234 803 168 0058\n- WhatsApp: +234 815 889 6523\n- Email: info@sunkanmiolowonishaye.dev\n\nBest regards,\nSunkanmi Olowonishaye\nConstruction Software Engineer & CTO`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #09090b; color: #f4f4f5; padding: 32px 20px;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #18181b; border: 1px solid #27272a; border-radius: 14px; overflow: hidden;">
            <div style="background-color: #09090b; padding: 24px 28px; border-bottom: 1px solid #27272a;">
              <div style="display: inline-block; background-color: #f4f4f5; color: #09090b; font-weight: 800; font-size: 14px; padding: 6px 10px; border-radius: 8px; letter-spacing: 0.08em;">
                SO
              </div>
              <h1 style="margin: 14px 0 4px; font-size: 20px; color: #fafafa;">
                Thank you for reaching out, ${safeName}
              </h1>
              <p style="margin: 0; font-size: 13px; color: #a1a1aa;">
                Your inquiry has been received by Sunkanmi Olowonishaye
              </p>
            </div>
            <div style="padding: 28px; font-size: 14px; line-height: 1.65; color: #d4d4d8;">
              <p style="margin-top: 0;">
                I have received your message regarding <strong style="color: #fafafa;">${safeSubject}</strong> and will get back to you within <strong style="color: #fbbf24;">24 hours</strong>.
              </p>

              <div style="margin: 20px 0; background-color: #09090b; border: 1px solid #27272a; border-radius: 10px; padding: 16px;">
                <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #71717a; margin-bottom: 8px;">
                  Copy of Your Message
                </div>
                <div style="font-size: 13px; color: #e4e4e7;">
                  ${safeMessageHtml}
                </div>
              </div>

              <p style="font-size: 13px; color: #a1a1aa; margin-bottom: 6px;">
                Need an immediate response? Reach me directly:
              </p>
              <ul style="margin: 0; padding-left: 18px; font-size: 13px; color: #d4d4d8;">
                <li>Email: <a href="mailto:info@sunkanmiolowonishaye.dev" style="color: #fbbf24; text-decoration: none;">info@sunkanmiolowonishaye.dev</a></li>
                <li>Direct Call: +234 803 168 0058</li>
                <li>WhatsApp: +234 815 889 6523</li>
              </ul>

              <div style="margin-top: 24px; padding-top: 18px; border-top: 1px solid #27272a; font-size: 12px; color: #71717a;">
                Sunkanmi Olowonishaye • Construction Software Engineer &amp; CTO<br />
                <a href="https://www.sunkanmiolowonishaye.dev" style="color: #a1a1aa; text-decoration: none;">www.sunkanmiolowonishaye.dev</a>
              </div>
            </div>
          </div>
        </div>
      `,
    });

    if (confirmationResult.error) {
      console.warn(
        "[/api/contact] Admin notification sent, but sender confirmation failed:",
        confirmationResult.error
      );
    }

    return NextResponse.json(
      {
        success: true,
        id: adminEmailResult.data?.id,
        confirmationSent: !confirmationResult.error,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[/api/contact] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again shortly." },
      { status: 500 }
    );
  }
}
