import { createClient } from "@/lib/supabase/server";
import { listPaymentProviders } from "@/lib/payments/registry";

export default async function AdminSettingsPage() {
  const supabase = createClient();
  const { data: providerRows } = await supabase.from("payment_providers").select("*");
  const providers = listPaymentProviders();

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-2xl font-bold">Settings</h1>

      <section className="mt-8">
        <h2 className="mb-4 font-semibold">Payment Providers</h2>
        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-surface text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Provider</th>
                <th className="px-4 py-3">Enabled (DB)</th>
                <th className="px-4 py-3">Configured (env credentials)</th>
              </tr>
            </thead>
            <tbody>
              {providers.map((p) => {
                const row = providerRows?.find((r) => r.id === p.id);
                return (
                  <tr key={p.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-3 font-medium">{p.name}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs ${
                          row?.is_enabled ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {row?.is_enabled ? "Enabled" : "Disabled"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs ${
                          p.isConfigured ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                        }`}
                      >
                        {p.isConfigured ? "Configured" : "Not configured"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Secret keys are never shown here or sent to the browser — configuration status is derived
          from whether the relevant environment variables are set on the server.
        </p>
      </section>
    </div>
  );
}
