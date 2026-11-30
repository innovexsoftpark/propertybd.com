import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "./MobileMenu";

const NAV = [
  { href: "/search?vertical=property&purpose=sale", label: "Buy" },
  { href: "/search?vertical=property&purpose=rent", label: "Rent" },
  { href: "/search?vertical=car", label: "Cars" },
  { href: "/home-loan", label: "Home loan" },
  { href: "/valuation-tool", label: "Valuation Tool" },
  { href: "/news", label: "Guides" },
  { href: "/advertise", label: "Advertise" },
];

// The phone menu has room for the pages the desktop bar leaves out.
const MOBILE_NAV = [
  ...NAV,
  { href: "/about", label: "About us" },
  { href: "/login", label: "Log in" },
];

export function SiteHeader() {
  return (
    <header className="relative border-b border-line bg-surface">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 lg:h-24">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/logo-stacked.png"
            alt="Asset Index home"
            width={454}
            height={400}
            priority
            className="h-16 w-auto lg:h-20"
          />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[15px] xl:gap-8 font-medium">
            {NAV.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="whitespace-nowrap py-2 hover:text-brand"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden whitespace-nowrap px-2 py-2.5 text-sm font-semibold hover:text-brand sm:block"
          >
            Log in
          </Link>
          <Link
            href="/post-property"
            className="whitespace-nowrap rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-on-brand"
          >
            Post free ad
          </Link>
          <MobileMenu links={MOBILE_NAV} />
        </div>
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
              href="mailto:info.assetindex@gmail.com"
              className="hover:text-brand"
            >
              info.assetindex@gmail.com
            </a>
            <Link href="/home-loan" className="hover:text-brand">
              Home loan
            </Link>
            <Link href="/valuation-tool" className="hover:text-brand">
              Valuation Tool
            </Link>
            <Link href="/news" className="hover:text-brand">
              Guides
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
