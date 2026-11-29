// Guides written for Asset Index. They are general information, not legal or
// financial advice, and avoid figures that change (rates, fees, tax rules).
// Market news will come from the admin panel once it exists.

export interface Guide {
  slug: string;
  title: string;
  summary: string;
  topic: "Buying" | "Renting" | "Cars" | "Basics";
  updated: string; // ISO date
  sections: { heading: string; points: string[] }[];
}

export const GUIDES: Guide[] = [
  {
    slug: "land-papers-checklist",
    title: "Checking land papers before you pay",
    summary:
      "The documents to ask for, and what to compare, before you pay a deposit on a plot or a flat.",
    topic: "Buying",
    updated: "2026-11-29",
    sections: [
      {
        heading: "Ask the seller for these",
        points: [
          "The title deed, and the earlier deeds that show how the seller came to own it.",
          "The record of rights (khatian) for the plot, and the mutation papers in the seller's name.",
          "Recent land tax receipts.",
          "For a flat: the approved building plan and the agreement between the landowner and the developer.",
        ],
      },
      {
        heading: "Compare before you trust",
        points: [
          "The name, plot number and area should match across the deed, khatian and mutation.",
          "Check the papers at the land office, not only the photocopies you are given.",
          "Visit the plot and confirm the boundaries with neighbours.",
          "Ask whether the land is mortgaged or under any court case.",
        ],
      },
      {
        heading: "Before you sign",
        points: [
          "Have a property lawyer read every paper.",
          "Pay by bank transfer or cheque so there is a record, never cash only.",
          "Keep copies of everything you sign.",
        ],
      },
    ],
  },
  {
    slug: "renting-a-flat-checklist",
    title: "Renting a flat: a checklist for the first visit",
    summary:
      "What to look at, what to ask the owner, and what to put in writing before you move in.",
    topic: "Renting",
    updated: "2026-11-29",
    sections: [
      {
        heading: "On the visit",
        points: [
          "Run the taps and check water pressure on your floor.",
          "Ask how many hours of gas and electricity the building usually gets, and whether there is a generator or lift backup.",
          "Look for damp on walls and ceilings, especially near bathrooms.",
          "Check the main door lock and who else holds keys.",
        ],
      },
      {
        heading: "Ask the owner",
        points: [
          "What the rent includes: service charge, gas, water, parking.",
          "How much advance is needed and when it is returned.",
          "How much notice either side must give.",
        ],
      },
      {
        heading: "Put it in writing",
        points: [
          "Sign a rental agreement with the rent, advance, notice period and who pays for repairs.",
          "Get a receipt for every payment.",
          "Take dated photos of the flat when you move in.",
        ],
      },
    ],
  },
  {
    slug: "used-car-checklist",
    title: "Buying a used car: what to check",
    summary:
      "Papers, a test drive and a mechanic's look: the three things to do before you hand over money.",
    topic: "Cars",
    updated: "2026-11-29",
    sections: [
      {
        heading: "Papers",
        points: [
          "The registration certificate should be in the seller's name, or come with the transfer papers.",
          "Check that tax token, fitness and insurance are up to date.",
          "Match the chassis and engine numbers on the car with the papers.",
        ],
      },
      {
        heading: "Test drive",
        points: [
          "Start the engine cold and listen for knocking or smoke.",
          "Drive in traffic and on an open road; test the brakes, gears and air conditioning.",
          "Look under the car for oil leaks after the drive.",
        ],
      },
      {
        heading: "Before you pay",
        points: [
          "Ask a mechanic you trust to inspect it.",
          "Compare the price with similar cars of the same year and mileage on Asset Index.",
          "Complete the ownership transfer through the official process, not only a signed note.",
        ],
      },
    ],
  },
  {
    slug: "land-units-explained",
    title: "Katha, decimal, bigha and square feet",
    summary:
      "How the land units in Bangladeshi listings relate to each other, and why you should confirm them locally.",
    topic: "Basics",
    updated: "2026-11-29",
    sections: [
      {
        heading: "The units Asset Index uses",
        points: [
          "1 katha = 720 square feet.",
          "1 decimal = 435.6 square feet (one hundredth of an acre).",
          "1 bigha = 20 katha = 14,400 square feet.",
        ],
      },
      {
        heading: "Why to double-check",
        points: [
          "Local practice can differ from these values in some parts of the country, especially for bigha.",
          "Always confirm the area in the deed and khatian, not only in the advert.",
          "When you compare prices, compare them per the same unit.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug) ?? null;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
