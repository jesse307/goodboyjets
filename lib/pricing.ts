export type AircraftClassId =
  | "turboprop-vlj"
  | "light"
  | "midsize"
  | "super-midsize"
  | "heavy"
  | "ulr";

export type DestinationId =
  | "domestic"
  | "uk"
  | "eu"
  | "hawaii"
  | "bahamas"
  | "tci"
  | "cayman"
  | "anguilla";

export type PetSizeId = "small" | "medium" | "large" | "giant";
export type PetSpecies = "dog" | "cat";
export type TripType = "one-way" | "round-trip";

export const AIRCRAFT_CLASSES: Record<
  AircraftClassId,
  {
    id: AircraftClassId;
    name: string;
    hourlyRange: string;
    typicalUse: string;
    petComfort: string;
  }
> = {
  "turboprop-vlj": {
    id: "turboprop-vlj",
    name: "Turboprop / Very Light Jet",
    hourlyRange: "$2,300–$4,500",
    typicalUse: "Short regional hops and smaller airports.",
    petComfort:
      "Works for short routes. Very light jets are often fine for small dogs and cats; carriers can fit under seats.",
  },
  light: {
    id: "light",
    name: "Light Jet",
    hourlyRange: "$3,500–$5,500",
    typicalUse: "Regional trips of about 2–4.5 hours, typically up to 6–7 passengers.",
    petComfort:
      "Fine for small dogs and cats. Cabins can feel tight for large dogs.",
  },
  midsize: {
    id: "midsize",
    name: "Midsize Jet",
    hourlyRange: "$4,500–$7,000",
    typicalUse: "Domestic trips of about 4–5 hours, typically 7–9 passengers.",
    petComfort:
      "More floor space; many have flat floors. A common step up for medium and large dogs.",
  },
  "super-midsize": {
    id: "super-midsize",
    name: "Super-Midsize Jet",
    hourlyRange: "$5,500–$9,000",
    typicalUse: "Coast-to-coast nonstop trips, typically 8–10 passengers.",
    petComfort:
      "Often a sweet spot for large dogs: flat floor and a stand-up cabin. Also used on Los Angeles–Hawaii trips.",
  },
  heavy: {
    id: "heavy",
    name: "Heavy / Large Jet",
    hourlyRange: "$7,000–$12,000",
    typicalUse: "Transatlantic trips and larger groups.",
    petComfort: "Roomy flat-floor cabins that can suit multiple large dogs.",
  },
  ulr: {
    id: "ulr",
    name: "Ultra-Long-Range Jet",
    hourlyRange: "$12,000–$17,000",
    typicalUse: "The longest nonstop missions.",
    petComfort: "The most floor area; giant breeds are usually most comfortable here.",
  },
};

export const CLASS_ORDER: AircraftClassId[] = [
  "turboprop-vlj",
  "light",
  "midsize",
  "super-midsize",
  "heavy",
  "ulr",
];

export const HOURLY_RATE_NOTE =
  "Typical market base hourly ranges, before taxes and fees. Final quote depends on aircraft, date, and positioning. Operators typically apply daily minimums of 2–3 billable hours.";

export const SAMPLE_ROUTES: Partial<
  Record<
    DestinationId,
    { label: string; range: string; detail: string }[]
  >
> = {
  domestic: [
    {
      label: "New York → Miami",
      range: "about $12,000–$23,000",
      detail: "Ballpark, one-way, whole aircraft.",
    },
    {
      label: "Los Angeles → Aspen",
      range: "about $11,500–$22,000",
      detail: "Ballpark, one-way, whole aircraft.",
    },
  ],
  uk: [
    {
      label: "New York → London",
      range: "about $75,000–$100,000+",
      detail: "Ballpark, one-way, whole aircraft. Transatlantic trips are typically heavy or ultra-long-range; some super-midsize aircraft can do it depending on routing and winds.",
    },
  ],
  eu: [
    {
      label: "New York → London (transatlantic reference)",
      range: "about $75,000–$100,000+",
      detail: "Verified transatlantic sample used as a planning reference. European city pairs vary; the operator confirms aircraft and routing.",
    },
  ],
  hawaii: [
    {
      label: "Los Angeles → Hawaii",
      range: "about $42,000–$75,000",
      detail: "Ballpark, one-way, whole aircraft. Super-midsize and heavy aircraft are the published samples for this route.",
    },
  ],
  bahamas: [
    {
      label: "Miami → Nassau",
      range: "about $6,000–$10,000+",
      detail: "Ballpark, one-way, whole aircraft.",
    },
  ],
};

export const FAA_TAXES_2026 = [
  {
    label: "Domestic federal excise tax",
    value: "7.5% of the amount paid for domestic air transportation",
  },
  {
    label: "Domestic segment fee",
    value: "$5.30 per passenger per segment",
  },
  {
    label: "Mainland U.S. ↔ Hawaii",
    value: "$11.70 per passenger, plus 7.5% on the portion within U.S. airspace",
  },
  {
    label: "International arrival or departure",
    value: "$23.40 per passenger for flights beginning or ending in the United States",
  },
];

export const EXTRA_FEES = [
  {
    label: "Pet cleaning",
    value:
      "Many operators do not charge extra just for bringing a pet. Some charge a cleaning fee, often $250–$500 if deep cleaning is needed; published pet-policy examples also range from $0 to $500+ and, in some cases, higher.",
  },
  {
    label: "Landing and ramp / FBO fees",
    value: "$150–$2,000+ per visit",
  },
  {
    label: "International permits and customs",
    value: "$500–$5,000+",
  },
  {
    label: "Crew overnight",
    value: "$200–$600 per crew member per night",
  },
];

export const DESTINATIONS: { id: DestinationId; label: string }[] = [
  { id: "domestic", label: "Domestic US" },
  { id: "uk", label: "United Kingdom" },
  { id: "eu", label: "European Union" },
  { id: "hawaii", label: "Hawaii" },
  { id: "bahamas", label: "Bahamas" },
  { id: "tci", label: "Turks & Caicos" },
  { id: "cayman", label: "Cayman Islands" },
  { id: "anguilla", label: "Anguilla" },
];

export const PET_SIZES: { id: PetSizeId; label: string }[] = [
  { id: "small", label: "Small · under 20 lbs" },
  { id: "medium", label: "Medium · 20–50 lbs" },
  { id: "large", label: "Large · 50–90 lbs" },
  { id: "giant", label: "Giant · 90+ lbs or multiple pets" },
];

function maxClass(a: AircraftClassId, b: AircraftClassId): AircraftClassId {
  return CLASS_ORDER.indexOf(a) >= CLASS_ORDER.indexOf(b) ? a : b;
}

function routeFloor(destination: DestinationId): AircraftClassId {
  switch (destination) {
    case "hawaii":
      return "super-midsize";
    case "uk":
    case "eu":
      return "heavy";
    default:
      return "light";
  }
}

function petFloor(size: PetSizeId, destination: DestinationId): AircraftClassId {
  if (size === "giant") {
    if (destination === "uk" || destination === "eu") return "ulr";
    if (destination === "hawaii") return "heavy";
    return "super-midsize";
  }
  if (size === "large") return "midsize";
  return "light";
}

function passengerFloor(passengers: number): AircraftClassId {
  if (passengers >= 11) return "heavy";
  if (passengers >= 9) return "super-midsize";
  if (passengers >= 7) return "midsize";
  return "light";
}

export function recommendAircraft(input: {
  destination: DestinationId;
  petSize: PetSizeId;
  passengers: number;
}): {
  aircraft: (typeof AIRCRAFT_CLASSES)[AircraftClassId];
  rationale: string[];
} {
  const recommended = maxClass(
    maxClass(routeFloor(input.destination), petFloor(input.petSize, input.destination)),
    passengerFloor(input.passengers),
  );

  const rationale: string[] = [];

  if (input.destination === "uk" || input.destination === "eu") {
    rationale.push(
      "Transatlantic trips are typically flown on a heavy or ultra-long-range jet. Some super-midsize aircraft can make the crossing depending on routing and winds; the operator confirms.",
    );
  }

  if (input.destination === "hawaii") {
    rationale.push(
      "Published Los Angeles–Hawaii guidance recommends against aircraft smaller than super-midsize for a nonstop.",
    );
  }

  if (input.petSize === "large" || input.petSize === "giant") {
    rationale.push(
      "Larger dogs usually have more room to stretch out in a midsize or larger cabin. This is comfort guidance, not an official size rule.",
    );
  }

  if (input.petSize === "small") {
    rationale.push(
      "Small dogs and cats often travel comfortably in a light-jet cabin, subject to the operator’s pet policy.",
    );
  }

  if (input.passengers >= 7) {
    rationale.push(
      "Passenger count can require a larger cabin even when the pet would fit in a smaller aircraft.",
    );
  }

  rationale.push(
    "Cabin vs. cargo: on a private charter the pet rides in the cabin with its owner, subject to the operator’s pet policy. Operator acceptance and fees vary.",
  );

  return {
    aircraft: AIRCRAFT_CLASSES[recommended],
    rationale,
  };
}

export function taxContextFor(destination: DestinationId): string[] {
  if (destination === "domestic") {
    return [
      "2026 FAA rates: 7.5% domestic federal excise tax, plus $5.30 per passenger per segment.",
    ];
  }
  if (destination === "hawaii") {
    return [
      "2026 FAA rates: $11.70 per passenger on mainland–Hawaii travel, plus 7.5% on the portion within U.S. airspace.",
    ];
  }
  return [
    "2026 FAA rates: $23.40 per passenger for international flights beginning or ending in the United States.",
  ];
}
