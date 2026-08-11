import { createClient } from "@/lib/supabase/server";

export default async function AdminReviewsPage() {
  const supabase = createClient();
  const { data: reviews } = await supabase
    .from("reviews")
    .select("id, rating, title, comment, is_approved, product:products(name)")
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-2xl font-bold">Reviews</h1>
      <div className="mt-8 space-y-3">
        {(reviews ?? []).map((r: any) => (
          <div key={r.id} className="rounded-xl border border-border bg-surface p-4 text-sm">
            <div className="flex justify-between">
              <span className="font-medium">{r.product?.name}</span>
              <span>{"★".repeat(r.rating)}</span>
            </div>
            <p className="mt-1 text-muted-foreground">{r.comment}</p>
            <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs ${r.is_approved ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>
              {r.is_approved ? "Approved" : "Pending moderation"}
            </span>
          </div>
        ))}
        {(!reviews || reviews.length === 0) && <p className="text-sm text-muted-foreground">No reviews yet.</p>}
      </div>
    </div>
  );
}
