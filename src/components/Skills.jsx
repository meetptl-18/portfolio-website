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
    { name: "HTML", icon: <FaHtml5 size={40} className="text-orange-500" /> },
    { name: "CSS", icon: <FaCss3Alt size={40} className="text-blue-500" /> },
    { name: "JavaScript", icon: <FaJs size={40} className="text-yellow-400" /> },
    { name: "React", icon: <FaReact size={40} className="text-cyan-500" /> },
    { name: "Redux Toolkit", icon: <SiRedux size={40} className="text-violet-500" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={40} className="text-sky-500" /> },
    { name: "Git", icon: <FaGitAlt size={40} className="text-orange-600" /> },
    { name: "GitHub", icon: <FaGithub size={40} className="text-slate-900" /> },
  ];

  return (
    <motion.section
      id="skills"
      className="py-28 px-6 bg-slate-100"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-slate-900 mb-4">
          My Skills
        </h2>

        <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-16"></div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -10,
                scale: 1.04,
              }}
              className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 flex flex-col items-center justify-center gap-5 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div>
                {skill.icon}
              </div>

              <h3 className="text-lg font-semibold text-slate-800">
                {skill.name}
              </h3>
            </motion.div>
          ))}

        </div>

      </div>
    </motion.section>
  );
}

export default Skills;