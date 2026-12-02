"use client";

import { useState } from "react";

const AMOUNT = "150.00";

export function PayPalButton() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function pay() {
    setError("");
    if (!email.trim()) { setError("Add the email the license will be sent to."); return; }
    setBusy(true);
    try {
      const res = await fetch("/api/paypal/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.approveUrl) throw new Error(data.error || "Could not start the PayPal payment");
      window.location.href = data.approveUrl;
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  return (
    <div className="mt-4">
      <label className="block text-sm text-muted-foreground" htmlFor="paypal-email">Email for the license</label>
      <input
        id="paypal-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@shop.com"
        className="mt-2 w-full max-w-sm rounded-md border border-border bg-background px-3 py-2 text-sm"
      />
      <button
        type="button"
        onClick={pay}
        disabled={busy}
        className="mt-3 rounded-md bg-[#0b7cbb] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
      >
        {busy ? "Opening PayPal..." : `Pay with PayPal — $${AMOUNT.replace(".00", "")} USD`}
      </button>
      {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
      <p className="mt-2 text-xs text-muted-foreground">
        PayPal handles the card details. DZGear does not store card data — the order is logged with your email
        so we can send the license and the download link.
      </p>
    </div>
  );
}
