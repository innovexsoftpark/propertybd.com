// Small client for the PropertyBD Laravel API.
// The API base URL comes from NEXT_PUBLIC_API_URL (see .env.example).

export type Vertical = "property" | "car";
export type Purpose = "sale" | "rent";

export interface Location {
  id: number;
  name: string;
  slug: string;
  type: "division" | "district" | "area";
}

export interface PropertyDetails {
  type: "land" | "flat" | "house" | "commercial";
  size: number | null;
  size_unit: "sqft" | "katha" | "decimal" | "bigha" | null;
  bedrooms: number | null;
  bathrooms: number | null;
}

export interface CarDetails {
  make: string;
  model: string;
  year: number;
  mileage_km: number | null;
  fuel: string | null;
  transmission: string | null;
  condition: "new" | "reconditioned" | "used";
}

export interface Listing {
  id: number;
  slug: string;
  vertical: Vertical;
  purpose: Purpose;
  title: string;
  description: string;
  price: number;
  price_negotiable: boolean;
  location: Location | null;
  address: string | null;
  published_at: string | null;
  property: PropertyDetails | null;
  car: CarDetails | null;
}

interface Paginated<T> {
  data: T[];
  meta: { current_page: number; last_page: number; total: number };
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

async function get<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    // API not running (for example during a static build): show empty states.
    return null;
  }
}

export interface SearchParams {
  vertical?: Vertical;
  purpose?: Purpose;
  type?: string;
  location?: string;
  q?: string;
  min_price?: string;
  max_price?: string;
  page?: string;
}

export async function searchListings(params: SearchParams = {}) {
  const qs = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== "") as [string, string][],
  ).toString();
  return get<Paginated<Listing>>(`/listings${qs ? `?${qs}` : ""}`);
}

export async function getListing(slug: string) {
  const res = await get<{ data: Listing }>(`/listings/${encodeURIComponent(slug)}`);
  return res?.data ?? null;
}

export async function getLocations() {
  const res = await get<{ data: Location[] }>(`/locations`);
  return res?.data ?? [];
}

// Formats a BDT amount the way it is usually read in Bangladesh (lakh / crore).
export function formatBDT(amount: number): string {
  if (amount >= 10_000_000) return `৳ ${trim(amount / 10_000_000)} Crore`;
  if (amount >= 100_000) return `৳ ${trim(amount / 100_000)} Lakh`;
  return `৳ ${amount.toLocaleString("en-IN")}`;
}

function trim(n: number) {
  return Number(n.toFixed(2)).toString();
}
