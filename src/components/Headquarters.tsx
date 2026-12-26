export default function Headquarters() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-6">
        <h2 className="font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[44px]">
          <span className="text-brand-purple">Rooted in Ohio. </span>
          <span className="text-brand-gold">Connected to the World.</span>
        </h2>

        <p className="mt-5 max-w-[860px] text-[15px] leading-relaxed font-medium text-[#2d2f79]/80">
          Based in Westerville, Ohio, The Right Assembly is committed to
          advancing civic education, democratic participation, and accountable
          governance beyond geographical boundaries.
        </p>

        <div className="mt-10 h-[400px] w-full overflow-hidden rounded-[24px] border-2 border-[#2d2f79]/20">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122568.1696642694!2d-83.1088966108572!3d40.17632221999906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8838ef97c4b8c5d7%3A0x6c7c7b9e8a5b6c5!2sWesterville%2C%20OH!5e0!3m2!1sen!2sus!4v1704000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Westerville, Ohio map"
          />
        </div>
      </div>
    </section>
  );
}
