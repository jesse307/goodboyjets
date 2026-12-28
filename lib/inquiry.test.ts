import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { inquirySchema, toInquiryPayload } from "./inquiry.ts";

const baseInquiry = {
  fullName: "Alex Rivera",
  email: "alex@example.com",
  phone: "",
  departure: "Teterboro",
  destination: "United Kingdom",
  tripType: "one-way" as const,
  departureDate: "2027-04-10",
  returnDate: "",
  dateFlexibility: "plus-minus-1-2" as const,
  passengerCount: 2,
  petSpecies: "dog" as const,
  breed: "Labrador",
  weight: "70 lbs",
  petCount: 1,
  tripNotes: "",
};

describe("inquirySchema", () => {
  it("accepts a one-way inquiry without a return date", () => {
    const parsed = inquirySchema.safeParse(baseInquiry);
    assert.equal(parsed.success, true);
  });

  it("requires a return date for round-trip inquiries", () => {
    const parsed = inquirySchema.safeParse({
      ...baseInquiry,
      tripType: "round-trip",
      returnDate: "",
    });
    assert.equal(parsed.success, false);
    if (!parsed.success) {
      assert.ok(parsed.error.flatten().fieldErrors.returnDate?.length);
    }
  });

  it("rejects a return date before the departure date", () => {
    const parsed = inquirySchema.safeParse({
      ...baseInquiry,
      tripType: "round-trip",
      returnDate: "2027-04-09",
    });
    assert.equal(parsed.success, false);
  });

  it("accepts a round-trip when the return date is on or after departure", () => {
    const parsed = inquirySchema.safeParse({
      ...baseInquiry,
      tripType: "round-trip",
      returnDate: "2027-04-10",
    });
    assert.equal(parsed.success, true);
  });

  it("rejects an unknown trip type or flexibility value", () => {
    assert.equal(
      inquirySchema.safeParse({ ...baseInquiry, tripType: "multi-city" }).success,
      false,
    );
    assert.equal(
      inquirySchema.safeParse({ ...baseInquiry, dateFlexibility: "whenever" })
        .success,
      false,
    );
  });

  it("omits returnDate from a one-way webhook payload", () => {
    const parsed = inquirySchema.parse({
      ...baseInquiry,
      returnDate: "2027-04-18",
    });
    const payload = toInquiryPayload(parsed, {
      id: "inq_1",
      submittedAt: "2026-12-28T00:00:00.000Z",
    });
    assert.equal(payload.tripType, "one-way");
    assert.equal(payload.returnDate, undefined);
    assert.equal(payload.departureDate, "2027-04-10");
    assert.equal(payload.dateFlexibility, "plus-minus-1-2");
    assert.equal(payload.petCount, 1);
  });
});
