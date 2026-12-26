import CivicGuidesHero from "@/components/CivicGuidesHero";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PublicAccountability from "@/components/PublicAccountability";
import UnderstandingGovernment from "@/components/UnderstandingGovernment";
import VotingBasics from "@/components/VotingBasics";
import StayInformed from "@/components/StayInformed";

export default function CivicGuides() {
  return (
    <>
      <Navbar activeHref="/civic-guides" />
      <main className="flex-1">
        <CivicGuidesHero />
        <VotingBasics />
        <UnderstandingGovernment />
        <PublicAccountability />
        <StayInformed />
      </main>
      <Footer />
    </>
  );
}
