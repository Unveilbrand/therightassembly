import Footer from "@/components/Footer";
import GoodGovernance from "@/components/GoodGovernance";
import Navbar from "@/components/Navbar";
import OurCommitment from "@/components/OurCommitment";
import VoterEducation from "@/components/VoterEducation";
import WhatDrivesUs from "@/components/WhatDrivesUs";
import WorkHero from "@/components/WorkHero";
import StayInformed from "@/components/StayInformed";

export default function OurWork() {
  return (
    <>
      <Navbar activeHref="/our-work" />
      <main className="flex-1">
        <WorkHero />
        <WhatDrivesUs />
        <VoterEducation />
        <GoodGovernance />
        <OurCommitment />
        <StayInformed />

      </main>
      <Footer />
    </>
  );
}
