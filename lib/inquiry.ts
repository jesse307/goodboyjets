import { z } from "zod";

export const inquirySchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(200),
  phone: z.string().trim().max(50).optional().or(z.literal("")),
  departure: z.string().trim().min(1, "Departure city or airport is required").max(120),
  destination: z.string().trim().min(1, "Destination is required").max(120),
  targetDates: z.string().trim().min(1, "Target dates or flexibility is required").max(200),
  passengerCount: z.coerce.number().int().min(1).max(16),
  petSpecies: z.enum(["dog", "cat"]),
  breed: z.string().trim().min(1, "Breed is required").max(80),
  weight: z.string().trim().min(1, "Weight is required").max(40),
  tripNotes: z.string().trim().max(2000).optional().or(z.literal("")),
  tripType: z.enum(["one-way", "round-trip"]).optional(),
  petSizeBand: z.string().trim().max(80).optional().or(z.literal("")),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export type InquiryPayload = InquiryInput & {
  id: string;
  submittedAt: string;
  source: "goodboyjets.com";
  siteRole: "marketing-informational";
};
