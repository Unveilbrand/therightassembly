import Image from "next/image";
import Link from "next/link";

const PARTNER_TYPES = [
  { icon: "/images/community_icon.svg", label: "Community Organizations" },
  { icon: "/images/educational_icon.svg", label: "Educational Institutions" },
  { icon: "/images/civil_icon.svg", label: "Civil Society Organizations" },
  { icon: "/images/development_icon.svg", label: "Development Partners" },
];

export default function Partner() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-purple">
      <Image
        src="/images/partner_bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-right"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(270deg, rgba(28, 23, 66, 0.26) 0%, #493BAD 78.78%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1240px] px-6 py-20 lg:py-24">
        <span className="inline-block rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
          Partner With Us
        </span>

        <h2 className="mt-6 font-display text-[36px] leading-[1.1] font-extrabold tracking-tight uppercase sm:text-[48px]">
          <span className="text-white">For a </span>
          <span className="text-brand-gold">Stronger</span>
          <span className="block text-brand-gold">Democracy.</span>
        </h2>

        <p className="mt-5 max-w-[520px] text-[15px] leading-relaxed font-medium text-white/85">
          Together, we can empower communities, strengthen democratic
          participation, and advance accountable governance through meaningful
          collaboration.
        </p>

        <Link
          href="/partner"
          className="group mt-8 inline-flex items-center gap-2.5 rounded-[30px] border-2 border-white px-[30px] py-[15px] text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-brand-purple"
        >
          Become a Partner
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M11 9H15V13M15 9L9 15M21 12C21 10.8181 20.7672 9.64778 20.3149 8.55585C19.8626 7.46392 19.1997 6.47177 18.364 5.63604C17.5282 4.80031 16.5361 4.13738 15.4442 3.68508C14.3522 3.23279 13.1819 3 12 3C10.8181 3 9.64778 3.23279 8.55585 3.68508C7.46392 4.13738 6.47177 4.80031 5.63604 5.63604C4.80031 6.47177 4.13738 7.46392 3.68508 8.55585C3.23279 9.64778 3 10.8181 3 12C3 14.3869 3.94821 16.6761 5.63604 18.364C7.32387 20.0518 9.61305 21 12 21C14.3869 21 16.6761 20.0518 18.364 18.364C20.0518 16.6761 21 14.3869 21 12Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        <h3 className="mt-12 text-[17px] font-semibold text-white">
          Who We Partner With
        </h3>

        <ul className="mt-4 flex flex-wrap gap-4">
          {PARTNER_TYPES.map(({ icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-[10px] bg-white px-5 py-3 text-[14px] font-semibold text-ink"
            >
              <Image src={icon} alt="" width={20} height={20} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
