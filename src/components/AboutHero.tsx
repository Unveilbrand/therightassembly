import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#2d2f79]">
      <Image
        src="/images/every_voice_img.png"
        alt="A diverse group of people talking outside a civic building"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-right"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(270deg, rgba(83, 87, 223, 0) 0%, #2D2F79 90.16%)",
        }}
      />

      <div className="mx-auto flex w-full max-w-[1240px] flex-col justify-center px-6 pt-44 pb-24 lg:min-h-[620px]">
        <span className="inline-block w-fit rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
          About Us
        </span>

        <h1 className="mt-7 max-w-[700px] font-display text-[42px] leading-[1.08] font-extrabold tracking-tight sm:text-[56px]">
          <span className="block text-white">Building a Future</span>
          <span className="block">
            <span className="text-white">Where </span>
            <span className="text-brand-gold">Every Voice</span>
          </span>
          <span className="block text-brand-gold">Matters.</span>
        </h1>

        <p className="mt-6 max-w-[560px] text-[15px] leading-relaxed font-medium text-white/85">
          We believe stronger democracies begin with informed citizens,
          empowered communities, and accountable leadership.
        </p>
      </div>
    </section>
  );
}
