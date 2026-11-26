import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/logo-stacked.png"
            alt="Asset Index home"
            width={454}
            height={400}
            priority
            className="h-16 w-auto sm:h-20"
          />
        </Link>
        <nav className="flex flex-wrap justify-end gap-x-2.5 gap-y-1 text-sm sm:gap-x-4">
          <Link href="/search?vertical=property&purpose=sale">Buy</Link>
          <Link href="/search?vertical=property&purpose=rent">Rent</Link>
          <Link href="/search?vertical=car">Cars</Link>
          <Link href="/valuation" className="whitespace-nowrap">
            Price check
          </Link>
          <Link href="/about" className="whitespace-nowrap">
            About us
          </Link>
          <Link
            href="/post-property"
            className="whitespace-nowrap rounded-md bg-brand px-2.5 py-1 font-semibold text-on-brand"
          >
            Post free ad
          </Link>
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
          <span>
            © Asset Index. Land, flats, houses and cars across Bangladesh.
          </span>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <a href="tel:+8801971871496" className="hover:text-brand">
              01971-871496
            </a>
            <a
              href="mailto:bdproperty16@gmail.com"
              className="hover:text-brand"
            >
              bdproperty16@gmail.com
            </a>
            <Link href="/valuation" className="hover:text-brand">
              Price check
            </Link>
            <Link href="/about" className="hover:text-brand">
              About us
            </Link>
            <Link href="/advertise" className="hover:text-brand">
              Advertise with us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
