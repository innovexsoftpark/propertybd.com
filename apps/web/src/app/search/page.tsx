import type { Metadata } from "next";
import { ListingCard } from "@/components/ListingCard";
import { searchListings, type SearchParams } from "@/lib/api";

type Props = { searchParams: Promise<SearchParams> };

function heading(p: SearchParams) {
  if (p.vertical === "car") return "Cars for sale";
  const what = p.type
    ? `${p.type[0].toUpperCase()}${p.type.slice(1)}s`
    : "Properties";
  return `${what} ${p.purpose === "rent" ? "for rent" : p.purpose === "sale" ? "for sale" : ""}`.trim();
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  return { title: heading(await searchParams) };
}

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const result = await searchListings(params);
  const listings = result?.data ?? [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold">{heading(params)}</h1>
      <p className="mb-6 text-sm text-subtle">
        {result
          ? `${result.meta.total} results`
          : "Search is not available right now."}
      </p>
      {listings.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line p-8 text-center text-subtle">
          No listings match this search yet.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
