"use client";

import { useState } from "react";
import { requestStockAlert } from "@/lib/actions/stock-alerts";
import { Button } from "@/components/ui/Button";

export function StockAlertForm({ productId }: { productId: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const result = await requestStockAlert(productId, email);
    if (result.success) {
      setStatus("done");
    } else {
      setStatus("error");
      setError(result.error ?? "Something went wrong.");
    }
  };

  if (status === "done") {
    return (
      <p className="rounded-lg bg-success/10 p-3 text-sm text-success">
        We&apos;ll email you as soon as this is back in stock.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className="h-10 flex-1 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary"
      />
      <Button type="submit" size="sm" disabled={status === "loading"}>
        {status === "loading" ? "Submitting…" : "Notify Me"}
      </Button>
      {status === "error" && <p className="text-xs text-danger">{error}</p>}
    </form>
  );
}
