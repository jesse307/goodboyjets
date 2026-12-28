import { z } from "zod";

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date");

export const DATE_FLEXIBILITY_OPTIONS = [
  { id: "exact", label: "Exact dates" },
  { id: "plus-minus-1-2", label: "±1–2 days" },
  { id: "flexible", label: "Flexible" },
] as const;

export const inquirySchema = z
  .object({
    fullName: z.string().trim().min(1, "Full name is required").max(100),
    email: z.string().trim().email("Enter a valid email").max(200),
    phone: z.string().trim().max(50).optional().or(z.literal("")),
    departure: z
      .string()
      .trim()
      .min(1, "Departure city or airport is required")
      .max(120),
    destination: z.string().trim().min(1, "Destination is required").max(120),
    tripType: z.enum(["one-way", "round-trip"]),
    departureDate: isoDate,
    returnDate: z.union([isoDate, z.literal("")]).optional(),
    dateFlexibility: z.enum(["exact", "plus-minus-1-2", "flexible"]),
    passengerCount: z.coerce.number().int().min(1).max(16),
    petSpecies: z.enum(["dog", "cat"]),
    breed: z.string().trim().min(1, "Breed is required").max(80),
    weight: z.string().trim().min(1, "Weight is required").max(40),
    petCount: z.coerce.number().int().min(1).max(10),
    tripNotes: z.string().trim().max(2000).optional().or(z.literal("")),
    petSizeBand: z.string().trim().max(80).optional().or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (data.tripType !== "round-trip") {
      return;
    }

    if (!data.returnDate) {
      ctx.addIssue({
        code: "custom",
        path: ["returnDate"],
        message: "Return date is required for a round-trip.",
      });
      return;
    }

    if (data.returnDate < data.departureDate) {
      ctx.addIssue({
        code: "custom",
        path: ["returnDate"],
        message: "Return date must be on or after the departure date.",
      });
    }
  });

export type InquiryInput = z.infer<typeof inquirySchema>;

export type InquiryPayload = Omit<InquiryInput, "phone" | "tripNotes" | "returnDate"> & {
  phone?: string;
  tripNotes?: string;
  returnDate?: string;
  id: string;
  submittedAt: string;
  source: "goodboyjets.com";
  siteRole: "marketing-informational";
};

export function toInquiryPayload(
  data: InquiryInput,
  meta: { id: string; submittedAt: string },
): InquiryPayload {
  return {
    ...data,
    phone: data.phone || undefined,
    tripNotes: data.tripNotes || undefined,
    returnDate:
      data.tripType === "round-trip" && data.returnDate
        ? data.returnDate
        : undefined,
    petSizeBand: data.petSizeBand || undefined,
    id: meta.id,
    submittedAt: meta.submittedAt,
    source: "goodboyjets.com",
    siteRole: "marketing-informational",
  };
}
