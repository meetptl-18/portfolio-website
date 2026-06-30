import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <motion.section
      id="about"
      className="py-28 px-6 bg-white"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-5xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-slate-900 mb-4"
        >
          About Me
        </motion.h2>

        <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-14"></div>

        <motion.div
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-3xl border border-slate-200 shadow-xl p-10 md:p-14"
        >
          <p className="text-lg leading-8 text-slate-600 mb-6">
            I'm <span className="font-semibold text-slate-900">Meet Patel</span>,
            an MCA student from India who enjoys building web applications and
            solving real-world programming problems.
          </p>

          <p className="text-lg leading-8 text-slate-600 mb-6">
            My development journey started with
            <span className="font-semibold text-blue-600">
              {" "}Frontend Development
            </span>,
            where I built projects using
            <span className="font-semibold text-blue-600"> React</span>,
            <span className="font-semibold text-blue-600"> Redux Toolkit</span>,
            <span className="font-semibold text-blue-600"> JavaScript</span>,
            and
            <span className="font-semibold text-blue-600"> Tailwind CSS</span>.
          </p>

          <p className="text-lg leading-8 text-slate-600">
            Currently, I'm learning
            <span className="font-semibold text-blue-600">
              {" "}Full-Stack Development
            </span>
            while strengthening my
            <span className="font-semibold text-blue-600">
              {" "}Data Structures & Algorithms
            </span>.
            My goal is to become a Software Developer by building scalable,
            user-friendly, and high-quality applications.
          </p>
        </motion.div>

      </div>
    </motion.section>
  );
}

export default About;