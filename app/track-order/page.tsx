"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatLKR, orderStatusLabel } from "@/lib/utils/format";

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [contact, setContact] = useState("");
  const [order, setOrder] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setOrder(null);

    const res = await fetch("/api/orders/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderNumber: orderNumber.trim(), contact: contact.trim() }),
    });
    const json = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(json.error ?? "No matching order found. Check your order number and email/phone.");
      return;
    }
    setOrder(json.order);
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-16 md:px-6">
      <h1 className="text-3xl font-bold">Track Your Order</h1>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input
          required
          placeholder="Order Number (e.g. PL-2026-000001)"
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          className="h-11 w-full rounded-lg border border-border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-primary"
        />
        <input
          required
          placeholder="Email or Phone used at checkout"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          className="h-11 w-full rounded-lg border border-border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-primary"
        />
        {error && <p className="text-sm text-danger">{error}</p>}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Searching…" : "Track Order"}
        </Button>
      </form>

      {order && (
        <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
          <div className="flex justify-between text-sm">
            <span className="font-semibold">{order.order_number}</span>
            <span className="text-primary">{orderStatusLabel(order.status)}</span>
          </div>
          <div className="mt-4 space-y-2 text-sm">
            {order.items.map((item: any, i: number) => (
              <div key={i} className="flex justify-between text-muted-foreground">
                <span>{item.product_name} × {item.quantity}</span>
                <span>{formatLKR(item.line_total)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t border-border pt-4 font-semibold">
            <span>Total</span>
            <span>{formatLKR(order.grand_total)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
