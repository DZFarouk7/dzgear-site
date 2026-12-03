"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Amount = { value?: string; currency_code?: string };
type Result = { orderId: string; status: string; payer?: string; amount?: Amount;
               licenseCode?: string; delivered?: boolean };

export function PaymentResult({ searchParams }: { searchParams: Promise<{ token?: string; PayerID?: string }> }) {
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      const sp = await searchParams;
      if (!sp.token) { setError("No PayPal order id in the return link."); return; }
      const res = await fetch("/api/paypal/capture-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: sp.token, payerId: sp.PayerID }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Capture failed");
      else setResult(data);
    })();
  }, [searchParams]);

  return (
    <div className="card mt-5">
      {error && <p className="card-body">Payment was not completed: {error}</p>}
      {result && (
        <>
          <p className="card-title">Payment captured &mdash; {result.status}</p>
          <p className="card-body">Order ID: {result.orderId}</p>
          <p className="card-body">Amount: {result.amount?.value} {result.amount?.currency_code}</p>
          <p className="card-body">License goes to: {result.payer || "the email on the order"}</p>
          {result.licenseCode && (
            <>
              <p className="card-title mt-3">Your license key</p>
              <p className="card-body" style={{ fontFamily: "monospace", fontSize: "1.1rem" }}>
                {result.licenseCode}
              </p>
              <p className="card-body text-sm">
                {result.delivered
                  ? "Emailed to you as well. Paste it in the DTGrip registration window and click Activate — it binds to this machine."
                  : "Recorded for your order. Paste it in the DTGrip registration window and click Activate — it binds to this machine."}
              </p>
            </>
          )}
        </>
      )}
      <p className="mt-3 text-sm">
        <Link href="/contact" className="text-primary">Contact us</Link> about this order &mdash; we send the license
        key and the download link after it clears.
      </p>
    </div>
  );
}
