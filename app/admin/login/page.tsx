"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const unauthorized = searchParams.get("error") === "unauthorized";
  const redirect = searchParams.get("redirect") ?? "/admin/dashboard";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) {
      setLoading(false);
      setError(signInError.message);
      return;
    }

    // Server-side role verification via RLS-protected profiles table —
    // middleware re-checks this on every /admin request too.
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .single();

    const staffRoles = [
      "SUPER_ADMIN",
      "ADMIN",
      "MANAGER",
      "INVENTORY_MANAGER",
      "SALES_MANAGER",
      "CUSTOMER_SUPPORT",
      "MARKETING_MANAGER",
      "VIEWER",
    ];
    if (!profile || !staffRoles.includes(profile.role)) {
      await supabase.auth.signOut();
      setLoading(false);
      setError("This account does not have admin access.");
      return;
    }

    router.push(redirect);
    router.refresh();
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-surface px-4">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-background p-8">
        <Logo className="justify-center" />
        <h1 className="mt-6 text-center text-lg font-semibold">Admin Sign In</h1>

        {unauthorized && (
          <p className="mt-4 rounded-lg bg-danger/10 p-3 text-center text-xs text-danger">
            That account doesn&apos;t have admin access.
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 w-full rounded-lg border border-border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-11 w-full rounded-lg border border-border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-primary"
          />
          {error && <p className="text-sm text-danger">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in…" : "Sign In"}
          </Button>
        </form>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Admin accounts are provisioned manually. See docs/SUPABASE_SETUP.md.
        </p>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <AdminLoginForm />
    </Suspense>
  );
}
