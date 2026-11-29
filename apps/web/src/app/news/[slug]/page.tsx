import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, formatDate, getGuide } from "@/lib/guides";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  return g ? { title: g.title, description: g.summary } : {};
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();

  return (
    <article className="mx-auto max-w-2xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-subtle">
        <Link href="/news" className="hover:text-brand">
          Guides and news
        </Link>{" "}
        › {g.topic}
      </nav>
      <h1 className="mt-3 text-3xl font-bold text-balance">{g.title}</h1>
      <p className="mt-2 text-subtle">{g.summary}</p>
      <p className="mt-2 text-xs text-subtle">
        Updated {formatDate(g.updated)}
      </p>

      {g.sections.map((s) => (
        <section key={s.heading} className="mt-8">
          <h2 className="text-xl font-semibold">{s.heading}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            {s.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-10 rounded-lg bg-brand/10 p-4 text-sm">
        This guide is general information, not legal or financial advice. Rules
        and practice change, so check with a lawyer, your bank or the relevant
        office before you decide.
      </p>
    </article>
  );
}
