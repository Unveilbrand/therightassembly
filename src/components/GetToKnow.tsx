import Image from "next/image";

const CARDS = [
  {
    icon: "/images/based_icon.svg",
    title: "Based in Ohio",
    text: "United States of America",
  },
  {
    icon: "/images/global_icon.svg",
    title: "Global Perspective",
    text: "Supporting developing democracies.",
  },
  {
    icon: "/images/non_icon.svg",
    title: "Nonpartisan",
    text: "Driven by democratic principles",
  },
];

export default function GetToKnow() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-6 text-center">
        <span className="inline-block rounded-full bg-brand-purple/10 px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-brand-purple uppercase">
          Get To Know Us
        </span>

        <h2 className="mt-6 font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[44px]">
          <span className="text-brand-purple">People. Purpose.</span>{" "}
          <span className="text-brand-gold">Progress.</span>
        </h2>

        <div className="mx-auto mt-5 max-w-[860px] space-y-4 text-[15px] leading-relaxed font-medium text-ink">
          <p>
            The Right Assembly is an independent, nonpartisan nonprofit
            organization headquartered in Westerville, Ohio, United States.
          </p>
          <p>
            We are dedicated to empowering citizens through voter
            participation, civic education, and good governance, with a
            particular focus on developing democracies worldwide. We believe
            democracy goes beyond elections. It thrives when citizens are
            informed, institutions are transparent, and leaders are
            accountable.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CARDS.map(({ icon, title, text }) => (
            <article
              key={title}
              className="rounded-[16px] bg-[#d5f5427d] px-8 py-10"
            >
              <Image
                src={icon}
                alt=""
                width={46}
                height={46}
                className="mx-auto"
              />
              <h3 className="mt-5 text-[18px] font-bold text-brand-purple">
                {title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed font-medium text-brand-purple/80">
                {text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
