import React from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <motion.section
      id="contact"
      className="min-h-screen flex items-center justify-center px-6 py-20"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-3xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-blue-400 text-center mb-10"
        >
          Contact Me
        </motion.h2>

        <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
          <p className="text-gray-300 mb-8 text-center">
            I'm currently looking for Software Developer opportunities.
            Feel free to reach out to me.
          </p>

          <div className="grid gap-4">
            <motion.div
              whileHover={{ y: -5 }}
              className="flex items-center gap-4 p-4 rounded-lg border border-gray-800 hover:border-blue-400 transition"
            >
              <FaEnvelope className="text-blue-400 text-xl" />
              <span className="text-gray-300">
                meetp18@gmail.com
              </span>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="flex items-center gap-4 p-4 rounded-lg border border-gray-800 hover:border-blue-400 transition"
            >
              <FaPhone className="text-blue-400 text-xl" />
              <span className="text-gray-300">
                +91 9313185225
              </span>
            </motion.div>

            <motion.a
              whileHover={{ y: -5 }}
              href="https://github.com/meet18p-ptl"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-lg border border-gray-800 hover:border-blue-400 transition"
            >
              <FaGithub className="text-blue-400 text-xl" />
              <span className="text-gray-300">
                github.com/meet18p-ptl
              </span>
            </motion.a>

            <motion.a
              whileHover={{ y: -5 }}
              href="YOUR_LINKEDIN_URL"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-lg border border-gray-800 hover:border-blue-400 transition"
            >
              <FaLinkedin className="text-blue-400 text-xl" />
              <span className="text-gray-300">
                LinkedIn Profile
              </span>
            </motion.a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default Contact;