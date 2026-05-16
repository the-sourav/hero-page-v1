import React from "react";
import NavLink from "./ui/NavLink";

const Navbar = () => {
  return (
    <nav className="w-full text-white">
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold tracking-wider">
          <span className="uppercase transition-colors duration-300 hover:text-blue-400">
            mahi
          </span>
        </div>

        {/* Navigation Links */}
        <ul className="flex gap-8 text-sm font-light">
          <li>
            <NavLink href="#">Home</NavLink>
          </li>

          <li>
            <NavLink href="#about">About</NavLink>
          </li>

          <li>
            <NavLink href="#skills">Skills</NavLink>
          </li>

          <li>
            <NavLink href="#work">Work</NavLink>
          </li>

          <li>
            <NavLink href="#contact">Contact</NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
