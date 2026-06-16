import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { SiRedux, SiTailwindcss } from "react-icons/si";

function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 size={30} /> },
    { name: "CSS", icon: <FaCss3Alt size={30} /> },
    { name: "JavaScript", icon: <FaJs size={30} /> },
    { name: "React", icon: <FaReact size={30} /> },
    { name: "Redux Toolkit", icon: <SiRedux size={30} /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={30} /> },
    { name: "Git", icon: <FaGitAlt size={30} /> },
    { name: "GitHub", icon: <FaGithub size={30} /> },
  ];

  return (
    <motion.section
      id="skills"
      className="min-h-screen flex items-center justify-center px-6"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-5xl mx-auto text-center w-full">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-400 mb-10">
          My Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
                scale: 1.05,
              }}
              className="bg-gray-900 text-white py-6 rounded-lg border border-gray-800 hover:border-blue-400 transition flex flex-col items-center gap-3 cursor-pointer"
            >
              {skill.icon}
              <span>{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default Skills;