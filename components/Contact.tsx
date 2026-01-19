"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="relative overflow-hidden text-center">

      {/* Animated Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-20 animate-pulse" />
      </div>

      <div className="relative max-w-4xl mx-auto px-10">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold mb-6"
        >
          Let’s <span className="text-indigo-400">Build Something</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-300 text-lg mb-12"
        >
          I’m actively looking for software engineering and ML opportunities.
          If you have an exciting role or project, let’s connect.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-10 backdrop-blur-xl"
        >
          <p className="text-xl mb-6">
            📧 omnaktode56@gmail.com
          </p>

          <div className="flex justify-center gap-6">

            <a
              href="mailto:omnaktode56@gmail.com"
              className="px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition shadow-lg shadow-indigo-500/30"
            >
              Email Me
            </a>

            <a
              href="https://www.linkedin.com/in/om-naktode/"
              target="_blank"
              className="px-8 py-4 rounded-xl border border-gray-600 hover:border-indigo-500 transition"
            >
              LinkedIn
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
