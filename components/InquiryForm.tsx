"use client";

import { FormEvent, useEffect, useState } from "react";
import LegalDisclosure from "@/components/LegalDisclosure";
import { useTrip } from "@/components/TripPlanner";
import { DATE_FLEXIBILITY_OPTIONS } from "@/lib/inquiry";
import type { TripType } from "@/lib/pricing";

type Status = "idle" | "submitting" | "success" | "error";
type DateFlexibility = (typeof DATE_FLEXIBILITY_OPTIONS)[number]["id"];

const NEXT_STEPS = [
  "Inquiry routes directly to a DOT 14 CFR Part 295 air charter broker.",
  "Aircraft options matched to your route and pet’s cabin comfort.",
  "Transparent charter quote and operator pet-policy check before any commitment.",
];

export default function InquiryForm() {
  const { trip, setTrip } = useTrip();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [destination, setDestination] = useState(trip.destinationLabel);
  const [species, setSpecies] = useState(trip.species);
  const [passengers, setPassengers] = useState(String(trip.passengers));
  const [weight, setWeight] = useState(trip.petSizeLabel);
  const [petCount, setPetCount] = useState("1");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [dateFlexibility, setDateFlexibility] =
    useState<DateFlexibility>("plus-minus-1-2");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    setDestination(trip.destinationLabel);
    setSpecies(trip.species);
    setPassengers(String(trip.passengers));
    setWeight(trip.petSizeLabel);
    if (trip.tripType === "one-way") {
      setReturnDate("");
    }
  }, [trip]);

  function setTripType(next: TripType) {
    setTrip({ ...trip, tripType: next });
    if (next === "one-way") {
      setReturnDate("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError(null);

    if (trip.tripType === "round-trip") {
      if (!returnDate) {
        setStatus("error");
        setError("Add a return date for a round-trip inquiry.");
        return;
      }
      if (returnDate < departureDate) {
        setStatus("error");
        setError("Return date must be on or after the departure date.");
        return;
      }
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      departure: String(formData.get("departure") ?? ""),
      destination: String(formData.get("destination") ?? ""),
      tripType: trip.tripType,
      departureDate,
      returnDate: trip.tripType === "round-trip" ? returnDate : "",
      dateFlexibility,
      passengerCount: Number(formData.get("passengerCount") ?? 1),
      petSpecies: String(formData.get("petSpecies") ?? "dog"),
      breed: String(formData.get("breed") ?? ""),
      weight: String(formData.get("weight") ?? ""),
      petCount: Number(formData.get("petCount") ?? 1),
      tripNotes: notes,
      petSizeBand: trip.petSizeLabel,
    };

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to send this inquiry.");
      }

      setStatus("success");
      form.reset();
      setNotes("");
      setDepartureDate("");
      setReturnDate("");
    } catch (submitError) {
      setStatus("error");
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to send this inquiry. Please try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <section id="inquiry" className="border-t border-line bg-ivory-deep/50 py-16 md:py-24">
        <div className="site-wrap max-w-2xl">
          <p className="eyebrow mb-3">Inquiry received</p>
          <h2 className="text-4xl text-forest md:text-5xl">
            Thank you. Your trip details are in.
          </h2>
          <p className="mt-4 text-forest-soft">
            A DOT 14 CFR Part 295 air charter broker will review the inquiry.
            Good Boy Jets does not operate aircraft and does not issue live
            quotes on this site.
          </p>
          <button
            type="button"
            className="btn-secondary mt-8"
            onClick={() => setStatus("idle")}
          >
            Send another inquiry
          </button>
        </div>
      </section>
    );
  }

  const tripSummary = [
    trip.destinationLabel,
    trip.species === "dog" ? "Dog" : "Cat",
    trip.petSizeLabel,
    `${trip.passengers} passenger${trip.passengers === 1 ? "" : "s"}`,
    trip.tripType === "round-trip" ? "Round-trip" : "One-way",
  ].join(" · ");

  return (
    <section id="inquiry" className="border-t border-line bg-ivory-deep/50 py-16 md:py-24">
      <div className="site-wrap grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="eyebrow mb-3">Charter inquiry</p>
          <h2 className="text-4xl text-forest md:text-5xl">
            Request a quote for this trip
          </h2>
          <p className="mt-5 inline-flex max-w-full rounded-full border border-line bg-paper px-4 py-2 text-sm text-forest">
            {tripSummary}
          </p>

          <div className="mt-8">
            <p className="eyebrow mb-4">What happens next</p>
            <ol className="space-y-4">
              {NEXT_STEPS.map((step, index) => (
                <li key={step} className="grid grid-cols-[2rem_1fr] gap-3">
                  <span className="font-serif text-2xl text-brass">
                    {index + 1}
                  </span>
                  <p className="text-forest-soft">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="border border-line bg-paper p-6 md:p-8">
          <div className="form-group">
            <p className="eyebrow mb-4">Flight details</p>

            <div className="mb-5">
              <p className="mb-2 text-[0.82rem] font-semibold uppercase tracking-[0.04em] text-forest-soft">
                Trip type
              </p>
              <div className="trip-toggle" role="group" aria-label="Trip type">
                <button
                  type="button"
                  aria-pressed={trip.tripType === "one-way"}
                  onClick={() => setTripType("one-way")}
                >
                  One-way
                </button>
                <button
                  type="button"
                  aria-pressed={trip.tripType === "round-trip"}
                  onClick={() => setTripType("round-trip")}
                >
                  Round-trip
                </button>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="field">
                <label htmlFor="departure">Departure city / airport</label>
                <input
                  id="departure"
                  name="departure"
                  required
                  placeholder="e.g., Teterboro or New York"
                />
              </div>
              <div className="field">
                <label htmlFor="formDestination">Destination</label>
                <input
                  id="formDestination"
                  name="destination"
                  required
                  value={destination}
                  onChange={(event) => setDestination(event.target.value)}
                />
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="field">
                <label htmlFor="departureDate">Departure date</label>
                <input
                  id="departureDate"
                  name="departureDate"
                  type="date"
                  required
                  value={departureDate}
                  onChange={(event) => setDepartureDate(event.target.value)}
                />
              </div>
              {trip.tripType === "round-trip" && (
                <div className="field">
                  <label htmlFor="returnDate">Return date</label>
                  <input
                    id="returnDate"
                    name="returnDate"
                    type="date"
                    required
                    min={departureDate || undefined}
                    value={returnDate}
                    onChange={(event) => setReturnDate(event.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="field">
                <label htmlFor="dateFlexibility">Date flexibility</label>
                <select
                  id="dateFlexibility"
                  name="dateFlexibility"
                  value={dateFlexibility}
                  onChange={(event) =>
                    setDateFlexibility(event.target.value as DateFlexibility)
                  }
                >
                  {DATE_FLEXIBILITY_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="passengerCount">Passengers</label>
                <input
                  id="passengerCount"
                  name="passengerCount"
                  type="number"
                  min={1}
                  max={16}
                  required
                  value={passengers}
                  onChange={(event) => setPassengers(event.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <p className="eyebrow mb-4">Pet details</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="field">
                <label htmlFor="petSpecies">Species</label>
                <select
                  id="petSpecies"
                  name="petSpecies"
                  value={species}
                  onChange={(event) =>
                    setSpecies(event.target.value as "dog" | "cat")
                  }
                >
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="breed">Breed</label>
                <input id="breed" name="breed" required />
              </div>
              <div className="field">
                <label htmlFor="weight">Weight</label>
                <input
                  id="weight"
                  name="weight"
                  required
                  value={weight}
                  onChange={(event) => setWeight(event.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="petCount">Pet count</label>
                <input
                  id="petCount"
                  name="petCount"
                  type="number"
                  min={1}
                  max={10}
                  required
                  value={petCount}
                  onChange={(event) => setPetCount(event.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <p className="eyebrow mb-4">Your contact details</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="field">
                <label htmlFor="fullName">Full name</label>
                <input id="fullName" name="fullName" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                />
              </div>
            </div>
            <div className="field mt-5">
              <label htmlFor="phone">Phone (optional)</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" />
            </div>
          </div>

          <div className="form-group">
            <p className="eyebrow mb-4">Trip notes</p>
            <div className="field">
              <label htmlFor="tripNotes">Optional notes</label>
              <textarea
                id="tripNotes"
                name="tripNotes"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Cabin needs, timing constraints, or operator questions"
              />
            </div>
          </div>

          {error && (
            <p className="mt-5 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900">
              {error}
            </p>
          )}

          <div className="mt-6">
            <LegalDisclosure />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn-primary mt-6 w-full disabled:opacity-60"
          >
            {status === "submitting" ? "Sending inquiry…" : "Submit charter inquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}
