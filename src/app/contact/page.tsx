import ContactHero from "@/components/ContactHero";
import ContactSection from "@/components/ContactSection";
import Headquarters from "@/components/Headquarters";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import StayInformed from "@/components/StayInformed";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar activeHref="/contact" />
      <main>
        <ContactHero />
        <ContactSection />
        <Headquarters />
        <StayInformed />
      </main>
      <Footer />
    </div>
  );
}
