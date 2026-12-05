"use server";

import { createTransport } from "nodemailer";

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  country?: string;
  city?: string;
  subject?: string;
  message: string;
  // CTA-specific
  company?: string;
  projectType?: string;
  floors?: string;
  units?: string;
}

export interface ActionResult {
  success: boolean;
  error?: string;
}

/**
 * Handles both the /contact form and the /cta quote form.
 * Sends transactional email through the configured SMTP provider
 * (Hostinger SMTP in the current setup) using Nodemailer.
 */
export async function submitContact(payload: ContactPayload): Promise<ActionResult> {
  const smtpHost = process.env.SMTP_HOST || "smtp.hostinger.com";
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpUser = process.env.SMTP_USER || "info@fujifenix.com";
  const smtpPass = process.env.SMTP_PASS;
  const from = process.env.CONTACT_FROM_EMAIL || smtpUser;
  const to = process.env.CONTACT_TO_EMAIL || smtpUser;
  const smtpSecure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : smtpPort === 465;

  if (!smtpPass) {
    return { success: false, error: "Email service is not configured." };
  }

  const transporter = createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const subject = payload.subject
    ? `Fuji Fenix Elevator Contact: ${payload.subject}`
    : "Fuji Fenix Elevator Contact";

  const lines: string[] = [
    "New Fuji Fenix Elevator contact form submission.",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone || "-"}`,
    `Country: ${payload.country || "-"}`,
    `City: ${payload.city || "-"}`,
    `Subject: ${payload.subject || "-"}`,
  ];

  if (payload.projectType) lines.push(`Project type: ${payload.projectType}`);
  if (payload.floors) lines.push(`Floors: ${payload.floors}`);
  if (payload.units) lines.push(`Units: ${payload.units}`);

  lines.push("", "Message:", payload.message);

  const text = lines.join("\n");

  const safeName = payload.name.replace(/[\r\n"]+/g, " ").trim() || "Website Visitor";
  const safeEmail = payload.email.replace(/[\r\n]+/g, "").trim();
  const safeSubject = subject.replace(/[\r\n]+/g, " ").trim();

  try {
    await transporter.sendMail({
      from: `"${safeName} (${safeEmail})" <${from}>`,
      to,
      replyTo: `"${safeName}" <${safeEmail}>`,
      subject: safeSubject,
      text,
    });

    return { success: true };
  } catch (err) {
    console.error("[contact] Nodemailer submission error:", err);
    return { success: false, error: "Network error. Please try again or contact us directly." };
  }
}
