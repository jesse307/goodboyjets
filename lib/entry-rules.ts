import type { DestinationId, PetSpecies } from "@/lib/pricing";

export type SourceLink = { label: string; href: string };

export type ChecklistItem = {
  title: string;
  detail: string;
};

export type DestinationRules = {
  id: DestinationId;
  name: string;
  summary: string;
  leadTime: string;
  fees: string[];
  items: ChecklistItem[];
  alerts: string[];
  sources: SourceLink[];
  returnToUs: boolean;
};

const CDC_RETURN: ChecklistItem[] = [
  {
    title: "CDC Dog Import Form receipt",
    detail:
      "Dogs returning from low-risk countries need a free, online CDC Dog Import Form receipt — one form per dog. The UK, EU, Bahamas, Turks & Caicos, Cayman Islands, and Anguilla are not on CDC’s high-risk list.",
  },
  {
    title: "Dog must appear healthy and be at least 6 months old",
    detail:
      "CDC rules for dogs from low-risk countries require the dog to appear healthy on arrival and to be at least 6 months old.",
  },
  {
    title: "Readable microchip",
    detail:
      "The dog must have a microchip detectable by a universal scanner.",
  },
  {
    title: "Receipt validity and arrival",
    detail:
      "The receipt is valid 6 months from issue unless the dog visits a high-risk country or a different low-risk country, and it can be used for multiple entries. Dogs from these low-risk destinations can arrive at any U.S. airport, seaport, or land border.",
  },
  {
    title: "Cats",
    detail:
      "CDC dog import rules apply to dogs. Cats returning to the U.S. may still face state rules.",
  },
];

export const CDC_SOURCES: SourceLink[] = [
  {
    label: "CDC — dogs from rabies-free or low-risk countries",
    href: "https://www.cdc.gov/importation/dogs/rabies-free-low-risk-countries.html",
  },
  {
    label: "CDC Dog Import Form instructions",
    href: "https://www.cdc.gov/importation/dogs/dog-import-form-instructions.html",
  },
  {
    label: "CDC high-risk countries list",
    href: "https://www.cdc.gov/importation/dogs/high-risk-countries.html",
  },
];

export const DESTINATION_RULES: Record<DestinationId, DestinationRules> = {
  domestic: {
    id: "domestic",
    name: "Domestic US",
    summary:
      "APHIS does not regulate the interstate movement of pets by their owners. Domestic movement requirements are set by the receiving state or territory. Flying private within the continental U.S., your pet rides in the cabin with you, subject to the operator’s pet policy.",
    leadTime:
      "Confirm the destination state’s certificate of veterinary inspection and rabies rules with your veterinarian before departure. Do not assume a domestic trip needs no paperwork.",
    fees: [
      "No federal pet-import permit fee applies to interstate travel between continental U.S. states.",
    ],
    items: [
      {
        title: "Who sets the rules",
        detail:
          "USDA APHIS: “APHIS doesn't regulate the interstate movement of pets by their owners. Domestic movement requirements are set by the receiving State or Territory.”",
      },
      {
        title: "Health certificate",
        detail:
          "AVMA: most likely, a certificate of veterinary inspection (CVI) will be required by the authorities at destination. Many states require an up-to-date CVI from a licensed, accredited veterinarian.",
      },
      {
        title: "Federal quarantine",
        detail:
          "No federal quarantine program for pets moving between continental U.S. states was found. Quarantine-type programs apply to specific destinations such as Hawaii.",
      },
      {
        title: "Cabin travel",
        detail:
          "On a private charter the pet rides in the cabin with its owner, subject to the operator’s pet policy. Operator acceptance and fees vary.",
      },
      {
        title: "Breed and size",
        detail:
          "No federal breed ban for domestic interstate pet travel by owners was found. Individual operators may set their own pet policies. Confirm with the operator.",
      },
    ],
    alerts: [
      "Hawaii is not a continental destination and has its own program. Select Hawaii in this tool for those rules.",
      "State rules differ. Confirm current requirements with your veterinarian and the destination state.",
    ],
    sources: [
      {
        label: "USDA APHIS — state-to-state pet travel",
        href: "https://www.aphis.usda.gov/pet-travel/state-to-state",
      },
      {
        label: "AVMA — animal travel certificates",
        href: "https://www.avma.org/resources-tools/pet-owners/petcare/animal-travel-certificates-regulations-requirements",
      },
    ],
    returnToUs: false,
  },
  uk: {
    id: "uk",
    name: "United Kingdom",
    summary:
      "Pets entering Great Britain must use an APHA-approved carrier and route. A private charter can let the pet ride in the cabin, but the charter operator and arrival airport must still be on the UK approved charter list.",
    leadTime:
      "Rabies vaccination must be at least 21 full days before travel (vaccination day = day 0). The pet must enter Great Britain within 10 days of the certificate being issued, and APHIS endorsement must occur within 10 days of arrival. Original ink endorsement is mailed back, so build mailing time into the timeline.",
    fees: [
      "No UK pet-import permit fee is listed in the verified sources for this itinerary. Confirm current charges with your veterinarian and USDA APHIS.",
    ],
    items: [
      {
        title: "Approved charter operator and airport",
        detail:
          "Must use an APHA-approved carrier and route. GOV.UK keeps a separate charter-airlines list. Approval is per operator, not per airport. Farnborough and Biggin Hill are common examples, but approval depends on the operator.",
      },
      {
        title: "Cabin vs. cargo",
        detail:
          "GOV.UK: pets must travel as cargo on a plane unless you are flying on a chartered private plane (or the dog is a guide or assistance dog). The charter operator and arrival airport must still be on the approved charter list.",
      },
      {
        title: "Microchip",
        detail:
          "ISO-compliant microchip (ISO 11784/11785, 15 digits), implanted before or at the same time as the rabies vaccination.",
      },
      {
        title: "Rabies vaccine",
        detail:
          "At least 21 full days after the primary vaccination. Some vaccines need longer. The pet must be at least 12 weeks old at vaccination. A rabies blood test is not required from the USA.",
      },
      {
        title: "Great Britain pet health certificate",
        detail:
          "Completed by a USDA-accredited veterinarian and endorsed by USDA APHIS. Original ink endorsement is required. The owner or designated person signs the declaration on the final page.",
      },
      {
        title: "Certificate timing",
        detail:
          "GOV.UK: the pet must enter Great Britain within 10 days of the certificate being issued. APHIS: the non-commercial certificate is valid 30 days after the vet signs it, but APHIS endorsement must occur within 10 days of arrival in the UK.",
      },
      {
        title: "Non-commercial vs. commercial",
        detail:
          "Non-commercial: 5 or fewer pets traveling within 5 days of the owner or designated person. Otherwise a commercial certificate is required (valid 48 hours).",
      },
      {
        title: "Tapeworm treatment (dogs only)",
        detail:
          "Veterinary treatment no less than 24 hours and no more than 5 days (120 hours) before entering Great Britain. Must contain praziquantel or equivalent. APHIS: must be given by a USDA-accredited veterinarian.",
      },
      {
        title: "Banned breeds",
        detail:
          "GOV.UK: banned dog breeds cannot enter Great Britain unless the dog already has a valid Certificate of Exemption. Confirm the current list on GOV.UK before travel.",
      },
      {
        title: "If rules are not followed",
        detail: "Quarantine up to 4 months, at the owner’s expense.",
      },
    ],
    alerts: [
      "APHIS: Nobivac NXT Rabies does not meet UK entry requirements. Nobivac 1 and Nobivac 3 do.",
      "The charter operator and the arrival airport both have to be on the UK approved charter list.",
    ],
    sources: [
      {
        label: "GOV.UK — bring your pet to Great Britain",
        href: "https://www.gov.uk/bring-pet-to-great-britain",
      },
      {
        label: "GOV.UK — tapeworm treatment for dogs",
        href: "https://www.gov.uk/bring-pet-to-great-britain/tapeworm-treatment-dogs",
      },
      {
        label: "USDA APHIS — pet travel from the US to the UK",
        href: "https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-united-kingdom-great-britain-england-scotland",
      },
      {
        label: "GOV.UK — approved carriers and routes",
        href: "https://www.gov.uk/government/publications/pet-travel-approved-air-sea-and-rail-carriers-and-routes",
      },
      {
        label: "GOV.UK — approved air routes",
        href: "https://www.gov.uk/government/publications/pet-travel-approved-air-sea-and-rail-carriers-and-routes/approved-air-routes-for-pet-travel",
      },
    ],
    returnToUs: true,
  },
  eu: {
    id: "eu",
    name: "European Union",
    summary:
      "Non-commercial pet movements into the EU from a non-EU country now follow Commission Delegated Regulation (EU) 2026/131. APHIS: new EU non-commercial certificates are effective October 1, 2026.",
    leadTime:
      "Wait at least 21 days after primary rabies vaccination. The EU certificate is valid 10 days from endorsement until checks at the travellers’ point of entry. USDA endorsement must happen within 10 days of arrival. Original ink endorsement is required for France, so build mailing time into the timeline.",
    fees: [
      "No EU-wide pet-import permit fee is listed in the verified sources for this itinerary. Confirm current charges with your veterinarian and USDA APHIS.",
    ],
    items: [
      {
        title: "2026 certificate update",
        detail:
          "APHIS: new EU non-commercial certificates effective October 1, 2026, under the 2026 model (Regulation (EU) 2026/131 / 2026/705).",
      },
      {
        title: "Microchip",
        detail:
          "Implanted microchip; must be in place before or on the day of the rabies vaccination. ISO-compliant is recommended; a non-ISO chip needs its own reader or a second ISO chip.",
      },
      {
        title: "Rabies vaccine",
        detail:
          "Pet at least 12 weeks old at vaccination; wait at least 21 days after primary vaccination, or longer if the manufacturer requires. APHIS: for pets vaccinated in the U.S., a primary vaccination is valid only 1 year; a booster is required within 12 months.",
      },
      {
        title: "Rabies titer test",
        detail:
          "Not required from the United States. APHIS: rabies testing is not required for dogs, cats, and ferrets traveling to the EU from the United States.",
      },
      {
        title: "EU animal health certificate",
        detail:
          "Issued by a USDA-accredited veterinarian and endorsed by USDA APHIS, plus the owner’s written non-commercial declaration. Original ink endorsement is required for France.",
      },
      {
        title: "Entry point",
        detail:
          "Must pass through a designated travellers’ point of entry for document and identity checks.",
      },
      {
        title: "Tapeworm (dogs only, selected countries)",
        detail:
          "Required for Finland, Ireland, Malta, Northern Ireland, and Norway: 24–120 hours before entry. Not required for most EU destinations such as France, Italy, and Spain.",
      },
      {
        title: "Maximum pets",
        detail:
          "Up to 5 pets for non-commercial movement, with exceptions for competitions and shows.",
      },
    ],
    alerts: [
      "APHIS: Nobivac NXT Rabies does not meet EU entry requirements.",
      "New EU non-commercial certificates took effect October 1, 2026. Confirm you are using the current model.",
    ],
    sources: [
      {
        label: "EU Commission — non-commercial movement from non-EU countries",
        href: "https://food.ec.europa.eu/animals/movement-pets/eu-legislation/non-commercial-movement-non-eu-countries_en",
      },
      {
        label: "EU Commission — dogs, cats and ferrets",
        href: "https://food.ec.europa.eu/animals/movement-pets_en",
      },
      {
        label: "USDA APHIS — pet travel from the US to France / EU",
        href: "https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-france",
      },
      {
        label: "USDA APHIS — EU pet passports",
        href: "https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/european-union-eu-pet-passports",
      },
      {
        label: "French Customs — travelling with a dog, cat or ferret",
        href: "https://www.douane.gouv.fr/demarche/vous-voyagez-avec-un-chien-chat-ou-furet",
      },
    ],
    returnToUs: true,
  },
  hawaii: {
    id: "hawaii",
    name: "Hawaii",
    summary:
      "Hawaii has its own animal quarantine program. Prep realistically takes months: two rabies vaccines, a FAVN blood test, and a 30-day wait after the lab receives the sample. Start early.",
    leadTime:
      "Two rabies vaccinations more than 30 days apart; most recent more than 30 days before arrival. FAVN waiting period is 30 days after the lab receives the blood sample, completed before arrival. Honolulu documents must reach AQS 10+ days before arrival. Neighbor-island direct arrivals need documents 30+ days before arrival.",
    fees: [
      "Honolulu Direct Airport Release: $185, or $244 if documents arrive late.",
      "5 Day or Less program fee: $244.",
      "Neighbor Island Inspection Permit: $165.",
      "Early arrival penalty: $14.30 per day plus the $244 program fee.",
    ],
    items: [
      {
        title: "Microchip",
        detail:
          "Required before the FAVN blood test. Must scan and be readable, or the pet goes to 120-day quarantine.",
      },
      {
        title: "Two rabies vaccinations",
        detail:
          "Two rabies vaccinations in the pet’s lifetime, given more than 30 days apart. The most recent must be more than 30 days before arrival and not expired.",
      },
      {
        title: "FAVN rabies antibody test",
        detail:
          "OIE-FAVN test at an approved lab (Auburn, Kansas State, Missouri, or a DOD lab). Result at least 0.5 IU/ml. Valid 36 months.",
      },
      {
        title: "30-day waiting period",
        detail:
          "30 days after the lab receives the blood sample (count starts the day after receipt), completed before arrival. Arriving early means quarantine.",
      },
      {
        title: "Honolulu Direct Airport Release",
        detail:
          "Documents must reach AQS 10+ days before arrival. Fee $185, or $244 if documents arrive late.",
      },
      {
        title: "Health certificate",
        detail:
          "Original health certificate in English issued within 14 days of arrival; tick treatment by a veterinarian within 14 days of arrival recorded on it.",
      },
      {
        title: "Neighbor islands",
        detail:
          "Flying directly to Kona (KOA), Kahului (OGG), or Lihue (LIH) requires a Neighbor Island Inspection Permit. Documents 30+ days before arrival. Fee $165. Must pre-book an approved private vet facility on that island for inspection. Printed permit needed to board. No permit needed for Honolulu.",
      },
      {
        title: "New World Screwworm (2026)",
        detail:
          "All animals entering Hawaii, including dogs and cats, need a health certificate with the statement that all animals were inspected and found free of evidence of New World Screwworm infestation. Extra treatment rules apply to pets from affected states.",
      },
    ],
    alerts: [
      "The published Hawaii process describes airline handling. It does not spell out private-charter arrival procedures. Confirm with the Animal Quarantine Station (rabiesfree@hawaii.gov) before travel.",
      "A neighbor-island direct arrival needs a private vet inspection booked in advance.",
    ],
    sources: [
      {
        label: "Hawaii HDOA — Animal Quarantine Station info",
        href: "https://hdoa.hawaii.gov/ai/aqs/aqs-info/",
      },
      {
        label: "Hawaii — 5 Day or Less program FAQ",
        href: "https://dab.hawaii.gov/ai/aqs/faq-for-five-day-or-less-program/",
      },
      {
        label: "Hawaii Checklist 1 — Honolulu Direct Airport Release",
        href: "https://hdoa.hawaii.gov/ai/files/2023/06/Checklist-1-06.13.2023.pdf",
      },
      {
        label: "Hawaii Checklist 2 — Neighbor islands",
        href: "https://dab.hawaii.gov/ai/files/2024/01/Checklist-2_01.17.2024.pdf",
      },
    ],
    returnToUs: false,
  },
  bahamas: {
    id: "bahamas",
    name: "Bahamas",
    summary:
      "An import permit is required in advance from BAHFSA. From January 1, 2027, pet dogs and cats need an export health certificate electronically signed by a U.S.-licensed veterinarian, and it does not need APHIS endorsement.",
    leadTime:
      "APHIS: apply for the import permit at least 4 weeks ahead. Clinical exam within 10 days before export. Notify Veterinary Services at least 24 hours before arrival. Age at least 6 months.",
    fees: [
      "An import permit is required. Confirm the current BAHFSA permit fee with the authority before travel.",
    ],
    items: [
      {
        title: "Import permit",
        detail:
          "Required in advance from BAHFSA. APHIS: apply at least 4 weeks ahead. Permit valid for a single entry within 6 months of issue.",
      },
      {
        title: "Health certificate — January 1, 2027 change",
        detail:
          "Dogs from low-risk countries: health certificate issued by a registered veterinarian. From January 1, 2027, USDA APHIS: the certificate must be electronically signed by a U.S.-licensed veterinarian and does not need APHIS endorsement. The import permit is still required.",
      },
      {
        title: "Exam timing",
        detail:
          "BAHFSA: the pre-export clinical exam is within 10 days before export.",
      },
      {
        title: "Age, microchip, and rabies",
        detail:
          "Pet at least 6 months old. ISO-compliant microchip implanted before rabies vaccination. Rabies given at 12 weeks of age or older; a 1-year vaccine not more than 10 months and not less than 1 month before import; a 3-year vaccine not more than 34 months and not less than 1 month before import.",
      },
      {
        title: "Other vaccines",
        detail:
          "Dogs: distemper, parvovirus, leptospirosis, hepatitis, and parainfluenza at least 10 days before export. Cats: rhinotracheitis, panleukopenia, feline leukemia, and calicivirus.",
      },
      {
        title: "Parasites and arrival notice",
        detail:
          "Internal and external parasite treatment; exam for larvae/myiasis. Notify Veterinary Services Unit at least 24 hours before arrival.",
      },
      {
        title: "Banned breeds",
        detail:
          "Dogs: Pit Bull, Presa Canario, Cane Corso, American Bully, Dogo Argentino, Staffordshire Terrier, and crosses. Cats: Bengal, Chausie, Savannah, and crosses.",
      },
    ],
    alerts: [
      "From January 1, 2027, the Bahamas health certificate must be electronically signed by a U.S.-licensed veterinarian. Re-check the APHIS page after that date.",
      "The pre-export exam window is 10 days, not 48 hours.",
      "Extra protocols apply to animals from New World Screwworm-infested zones.",
    ],
    sources: [
      {
        label: "USDA APHIS — pet travel from the US to the Bahamas",
        href: "https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-bahamas",
      },
      {
        label: "BAHFSA — cats and dogs import conditions",
        href: "https://bahfsabahamas.com/product-cats-and-dogs",
      },
    ],
    returnToUs: true,
  },
  tci: {
    id: "tci",
    name: "Turks & Caicos",
    summary:
      "An import permit is required from the Department of Agriculture. The international health certificate must be endorsed by APHIS with original ink, and dogs generally must be spayed or neutered.",
    leadTime:
      "Border Force: permit processing takes about 48 hours once a complete application is received. The health certificate is valid 10 days from issue and must be endorsed before the permit application is submitted. Give 48 hours’ notice of arrival.",
    fees: [
      "An import permit is required. Confirm the current Department of Agriculture fee before travel.",
    ],
    items: [
      {
        title: "Import permit",
        detail:
          "Required from the Department of Agriculture. First-time entry is a single-entry permit. Processing takes about 48 hours once a complete application is received.",
      },
      {
        title: "International health certificate",
        detail:
          "Issued by a USDA-accredited veterinarian and endorsed by APHIS. Original ink endorsement required. Valid 10 days from issue; must be endorsed before the permit application is submitted.",
      },
      {
        title: "Microchip and rabies titer",
        detail:
          "Microchip required and readable. Certificate requires a rabies antibody titer (FAVN) of at least 0.5 IU/ml, sampled not less than 30 days after vaccination. Animals from the USA or Canada only need the titer once in their lifetime, provided boosters are kept current.",
      },
      {
        title: "Tick and tapeworm treatment",
        detail:
          "Tick and tapeworm (praziquantel) treatment within 14 days of shipment.",
      },
      {
        title: "Spay or neuter",
        detail:
          "Dogs must be spayed or neutered unless the importer holds a breeder’s license.",
      },
      {
        title: "Prohibited and restricted breeds",
        detail:
          "Prohibited breeds include Dogo Argentino, American Pit Bull Terrier, American Bulldog, American Staffordshire Terrier, Japanese Tosa, Presa Canario, Fila Brasileiro, and crosses. A separate restricted list includes Rottweiler, Bullmastiff, and Boerboel — contact Turks & Caicos first.",
      },
    ],
    alerts: [
      "Original ink APHIS endorsement is required. Build mailing time into the timeline.",
    ],
    sources: [
      {
        label: "USDA APHIS — pet travel from the US to Turks & Caicos",
        href: "https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-turks-caico-islands",
      },
      {
        label: "APHIS Turks & Caicos health certificate",
        href: "https://www.aphis.usda.gov/sites/default/files/turks-caicos-dog-cat.pdf",
      },
      {
        label: "TCI Border Force — pets",
        href: "https://borderforce.gov.tc/pets-food-plants",
      },
    ],
    returnToUs: true,
  },
  cayman: {
    id: "cayman",
    name: "Cayman Islands",
    summary:
      "An import permit is required from the Cayman Islands Department of Agriculture. Pets from the U.S. mainland still need a rabies titer (FAVN). Cayman rules were revised effective October 1, 2026.",
    leadTime:
      "Application can start up to 6 months ahead. Permit processed within 3 working days of complete documents. Titer blood draw within the past 12 months but no sooner than 2 months before export. Certificate valid 14 days. Give 48 hours’ notice of arrival. Titer plus the 2-month wait means Cayman prep can take several months.",
    fees: ["Import permit: CI$50 (US$61) single entry."],
    items: [
      {
        title: "Import permit",
        detail:
          "Required from the Cayman Islands Department of Agriculture. Application can start up to 6 months ahead. Processed within 3 working days of complete documents. Fee CI$50 (US$61) single entry.",
      },
      {
        title: "Health certificate",
        detail:
          "Issued by a USDA-accredited veterinarian. APHIS endorsement is not required. Original must be presented on arrival. Certificate valid 14 days.",
      },
      {
        title: "Microchip, then rabies",
        detail: "ISO microchip first, then rabies vaccination.",
      },
      {
        title: "Rabies titer (FAVN) for U.S. mainland pets",
        detail:
          "Required for pets from the U.S. mainland. The September 2026 certificate says pets exporting from the U.S. (not Hawaii or Puerto Rico) need a titer from a blood draw within the past 12 months but no sooner than 2 months before export, result at least 0.5 IU/ml. Hawaii-origin pets are exempt; Puerto Rico is 3 months. The October 1, 2026 revision removed the titer only for no-rabies-risk territories such as the UK.",
      },
      {
        title: "Tick and tapeworm treatment",
        detail:
          "Tick and tapeworm (praziquantel 5 mg/kg) treatment within 14 days of travel.",
      },
      {
        title: "Prohibited dogs",
        detail:
          "First-time entry: Pit Bull Terrier, Dogo Argentino, Fila Brasileiro, Japanese Tosa, and fighting-lineage breeds or types. Breed declaration and color photo required.",
      },
    ],
    alerts: [
      "Cayman rules were revised effective October 1, 2026. Pets from the U.S. mainland still need a rabies titer.",
    ],
    sources: [
      {
        label: "USDA APHIS — pet travel from the US to the Cayman Islands",
        href: "https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-cayman-islands",
      },
      {
        label: "APHIS Cayman Islands health certificate (September 2026)",
        href: "https://www.aphis.usda.gov/sites/default/files/cayman-islands-dog-cat.pdf?v=1790796773",
      },
      {
        label: "Cayman Department of Agriculture advisory (August 31, 2026)",
        href: "http://doa.gov.ky/wp-content/uploads/2026/09/Press-Release-DoA-Advisory-on-Revision-to-the-Importation-Conditions-for-Dogs-and-Cats.pdf",
      },
    ],
    returnToUs: true,
  },
  anguilla: {
    id: "anguilla",
    name: "Anguilla",
    summary:
      "An import permit is required. Apply at least 2 weeks before travel. The health certificate must be endorsed by USDA. No titer requirement was found in the verified sources.",
    leadTime:
      "Apply for the import permit at least 2 weeks before travel. Permit valid 1 month. Rabies vaccination at least 30 days before travel. Health certificate valid 14 days. Negative fecal flotation and internal parasite treatment within 21 days; external parasite treatment within 14 days.",
    fees: ["Import permit: EC$35 / US$13.02 (US$15 by card)."],
    items: [
      {
        title: "Import permit",
        detail:
          "Required. Apply at least 2 weeks before travel. Permit valid 1 month. Fee EC$35 / US$13.02 (US$15 by card).",
      },
      {
        title: "Health certificate",
        detail:
          "Issued by a USDA-accredited veterinarian and endorsed by USDA. Valid 14 days.",
      },
      {
        title: "Age, microchip, and rabies",
        detail:
          "Pets must be 13 weeks or older. ISO microchip. Rabies vaccination at least 30 days before travel and within vaccine validity (12–36 months). A 3-year vaccine is accepted.",
      },
      {
        title: "Core vaccines",
        detail: "Dogs: DHLPP / Lyme and related cores. Cats: FVRCP / FeLV.",
      },
      {
        title: "Parasites and health history",
        detail:
          "Negative fecal flotation within 21 days; internal parasite treatment within 21 days; external parasite treatment within 14 days. No contact with infectious animals in the past 60 days.",
      },
      {
        title: "Temporary dog license",
        detail:
          "Visitors need a temporary dog license from Inland Revenue (up to 3 months).",
      },
      {
        title: "Prohibited dogs",
        detail:
          "Pit bull terrier types and “ferocious dogs” are prohibited under the Anguilla Dog Act.",
      },
    ],
    alerts: [
      "No titer requirement was found in the verified Anguilla sources. Confirm current rules with a USDA-accredited veterinarian before travel.",
    ],
    sources: [
      {
        label: "USDA APHIS — pet travel from the US to Anguilla",
        href: "https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-anguilla",
      },
      {
        label: "APHIS Anguilla health certificate",
        href: "https://www.aphis.usda.gov/sites/default/files/anguilla-dog-cat.pdf",
      },
      {
        label: "Government of Anguilla — pet import permit",
        href: "https://gov.ai/document/nationalresources/Import%20permit%20Pet%20(Cat%20&%20Dog).pdf",
      },
    ],
    returnToUs: true,
  },
};

const DOG_ONLY_TITLES = new Set([
  "Tapeworm treatment (dogs only)",
  "Tapeworm (dogs only, selected countries)",
  "Spay or neuter",
  "Temporary dog license",
  "Prohibited dogs",
  "Prohibited and restricted breeds",
]);

export function rulesFor(destination: DestinationId, species: PetSpecies) {
  const rules = DESTINATION_RULES[destination];
  const items = rules.items
    .filter((item) => {
      if (species !== "cat") return true;
      if (DOG_ONLY_TITLES.has(item.title)) return false;
      if (item.title === "Banned breeds" && destination === "uk") return false;
      return true;
    })
    .map((item) => {
      if (species === "cat" && item.title === "Banned breeds" && destination === "bahamas") {
        return {
          title: "Banned cat breeds",
          detail: "Cats: Bengal, Chausie, Savannah, and crosses.",
        };
      }
      if (species === "cat" && item.title === "Other vaccines") {
        return {
          title: "Other vaccines",
          detail:
            "Cats: rhinotracheitis, panleukopenia, feline leukemia, and calicivirus.",
        };
      }
      if (species === "dog" && item.title === "Other vaccines" && destination === "bahamas") {
        return {
          title: "Other vaccines",
          detail:
            "Dogs: distemper, parvovirus, leptospirosis, hepatitis, and parainfluenza at least 10 days before export.",
        };
      }
      if (species === "cat" && item.title === "Core vaccines") {
        return { title: "Core vaccines", detail: "Cats: FVRCP / FeLV." };
      }
      if (species === "dog" && item.title === "Core vaccines") {
        return {
          title: "Core vaccines",
          detail: "Dogs: DHLPP / Lyme and related cores.",
        };
      }
      return item;
    });

  return { ...rules, items };
}

export { CDC_RETURN };
