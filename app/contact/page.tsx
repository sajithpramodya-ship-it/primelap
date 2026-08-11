"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-xl px-4 py-16 md:px-6">
      <h1 className="text-3xl font-bold">Contact Us</h1>
      <p className="mt-3 text-muted-foreground">
        Questions about a laptop, an order, or a warranty claim? Send us a message.
      </p>

      {submitted ? (
        <p className="mt-8 rounded-xl border border-border bg-surface p-6 text-sm">
          Thanks — we&apos;ve received your message and will get back to you shortly.
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // NOTE: no email/SMS provider is configured yet — see docs/PAYMENTS.md
            // sibling doc on notification architecture. This currently just
            // confirms receipt in the UI; wire up a provider in
            // lib/notifications/ before relying on this in production.
            setSubmitted(true);
          }}
          className="mt-8 space-y-4"
        >
          <input required placeholder="Name" className="h-11 w-full rounded-lg border border-border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-primary" />
          <input required type="email" placeholder="Email" className="h-11 w-full rounded-lg border border-border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-primary" />
          <input placeholder="Phone (optional)" className="h-11 w-full rounded-lg border border-border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-primary" />
          <input required placeholder="Subject" className="h-11 w-full rounded-lg border border-border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-primary" />
          <textarea required rows={5} placeholder="Message" className="w-full resize-none rounded-lg border border-border bg-background p-4 text-sm outline-none focus:ring-2 focus:ring-primary" />
          <Button type="submit">Send Message</Button>
        </form>
      )}
    </div>
  );
}
