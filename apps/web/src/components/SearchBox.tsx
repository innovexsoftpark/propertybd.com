"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Tab = "buy" | "rent" | "cars";

const TABS: { id: Tab; label: string }[] = [
  { id: "buy", label: "Buy" },
  { id: "rent", label: "Rent" },
  { id: "cars", label: "Cars" },
];

export function SearchBox() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("buy");
  const [q, setQ] = useState("");
  const [type, setType] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (tab === "cars") params.set("vertical", "car");
    else {
      params.set("vertical", "property");
      params.set("purpose", tab === "rent" ? "rent" : "sale");
      if (type) params.set("type", type);
    }
    if (q.trim()) params.set("q", q.trim());
    router.push(`/search?${params.toString()}`);
  }

  return (
    <form
      onSubmit={submit}
      className="w-full max-w-2xl rounded-2xl bg-surface p-4 shadow-lg"
    >
      <div role="tablist" className="mb-3 flex gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${
              tab === t.id
                ? "bg-brand text-on-brand"
                : "bg-muted text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        {tab !== "cars" && (
          <select
            aria-label="Property type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-lg border border-line bg-surface px-3 py-2.5 text-sm"
          >
            <option value="">All types</option>
            <option value="flat">Flat</option>
            <option value="house">House</option>
            <option value="land">Land</option>
            <option value="commercial">Commercial</option>
          </select>
        )}
        <input
          aria-label="Search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={
            tab === "cars"
              ? "Make or model, e.g. Toyota Axio"
              : "Area, e.g. Dhanmondi"
          }
          className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 py-2.5 text-sm"
        />
        <button
          type="submit"
          className="rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-on-brand"
        >
          Search
        </button>
      </div>
    </form>
  );
}
