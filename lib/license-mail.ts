import nodemailer from "nodemailer";

function env(name: string): string {
  return process.env[name] || "";
}

/** Delivery email for a paid license. Falls back to a local log when SMTP is not
 *  configured, so an order is never lost — same pattern as the contact form. */
export async function sendLicenseEmail(
  to: string,
  code: string,
  orderId: string,
): Promise<{ delivered: boolean }> {
  if (!env("SMTP_HOST")) {
    const fs = await import("node:fs/promises");
    const path = await import("node:path");
    const dir = path.join(process.cwd(), "data");
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(
      `${dir}/license-outbox.jsonl`,
      JSON.stringify({ at: new Date().toISOString(), orderId, to, code }) + "\n",
    );
    return { delivered: false };
  }

  const transport = nodemailer.createTransport({
    host: env("SMTP_HOST"),
    port: Number(env("SMTP_PORT") || 587),
    secure: env("SMTP_SECURE") === "true",
    auth: env("SMTP_USER") ? { user: env("SMTP_USER"), pass: env("SMTP_PASS") } : undefined,
  });

  const text = [
    `Your DTGrip license key: ${code}`,
    "",
    `Order: ${orderId}`,
    "",
    "How to activate:",
    "1. Install DTGrip and open it.",
    "2. Paste the key above in the registration window and click Activate.",
    "3. The key is bound to this machine. It re-checks online every few days;",
    "   you can work offline for up to 7 days.",
    "",
    "Moving to a new computer or a reinstall needs a reset — reply to this email.",
  ].join("\n");

  await transport.sendMail({
    from: env("SMTP_FROM") || env("CONTACT_EMAIL") || "designzonegear@gmail.com",
    to,
    subject: `DTGrip license key — ${code}`,
    text,
  });
  return { delivered: true };
}
