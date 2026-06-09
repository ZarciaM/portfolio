import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

// ─── Rate limiting simple en mémoire ──────────────────────────────────────────
// (suffit pour un portfolio — pas besoin de Redis)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000; // 1 heure
  const maxRequests = 5;

  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (entry.count >= maxRequests) return true;

  entry.count++;
  return false;
}

// ─── Validation avec Zod ──────────────────────────────────────────────────────

const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name too short")
    .max(100, "Name too long")
    .regex(/^[a-zA-ZÀ-ÿ\s'-]+$/, "Invalid characters in name"),

  email: z
    .string()
    .email("Invalid email address")
    .max(254, "Email too long"),

subject: z.enum(
  ["Project Inquiry", "Freelance Work", "Collaboration", "Job Opportunity", "Other"],
  { error: "Invalid subject" }
),

  message: z
    .string()
    .min(3, "Message too short")
    .max(2000, "Message too long"),
});

// ─── Sanitize HTML pour éviter l'injection dans les emails ────────────────────

function sanitize(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

// ─── Transporter (créé une seule fois) ───────────────────────────────────────

function createTransporter() {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("Missing email environment variables");
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

// ─── Templates HTML ───────────────────────────────────────────────────────────

function ownerEmailHtml(
  name: string,
  email: string,
  subject: string,
  message: string
): string {
  return `
    <!DOCTYPE html>
    <html>
      <body style="font-family: sans-serif; max-width: 600px; margin: auto; color: #1a1a1a;">
        <div style="background: #2c1810; padding: 24px; border-radius: 8px 8px 0 0;">
          <h2 style="color: #f5e6d3; margin: 0;">New Contact — Portfolio</h2>
        </div>
        <div style="padding: 24px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: 600; width: 100px; color: #6b7280;">Name</td>
              <td style="padding: 8px 0;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: 600; color: #6b7280;">Email</td>
              <td style="padding: 8px 0;">
                <a href="mailto:${email}" style="color: #a67b5b;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: 600; color: #6b7280;">Subject</td>
              <td style="padding: 8px 0;">${subject}</td>
            </tr>
          </table>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
          <p style="font-weight: 600; color: #6b7280; margin-bottom: 8px;">Message</p>
          <p style="line-height: 1.7; white-space: pre-wrap;">${message}</p>
        </div>
      </body>
    </html>
  `;
}

function userConfirmationHtml(name: string, subject: string, message: string): string {
  return `
    <!DOCTYPE html>
    <html>
      <body style="font-family: sans-serif; max-width: 600px; margin: auto; color: #1a1a1a;">
        <div style="background: #2c1810; padding: 24px; border-radius: 8px 8px 0 0;">
          <h2 style="color: #f5e6d3; margin: 0;">Message received ✓</h2>
        </div>
        <div style="padding: 24px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
          <p>Hi <strong>${name}</strong>,</p>
          <p>Thank you for reaching out. I've received your message and will get back to you within 24 hours.</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
          <p style="font-weight: 600; color: #6b7280; margin-bottom: 4px;">Your message</p>
          <p style="color: #6b7280; font-size: 0.9rem;"><strong>Subject:</strong> ${subject}</p>
          <p style="line-height: 1.7; color: #6b7280; font-size: 0.9rem; white-space: pre-wrap;">${message}</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
          <p style="margin: 0;">Best regards,<br /><strong>Zarcia Maevason</strong></p>
        </div>
      </body>
    </html>
  `;
}

// ─── Handler ──────────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  // 1. Rate limiting
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { message: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  // 2. Parse body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request body." },
      { status: 400 }
    );
  }

  // 3. Validation
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      { message: "Validation failed.", errors },
      { status: 422 }
    );
  }

  // 4. Sanitize
  const name = sanitize(parsed.data.name);
  const email = sanitize(parsed.data.email);
  const subject = sanitize(parsed.data.subject);
  const message = sanitize(parsed.data.message);

  // 5. Envoi
  try {
    const transporter = createTransporter();

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO ?? process.env.EMAIL_USER,
      replyTo: email,
      subject: `[Portfolio] ${subject} — ${name}`,
      html: ownerEmailHtml(name, email, subject, message),
    });

    await transporter.sendMail({
      from: `"Zarcia Maevason" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "I received your message ✓",
      html: userConfirmationHtml(name, subject, message),
    });

    return NextResponse.json(
      { message: "Message sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    // Log serveur uniquement — ne pas exposer les détails au client
    console.error("[contact/route] Send error:", error);
    return NextResponse.json(
      { message: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}