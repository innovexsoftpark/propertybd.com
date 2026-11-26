import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-lg font-bold sm:text-xl">
          <Image src="/logo-mark.png" alt="" width={40} height={40} priority className="h-8 w-8 sm:h-10 sm:w-10" />
          <span>
            Property<span className="text-brand">BD</span>
          </span>
        </Link>
        <nav className="flex gap-2.5 text-sm sm:gap-4">
          <Link href="/search?vertical=property&purpose=sale">Buy</Link>
          <Link href="/search?vertical=property&purpose=rent">Rent</Link>
          <Link href="/search?vertical=car">Cars</Link>
          <Link href="/advertise" className="font-semibold text-brand">Advertise</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-subtle">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>© PropertyBD. Land, flats, houses and cars across Bangladesh.</span>
          <Link href="/advertise" className="hover:text-brand">Advertise with us</Link>
        </div>
      </div>
    </footer>
  );
}
