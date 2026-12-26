import Image from "next/image";
import Link from "next/link";

export default function PartnerCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#493bad]">
      <Image
        src="/images/partner_about_bg.jpg"
        alt="Two partners shaking hands over a meeting table"
        fill
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, #493BAD 30%, rgba(73, 59, 173, 0.72) 62%, rgba(73, 59, 173, 0.25) 100%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1240px] px-6 py-24 lg:py-32">
        <span className="inline-block rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
          About The Right Assembly
        </span>

        <h2 className="mt-7 max-w-[640px] font-display text-[36px] leading-[1.12] font-extrabold tracking-tight sm:text-[48px]">
          <span className="text-white">Let&apos;s Build Something </span>
          <span className="text-brand-gold">Meaningful Together.</span>
        </h2>

        <p className="mt-6 max-w-[560px] text-[15px] leading-relaxed font-medium text-white/90">
          Have an idea, initiative, or opportunity that aligns with our mission?
          We welcome collaborations that empower citizens and strengthen
          democratic communities.
        </p>

        <p className="mt-5 max-w-[560px] text-[14px] leading-relaxed font-medium text-white/80">
          Share your ideas with us and let&apos;s explore what we can achieve
          together.
        </p>

        <Link
          href="/contact"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3 text-[14px] font-semibold text-[#fffff] shadow-[0_0_24.2px_0_rgba(243,173,53,0.34)] transition-colors hover:bg-brand-gold/90"
        >
          Propose a Collaboration
          <Image
            src="/images/ci_arrow-circle-up-right.svg"
            alt=""
            width={18}
            height={18}
          />
        </Link>
      </div>
    </section>
  );
}
