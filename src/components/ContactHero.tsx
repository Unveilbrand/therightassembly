import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#493bad]">
      <Image
        src="/images/contact_bg.jpg"
        alt="A smiling professional standing by office windows"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(270deg, rgba(83, 87, 223, 0) 0%, #493BAD 77.23%)",
        }}
      />

      <div className="mx-auto flex w-full max-w-[1240px] flex-col justify-center px-6 pt-44 pb-24 lg:min-h-[560px]">
        <span className="inline-block w-fit rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
          Get In Touch
        </span>

        <h1 className="mt-7 max-w-[760px] font-display text-[42px] leading-[1.08] font-extrabold tracking-tight sm:text-[56px]">
          <span className="text-white">Great Change Starts </span>
          <span className="block">
            <span className="text-white">With a </span>
            <span className="text-brand-gold">Conversation.</span>
          </span>
        </h1>

        <p className="mt-6 max-w-[600px] text-[15px] leading-relaxed font-medium text-white/85">
          Have a question, an idea, or an opportunity to collaborate?
          We&apos;d love to hear from you.
        </p>
      </div>
    </section>
  );
}
