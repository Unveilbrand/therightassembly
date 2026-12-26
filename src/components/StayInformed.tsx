import Image from "next/image";

export default function StayInformed() {
  return (
    <section className="bg-brand-gold py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-7 px-6 lg:grid-cols-2 lg:gap-10">
        <div className="flex items-start gap-0">
          <Image
            src="/images/quotes_img.png"
            alt=""
            width={90}
            height={50}
            className="h-[50px] w-auto shrink-0"
          />
          <div className="pt-10">
            <blockquote className="max-w-[420px] text-[22px] leading-snug font-semibold tracking-tight text-[#2D2F79] italic sm:text-[24px]">
              The strength of a democracy lies not only in its elections, but in
              the knowledge, participation, and empowerment of its people.
            </blockquote>
            <p className="mt-6 text-[12px] font-medium tracking-wider text-brand-purple/80 uppercase">
              —The Right Assembly
            </p>
          </div>
        </div>

        <div className="rounded-[16px] bg-[#FFBF52] p-8 lg:p-10">
          <span className="font-display text-[12px] font-bold tracking-[0.18em] text-brand-purple uppercase">
            Stay Informed. Stay Involved.
          </span>

          <h3 className="mt-4 font-display text-[32px] leading-[1.1] font-extrabold tracking-tight sm:text-[38px]">
            <span className="text-brand-purple">Be Part of the</span>
            <span className="block text-white">Conversation.</span>
          </h3>

          <p className="mt-4 text-[15px] leading-relaxed font-medium text-[#493BAD]">
            Receive civic insights, educational resources, news, and
            opportunities to make a difference.
          </p>

          <form className="mt-7 flex flex-col gap-4 sm:flex-row">
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="min-w-0 flex-1 rounded-full border border-brand-purple/40 bg-transparent px-6 py-2.5 text-[14px] font-medium text-brand-purple placeholder:text-brand-purple/50 focus:border-brand-purple focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-gold bg-brand-purple px-6 py-2.5 text-[14px] font-semibold whitespace-nowrap text-white shadow-[0_0_24.2px_0_rgba(243,173,53,0.34)] transition-colors hover:bg-brand-purple/90"
            >
              Subscribe Now <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
