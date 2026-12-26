import Image from "next/image";

export default function WorkHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#2d2f79]">
      <Image
        src="/images/ourwork_bg.jpg"
        alt="Volunteers handing out civic education materials at an outdoor event"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(270deg, rgba(83, 87, 223, 0) 0%, #2D2F79 90.16%)",
        }}
      />

      <div className="mx-auto flex w-full max-w-[1240px] flex-col justify-center px-6 pt-44 pb-24 lg:min-h-[560px]">
        <span className="inline-block w-fit rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
          Our Work
        </span>

        <h1 className="mt-7 max-w-[760px] font-display text-[42px] leading-[1.08] font-extrabold tracking-tight sm:text-[56px]">
          <span className="text-white">Building </span>
          <span className="text-brand-gold">Stronger</span>
          <span className="block">
            <span className="text-brand-gold">Democracies, </span>
            <span className="text-white">Together.</span>
          </span>
        </h1>

        <p className="mt-6 max-w-[600px] text-[15px] leading-relaxed font-medium text-white/85">
          Empowering citizens, strengthening democratic participation, and
          advancing accountable governance for a better future.
        </p>
      </div>
    </section>
  );
}
