"use client";

import { useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import InfoSection from "./components/InfoSection";
import LocationSection from "./components/LocationSection";
import Specifications from "./components/Specifications";
import Gallery from "./components/Gallery";
import WalkthroughSection from "./components/WalkthroughSection";
import TestimonialsSection from "./components/TestimonialsSection";
import BrochureForm from "./components/BrochureForm";
import BanksSection from "./components/BanksSection";
import Footer from "./components/Footer";
import FixedFooterBar from "./components/FixedFooterBar";

export default function Home() {
  const [project, setProject] = useState("melody");

  return (
    <main className="bg-white min-h-screen overflow-x-hidden">

      <Header setProject={setProject} />

      {/* ❌ REMOVE ALL PADDING — This caused the gap */}
      <div>

        <HeroSection project={project} />
        <InfoSection />
        <LocationSection />
        <Specifications />
        <Gallery />
        <WalkthroughSection />
        <TestimonialsSection />
        <BrochureForm />
        <BanksSection />
        <Footer />

      </div>

      <FixedFooterBar />
    </main>
  );
}
