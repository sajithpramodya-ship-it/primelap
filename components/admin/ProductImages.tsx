import { addProductImage, removeProductImage, setPrimaryImage } from "@/lib/actions/admin-products";
import type { Tables } from "@/types/database";

export function ProductImages({
  productId,
  images,
}: {
  productId: string;
  images: Tables<"product_images">[];
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <h2 className="font-semibold">Product Images</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        Upload your photo to any image host (Supabase Storage, imgur, etc.) first, then paste the
        direct image link below. The first image added becomes the primary photo automatically —
        click &quot;Make primary&quot; on any image to change it.
      </p>

      {images.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {images
            .sort((a, b) => a.sort_order - b.sort_order)
            .map((img) => (
              <div key={img.id} className="group relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.url}
                  alt={img.alt_text ?? ""}
                  className="aspect-square w-full rounded-lg border border-border object-cover"
                />
                {img.is_primary && (
                  <span className="absolute left-1 top-1 rounded bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
                    Primary
                  </span>
                )}
                <div className="mt-1 flex gap-1">
                  {!img.is_primary && (
                    <form action={setPrimaryImage.bind(null, productId, img.id)}>
                      <button className="text-[10px] text-primary hover:underline">
                        Make primary
                      </button>
                    </form>
                  )}
                  <form action={removeProductImage.bind(null, productId, img.id)}>
                    <button className="text-[10px] text-danger hover:underline">Remove</button>
                  </form>
                </div>
              </div>
            ))}
        </div>
      )}

      <form action={addProductImage.bind(null, productId)} className="mt-4 flex gap-2">
        <input
          name="imageUrl"
          type="url"
          required
          placeholder="https://example.com/laptop-photo.jpg"
          className="h-10 flex-1 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary"
        />
        <button className="h-10 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground">
          Add Image
        </button>
      </form>
    </div>
  );
}
