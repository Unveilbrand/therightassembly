import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate min-h-[770px] overflow-hidden">
      {/* Photo occupying the right side */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[70%]">
        <Image
          src="/images/hero.png"
          alt="A group of people discussing voting rights around a sunlit table"
          fill
          priority
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="object-cover object-right"
        />
      </div>

      {/* Cream fade so the headline sits on a clean field */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#fbf6ec_0%,#fbf6ec_22%,rgba(251,246,236,0.55)_38%,rgba(251,246,236,0.2)_52%,rgba(251,246,236,0)_64%)]" />

      {/* Warm brand gradient over the photo */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(96.22deg, rgba(192, 127, 16, 0.084) 39.71%, rgba(192, 127, 16, 0) 61.03%)",
        }}
      />

      {/* Copy */}
      <div className="relative mx-auto flex w-full max-w-[1240px] flex-col justify-center px-6 pt-36 pb-20 lg:min-h-[770px] lg:pb-0">
        <h1 className="max-w-[620px] text-[44px] leading-[1.04] font-extrabold tracking-tight sm:text-[56px] lg:text-[64px] italic">
          <span className="block text-brand-gold">Empowering</span>
          <span className="block text-brand-purple">The Citizens,</span>
          <span className="block text-brand-gold">Strengthening</span>
          <span className="block text-brand-purple">Democracy.</span>
        </h1>

        <p className="mt-6 max-w-[600px] text-[17px] leading-relaxed font-medium text-ink">
          Building a future where citizens are informed, communities are
          empowered, and governance is accountable to the people.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link
            href="/our-work"
            className="rounded-[30px] border border-brand-gold bg-brand-purple px-[30px] py-[15px] text-[15px] font-semibold text-white shadow-[0_0_24.2px_0_rgba(243,173,53,0.34)] transition-colors hover:bg-brand-purple/90"
          >
            Explore Our Work
          </Link>
          <Link
            href="/civic-guides"
            className="rounded-[30px] border border-white/85 bg-white/10 px-[30px] py-[15px] text-[15px] font-semibold text-white shadow-[0_0_24.2px_0_rgba(243,173,53,0.34)] backdrop-blur transition-colors hover:bg-white/20"
          >
            Browse Civic Guides
          </Link>
        </div>

        {/* Badge pinned to the bottom-right of the 1240px container */}
        <Image
          src="/images/badge.png"
          alt="The Right Assembly — Moral Revolution"
          width={170}
          height={170}
          className="absolute right-6 bottom-30 w-[120px] lg:w-[250px]"
        />
      </div>
    </section>
  );
}
