import Footer from "@/components/Footer";
import HowWeWorkTogether from "@/components/HowWeWorkTogether";
import Navbar from "@/components/Navbar";
import PartnerCTA from "@/components/PartnerCTA";
import PartnerHero from "@/components/PartnerHero";
import WhoCanPartner from "@/components/WhoCanPartner";
import StayInformed from "@/components/StayInformed";

export default function PartnerPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar activeHref="/partner" />
      <main>
        <PartnerHero />
        <WhoCanPartner />
        <HowWeWorkTogether />
        <PartnerCTA />
        <StayInformed />
      </main>
      <Footer />
    </div>
  );
}
