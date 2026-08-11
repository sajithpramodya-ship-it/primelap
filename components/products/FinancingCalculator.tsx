"use client";

import { useState } from "react";
import { formatLKR } from "@/lib/utils/format";

const TERMS = [3, 6, 12] as const;

export function FinancingCalculator({ price }: { price: number }) {
  const [term, setTerm] = useState<(typeof TERMS)[number]>(6);
  const monthly = Math.ceil(price / term);

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <p className="text-xs font-medium text-muted-foreground">Estimated installment</p>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-xl font-bold">{formatLKR(monthly)}</span>
        <span className="text-sm text-muted-foreground">/ month for {term} months</span>
      </div>
      <div className="mt-3 flex gap-2">
        {TERMS.map((t) => (
          <button
            key={t}
            onClick={() => setTerm(t)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              term === t
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            {t} months
          </button>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-muted-foreground">
        Estimate only, for planning purposes — assumes equal monthly payments with no interest.
        Actual financing terms depend on your chosen payment provider and are not guaranteed.
      </p>
    </div>
  );
}
