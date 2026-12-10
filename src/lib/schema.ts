import { z } from "zod";
import { products } from "@/config/site";

export const MINERAL_OPTIONS = [...products.map((p) => p.name), "Multiple / Not sure yet"] as const;

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(80),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s-]{8,18}$/, "Enter a valid phone number, e.g. +91 98765 43210"),
  email: z.string().trim().email("Enter a valid email address").max(120),
  mineral: z.string().refine((v) => (MINERAL_OPTIONS as readonly string[]).includes(v), "Choose a mineral"),
  quantity: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(2000),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
