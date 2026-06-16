import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
        className="min-h-screen flex items-center justify-center px-6"
    >
      <div className="max-w-4xl text-center md:text-left">
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-4xl font-bold mb-6 text-blue-400"
        >
          About Me
        </motion.h2>

        <p className="text-lg text-gray-300 mb-4">
          I'm Meet Patel, an MCA student from India with a strong interest in
          software development and problem-solving.
        </p>

        <p className="text-lg text-gray-300 mb-4">
          My journey started with{" "}
          <span className="text-blue-400 font-semibold">
            Frontend Development
          </span>
          , where I've built projects using{" "}
          <span className="text-blue-400 font-semibold">React</span>,{" "}
          <span className="text-blue-400 font-semibold">Redux Toolkit</span>,{" "}
          <span className="text-blue-400 font-semibold">JavaScript</span>, and{" "}
          <span className="text-blue-400 font-semibold">Tailwind CSS</span>.
        </p>

        <p className="text-lg text-gray-300">
          Currently, I'm expanding my skills toward{" "}
          <span className="text-blue-400 font-semibold">
            Full-Stack Development
          </span>{" "}
          while strengthening my{" "}
          <span className="text-blue-400 font-semibold">
            Data Structures & Algorithms
          </span>{" "}
          knowledge through continuous learning and real-world projects.
        </p>
      </div>
    </motion.section>
  );
}

export default About;