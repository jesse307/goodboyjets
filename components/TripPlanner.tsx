"use client";

import { createContext, useContext, useMemo, useState } from "react";
import CostRulesTool from "@/components/CostRulesTool";
import InquiryForm from "@/components/InquiryForm";
import { DESTINATIONS, PET_SIZES } from "@/lib/pricing";
import type { TripSelection } from "@/types/trip";

const defaultTrip: TripSelection = {
  destination: "domestic",
  destinationLabel: "Domestic US",
  species: "dog",
  petSize: "small",
  petSizeLabel: "Small · under 20 lbs",
  passengers: 2,
  tripType: "one-way",
};

type TripContextValue = {
  trip: TripSelection;
  setTrip: (trip: TripSelection) => void;
};

const TripContext = createContext<TripContextValue | null>(null);

export function useTrip() {
  const value = useContext(TripContext);
  if (!value) {
    throw new Error("useTrip must be used within TripPlanner");
  }
  return value;
}

export default function TripPlanner() {
  const [trip, setTrip] = useState<TripSelection>(defaultTrip);
  const value = useMemo(() => ({ trip, setTrip }), [trip]);

  return (
    <TripContext.Provider value={value}>
      <CostRulesTool />
      <InquiryForm />
    </TripContext.Provider>
  );
}

export function tripFromInputs(input: {
  destination: TripSelection["destination"];
  species: TripSelection["species"];
  petSize: TripSelection["petSize"];
  passengers: number;
  tripType: TripSelection["tripType"];
}): TripSelection {
  return {
    destination: input.destination,
    destinationLabel:
      DESTINATIONS.find((item) => item.id === input.destination)?.label ??
      input.destination,
    species: input.species,
    petSize: input.petSize,
    petSizeLabel:
      PET_SIZES.find((item) => item.id === input.petSize)?.label ?? input.petSize,
    passengers: input.passengers,
    tripType: input.tripType,
  };
}
