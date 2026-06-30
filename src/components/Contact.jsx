import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <motion.section
      id="contact"
      className="py-28 px-6 bg-slate-100"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-slate-900">
          Let's Connect
        </h2>

        <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto mt-4 mb-14"></div>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-10">
          <p className="text-center text-lg text-slate-600 leading-8 mb-10">
            I'm currently looking for Software Developer opportunities. If you
            have an internship, full-time role, or collaboration opportunity,
            I'd love to hear from you.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Email */}
            <motion.div
              whileHover={{ y: -6 }}
              className="flex items-center gap-5 p-6 rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-lg transition"
            >
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
                <FaEnvelope className="text-blue-600 text-2xl" />
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">Email</h3>

                <p className="text-slate-600">pmeet11104@gmail.com</p>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div
              whileHover={{ y: -6 }}
              className="flex items-center gap-5 p-6 rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-lg transition"
            >
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                <FaPhone className="text-green-600 text-2xl" />
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">Phone</h3>

                <p className="text-slate-600">+91 9313185225</p>
              </div>
            </motion.div>

            {/* GitHub */}
            <motion.a
  whileHover={{ y: -6 }}
  href="https://github.com/meetptl-18"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-5 p-6 rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-lg transition"
>
  <div className="w-14 h-14 rounded-full bg-slate-200 flex items-center justify-center">
    <FaGithub className="text-slate-800 text-2xl" />
  </div>

  <div>
    <h3 className="font-semibold text-slate-900">GitHub</h3>

    <p className="text-slate-600">
      meetptl-18
    </p>
  </div>
</motion.a>

            {/* LinkedIn */}
            <motion.a
              whileHover={{ y: -6 }}
              href="https://www.linkedin.com/in/meet-patel-mp1110/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 p-6 rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-lg transition"
            >
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
                <FaLinkedin className="text-blue-700 text-2xl" />
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">LinkedIn</h3>

                <p className="text-slate-600">Meet Patel</p>
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default Contact;
