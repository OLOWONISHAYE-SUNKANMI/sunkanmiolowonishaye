import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  buildAdminInquiryEmail,
  buildSenderConfirmationEmail,
} from "@/lib/emailTemplates";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanEnvValue(val?: string): string {
  return (val || "").trim().replace(/^["']+|["']+$/g, "").trim();
}

function generateReferenceId(): string {
  const randomPart = Math.random().toString(36).substring(2, 7).toUpperCase();
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  return `SO-${datePart}-${randomPart}`;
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

    const payload = {
      name,
      email,
      subject,
      message,
      submittedAt: new Date().toUTCString(),
      referenceId: generateReferenceId(),
    };

    const adminTemplate = buildAdminInquiryEmail(payload);
    const senderTemplate = buildSenderConfirmationEmail(payload);

    // 1. Send branded receiving notification to info@sunkanmiolowonishaye.dev
    const adminEmailResult = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      replyTo: email,
      subject: adminTemplate.subject,
      text: adminTemplate.text,
      html: adminTemplate.html,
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

    // 2. Send branded auto-reply confirmation to the sender
    const confirmationResult = await resend.emails.send({
      from: fromAddress,
      to: [email],
      replyTo: toAddress,
      subject: senderTemplate.subject,
      text: senderTemplate.text,
      html: senderTemplate.html,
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
        referenceId: payload.referenceId,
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
