import React from "react";
import projects from "../data/projects";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Projects() {
  return (
    <section
      id="projects"
      className="py-28 px-6 bg-white"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-slate-900"
        >
          Featured Projects
        </motion.h2>

        <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto mt-4 mb-16"></div>

        <div className="grid md:grid-cols-2 gap-10">

          {projects.map((project, index) => (

            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
              }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-300"
            >

              {/* Project Image */}

              <div className="overflow-hidden">

                <motion.img
                  whileHover={{
                    scale: 1.08,
                  }}
                  transition={{
                    duration: 0.4,
                  }}
                  src={project.image}
                  alt={project.name}
                  className="w-full h-60 object-cover"
                />

              </div>

              {/* Content */}

              <div className="p-8">

                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {project.name}
                </h3>

                <p className="text-blue-600 font-medium mb-3">
                  {project.tech}
                </p>

                <p className="text-slate-600 leading-7 mb-8">
                  {project.desc}
                </p>

                <div className="flex gap-4 flex-wrap mb-6">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-xl border border-slate-300 bg-white font-medium hover:bg-slate-100 transition"
                  >
                    View Code
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-xl bg-blue-600 text-white font-medium shadow-lg hover:bg-blue-700 hover:-translate-y-1 transition-all"
                  >
                    Live Demo
                  </a>

                </div>

                <Link
                  to={`/project/${project.id}`}
                  className="inline-flex items-center font-semibold text-blue-600 hover:text-blue-700 transition"
                >
                  Explore Project →
                </Link>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;