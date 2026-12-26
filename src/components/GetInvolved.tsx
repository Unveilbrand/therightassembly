import Image from "next/image";
import Link from "next/link";

const CARDS = [
  {
    title: "Support Our Mission",
    text: "Help expand our reach and make civic education more accessible to communities.",
    bg: "bg-brand-gold",
    dark: false,
    image: "/images/vision_img.png",
  },
  {
    title: "Attend Our Events",
    text: "Participate in workshops, community dialogues, educational programs, and civic forums.",
    bg: "bg-brand-teal",
    dark: false,
    image: "/images/attend_events_img.png",
  },
  {
    title: "Become a Youth Ambassador",
    text: "Inspire the next generation through civic awareness, education, and responsible leadership.",
    bg: "bg-brand-purple",
    dark: false,
    image: "/images/mission_img.png",
  },
  {
    title: "Spread the Word",
    text: "Share valuable civic resources and encourage meaningful conversations within your community.",
    bg: "bg-brand-teal",
    dark: false,
    image: "/images/spread_word_img.png",
  },
];

function InvolvementCard({
  title,
  text,
  bg,
  dark,
  image,
}: (typeof CARDS)[number]) {
  const titleColor = dark ? "text-ink" : "text-white";
  const bodyColor = dark ? "text-ink/85" : "text-white/90";

  return (
    <article
      className={`group/card relative h-[340px] w-[290px] shrink-0 overflow-hidden rounded-[16px] ${bg}`}
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="290px"
        className="object-cover opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
      />
      <div className="absolute inset-0 bg-black/45 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
      <div className="relative flex h-full flex-col p-6">
        <h3
          className={`text-[20px] leading-tight font-extrabold tracking-wide uppercase ${titleColor} group-hover/card:text-white`}
        >
          {title}
        </h3>
        <p
          className={`mt-3 text-[13px] leading-relaxed font-medium ${bodyColor} group-hover/card:text-white/90`}
        >
          {text}
        </p>
        <Link
          href="/partner"
          className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-brand-purple px-4 py-2 text-[13px] font-semibold text-white opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        >
          Learn more <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default function GetInvolved() {
  return (
    <section className="overflow-hidden bg-white py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-6">
        <span className="inline-block rounded-full bg-brand-purple/10 px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-brand-purple uppercase">
          Get Involved
        </span>

        <h2 className="mt-6 font-display text-[36px] leading-[1.1] font-extrabold tracking-tight sm:text-[48px]">
          <span className="text-brand-purple">Change Begins</span>{" "}
          <span className="text-brand-gold">With You.</span>
        </h2>

        <p className="mt-4 max-w-[820px] text-[15px] leading-relaxed font-medium text-brand-purple/80">
          Every action counts. Whether you volunteer, share knowledge, or
          support our mission, you can help build a more informed and empowered
          society.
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
                <InvolvementCard key={card.title} {...card} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
