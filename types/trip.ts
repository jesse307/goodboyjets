import type {
  DestinationId,
  PetSizeId,
  PetSpecies,
  TripType,
} from "@/lib/pricing";

export type TripSelection = {
  destination: DestinationId;
  destinationLabel: string;
  species: PetSpecies;
  petSize: PetSizeId;
  petSizeLabel: string;
  passengers: number;
  tripType: TripType;
};
