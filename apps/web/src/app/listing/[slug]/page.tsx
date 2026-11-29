import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatBDT, getListing } from "@/lib/api";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = await getListing((await params).slug);
  if (!listing) return { title: "Listing not found" };
  return {
    title: listing.title,
    description: listing.description.slice(0, 155),
    alternates: { canonical: `/listing/${listing.slug}` },
  };
}

export default async function ListingPage({ params }: Props) {
  const listing = await getListing((await params).slug);
  if (!listing) notFound();

  const facts: [string, string][] = [];
  if (listing.property) {
    const p = listing.property;
    facts.push(["Type", p.type]);
    if (p.size) facts.push(["Size", `${p.size} ${p.size_unit ?? ""}`]);
    if (p.bedrooms) facts.push(["Bedrooms", String(p.bedrooms)]);
    if (p.bathrooms) facts.push(["Bathrooms", String(p.bathrooms)]);
  }
  if (listing.car) {
    const c = listing.car;
    facts.push(
      ["Make", c.make],
      ["Model", c.model],
      ["Year", String(c.year)],
      ["Condition", c.condition],
    );
    if (c.mileage_km !== null)
      facts.push(["Mileage", `${c.mileage_km.toLocaleString("en-IN")} km`]);
    if (c.fuel) facts.push(["Fuel", c.fuel]);
    if (c.transmission) facts.push(["Transmission", c.transmission]);
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-8">
      <p className="text-sm text-subtle">{listing.location?.name}</p>
      <h1 className="mt-1 text-2xl font-bold">{listing.title}</h1>
      <p className="mt-2 text-2xl font-bold text-brand">
        {formatBDT(listing.price)}
        {listing.purpose === "rent" && (
          <span className="text-base font-normal text-subtle"> /month</span>
        )}
        {listing.price_negotiable && (
          <span className="ml-2 text-sm font-normal text-subtle">
            Negotiable
          </span>
        )}
      </p>
      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {facts.map(([k, v]) => (
          <div key={k} className="rounded-lg border border-line bg-surface p-3">
            <dt className="text-xs text-subtle">{k}</dt>
            <dd className="font-medium capitalize">{v}</dd>
          </div>
        ))}
      </dl>
      <h2 className="mt-8 text-lg font-semibold">Description</h2>
      <p className="mt-2 whitespace-pre-line">{listing.description}</p>
    </article>
  );
}
