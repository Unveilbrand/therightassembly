import Image from "next/image";

const VALUES = [
  {
    icon: "/images/non_blue_icon.svg",
    circle: "bg-brand-gold",
    title: "Nonpartisanship",
    text: "Committed to democratic principles, not political parties or candidates.",
  },
  {
    icon: "/images/inclusion_icon.svg",
    circle: "bg-[#d5f542]",
    title: "Inclusion",
    text: "Ensuring every voice matters and every citizen has an opportunity to participate.",
  },
  {
    icon: "/images/education_icon.svg",
    circle: "bg-brand-teal",
    title: "Education",
    text: "Empowering people through accessible, credible, and practical civic knowledge.",
  },
  {
    icon: "/images/accountability_icon.svg",
    circle: "bg-[#b49df1]",
    title: "Accountability",
    text: "Championing transparency, integrity, and responsible leadership.",
  },
  {
    icon: "/images/partnership_icon.svg",
    circle: "bg-brand-gold",
    title: "Partnership",
    text: "Creating sustainable change through collaboration and shared responsibility.",
  },
];

export default function OurApproach() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-6">
        <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <span className="inline-block rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
              Our Approach
            </span>
            <h2 className="mt-6 font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[40px]">
              <span className="block text-brand-purple">
                How We Turn Purpose Into
              </span>
              <span className="block text-brand-gold">Progress.</span>
            </h2>
          </div>
          <p className="max-w-[440px] text-[15px] leading-relaxed font-semibold text-brand-purple/85 lg:justify-self-end">
            Our values guide our actions and strengthen our commitment to
            building informed, inclusive, and accountable democracies.
          </p>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-3 lg:grid-cols-5">
          {VALUES.map(({ icon, circle, title, text }) => (
            <div key={title} className="text-center">
              <div
                className={`mx-auto flex h-[108px] w-[108px] items-center justify-center rounded-full ${circle}`}
              >
                <Image src={icon} alt="" width={44} height={44} />
              </div>
              <h3 className="mt-6 text-[18px] font-bold text-brand-purple">
                {title}
              </h3>
              <p className="mx-auto mt-3 max-w-[185px] text-[14px] leading-relaxed font-medium text-brand-purple/75">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
