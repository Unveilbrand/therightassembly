import Image from "next/image";
import Link from "next/link";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/our-work", label: "Our Work" },
  { href: "/civic-guides", label: "Voter & Civic Education" },
  { href: "/contact", label: "Contact Us" },
];

const FOCUS_AREAS = [
  "Voter Participation",
  "Civic Education",
  "Youth Engagement",
  "Democratic Awareness",
  "Community Empowerment",
];

const SOCIALS = [
  { icon: "/images/linkedin_icon.png", label: "LinkedIn" },
  { icon: "/images/instagram_icon.svg", label: "Instagram" },
  { icon: "/images/facebook_icon.svg", label: "Facebook" },
  { icon: "/images/twitter_icon.svg", label: "X" },
  { icon: "/images/youtube_icon.svg", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-purple text-white">
      <div className="mx-auto w-full max-w-[1240px] px-6 pt-16 pb-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.9fr_1fr_1.1fr] lg:gap-8">
          <div>
            <h2 className="font-display text-[40px] leading-[1.05] font-extrabold tracking-tight uppercase sm:text-[48px]">
              Support
              <span className="block">Our Work</span>
            </h2>
            <p className="mt-6 max-w-[380px] text-[14px] leading-relaxed font-medium text-white/80">
              The Right Assembly is an independent, nonpartisan nonprofit
              organization committed to democratic principles, civic education,
              and accountable governance.
            </p>
            <Link
              href="/donate"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-2.5 text-[14px] font-semibold text-brand-purple transition-colors hover:bg-brand-gold/90"
            >
              Donate Now <span aria-hidden="true">→</span>
            </Link>
          </div>

          <nav aria-label="Quick links">
            <h3 className="text-[13px] font-semibold text-brand-gold">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {QUICK_LINKS.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-[14px] font-medium text-white/80 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Our focus">
            <h3 className="text-[13px] font-semibold text-brand-gold">
              Our Focus
            </h3>
            <ul className="mt-4 space-y-3">
              {FOCUS_AREAS.map((area) => (
                <li key={area}>
                  <Link
                    href="/our-work"
                    className="text-[14px] font-medium text-white/80 transition-colors hover:text-white"
                  >
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[13px] font-semibold text-brand-gold">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-[14px] font-medium text-white/80">
              <li className="flex items-center gap-3">
                <Image
                  src="/images/location_icon.svg"
                  alt=""
                  width={18}
                  height={18}
                />
                Westerville, Ohio, United States.
              </li>
              <li className="flex items-center gap-3">
                <Image
                  src="/images/email_icon.svg"
                  alt=""
                  width={18}
                  height={18}
                />
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Email Us
                </Link>
              </li>
            </ul>

            <h4 className="mt-6 text-[13px] font-semibold text-brand-gold">
              Follow Us
            </h4>
            <ul className="mt-3 flex items-center gap-3">
              {SOCIALS.map(({ icon, label }) => (
                <li key={label}>
                  <a href="#" aria-label={label}>
                    <Image
                      src={icon}
                      alt={label}
                      width={20}
                      height={20}
                      className="h-[20px] w-[20px]"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[0.2px] border-[#F3AD35]/50">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-3 px-6 py-5 text-[13px] font-medium text-white/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 The Right Assembly. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Use
            </Link>
            <Link
              href="/accessibility"
              className="transition-colors hover:text-white"
            >
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
