import Image from "next/image";

const STEPS = [
  {
    title: "Listen & Understand",
    text: "Engage with local partners to understand community needs, challenges, and opportunities.",
    icon: "/images/listen_img.png",
    alt: "Speech bubbles icon",
  },
  {
    title: "Identify Shared Priorities",
    text: "Establish common objectives that align with local needs and our democratic values.",
    icon: "/images/identity_img.png",
    alt: "Target icon",
  },
  {
    title: "Co-Design Programs",
    text: "Promoting transparency, responsible leadership, and institutions that serve the public interest.",
    icon: "/images/co_img.png",
    alt: "Shield with heart icon",
  },
  {
    title: "Implement & Learn Together",
    text: "Support collaborative implementation, share knowledge, and learn from the experience.",
    icon: "/images/implement_img.png",
    alt: "Handshake icon",
  },
];

export default function HowWeWorkTogether() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-6">
        <span className="inline-block rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
          How We Work Together
        </span>

        <h2 className="mt-6 font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[44px]">
          <span className="text-brand-purple">From Shared Priorities to </span>
          <span className="text-brand-gold">Collective Action.</span>
        </h2>

        <p className="mt-5 max-w-[860px] text-[15px] leading-relaxed font-medium text-[#2d2f79]">
          We believe effective partnerships begin with listening, understanding
          local needs, and developing solutions together. Our approach respects
          local knowledge, encourages shared ownership, and supports sustainable
          democratic progress.
        </p>

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {STEPS.map(({ title, text, icon, alt }) => (
            <div key={title} className="flex items-start gap-5">
              <Image
                src={icon}
                alt={alt}
                width={72}
                height={72}
                className="h-[64px] w-[64px] shrink-0"
              />
              <div>
                <h3 className="text-[17px] font-bold text-brand-purple">
                  {title}
                </h3>
                <p className="mt-2 max-w-[420px] text-[14px] leading-relaxed font-medium text-[#2d2f79]/80">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
