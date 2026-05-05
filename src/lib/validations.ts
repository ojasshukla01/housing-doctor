import { z } from "zod";

export const expertHelpSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .min(7, "Phone number is too short")
    .max(20, "Phone number is too long")
    .regex(/^[+\d\s\-()]+$/, "Invalid phone number format"),
  city: z
    .string()
    .min(2, "City must be at least 2 characters")
    .max(100, "City name is too long"),
  urgency: z.enum(["General guidance", "Within 7 days", "Urgent"]),
  issue: z
    .string()
    .min(10, "Please describe your issue in at least 10 characters")
    .max(2000, "Description is too long"),
  locale: z.enum(["en", "mr", "hi"]),
});

export type ExpertHelpPayload = z.infer<typeof expertHelpSchema>;
