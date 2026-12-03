// Purchase -> code -> delivery, against the live license server.
// Run: node scripts/test-order-flow.mjs   (needs LICENSE_SERVER_URL + LICENSE_ADMIN_TOKEN in .env.local)
import { issueLicense, markLicenseSent, licenseConfig } from "../lib/license.ts";
import { sendLicenseEmail } from "../lib/license-mail.ts";

const REF = "TESTORDER-1";
const EMAIL = "buyer@example.com";
const url = process.env.LICENSE_SERVER_URL || licenseConfig().baseUrl;

(async () => {
  console.log("server:", url);

  const first = await issueLicense(REF, EMAIL);
  console.log("order -> code:", first.code, first.existing ? "(existing)" : "(new)");

  const replay = await issueLicense(REF, EMAIL);
  console.log("same order replayed ->", replay.code,
    replay.code === first.code ? "IDEMPOTENT ok" : "DUPLICATE ISSUED FAIL");

  const mail = await sendLicenseEmail(EMAIL, first.code, REF);
  console.log("delivery:", mail.delivered ? "sent" : "logged to data/license-outbox.jsonl");
  await markLicenseSent(REF);

  try { await issueLicense("", EMAIL); } catch (e) { console.log("empty ref ->", e.message); }
  try { await issueLicense("TESTORDER-2", "not-an-email"); } catch (e) { console.log("bad email ->", e.message); }
})();
