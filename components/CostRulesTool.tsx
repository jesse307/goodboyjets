"use client";

import { useMemo } from "react";
import { tripFromInputs, useTrip } from "@/components/TripPlanner";
import { CDC_RETURN, CDC_SOURCES, rulesFor } from "@/lib/entry-rules";
import {
  DESTINATIONS,
  EXTRA_FEES,
  FAA_TAXES_2026,
  HOURLY_RATE_NOTE,
  PET_SIZES,
  SAMPLE_ROUTES,
  recommendAircraft,
  taxContextFor,
  type DestinationId,
  type PetSizeId,
  type PetSpecies,
  type TripType,
} from "@/lib/pricing";
import { LAST_CHECKED, PRICE_DISCLAIMER, VET_CUSTOMS_DISCLAIMER } from "@/lib/site";

export default function CostRulesTool() {
  const { trip, setTrip } = useTrip();
  const { destination, species, petSize, passengers, tripType } = trip;

  const recommendation = useMemo(
    () => recommendAircraft({ destination, petSize, passengers }),
    [destination, petSize, passengers],
  );
  const rules = useMemo(() => rulesFor(destination, species), [destination, species]);
  const samples = SAMPLE_ROUTES[destination] ?? [];
  const taxes = taxContextFor(destination);

  function updateTrip(
    patch: Partial<{
      destination: DestinationId;
      species: PetSpecies;
      petSize: PetSizeId;
      passengers: number;
      tripType: TripType;
    }>,
  ) {
    setTrip(
      tripFromInputs({
        destination: patch.destination ?? destination,
        species: patch.species ?? species,
        petSize: patch.petSize ?? petSize,
        passengers: patch.passengers ?? passengers,
        tripType: patch.tripType ?? tripType,
      }),
    );
  }

  function requestQuote() {
    document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="tool" className="py-16 md:py-24">
      <div className="site-wrap">
        <div className="max-w-2xl">
          <p className="eyebrow mb-3">Interactive planner</p>
          <h2 className="text-4xl text-forest md:text-5xl">
            Pet private jet cost &amp; entry rules
          </h2>
          <p className="mt-4 text-forest-soft">
            Choose a destination, pet, and trip shape. The tool recommends an
            aircraft class, shows verified ballpark ranges, and lists the entry
            checklist from official sources. Last checked {LAST_CHECKED}.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <form
            className="h-fit border border-line bg-paper p-6 md:p-8 lg:sticky lg:top-24"
            onSubmit={(event) => {
              event.preventDefault();
              requestQuote();
            }}
          >
            <div className="grid gap-5">
              <div className="field">
                <label htmlFor="destination">Destination</label>
                <select
                  id="destination"
                  value={destination}
                  onChange={(event) =>
                    updateTrip({ destination: event.target.value as DestinationId })
                  }
                >
                  {DESTINATIONS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="field">
                  <label htmlFor="species">Species</label>
                  <select
                    id="species"
                    value={species}
                    onChange={(event) =>
                      updateTrip({ species: event.target.value as PetSpecies })
                    }
                  >
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="petSize">Weight / size</label>
                  <select
                    id="petSize"
                    value={petSize}
                    onChange={(event) =>
                      updateTrip({ petSize: event.target.value as PetSizeId })
                    }
                  >
                    {PET_SIZES.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="field">
                  <label htmlFor="passengers">Passengers</label>
                  <input
                    id="passengers"
                    type="number"
                    min={1}
                    max={16}
                    value={passengers}
                    onChange={(event) =>
                      updateTrip({
                        passengers: Math.min(
                          16,
                          Math.max(1, Number(event.target.value) || 1),
                        ),
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label htmlFor="tripType">Trip type</label>
                  <select
                    id="tripType"
                    value={tripType}
                    onChange={(event) =>
                      updateTrip({ tripType: event.target.value as TripType })
                    }
                  >
                    <option value="one-way">One-way</option>
                    <option value="round-trip">Round-trip</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-primary w-full">
                Request a quote for this trip
              </button>
            </div>
          </form>

          <div className="space-y-6">
            <article className="border border-line bg-paper p-6 md:p-8">
              <p className="eyebrow mb-3">Recommended aircraft class</p>
              <h3 className="text-3xl text-forest">{recommendation.aircraft.name}</h3>
              <p className="mt-3 text-2xl font-semibold text-brass-deep">
                {recommendation.aircraft.hourlyRange}
                <span className="ml-2 text-base font-medium text-muted">
                  base hourly
                </span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {HOURLY_RATE_NOTE}
              </p>
              <p className="mt-4 text-forest-soft">
                {recommendation.aircraft.typicalUse}{" "}
                {recommendation.aircraft.petComfort}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-forest-soft">
                {recommendation.rationale.map((line) => (
                  <li key={line} className="pl-4 -indent-4">
                    <span className="mr-2 text-brass">▸</span>
                    {line}
                  </li>
                ))}
              </ul>

              {samples.length > 0 && (
                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-forest-soft">
                    Sample one-way route ranges
                  </p>
                  <ul className="mt-3 space-y-3">
                    {samples.map((sample) => (
                      <li key={sample.label}>
                        <p className="font-semibold text-forest">
                          {sample.label}: {sample.range}
                        </p>
                        <p className="text-sm text-muted">{sample.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {samples.length === 0 && (
                <p className="mt-6 border-t border-line pt-5 text-sm text-muted">
                  No verified sample route range is published for this destination
                  in the current source file. Use the hourly class range above as
                  a planning figure, and request a live quote for the actual city
                  pair.
                </p>
              )}

              {tripType === "round-trip" && (
                <p className="mt-4 text-sm text-muted">
                  Round-trip pricing is quoted separately. Figures here are
                  one-way ballparks. A round trip may also include crew overnight
                  at $200–$600 per crew member per night.
                </p>
              )}

              <p className="mt-5 text-sm font-medium text-forest">
                Estimated ballpark ranges, not live quotes.
              </p>
              <p className="mt-2 text-sm text-muted">{PRICE_DISCLAIMER}</p>
              <button type="button" onClick={requestQuote} className="btn-primary mt-6">
                Request a quote for this trip
              </button>
            </article>

            <article className="border border-line bg-paper p-6 md:p-8">
              <p className="eyebrow mb-3">2026 FAA tax and fee context</p>
              <ul className="space-y-3">
                {taxes.map((line) => (
                  <li key={line} className="text-forest-soft">
                    {line}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {FAA_TAXES_2026.map((item) => (
                  <li key={item.label}>
                    <span className="font-semibold text-forest-soft">
                      {item.label}:
                    </span>{" "}
                    {item.value}
                  </li>
                ))}
                {EXTRA_FEES.map((item) => (
                  <li key={item.label}>
                    <span className="font-semibold text-forest-soft">
                      {item.label}:
                    </span>{" "}
                    {item.value}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>

        <article className="mt-8 border border-line bg-paper p-6 md:p-10">
          <p className="eyebrow mb-3">Verified entry rules &amp; timeline</p>
          <h3 className="text-3xl text-forest md:text-4xl">{rules.name}</h3>
          <p className="mt-4 max-w-3xl text-forest-soft">{rules.summary}</p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-forest-soft">
                Lead time
              </p>
              <p className="mt-2 text-forest-soft">{rules.leadTime}</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-forest-soft">
                Government fees
              </p>
              <ul className="mt-2 space-y-1 text-forest-soft">
                {rules.fees.map((fee) => (
                  <li key={fee}>{fee}</li>
                ))}
              </ul>
            </div>
          </div>

          {rules.alerts.length > 0 && (
            <div className="mt-6 border border-brass/40 bg-ivory-deep/80 p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brass-deep">
                2026 / 2027 notes
              </p>
              <ul className="mt-2 space-y-2 text-sm text-forest">
                {rules.alerts.map((alert) => (
                  <li key={alert}>{alert}</li>
                ))}
              </ul>
            </div>
          )}

          <ol className="mt-8 space-y-5">
            {rules.items.map((item, index) => (
              <li key={item.title} className="grid gap-2 md:grid-cols-[2.5rem_1fr]">
                <span className="font-serif text-2xl text-brass">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="font-sans text-base font-semibold tracking-normal text-forest">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-forest-soft">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          {rules.returnToUs && (
            <div className="mt-10 border-t border-line pt-8">
              <h4 className="font-serif text-3xl text-forest">
                Returning to the United States
              </h4>
              <p className="mt-3 text-forest-soft">
                CDC dog import rules have been in effect since August 1, 2024.
                These destinations are not on CDC’s high-risk list.
              </p>
              <ul className="mt-5 space-y-4">
                {CDC_RETURN.map((item) => (
                  <li key={item.title}>
                    <p className="font-semibold text-forest">{item.title}</p>
                    <p className="text-forest-soft">{item.detail}</p>
                  </li>
                ))}
              </ul>
              <ul className="mt-4 space-y-1 text-sm">
                {CDC_SOURCES.map((source) => (
                  <li key={source.href}>
                    <a
                      href={source.href}
                      className="text-brass-deep underline underline-offset-2"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-forest-soft">
              Official sources
            </p>
            <ul className="mt-3 space-y-1 text-sm">
              {rules.sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    className="text-brass-deep underline underline-offset-2"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 text-sm text-muted">{VET_CUSTOMS_DISCLAIMER}</p>

          <button type="button" onClick={requestQuote} className="btn-primary mt-8">
            Request a quote for this trip
          </button>
        </article>
      </div>
    </section>
  );
}
