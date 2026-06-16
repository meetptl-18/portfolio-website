import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-gray-800 py-8">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-gray-400 mb-4">
          © 2026 <span className="text-blue-400 font-semibold">Meet Patel</span>.
          All Rights Reserved.
        </p>

        <div className="flex justify-center gap-6 mb-4">
          <a
            href="https://github.com/meet18p-ptl"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-400 transition duration-300 text-2xl"
          >
            <FaGithub />
          </a>

          <a
            href="YOUR_LINKEDIN_URL"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-400 transition duration-300 text-2xl"
          >
            <FaLinkedin />
          </a>
        </div>

        
      </div>
    </footer>
  );
}

export default Footer;