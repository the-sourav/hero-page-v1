import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import HeroSection from "../components/HeroSection";

const HomePage = () => {
  return (
    <div className="text-white min-h-screen bg-slate-950">
      <Navbar />
      <Sidebar />
      <HeroSection />
    </div>
  );
};

export default HomePage;
