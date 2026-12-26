import Image from "next/image";
import Link from "next/link";

const TOPICS = [
  "Civic rights and responsibilities",
  "Understanding democratic institutions",
  "Youth civic education",
  "Media and information literacy",
];

export default function VoterEducation() {
  return (
    <section className="bg-[#d5f542] py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="max-w-[420px] text-[30px] leading-tight font-bold text-[#493bad]">
            Voter Education &amp; Civic Literacy
          </h3>

          <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed font-medium text-[#493bad]/85">
            Making civic knowledge accessible and equipping individuals with the
            tools to understand their rights, responsibilities, and democratic
            institutions.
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

        <div className="relative aspect-[4/3] overflow-hidden rounded-[16px]">
          <Image
            src="/images/voter_education_img.jpg"
            alt="A civic education workshop in a classroom"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
