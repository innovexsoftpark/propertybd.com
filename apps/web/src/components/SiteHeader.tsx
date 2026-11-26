import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <Image src="/logo-mark.png" alt="" width={40} height={40} priority />
          <span>
            Property<span className="text-brand">BD</span>
          </span>
        </Link>
        <nav className="flex gap-4 text-sm">
          <Link href="/search?vertical=property&purpose=sale">Buy</Link>
          <Link href="/search?vertical=property&purpose=rent">Rent</Link>
          <Link href="/search?vertical=car">Cars</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-subtle">
        © PropertyBD. Land, flats, houses and cars across Bangladesh.
      </div>
    </footer>
  );
}
