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
            <a
              href="https://www.linkedin.com/in/asset-index-6a4148453/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Asset Index on LinkedIn (opens in a new tab)"
              className="inline-flex items-center gap-1 hover:text-brand"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
              >
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
              </svg>
              LinkedIn
            </a>
            <a
              href="https://www.facebook.com/assetindexbd"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Asset Index on Facebook (opens in a new tab)"
              className="inline-flex items-center gap-1 hover:text-brand"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
              >
                <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
              </svg>
              Facebook
            </a>
            <a
              href="https://www.youtube.com/@assetindex-g6r"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Asset Index on YouTube (opens in a new tab)"
              className="inline-flex items-center gap-1 hover:text-brand"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
              >
                <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
              </svg>
              YouTube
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
