import { NextResponse } from "next/server";
import { getAccessToken, paypalConfig, logOrder } from "@/lib/paypal";
import { issueLicense, markLicenseSent } from "@/lib/license";
import { sendLicenseEmail } from "@/lib/license-mail";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const orderId = typeof body.orderId === "string" ? body.orderId.trim() : "";
  if (!orderId) return NextResponse.json({ error: "Missing order id" }, { status: 400 });

  try {
    const token = await getAccessToken();
    const c = paypalConfig();
    const res = await fetch(`${c.baseUrl}/v2/checkout/orders/${orderId}/capture`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    const data = await res.json();
    if (!res.ok) return NextResponse.json({ error: data.message || data.name || "Capture failed" }, { status: 500 });

    const payment = data.purchase_units?.[0]?.payments?.[0];
    const payer = payment?.payer?.email_address || data.custom_id || "";
    logOrder({
      type: "captured",
      orderId,
      status: data.status,
      amount: payment?.amount?.value,
      currency: payment?.amount?.currency_code,
      payer,
    });

    // Capture confirmed -> hand out the license. Idempotent on orderId, and the
    // whole step is isolated so a license-server outage never loses the payment.
    let licenseCode = "";
    let delivered = false;
    try {
      if (payer) {
        const issued = await issueLicense(orderId, payer);
        licenseCode = issued.code;
        delivered = (await sendLicenseEmail(payer, licenseCode, orderId)).delivered;
        if (delivered) await markLicenseSent(orderId);
        logOrder({ type: "license_issued", orderId, code: licenseCode, email: payer,
                   existing: issued.existing, delivered });
      } else {
        logOrder({ type: "license_skipped", orderId, reason: "no payer email on order" });
      }
    } catch (err) {
      logOrder({ type: "license_failed", orderId, error: (err as Error).message });
    }

    return NextResponse.json({
      orderId,
      status: data.status,
      payer,
      amount: payment?.amount,
      licenseCode,
      delivered,
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
