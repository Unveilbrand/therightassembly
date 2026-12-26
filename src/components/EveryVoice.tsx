import Image from "next/image";
import Link from "next/link";

export default function EveryVoice() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[465/477] overflow-hidden rounded-[24px]">
          <Image
            src="/images/every_voice_img.png"
            alt="A diverse group of people talking outside a civic building"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <span className="inline-block rounded-full bg-brand-purple/10 px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-brand-purple uppercase">
            About The Right Assembly
          </span>

          <h2 className="mt-6 font-display text-[40px] leading-[1.08] font-extrabold tracking-tight sm:text-[52px]">
            <span className="text-brand-purple">Every</span>{" "}
            <span className="text-brand-gold">Voice</span>
            <span className="block text-brand-purple">Matters.</span>
          </h2>

          <div className="mt-6 max-w-[560px] space-y-5 text-[16px] leading-relaxed font-medium text-ink">
            <p>
              We believe that democracy thrives when citizens are informed,
              empowered, and actively involved in shaping their societies.
            </p>
            <p>
              The Right Assembly is an independent, nonpartisan nonprofit
              organization committed to advancing voter participation, civic
              education, and accountable governance, with a particular focus on
              developing democracies.
            </p>
            <p>
              We are building a future where citizens understand their rights,
              exercise their responsibilities, and meaningfully contribute to
              the societies they live in.
            </p>
          </div>

          <Link
            href="/about"
            className="mt-9 inline-flex items-center gap-2.5 rounded-[30px] border border-brand-gold bg-brand-purple px-[30px] py-[15px] text-[15px] font-semibold text-white shadow-[0_0_24.2px_0_rgba(243,173,53,0.34)] transition-colors hover:bg-brand-purple/90"
          >
            Discover Our Story
            <Image
              src="/images/ci_arrow-circle-up-right.svg"
              alt=""
              width={24}
              height={24}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
