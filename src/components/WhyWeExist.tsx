const REASONS = [
  {
    number: "01",
    title: "Low Civic Participation",
    text: "Addressing barriers that prevent citizens from engaging meaningfully in democratic processes.",
  },
  {
    number: "02",
    title: "Limited Civic Knowledge",
    text: "Bridging knowledge gaps through accessible, reliable, and practical civic education.",
  },
  {
    number: "03",
    title: "Weak Public Accountability",
    text: "Promoting transparency, responsible leadership, and institutions that serve the public interest.",
  },
  {
    number: "04",
    title: "Barriers to Inclusion",
    text: "Creating opportunities for underserved communities to participate in public life",
  },
];

export default function WhyWeExist() {
  return (
    <section className="bg-white pb-20 lg:pb-28">
      <div className="mx-auto w-full max-w-[1240px] px-6">
        <span className="inline-block rounded-full bg-brand-gold/25 px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
          Why We Exist
        </span>

        <h2 className="mt-6 font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[44px]">
          <span className="text-brand-purple">
            Building a Democracy That Serves
          </span>{" "}
          <span className="text-brand-gold">Everyone.</span>
        </h2>

        <p className="mt-5 max-w-[900px] text-[15px] leading-relaxed font-medium text-[#2d2f79]/85">
          Democracy thrives when people understand their rights, participate
          meaningfully, and have the power to hold institutions accountable.
          <br />
          We exist to bridge the gap between citizens and governance through
          education, awareness, and constructive engagement.
        </p>

        <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          {REASONS.map(({ number, title, text }) => (
            <div key={number} className="flex items-center gap-6">
              <span className="font-display text-[56px] leading-none font-extrabold text-brand-gold">
                {number}
              </span>
              <div>
                <h3 className="text-[19px] font-bold text-brand-purple">
                  {title}
                </h3>
                <p className="mt-2.5 max-w-[440px] text-[14px] leading-relaxed font-medium text-brand-purple/80">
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
