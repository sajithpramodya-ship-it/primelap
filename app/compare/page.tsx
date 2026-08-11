export const metadata = { title: "Compare Laptops" };

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 md:px-6">
      <h1 className="text-2xl font-bold">Compare Laptops</h1>
      <p className="mt-3 text-muted-foreground">
        Add up to 4 laptops from the shop to compare processor, RAM, storage, display, condition,
        warranty and price side by side.
      </p>
      <div className="mt-10 rounded-2xl border border-dashed border-border p-16 text-center text-sm text-muted-foreground">
        No products selected for comparison yet. Use the &quot;Compare&quot; action on any product
        card in the shop to add it here.
      </div>
    </div>
  );
}
