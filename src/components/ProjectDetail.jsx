import React from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import projects from "../data/projects";

function ProjectDetail() {
  const { id } = useParams();

  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <h2 className="text-3xl font-bold text-slate-700">
          Project Not Found
        </h2>
      </div>
    );
  }

  return (
    <motion.section
      className="min-h-screen bg-slate-50 py-20 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-5xl mx-auto">

        {/* Image */}

        <motion.img
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          src={project.image}
          alt={project.name}
          className="w-full h-[420px] object-cover rounded-3xl shadow-xl border border-slate-200"
        />

        {/* Card */}

        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 mt-10 p-10">

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-bold text-slate-900 mb-5"
          >
            {project.name}
          </motion.h1>

          <p className="text-lg leading-8 text-slate-600 mb-10">
            {project.desc}
          </p>

          {/* Tech Stack */}

          <div className="mb-10">

            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              Tech Stack
            </h2>

            <div className="bg-slate-100 rounded-2xl p-5 border border-slate-200">
              <p className="text-slate-700">
                {project.tech}
              </p>
            </div>

          </div>

          {/* Features */}

          <div className="mb-10">

            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              Features
            </h2>

            <ul className="space-y-3">

              {project.features.map((feature, index) => (

                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: index * 0.1,
                  }}
                  className="flex items-start gap-3 text-slate-700"
                >
                  <span className="text-blue-600 text-xl">✓</span>

                  <span>{feature}</span>

                </motion.li>

              ))}

            </ul>

          </div>

          {/* Buttons */}

          <div className="flex flex-wrap gap-4">

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 font-medium transition"
            >
              View Source Code
            </a>

            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3 rounded-xl bg-blue-600 text-white shadow-lg hover:bg-blue-700 hover:-translate-y-1 transition-all"
            >
              Live Demo
            </a>

          </div>

        </div>

      </div>
    </motion.section>
  );
}

export default ProjectDetail;