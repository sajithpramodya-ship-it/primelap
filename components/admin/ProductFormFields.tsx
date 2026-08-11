import type { Tables } from "@/types/database";

export function ProductFormFields({
  product,
  brands,
  categories,
  stock,
}: {
  product?: Tables<"products">;
  brands: Tables<"brands">[];
  categories: Tables<"categories">[];
  stock?: number;
}) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <F label="Name">
          <input name="name" required defaultValue={product?.name} className="input" />
        </F>
        <F label="Slug">
          <input name="slug" required defaultValue={product?.slug} className="input" />
        </F>
        <F label="SKU">
          <input name="sku" required defaultValue={product?.sku} className="input" />
        </F>
        <F label="Status">
          <select name="status" defaultValue={product?.status ?? "DRAFT"} className="input">
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </F>
        <F label="Brand">
          <select name="brandId" defaultValue={product?.brand_id ?? ""} className="input">
            <option value="">—</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </F>
        <F label="Category">
          <select name="categoryId" defaultValue={product?.category_id ?? ""} className="input">
            <option value="">—</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </F>
        <F label="Price (LKR)">
          <input name="price" type="number" required defaultValue={product?.price} className="input" />
        </F>
        <F label="Compare-at Price (LKR)">
          <input name="compareAtPrice" type="number" defaultValue={product?.compare_at_price ?? ""} className="input" />
        </F>
        <F label="Condition">
          <select name="condition" defaultValue={product?.condition ?? "PRIME_A"} className="input">
            <option value="PRIME_A_PLUS">PRIME A+</option>
            <option value="PRIME_A">PRIME A</option>
            <option value="PRIME_B">PRIME B</option>
            <option value="PRIME_C">PRIME C</option>
          </select>
        </F>
        <F label="Warranty (months)">
          <input name="warrantyMonths" type="number" defaultValue={product?.warranty_months ?? 6} className="input" />
        </F>
        <F label="Stock Quantity">
          <input name="quantityAvailable" type="number" defaultValue={stock ?? 0} className="input" />
        </F>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold">Specifications</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <F label="Processor">
            <input name="processor" defaultValue={product?.processor ?? ""} className="input" />
          </F>
          <F label="Generation">
            <input name="processorGeneration" defaultValue={product?.processor_generation ?? ""} className="input" />
          </F>
          <F label="RAM">
            <input name="ram" defaultValue={product?.ram ?? ""} className="input" />
          </F>
          <F label="Storage">
            <input name="storage" defaultValue={product?.storage ?? ""} className="input" />
          </F>
          <F label="Display">
            <input name="display" defaultValue={product?.display ?? ""} className="input" />
          </F>
          <F label="Graphics">
            <input name="graphics" defaultValue={product?.graphics ?? ""} className="input" />
          </F>
          <F label="Battery Health">
            <input name="batteryHealth" defaultValue={product?.battery_health ?? ""} className="input" />
          </F>
        </div>
      </div>

      <F label="Short Description">
        <input name="shortDescription" defaultValue={product?.short_description ?? ""} className="input" />
      </F>
      <F label="Full Description">
        <textarea name="description" rows={5} defaultValue={product?.description ?? ""} className="input resize-none" />
      </F>

      <style>{`
        .input {
          height: 2.75rem;
          width: 100%;
          border-radius: 0.5rem;
          border: 1px solid hsl(var(--border));
          background: hsl(var(--background));
          padding: 0 0.875rem;
          font-size: 0.875rem;
        }
        textarea.input { height: auto; padding: 0.75rem 0.875rem; }
      `}</style>
    </div>
  );
}

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}
