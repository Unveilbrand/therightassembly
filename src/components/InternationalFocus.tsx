import Image from "next/image";

const POINTS = [
  {
    icon: "/images/community_icon.svg",
    title: "Local Ownership",
    text: "Respecting local cultures, priorities, and community aspirations.",
  },
  {
    icon: "/images/civil_icon.svg",
    title: "Meaningful Partnerships",
    text: "Building collaborative relationships for sustainable democratic progress.",
  },
  {
    icon: "/images/global_icon.svg",
    title: "Global Perspective",
    text: "Supporting democratic development beyond geographical boundaries.",
  },
];

export default function InternationalFocus() {
  return (
    <section className="bg-brand-purple py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <span className="inline-block rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
            Our International Focus
          </span>

          <h2 className="mt-7 font-display text-[36px] leading-[1.12] font-extrabold tracking-tight sm:text-[44px]">
            <span className="block text-white">Empowering Communities</span>
            <span className="block text-brand-gold">Beyond Borders.</span>
          </h2>

          <div className="mt-6 max-w-[460px] space-y-4 text-[14px] leading-relaxed font-medium text-white/85">
            <p>
              Based in Westerville, Ohio, The Right Assembly is committed to
              supporting developing democracies through civic education,
              citizen participation, and accountable governance.
            </p>
            <p>
              We believe lasting democratic progress must be locally informed,
              culturally responsive, and driven by the communities it serves.
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-[17px] font-bold text-white">
            Democracy Beyond Borders.
          </h3>

          <div className="mt-5 space-y-4">
            {POINTS.map(({ icon, title, text }) => (
              <div
                key={title}
                className="flex items-center gap-5 rounded-[16px] bg-white px-6 py-5"
              >
                <Image
                  src={icon}
                  alt=""
                  width={34}
                  height={34}
                  className="shrink-0"
                />
                <div>
                  <h4 className="text-[16px] font-bold text-brand-purple">
                    {title}
                  </h4>
                  <p className="mt-1 text-[13px] leading-relaxed font-medium text-brand-purple/75">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
