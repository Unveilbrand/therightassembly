import AboutHero from "@/components/AboutHero";
import Footer from "@/components/Footer";
import GetToKnow from "@/components/GetToKnow";
import Governance from "@/components/Governance";
import InternationalFocus from "@/components/InternationalFocus";
import MissionVision from "@/components/MissionVision";
import Navbar from "@/components/Navbar";
import OurApproach from "@/components/OurApproach";
import StayInformed from "@/components/StayInformed";
import WhyWeExist from "@/components/WhyWeExist";

export default function About() {
  return (
    <>
      <Navbar activeHref="/about" />
      <main className="flex-1">
        <AboutHero />
        <GetToKnow />
        <MissionVision />
        <WhyWeExist />
        <InternationalFocus />
        <OurApproach />
        <Governance />
        <StayInformed />
      </main>
      <Footer />
    </>
  );
}
