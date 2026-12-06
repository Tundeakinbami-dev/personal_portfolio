import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Please provide a brief subject (at least 3 characters).")
    .max(160, "Subject must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(15, "Please include a bit more detail (at least 15 characters).")
    .max(3000, "Message must be 3000 characters or fewer."),
  website: z.string().max(0).optional(), // Honeypot field
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
