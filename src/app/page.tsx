import EveryVoice from "@/components/EveryVoice";
import Footer from "@/components/Footer";
import GetInvolved from "@/components/GetInvolved";
import Hero from "@/components/Hero";
import MissionVision from "@/components/MissionVision";
import Navbar from "@/components/Navbar";
import Partner from "@/components/Partner";
import StayInformed from "@/components/StayInformed";
import Understanding from "@/components/Understanding";
import WhatWeDo from "@/components/WhatWeDo";

export default function Home() {
  return (
    <>
      <Navbar activeHref="/" />
      <main className="flex-1">
        <Hero />
        <EveryVoice />
        <MissionVision />
        <WhatWeDo />
        <Understanding />
        <GetInvolved />
        <Partner />
        <StayInformed />
      </main>
      <Footer />
    </>
  );
}
