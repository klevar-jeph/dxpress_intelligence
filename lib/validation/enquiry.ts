import { z } from "zod";

export const enquiryTypes = ["demo", "discovery", "early-access", "partnership", "general"] as const;
export const industries = ["care", "healthcare", "staffing", "technology", "other"] as const;
export const workforceSizes = ["1-20", "21-50", "51-150", "151-300", "over-300"] as const;
export const locationCounts = ["1", "2-5", "6-15", "over-15"] as const;

export const enquiryLabels = {
  demo: "Demonstration",
  discovery: "Discovery",
  "early-access": "Early access",
  partnership: "Partnership",
  general: "General enquiry",
} as const;

const requiredText = (label: string, max = 120) =>
  z
    .string()
    .trim()
    .min(1, `Please complete this field.`)
    .max(max, `${label} must be ${max} characters or fewer.`);

const optionalText = (max = 120) =>
  z
    .string()
    .trim()
    .max(max, `This field must be ${max} characters or fewer.`)
    .optional()
    .transform((value) => (value?.length ? value : undefined));

const emailSchema = z
  .string()
  .trim()
  .min(1, "Please complete this field.")
  .max(254, "Business email must be 254 characters or fewer.")
  .refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value), "Please enter a valid email address.");

export const enquirySchema = z.object({
  firstName: requiredText("First name", 80),
  lastName: requiredText("Last name", 80),
  businessEmail: emailSchema,
  organisation: requiredText("Organisation", 160),
  jobTitle: optionalText(120),
  industry: z.enum(industries).optional(),
  workforceSize: z.enum(workforceSizes).optional(),
  locations: z.enum(locationCounts).optional(),
  enquiryType: z.enum(enquiryTypes, { error: "Please complete this field." }),
  requirements: z
    .string()
    .trim()
    .max(2000, "Requirements must be 2000 characters or fewer.")
    .optional()
    .transform((value) => (value?.length ? value : undefined)),
  marketingConsent: z.boolean().default(false),
  sourcePage: z.string().trim().max(200).optional(),
  elapsedMs: z.coerce.number().int().min(0).default(0),
  honeypot: z.string().max(0).default(""),
  turnstileToken: z.string().trim().optional(),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

export function getFieldErrors(error: z.ZodError) {
  const result: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.length ? String(issue.path[0]) : "form";
    if (!result[key]) result[key] = issue.message;
  }
  return result;
}
