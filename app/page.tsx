"use client";

import HeroSection from "./components/Hero";
import Footer from "./components/footer";
import NutritionSection from "./components/NutritionSection";
import GastroSection from "./components/GastroSection";





export default function HomePage() {
  return (
    <div className="w-full bg-white flex flex-col items-center">
      <div className="w-[1240px]">
        <HeroSection />
        <NutritionSection />
        <GastroSection />
        <Footer />
      </div>
    </div>
  );
}
