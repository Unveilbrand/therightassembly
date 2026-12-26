import Image from "next/image";

const PARTNERS = [
  {
    title: "Community Organizations",
    text: "Working with grassroots organizations to address local priorities, expand civic awareness, and encourage community participation.",
    image: "/images/partner_img_1.png",
    alt: "Community volunteers organizing supplies at an outdoor outreach event",
    card: "bg-brand-purple",
    heading: "text-white",
    body: "text-white/85",
  },
  {
    title: "Educational Institutions",
    text: "Collaborating with educators to strengthen civic literacy and inspire the next generation of informed, responsible citizens.",
    image: "/images/partner_img_2.png",
    alt: "Students raising hands in a university lecture hall",
    card: "bg-brand-gold",
    heading: "text-brand-purple",
    body: "text-brand-purple/85",
  },
  {
    title: "Development Partners",
    text: "Strengthening democratic institutions.",
    image: "/images/partner_img_3.png",
    alt: "A community leader speaking with residents at an outdoor table",
    card: "bg-brand-teal",
    heading: "text-brand-purple",
    body: "text-brand-purple/85",
  },
  {
    title: "Civil Society Organizations",
    text: "Building relationships with institutions committed to democratic participation, transparency, and responsible governance.",
    image: "/images/partner_img_4.png",
    alt: "Civil society members in discussion around a boardroom table",
    card: "bg-[#D5F542]",
    heading: "text-brand-purple",
    body: "text-brand-purple/85",
  },
];

export default function WhoCanPartner() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <span className="inline-block rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
              Who Can Partner
            </span>

            <h2 className="mt-6 font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[44px]">
              <span className="text-brand-purple">
                Different Organizations
              </span>
              <br />
              <span className="text-brand-gold">with Shared Purpose.</span>
            </h2>
          </div>

          <p className="max-w-[480px] text-[15px] leading-relaxed font-medium text-[#2D2F79] lg:pt-2">
            We welcome organizations that share our commitment to informed
            citizens, empowered communities, and accountable governance.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {PARTNERS.map(({ title, text, image, alt, card, heading, body }) => (
            <article key={title} className={`rounded-[24px] p-2.5 ${card}`}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[18px]">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="px-4 pt-5 pb-5">
                <h3
                  className={`text-[19px] leading-snug font-bold ${heading}`}
                >
                  {title}
                </h3>
                <p
                  className={`mt-3 text-[13.5px] leading-relaxed font-medium ${body}`}
                >
                  {text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
