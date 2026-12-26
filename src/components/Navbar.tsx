import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/our-work", label: "Our Work" },
  { href: "/civic-guides", label: "Civic Guides." },
  { href: "/partner", label: "Partner with Us" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar({ activeHref }: { activeHref?: string }) {
  return (
    <header className="absolute inset-x-0 top-0 z-20 pt-6">
      <div className="mx-auto w-full max-w-[1240px] px-6">
        <nav className="flex items-center justify-between rounded-full bg-white/95 px-8 py-4 shadow-[0_2px_12px_rgba(23,23,28,0.06)] backdrop-blur">
          <Link href="/" aria-label="The Right Assembly home">
            <Image
              src="/images/logo.png"
              alt="The Right Assembly"
              width={138}
              height={38}
              priority
              className="h-10 w-auto"
            />
          </Link>

          <ul className="hidden items-center gap-8 text-[15px] font-medium text-ink lg:flex">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={
                    href === activeHref
                      ? "text-brand-purple"
                      : "transition-colors hover:text-brand-purple"
                  }
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/donate"
            className="rounded-full border-2 border-brand-purple px-6 py-2 text-[15px] font-semibold text-ink transition-colors hover:bg-brand-purple hover:text-white"
          >
            Donate
          </Link>
        </nav>
      </div>
    </header>
  );
}
