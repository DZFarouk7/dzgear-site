import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  if (!data) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  const { name, email, printer, subject, message } = data;
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email and message are required" }, { status: 400 });
  }
  if (typeof email === "string" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  const to = process.env.CONTACT_EMAIL || "designzonegear@gmail.com";

  if (!process.env.SMTP_HOST) {
    // No SMTP configured: record the submission so nothing is lost, and still
    // confirm to the visitor. Flip on the SMTP env vars and this becomes real email.
    const dir = process.cwd() + "/data";
    await mkdir(dir, { recursive: true });
    await appendFile(
      `${dir}/contact-inbox.jsonl`,
      JSON.stringify({ at: new Date().toISOString(), name, email, printer, subject, message }) + "\n",
    );
    return NextResponse.json({ ok: true, delivered: false });
  }

  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      : undefined,
  });

  try {
    await transport.sendMail({
      from: process.env.SMTP_FROM || to,
      to,
      replyTo: email,
      subject: `dzgear contact: ${subject || "(no subject)"}`,
      text: `From: ${name} <${email}>\nPrinter: ${printer || "(not given)"}\n\n${message}`,
    });
    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[contact mail failed]", err);
    return NextResponse.json({ error: "Message recorded but email failed — please email designzonegear@gmail.com directly" }, { status: 500 });
  }
}
