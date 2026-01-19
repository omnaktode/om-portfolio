"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="flex items-center justify-center">
      <div className="max-w-5xl grid md:grid-cols-2 gap-16 items-center px-10">

        {/* Left Text */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-6">
            About <span className="text-indigo-400">Me</span>
          </h2>

          <p className="text-gray-300 leading-relaxed text-lg">
            I am a software engineer passionate about building intelligent
            systems that solve real-world problems. I specialize in machine
            learning, deep learning, and scalable software development.
          </p>

          <p className="text-gray-300 leading-relaxed text-lg mt-4">
            I have worked on advanced ML projects including medical image
            classification using CNNs, Grad-CAM, and ensemble learning. I enjoy
            competitive coding and building impactful products.
          </p>
        </motion.div>

        {/* Right Card */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-10"
        >
          <h3 className="text-2xl font-semibold mb-4">Quick Facts</h3>

          <ul className="space-y-3 text-gray-300">
            <li>Application Developer</li>
            <li>(Developed 6+ Live Android Application)</li>
            <li>ML & Deep Learning Engineer</li>
            <li>Strong in Java & DSA</li>
            {/* <li>🏆 IIT Delhi Campus Ambassador</li> */}
          </ul>
        </motion.div>

      </div>
    </section>
  );
}
