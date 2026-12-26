import Image from "next/image";

export default function MissionVision() {
  return (
    <section className="bg-white pb-20 lg:pb-28">
      <div className="w-full">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center bg-brand-purple p-10 lg:aspect-[4/3] lg:p-12">
            <Image
              src="/images/mission_icon.svg"
              alt=""
              width={50}
              height={50}
            />
            <h3 className="mt-5 text-[32px] font-extrabold tracking-tight text-white sm:text-[36px]">
              The Mission
            </h3>
            <p className="mt-4 max-w-[440px] text-[15px] leading-relaxed font-medium text-white/90">
              The Right Assembly empowers people through voter participation,
              civic education, and good governance, to build a more informed,
              engaged, and accountable democracy.
            </p>
          </div>

          <div className="relative aspect-[4/3]">
            <Image
              src="/images/mission_img.png"
              alt="A discussion group sitting in a circle"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="relative aspect-[4/3]">
            <Image
              src="/images/vision_img.png"
              alt="A diverse group of community members standing together outdoors"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center bg-brand-gold p-10 lg:aspect-[4/3] lg:p-12">
            <Image
              src="/images/vision_icon.svg"
              alt=""
              width={60}
              height={51}
            />
            <h3 className="mt-5 text-[32px] font-extrabold tracking-tight text-ink sm:text-[36px]">
              The Vision
            </h3>
            <p className="mt-4 max-w-[440px] text-[15px] leading-relaxed font-medium text-ink/85">
              A thriving democracy where every voice matters, every citizen is
              empowered, and government is accountable to the people.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
