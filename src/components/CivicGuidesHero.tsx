import Image from "next/image";

export default function CivicGuidesHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#2d2f79]">
      <Image
        src="/images/civic_guide_bg.jpg"
        alt="An audience member raising their hand during a civic education seminar"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(270deg, rgba(83, 87, 223, 0) 0%, #2D2F79 77.23%)",
        }}
      />

      <div className="mx-auto flex w-full max-w-[1240px] flex-col justify-center px-6 pt-44 pb-24 lg:min-h-[560px]">
        <span className="inline-block w-fit rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
          Knowledge Is Empowerment
        </span>

        <h1 className="mt-7 max-w-[760px] font-display text-[42px] leading-[1.08] font-extrabold tracking-tight sm:text-[56px]">
          <span className="block text-white">Understanding Democracy,</span>
          <span className="block text-brand-gold">One Guide at a Time.</span>
        </h1>

        <p className="mt-6 max-w-[600px] text-[15px] leading-relaxed font-medium text-white/85">
          Explore accessible guides and educational resources to better
          understand voting, citizenship, democracy, and good governance.
        </p>
      </div>
    </section>
  );
}
