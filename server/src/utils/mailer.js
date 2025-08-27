const smtpHost = process.env.SMTP_HOST;
const smtpPort = Number(process.env.SMTP_PORT || 587);
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const fromEmail = process.env.FROM_EMAIL || "no-reply@municipality.local";

let transporter = null;
let warnedOnce = false;

async function getTransporter() {
  if (transporter) return transporter;
  if (!smtpHost || !smtpUser || !smtpPass) {
    if (!warnedOnce) {
      console.warn("Mailer not configured: missing SMTP env vars");
      warnedOnce = true;
    }
    return null;
  }
  try {
    const mod = await import("nodemailer");
    const nodemailer = mod.default || mod;
    transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });
    return transporter;
  } catch (err) {
    if (!warnedOnce) {
      console.warn("Mailer unavailable: nodemailer not installed", err?.message);
      warnedOnce = true;
    }
    return null;
  }
}

export async function sendEmail(to, subject, html) {
  try {
    const tx = await getTransporter();
    if (!tx) return { ok: false, error: "Mailer not configured" };
    await tx.sendMail({ from: fromEmail, to, subject, html });
    return { ok: true };
  } catch (err) {
    console.error("Failed to send email:", err);
    return { ok: false, error: err.message };
  }
}

export function buildDecisionEmail({ title, status, details }) {
  const statusColor = status === "accepted" || status === "paid" ? "#27ae60" : "#e74c3c";
  return `
  <div style="font-family:Poppins,Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;border:1px solid #eee;border-radius:12px;overflow:hidden">
    <div style="background:linear-gradient(90deg,#1a5276,#2874a6);color:#fff;padding:16px 20px">
      <h2 style="margin:0">Municipality Portal</h2>
    </div>
    <div style="padding:20px">
      <h3 style="margin:0 0 8px 0">${title}</h3>
      <p style="margin:0 0 12px 0">Your request has been <span style="color:${statusColor};font-weight:700">${status}</span>.</p>
      ${details ? `<div style="background:#f7f9fc;border:1px solid #e6eef8;padding:12px;border-radius:8px">${details}</div>` : ""}
      <p style="margin-top:16px">Thank you for using the Municipality Portal.</p>
    </div>
    <div style="background:#f4f7fa;color:#555;padding:12px 20px;text-align:center;font-size:12px">This is an automated email. Do not reply.</div>
  </div>`;
}
