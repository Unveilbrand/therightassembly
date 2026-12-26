import Image from "next/image";

const CARDS = [
  {
    image: "/images/gov_img_1.jpg",
    alt: "A board of directors meeting around a conference table",
    title: "Governance & Oversight",
    text: "Guided by responsible leadership and ethical standards.",
  },
  {
    image: "/images/gov_img_2.jpg",
    alt: "Colleagues reviewing financial documents together",
    title: "Financial Stewardship",
    text: "Responsible financial management and document\nreview.",
  },
  {
    image: "/images/gov_img_3.jpg",
    alt: "Two professionals in discussion at an office desk",
    title: "Transparency",
    text: "Open communication and clear reporting practices.",
  },
  {
    image: "/images/gov_img_4.jpg",
    alt: "A team analysing financial charts and reports",
    title: "Accountability",
    text: "Ethical stewardship in every decision and action.",
  },
];

function GovernanceCard({
  image,
  alt,
  title,
  text,
}: (typeof CARDS)[number]) {
  return (
    <article className="group/card relative h-[500px] w-[500px] shrink-0 overflow-hidden rounded-[16px]">
      <Image
        src={image}
        alt={alt}
        fill
        sizes="500px"
        className="object-cover"
      />
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        style={{
          background:
            "linear-gradient(180deg, rgba(102, 102, 102, 0) 0%, #493BAD 70.42%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 flex translate-y-2 flex-col px-6 pb-14 opacity-0 transition-all duration-300 group-hover/card:translate-y-0 group-hover/card:opacity-100">
        <h3 className="text-[19px] font-bold text-white">{title}</h3>
        <p className="mt-2 text-[13px] leading-relaxed font-medium whitespace-pre-line text-white/85">
          {text}
        </p>
      </div>
    </article>
  );
}

export default function Governance() {
  return (
    <section className="overflow-hidden bg-white pb-20 lg:pb-28">
      <div className="mx-auto w-full max-w-[1240px] px-6">
        <span className="inline-block rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
          Governance &amp; Transparency
        </span>

        <h2 className="mt-6 font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[44px]">
          <span className="text-brand-purple">Built on Integrity.</span>{" "}
          <span className="text-brand-gold">Committed to Accountability.</span>
        </h2>

        <p className="mt-5 max-w-[900px] text-[15px] leading-relaxed font-medium text-brand-purple/85">
          We believe the principles we promote must also guide how we operate.
          Our commitment to responsible governance, transparency, and ethical
          stewardship is fundamental to our organizational identity.
        </p>
      </div>

      <div className="group/marquee mt-12">
        <div className="flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused]">
          {[0, 1].map((half) => (
            <div
              key={half}
              className="flex gap-5 pr-5"
              aria-hidden={half === 1}
            >
              {CARDS.map((card) => (
                <GovernanceCard key={card.title} {...card} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
