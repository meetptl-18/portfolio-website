import React from "react";
import { Link as ScrollLink } from "react-scroll";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-center items-center px-6 py-5">

        {isHomePage ? (
          <div className="flex gap-8 items-center text-[15px] font-medium text-slate-700">

            <ScrollLink
              to="home"
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}
              activeClass="text-blue-600"
              className="cursor-pointer transition-all duration-300 hover:text-blue-600 hover:-translate-y-0.5"
            >
              Home
            </ScrollLink>

            <ScrollLink
              to="about"
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}
              activeClass="text-blue-600"
              className="cursor-pointer transition-all duration-300 hover:text-blue-600 hover:-translate-y-0.5"
            >
              About
            </ScrollLink>

            <ScrollLink
              to="skills"
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}
              activeClass="text-blue-600"
              className="cursor-pointer transition-all duration-300 hover:text-blue-600 hover:-translate-y-0.5"
            >
              Skills
            </ScrollLink>

            <ScrollLink
              to="projects"
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}
              activeClass="text-blue-600"
              className="cursor-pointer transition-all duration-300 hover:text-blue-600 hover:-translate-y-0.5"
            >
              Projects
            </ScrollLink>

            <ScrollLink
              to="contact"
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}
              activeClass="text-blue-600"
              className="cursor-pointer transition-all duration-300 hover:text-blue-600 hover:-translate-y-0.5"
            >
              Contact
            </ScrollLink>
          </div>
        ) : (
          <Link
            to="/"
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-medium shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
          >
            ← Back to Home
          </Link>
        )}

      </div>
    </nav>
  );
}

export default Navbar;