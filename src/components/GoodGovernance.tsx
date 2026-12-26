import Image from "next/image";
import Link from "next/link";

const TOPICS = [
  "Transparency and accountability",
  "Ethical public leadership",
  "Citizen oversight",
  "Constructive public dialogue",
];

export default function GoodGovernance() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[16px]">
          <Image
            src="/images/good_governance_img.jpg"
            alt="A roundtable discussion with community members in a boardroom"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <h3 className="max-w-[420px] text-[30px] leading-tight font-bold text-[#493bad]">
            Good Governance &amp; Accountability
          </h3>

          <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed font-medium text-[#493bad]/85">
            Advancing transparency, ethical leadership, and responsible public
            institutions that operate in the best interests of the people.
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
            href="/our-work"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-purple px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_0_24.2px_0_rgba(243,173,53,0.34)] transition-colors hover:bg-brand-purple/90"
          >
            Learn more
            <Image
              src="/images/ci_arrow-circle-up-right.svg"
              alt=""
              width={18}
              height={18}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
