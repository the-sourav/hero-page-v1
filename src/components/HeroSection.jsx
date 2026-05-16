import React from "react";
import HeroContent from "./hero/HeroContent";
import HeroImage from "./hero/HeroImage";

const HeroSection = () => {
  return (
    <section className="text-white">
      <div className="max-w-6xl mx-auto my-6 p-8">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
          <HeroContent />

          <HeroImage />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
