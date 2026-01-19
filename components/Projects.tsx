"use client";

import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section className="bg-white/5 border border-white/10 rounded-2xl p-8 transition transform hover:rotateX-6 hover:rotateY-6 hover:scale-105"
>
      <h2 className="text-5xl font-bold mb-12">
        Featured <span className="text-indigo-400">Projects</span>
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-10">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:scale-105 transition"
        >
          <h3 className="text-2xl font-semibold mb-3">
            Tongue Image Classification System
          </h3>
          <p className="text-gray-300">
            CNN-based medical image classifier using MobileNet, ResNet,
            Grad-CAM, and ensemble learning.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:scale-105 transition"
        >
          <h3 className="text-2xl font-semibold mb-3">
            Carbon Footprint Analyzer
          </h3>
          <p className="text-gray-300">
            Multilingual questionnaire system to estimate per-capita emissions
            and sustainability pathways.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
