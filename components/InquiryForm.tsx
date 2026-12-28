"use client";

import { FormEvent, useEffect, useState } from "react";
import LegalDisclosure from "@/components/LegalDisclosure";
import { useTrip } from "@/components/TripPlanner";

type Status = "idle" | "submitting" | "success" | "error";

export default function InquiryForm() {
  const { trip } = useTrip();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [destination, setDestination] = useState(trip.destinationLabel);
  const [species, setSpecies] = useState(trip.species);
  const [passengers, setPassengers] = useState(String(trip.passengers));
  const [weight, setWeight] = useState(trip.petSizeLabel);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    setDestination(trip.destinationLabel);
    setSpecies(trip.species);
    setPassengers(String(trip.passengers));
    setWeight(trip.petSizeLabel);
    setNotes(
      `Trip type: ${trip.tripType}. Pet size band: ${trip.petSizeLabel}.`,
    );
  }, [trip]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      departure: String(formData.get("departure") ?? ""),
      destination: String(formData.get("destination") ?? ""),
      targetDates: String(formData.get("targetDates") ?? ""),
      passengerCount: Number(formData.get("passengerCount") ?? 1),
      petSpecies: String(formData.get("petSpecies") ?? "dog"),
      breed: String(formData.get("breed") ?? ""),
      weight: String(formData.get("weight") ?? ""),
      tripNotes: String(formData.get("tripNotes") ?? ""),
      tripType: trip.tripType,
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

  return (
    <section id="inquiry" className="border-t border-line bg-ivory-deep/50 py-16 md:py-24">
      <div className="site-wrap grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="eyebrow mb-3">Charter inquiry</p>
          <h2 className="text-4xl text-forest md:text-5xl">
            Request a quote for this trip
          </h2>
          <p className="mt-4 text-forest-soft">
            Share the route, dates, and pet details. The form can be pre-filled
            from the cost and entry-rules tool. Phone is optional.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="border border-line bg-paper p-6 md:p-8">
          <div className="grid gap-5">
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

            <div className="field">
              <label htmlFor="phone">Phone (optional)</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" />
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

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="field">
                <label htmlFor="targetDates">Target dates / flexibility</label>
                <input
                  id="targetDates"
                  name="targetDates"
                  required
                  placeholder="e.g., March 12–15, flexible by 2 days"
                />
              </div>
              <div className="field">
                <label htmlFor="passengerCount">Passenger count</label>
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

            <div className="grid gap-5 sm:grid-cols-3">
              <div className="field">
                <label htmlFor="petSpecies">Pet species</label>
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
            </div>

            <div className="field">
              <label htmlFor="tripNotes">Trip notes</label>
              <textarea
                id="tripNotes"
                name="tripNotes"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Cabin needs, return plans, or operator questions"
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
