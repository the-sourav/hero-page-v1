import React from "react";
import heroImage from "../../assets/images/hero.png";

const HeroImage = () => {
  return (
    <div className="w-full md:w-2/5 flex justify-center items-center">
      <div className="relative group">
        {/* Glow Background */}
        <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full group-hover:bg-blue-500/30 transition-all duration-500"></div>

        {/* Rotating Border */}
        <div className="absolute inset-0 rounded-full border border-blue-500/30 animate-spin-slow"></div>

        {/* Hero Image */}
        <img
          src={heroImage}
          alt="Hero Image"
          className="relative w-[280px] md:w-[380px] aspect-square object-cover rounded-full border-4 border-slate-800 shadow-2xl shadow-blue-500/20 transition-all duration-500 group-hover:scale-105"
        />
      </div>
    </div>
  );
};

export default HeroImage;
