import { z } from "zod";

/** Shared by the contact form (client) and /api/contact (server) so both enforce the same rules. */
export const CONTACT_LIMITS = { name: 100, email: 254, phone: 20, message: 2000 } as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name")
    .max(CONTACT_LIMITS.name, `Name must be ${CONTACT_LIMITS.name} characters or fewer`),
  email: z
    .string()
    .trim()
    .max(CONTACT_LIMITS.email, "Email is too long")
    .email("Enter a valid email"),
  phone: z
    .string()
    .trim()
    .max(CONTACT_LIMITS.phone, `Phone must be ${CONTACT_LIMITS.phone} characters or fewer`)
    .regex(/^[+]?[\d\s-]*$/, "Use digits, spaces, + and - only")
    .refine((v) => v === "" || (v.match(/\d/g)?.length ?? 0) >= 6, "Enter a valid phone number")
    .optional()
    .transform((v) => (v ? v : undefined)),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more about the project")
    .max(CONTACT_LIMITS.message, `Message must be ${CONTACT_LIMITS.message} characters or fewer`),
});

export type ContactFormInput = z.input<typeof contactSchema>;
export type ContactFormValues = z.output<typeof contactSchema>;
