"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { checkoutSchema, type CheckoutInput } from "@/lib/validation/checkout";
import { Button } from "@/components/ui/Button";

const PAYMENT_METHODS = [
  { id: "cod", label: "Cash on Delivery", available: true },
  { id: "card", label: "Card Payment", available: false },
  { id: "koko", label: "KOKO", available: false },
  { id: "mintpay", label: "Mintpay / YMint Pay", available: false },
] as const;

export default function CheckoutPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { paymentMethod: "cod" },
  });

  const onSubmit = async (data: CheckoutInput) => {
    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error ?? "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }
      router.push(json.redirectUrl);
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 md:px-6">
      <h1 className="text-2xl font-bold">Checkout</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-8">
        <section>
          <h2 className="mb-4 font-semibold">Customer Information</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full Name" error={errors.fullName?.message}>
              <input {...register("fullName")} className="input" />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <input type="email" {...register("email")} className="input" />
            </Field>
            <Field label="Phone" error={errors.phone?.message}>
              <input {...register("phone")} className="input" />
            </Field>
          </div>
        </section>

        <section>
          <h2 className="mb-4 font-semibold">Delivery Address</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Address Line 1" className="sm:col-span-2" error={errors.line1?.message}>
              <input {...register("line1")} className="input" />
            </Field>
            <Field label="Address Line 2 (optional)" className="sm:col-span-2">
              <input {...register("line2")} className="input" />
            </Field>
            <Field label="City" error={errors.city?.message}>
              <input {...register("city")} className="input" />
            </Field>
            <Field label="Province" error={errors.province?.message}>
              <input {...register("province")} className="input" />
            </Field>
            <Field label="Postal Code (optional)">
              <input {...register("postalCode")} className="input" />
            </Field>
          </div>
        </section>

        <section>
          <h2 className="mb-4 font-semibold">Payment Method</h2>
          <div className="space-y-2">
            {PAYMENT_METHODS.map((m) => (
              <label
                key={m.id}
                className={`flex items-center justify-between rounded-lg border border-border p-3 text-sm ${
                  !m.available ? "opacity-50" : ""
                }`}
              >
                <span className="flex items-center gap-2">
                  <input
                    type="radio"
                    value={m.id}
                    disabled={!m.available}
                    {...register("paymentMethod")}
                  />
                  {m.label}
                </span>
                {!m.available && <span className="text-xs text-muted-foreground">Not configured</span>}
              </label>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 font-semibold">Coupon Code (optional)</h2>
          <input {...register("couponCode")} placeholder="e.g. WELCOME10" className="input uppercase" />
        </section>

        <section>
          <Field label="Order Notes (optional)">
            <textarea {...register("notes")} rows={3} className="input resize-none" />
          </Field>
        </section>

        {serverError && (
          <p className="rounded-lg bg-danger/10 p-3 text-sm text-danger">{serverError}</p>
        )}

        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting ? "Placing Order…" : "Place Order"}
        </Button>
      </form>

      <style jsx global>{`
        .input {
          height: 2.75rem;
          width: 100%;
          border-radius: 0.5rem;
          border: 1px solid hsl(var(--border));
          background: hsl(var(--background));
          padding: 0 0.875rem;
          font-size: 0.875rem;
          outline: none;
        }
        .input:focus {
          box-shadow: 0 0 0 2px hsl(var(--primary));
        }
      `}</style>
    </div>
  );
}

function Field({
  label,
  error,
  className = "",
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}
