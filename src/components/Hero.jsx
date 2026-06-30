import React from "react";
import devImg from "../assets/dev.jpg";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-between max-w-6xl mx-auto px-6 py-20 gap-16"
    >
      {/* Left Side */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 text-center md:text-left"
      >
        <p className="inline-block px-4 py-1 mb-5 rounded-full bg-blue-100 text-blue-700 font-medium">
          👋 Hello, I'm
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight"
        >
          Meet Patel
        </motion.h1>

        <div className="text-2xl md:text-3xl font-semibold text-blue-600 mt-4 mb-6 h-10">
          <TypeAnimation
            sequence={[
              "Aspiring Full-Stack Developer",
              1500,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>

        <p className="text-lg leading-8 text-slate-600 max-w-xl">
          I build responsive and modern web applications using React,
          Redux Toolkit, JavaScript and Tailwind CSS.
          Currently improving my Data Structures & Algorithms
          while progressing toward Full-Stack Development.
        </p>

        <div className="flex flex-wrap gap-4 justify-center md:justify-start mt-10">
          <a
            href="#projects"
            className="px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-7 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold shadow-sm hover:border-blue-500 hover:text-blue-600 hover:-translate-y-1 transition-all duration-300"
          >
            Contact Me
          </a>
        </div>
      </motion.div>

      {/* Right Side */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 flex justify-center"
      >
        <div className="relative">
          {/* Background Glow */}
          <div className="absolute -inset-6 rounded-full bg-blue-100 blur-3xl"></div>

          <motion.img
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{
              scale: 1.05,
            }}
            src={devImg}
            alt="Meet Patel"
            className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-8 border-white shadow-2xl"
          />
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;