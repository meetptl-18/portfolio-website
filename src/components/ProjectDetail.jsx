import React from "react";
import { useParams } from "react-router-dom";
import projects from "../data/projects";
import { motion } from "framer-motion";

function ProjectDetail() {
  const { id } = useParams();

  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <h2 className="text-white text-center mt-20">
        Project Not Found
      </h2>
    );
  }

  return (
    <motion.section
      className="min-h-screen bg-gray-950 text-white px-6 py-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.img
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          src={project.image}
          alt={project.name}
          className="w-full h-80 object-cover rounded-xl mb-6 border border-gray-800 shadow-lg"
        />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-3 text-blue-400"
        >
          {project.name}
        </motion.h1>

        <p className="text-gray-300 mb-6">
          {project.desc}
        </p>

        <h3 className="text-xl font-semibold mb-3">
          Features
        </h3>

        <ul className="list-disc pl-5 text-gray-300 mb-6 space-y-2">
          {project.features.map((f, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {f}
            </motion.li>
          ))}
        </ul>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-blue-400 mb-2">
            Tech Stack
          </h4>

          <p className="text-gray-300">
            {project.tech}
          </p>
        </div>

        <div className="flex gap-4 flex-wrap">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 hover:border-blue-400 hover:bg-gray-700 transition-all duration-300"
          >
            Code
          </a>

          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 hover:scale-105 transition-all duration-300"
          >
            Live Demo
          </a>
        </div>
      </div>
    </motion.section>
  );
}

export default ProjectDetail;