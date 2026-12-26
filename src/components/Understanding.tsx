import Image from "next/image";
import Link from "next/link";

const TOPICS = [
  "Understanding Your Voting Rights",
  "Civic Rights & Responsibilities",
  "Understanding Government & Democracy",
  "Media & Information Literacy",
];

const CARDS = [
  {
    icon: "/images/voter_icon.svg",
    iconWidth: 36,
    iconHeight: 32,
    title: "Voter Education",
    text: "Understand elections, voting\nrights, and electoral processes",
  },
  {
    icon: "/images/civic_icon.svg",
    iconWidth: 40,
    iconHeight: 33,
    title: "Civic Literacy",
    text: "Discover your rights,\nresponsibilities, and role in society.",
  },
  {
    icon: "/images/democratic_icon.svg",
    iconWidth: 36,
    iconHeight: 37,
    title: "Democratic Awareness",
    text: "Understand public institutions,\ngovernance, and accountability.",
  },
];

export default function Understanding() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f0f3f5]">
      <Image
        src="/images/understanding_bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, #F0F3F5 37.45%, rgba(171, 173, 174, 0.5) 72.49%, rgba(102, 102, 102, 0) 100%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1240px] px-6 py-20 lg:py-24">
        <span className="inline-block rounded-full bg-brand-purple/10 px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-brand-purple uppercase">
          Voter &amp; Civic Education
        </span>

        <h2 className="mt-6 font-display text-[36px] leading-[1.1] font-extrabold tracking-tight sm:text-[48px]">
          <span className="block text-brand-purple">
            Understanding Democracy,
          </span>
          <span className="block text-brand-gold">One Guide at a Time.</span>
        </h2>

        <p className="mt-5 max-w-[560px] text-[15px] leading-relaxed font-medium text-ink">
          We make civic knowledge accessible, helping citizens understand their
          rights, navigate democratic processes, and participate confidently in
          public life.
        </p>

        <ul className="mt-6 space-y-3">
          {TOPICS.map((topic) => (
            <li
              key={topic}
              className="flex items-center gap-3 text-[15px] font-medium text-ink"
            >
              <Image
                src="/images/check_icon.svg"
                alt=""
                width={22}
                height={22}
              />
              {topic}
            </li>
          ))}
        </ul>

        <Link
          href="/civic-guides"
          className="mt-8 inline-flex items-center gap-2.5 rounded-[30px] border border-brand-gold bg-brand-purple px-[30px] py-[15px] text-[15px] font-semibold text-white shadow-[0_0_24.2px_0_rgba(243,173,53,0.34)] transition-colors hover:bg-brand-purple/90"
        >
          Explore Learning Resources
          <Image
            src="/images/ci_arrow-circle-up-right.svg"
            alt=""
            width={24}
            height={24}
          />
        </Link>

        <div className="mt-12 grid max-w-[1050px] gap-6 md:grid-cols-3">
          {CARDS.map(({ icon, iconWidth, iconHeight, title, text }) => (
            <article
              key={title}
              className="rounded-[16px] bg-brand-gold/75 p-7 shadow-[0_0_10px_0_rgba(73,59,173,0.75)] backdrop-blur-sm"
            >
              <Image src={icon} alt="" width={iconWidth} height={iconHeight} />
              <h3 className="mt-4 text-[18px] font-bold text-[#2d2f79]">
                {title}
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed font-medium whitespace-pre-line text-ink/85">
                {text}
              </p>
              <Link
                href="/civic-guides"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-purple px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-brand-purple/90"
              >
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
