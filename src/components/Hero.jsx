import React from "react";
import devImg from "../assets/dev.jpg";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section
  id="home"
  className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center gap-10 px-6"
>
      {/* Left Side */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center md:text-left max-w-xl"
      >
        <p className="text-lg text-gray-400 mb-2">
          Hello, I'm 👋
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold mb-4 text-white"
        >
          Meet Patel
        </motion.h1>

        <div className="text-xl md:text-2xl font-semibold text-blue-400 mb-4 h-10">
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

        <p className="text-lg text-gray-300">
          I build modern web applications using React, Redux Toolkit,
          JavaScript, and Tailwind CSS. Currently, I'm strengthening my
          Data Structures & Algorithms skills while expanding toward
          Full-Stack Development.
        </p>
      </motion.div>

      {/* Right Side */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.img
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.08,
          }}
          src={devImg}
          alt="Meet Patel"
          className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-blue-500 shadow-2xl"
        />
      </motion.div>
    </section>
  );
}

export default Hero;