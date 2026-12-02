import { NextResponse } from "next/server";
import { getAccessToken, paypalConfig, PRICE, logOrder } from "@/lib/paypal";
import { BASE } from "@/components/seo";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const email = typeof body.email === "string" ? body.email.trim() : "";

  try {
    const token = await getAccessToken();
    const c = paypalConfig();
    const res = await fetch(`${c.baseUrl}/v2/checkout/orders`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [{
          reference_id: "dtgrip-license",
          description: PRICE.label,
          custom_id: email || "dzgear-license",
          amount: { currency_code: PRICE.currency, value: PRICE.value },
        }],
        payment_source: { paypal: { return_url: `${BASE}/payment/success`, cancel_url: `${BASE}/pricing` } },
      }),
    });
    const data = await res.json();
    if (!res.ok) return NextResponse.json({ error: data.message || data.name || "Create order failed" }, { status: 500 });

    const links = data.links || [];
    const approve = links.find((l: { rel: string }) => l.rel === "approve") ||
      links.find((l: { rel: string }) => l.rel === "payer-action");
    logOrder({ type: "created", orderId: data.id, email, amount: PRICE.value, currency: PRICE.currency });
    return NextResponse.json({ orderId: data.id, approveUrl: approve ? approve.href : null });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
