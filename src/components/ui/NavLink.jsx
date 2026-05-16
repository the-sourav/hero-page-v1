import React from "react";

const NavLink = ({ href, children }) => {
  return (
    <a
      href={href}
      className="inline-block transition-all duration-300 ease-in-out hover:scale-110 hover:text-blue-400 active:scale-95"
    >
      {children}
    </a>
  );
};

export default NavLink;
