import React from "react";
import { Link as ScrollLink } from "react-scroll";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-950 text-white z-50 border-b border-gray-800">
      <div className="max-w-6xl mx-auto flex justify-center items-center px-6 py-4">

        {/* Home Page Navbar */}
        {isHomePage ? (
          <div className="flex gap-8 items-center">
            <ScrollLink
              to="home"
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}
              activeClass="text-blue-400"
              className="cursor-pointer hover:text-blue-400 transition"
            >
              Home
            </ScrollLink>

            <ScrollLink
              to="about"
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}
              activeClass="text-blue-400"
              className="cursor-pointer hover:text-blue-400 transition"
            >
              About
            </ScrollLink>

            <ScrollLink
              to="skills"
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}
              activeClass="text-blue-400"
              className="cursor-pointer hover:text-blue-400 transition"
            >
              Skills
            </ScrollLink>

            <ScrollLink
              to="projects"
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}
              activeClass="text-blue-400"
              className="cursor-pointer hover:text-blue-400 transition"
            >
              Projects
            </ScrollLink>

            <ScrollLink
              to="contact"
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}
              activeClass="text-blue-400"
              className="cursor-pointer hover:text-blue-400 transition"
            >
              Contact
            </ScrollLink>
          </div>
        ) : (
          /* Project Detail Page Navbar */
          <Link
            to="/"
            className="px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600 transition"
          >
            ← Back to Home
          </Link>
        )}

      </div>
    </nav>
  );
}

export default Navbar;