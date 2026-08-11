import { z } from "zod";

export const checkoutSchema = z.object({
  fullName: z.string().min(2, "Full name is required").max(120),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .min(9, "Enter a valid phone number")
    .max(15)
    .regex(/^[0-9+\s-]+$/, "Enter a valid phone number"),
  line1: z.string().min(3, "Address is required").max(200),
  line2: z.string().max(200).optional(),
  city: z.string().min(2, "City is required").max(100),
  province: z.string().min(2, "Province is required").max(100),
  postalCode: z.string().max(20).optional(),
  paymentMethod: z.enum(["card", "cod", "koko", "mintpay"]),
  couponCode: z.string().max(50).optional().or(z.literal("")),
  notes: z.string().max(500).optional(),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
