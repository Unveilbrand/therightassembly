import Image from "next/image";

const OUTCOMES = [
  {
    icon: "/images/infomed_citizens_icon.svg",
    title: "Informed Citizens",
    text: "People equipped with the knowledge to understand their rights and make informed decisions.",
  },
  {
    icon: "/images/active_communities_icon.svg",
    title: "Active Communities",
    text: "Communities that participate confidently and meaningfully in democratic life.",
  },
  {
    icon: "/images/accountable_institutions_icon.svg",
    title: "Accountable Institutions",
    text: "Transparent institutions and responsible leaders committed to serving the public interest.",
  },
  {
    icon: "/images/inclusive_democracies_icon.svg",
    title: "Inclusive Democracies",
    text: "Societies where every voice matters and every eligible citizen has the opportunity to participate.",
  },
];

export default function OurCommitment() {
  return (
    <section className="bg-white pb-20 lg:pb-28">
      <div className="mx-auto w-full max-w-[1240px] px-6">
        <span className="inline-block rounded-full bg-[#d5f542] px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-brand-purple uppercase">
          Our Commitment
        </span>

        <h2 className="mt-6 font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[44px]">
          <span className="text-brand-purple">Beyond Awareness.</span>{" "}
          <span className="text-brand-gold">Towards Lasting Change.</span>
        </h2>

        <p className="mt-5 max-w-[900px] text-[15px] leading-relaxed font-medium text-brand-purple/85">
          We believe meaningful democratic progress goes beyond elections. It
          requires informed citizens, inclusive participation, responsible
          leadership, and institutions that serve the people.
        </p>

        <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          {OUTCOMES.map(({ icon, title, text }) => (
            <div key={title}>
              <div className="flex items-center gap-3">
                <Image src={icon} alt="" width={22} height={22} />
                <h3 className="text-[18px] font-bold text-brand-purple">
                  {title}
                </h3>
              </div>
              <p className="mt-3 max-w-[500px] text-[14px] leading-relaxed font-medium text-brand-purple/75">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
