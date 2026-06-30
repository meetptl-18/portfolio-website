import React from "react";
import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Social Icons */}
        <div className="flex justify-center gap-5 mb-6">

          <a
            href="https://github.com/meetptl-18"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-slate-100 hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center text-slate-700 text-xl shadow-sm hover:shadow-lg"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/meet-patel-mp1110/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-slate-100 hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center text-slate-700 text-xl shadow-sm hover:shadow-lg"
          >
            <FaLinkedin />
          </a>

        </div>

        {/* Copyright */}

        <p className="text-center text-slate-600 text-sm">
          © 2026{" "}
          <span className="font-semibold text-slate-900">
            Meet Patel
          </span>
          . All Rights Reserved.
        </p>

        

      </div>
    </footer>
  );
}

export default Footer;