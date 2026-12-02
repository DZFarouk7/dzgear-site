import fs from "fs";
import path from "path";

export const PRICE = { currency: "USD", value: "150.00", label: "DTGrip license — $150" };

export function paypalConfig() {
  const environment = process.env.PAYPAL_ENVIRONMENT || "sandbox";
  return {
    clientId: process.env.PAYPAL_CLIENT_ID || "",
    clientSecret: process.env.PAYPAL_CLIENT_SECRET || "",
    environment,
    baseUrl: process.env.PAYPAL_BASE_URL ||
      (environment === "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com"),
  };
}

export async function getAccessToken(): Promise<string> {
  const c = paypalConfig();
  if (!c.clientId || !c.clientSecret) throw new Error("PayPal credentials are not set");
  const res = await fetch(`${c.baseUrl}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${c.clientId}:${c.clientSecret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`PayPal token failed: ${data.error || data.name || res.status}`);
  return data.access_token as string;
}

const LOG_DIR = path.join(process.cwd(), "data");

export function logOrder(record: Record<string, unknown>) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
  fs.appendFileSync(
    path.join(LOG_DIR, "paypal-orders.jsonl"),
    JSON.stringify({ at: new Date().toISOString(), ...record }) + "\n",
    "utf8",
  );
}
