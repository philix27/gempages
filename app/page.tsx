"use client";

import HeroSection from "./components/Hero";
import NutritionSection from "./components/NutritionSection";
import GastroSection from "./components/GastroSection";

export default function HomePage() {
  return (
    <div className="w-full bg-white flex flex-col items-center">
      <HeroSection />
      <NutritionSection />
      <GastroSection />
    </div>
  );
}
