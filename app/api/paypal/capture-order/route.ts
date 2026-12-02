import { NextResponse } from "next/server";
import { getAccessToken, paypalConfig, logOrder } from "@/lib/paypal";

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
    logOrder({
      type: "captured",
      orderId,
      status: data.status,
      amount: payment?.amount?.value,
      currency: payment?.amount?.currency_code,
      payer: payment?.payer?.email_address || data.custom_id,
    });
    return NextResponse.json({
      orderId,
      status: data.status,
      payer: payment?.payer?.email_address || data.custom_id,
      amount: payment?.amount,
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
