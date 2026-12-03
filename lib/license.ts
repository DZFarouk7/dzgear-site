import path from "path";
import fs from "fs";

// The license server is a separate service (FastAPI + SQLite + Ed25519 keys).
// dzgear.com never holds the private key — it only calls the admin API with the
// bearer token, so code issuance and signing stay on the server side.
function envFile() {
  const p = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(p)) return {};
  const out: Record<string, string> = {};
  for (const line of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
    if (!line || line.startsWith("#")) continue;
    const i = line.indexOf("=");
    if (i > 0) out[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return out;
}

const LOCAL = envFile();
function env(name: string): string {
  return process.env[name] || LOCAL[name] || "";
}

export function licenseConfig() {
  return {
    baseUrl: (env("LICENSE_SERVER_URL") || "http://127.0.0.1:8906").replace(/\/+$/, ""),
    token: env("LICENSE_ADMIN_TOKEN"),
  };
}

/** One code per paid order. Idempotent: replaying the same order_ref returns the
 *  same code, so a double capture or a retry cannot hand out two licenses. */
export async function issueLicense(
  orderRef: string,
  email: string,
  prefix = env("LICENSE_CODE_PREFIX") || "DZGR",
): Promise<{ code: string; existing: boolean }> {
  const c = licenseConfig();
  if (!c.token) throw new Error("LICENSE_ADMIN_TOKEN is not set");

  const res = await fetch(`${c.baseUrl}/admin/orders`, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ order_ref: orderRef, email, prefix }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `license server responded ${res.status}`);
  if (!data.ok || !data.code) throw new Error("license server did not return a code");
  return { code: data.code, existing: !!data.existing };
}

export async function markLicenseSent(orderRef: string): Promise<void> {
  const c = licenseConfig();
  if (!c.token) return;
  await fetch(`${c.baseUrl}/admin/orders/${encodeURIComponent(orderRef)}/sent`, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.token}`, "Content-Type": "application/json" },
  });
}

export async function revokeLicense(code: string): Promise<boolean> {
  const c = licenseConfig();
  if (!c.token) return false;
  const res = await fetch(`${c.baseUrl}/admin/licenses/${encodeURIComponent(code)}/revoke`, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.token}`, "Content-Type": "application/json" },
  });
  const data = await res.json().catch(() => ({}));
  return !!data.ok;
}
