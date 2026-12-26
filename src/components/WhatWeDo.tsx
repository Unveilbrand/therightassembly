import Image from "next/image";
import Link from "next/link";

const PILLARS = [
  {
    title: "Voter Participation & Democratic Engagement",
    text: "Helping citizens understand their voting rights and participate meaningfully in democratic processes.",
    image: "/images/democratic_img.png",
    alt: "A crowd of people at a civic rally holding signs",
    card: "bg-brand-purple",
    heading: "text-white",
    body: "text-white/85",
    button: "border-white/80 text-white hover:bg-white/10",
  },
  {
    title: "Voter Education & Civic Literacy",
    text: "Equipping individuals with the knowledge to understand their rights, responsibilities, and democratic institutions.",
    image: "/images/education_img.png",
    alt: "A civic education workshop in a classroom",
    card: "bg-brand-lime",
    heading: "text-white",
    body: "text-white/85",
    button: "border-white/80 text-white hover:bg-white/10",
  },
  {
    title: "Good Governance & Accountability",
    text: "Promoting transparency, ethical leadership, responsible public institutions, and citizen oversight.",
    image: "/images/governance_img.png",
    alt: "Community members in discussion around a boardroom table",
    card: "bg-brand-gold",
    heading: "text-ink",
    body: "text-ink/80",
    button: "border-ink/70 text-ink hover:bg-ink/5",
  },
];

export default function WhatWeDo() {
  return (
    <section className="bg-white pb-20 lg:pb-28">
      <div className="mx-auto w-full max-w-[1240px] px-6">
        <div className="text-center">
          <span className="inline-block rounded-full bg-brand-purple/10 px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-brand-purple uppercase">
            What We Do
          </span>

          <h2 className="mt-6 font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[44px]">
            <span className="text-brand-purple">Building Stronger</span>{" "}
            <span className="text-brand-gold">Democracies,</span>{" "}
            <span className="text-brand-purple">Together.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[820px] text-[15px] leading-relaxed font-medium text-ink">
            Our work focuses on empowering citizens, strengthening democratic
            participation, and fostering a culture of transparency and
            accountability.{" "}
            <span className="font-semibold text-brand-gold">
              Our three Core Pillars are;
            </span>
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PILLARS.map(
            ({ title, text, image, alt, card, heading, body, button }) => (
              <article key={title} className={`rounded-[24px] p-2.5 ${card}`}>
                <div className="relative aspect-[16/11] overflow-hidden rounded-[18px]">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="px-3.5 pt-5 pb-4">
                  <h3
                    className={`text-[19px] leading-snug font-bold ${heading} max-w-[300px]`}
                  >
                    {title}
                  </h3>
                  <p
                    className={`mt-3 text-[13.5px] leading-relaxed font-medium ${body}`}
                  >
                    {text}
                  </p>
                  <Link
                    href="/our-work"
                    className={`mt-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${button}`}
                  >
                    Learn more <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
