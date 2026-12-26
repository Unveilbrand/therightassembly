import Image from "next/image";
import Link from "next/link";

const TOPICS = [
  "Voter registration awareness",
  "First-time voter engagement",
  "Community outreach",
  "Inclusive democratic participation",
];

export default function WhatDrivesUs() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-6">
        <div className="flex items-end gap-[190px]">
          <div>
            <span className="inline-block rounded-full bg-[#D5F542] px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-brand-purple uppercase">
              What Drives Us
            </span>
            <h2 className="mt-6 font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[40px]">
              <span className="block text-brand-purple">
                Turning Purpose Into
              </span>
              <span className="block text-brand-gold">Meaningful Action.</span>
            </h2>
          </div>
          <p className="max-w-[440px] text-[15px] leading-relaxed font-semibold text-brand-purple/85 flex-1">
            We focus on three interconnected areas that empower citizens,
            strengthen democratic institutions, and advance accountable
            governance.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[16px]">
            <Image
              src="/images/drives_img.jpg"
              alt="A crowd of people holding vote signs at an outdoor civic rally"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <h3 className="text-[28px] max-w-[300px] leading-tight font-bold text-[#493BAD]">
              Voter Participation &amp; Democratic Engagement
            </h3>

            <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed font-medium text-brand-purple/80">
              Empowering citizens to exercise their voting rights, overcome
              barriers to participation, and engage meaningfully in democratic
              processes.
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
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-purple px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-purple/90 shadow-[0px_0px_24.2px_0px_#F3AD3557]"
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
      </div>
    </section>
  );
}
