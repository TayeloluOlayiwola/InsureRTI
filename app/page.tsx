import Hero from "@/components/sections/Hero";
import WhoWeServe from "@/components/sections/WhoWeServe";
import WhatWeDo from "@/components/sections/WhatWeDo";
import AgricShieldSpotlight from "@/components/sections/AgricShieldSpotlight";
import StatBar from "@/components/sections/StatBar";
import CTABanner from "@/components/sections/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhoWeServe />
      <WhatWeDo />
      <AgricShieldSpotlight />
      <StatBar />
      <CTABanner />
    </>
  );
}
