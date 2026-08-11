import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(3).max(200),
  slug: z
    .string()
    .min(3)
    .max(200)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens only"),
  sku: z.string().min(3).max(50),
  brandId: z.string().uuid().optional().or(z.literal("")),
  categoryId: z.string().uuid().optional().or(z.literal("")),
  price: z.coerce.number().positive("Price must be greater than 0"),
  compareAtPrice: z.coerce.number().positive().optional().or(z.literal("")),
  condition: z.enum(["PRIME_A_PLUS", "PRIME_A", "PRIME_B", "PRIME_C"]),
  warrantyMonths: z.coerce.number().int().min(0).default(6),
  processor: z.string().max(100).optional(),
  processorGeneration: z.string().max(50).optional(),
  ram: z.string().max(50).optional(),
  storage: z.string().max(50).optional(),
  display: z.string().max(100).optional(),
  graphics: z.string().max(100).optional(),
  batteryHealth: z.string().max(50).optional(),
  shortDescription: z.string().max(300).optional(),
  description: z.string().max(5000).optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  quantityAvailable: z.coerce.number().int().min(0).default(0),
});

export type ProductInput = z.infer<typeof productSchema>;
