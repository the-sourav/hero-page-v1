import React from 'react'
import { RiArrowRightLine } from "@remixicon/react";

const HeroContent = () => {
  return (
    <div className="w-full md:w-3/5 space-y-6 mx-4">
      <h1 className="text-4xl md:text-6xl font-bold leading-tight text-white">
        I'm a <span className="text-blue-500">Full Stack</span> Web Developer
      </h1>

      <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">
        I have 3 years of experience in web development. Currently, I love to
        work with modern technologies like React, Node.js, and MongoDB.
      </p>

      <button className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-light rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20">
        <span>About Me</span>

        <RiArrowRightLine className='font-light' />
      </button>
    </div>
  );
}

export default HeroContent

