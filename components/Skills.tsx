"use client";

import { motion } from "framer-motion";

const skills = [
  "Java", "Python", "Machine Learning", "Deep Learning",
  "OpenCV", "TensorFlow", "React", "Next.js"
];

export default function Skills() {
  return (
    <section className="text-center">
      <h2 className="text-5xl font-bold mb-12">
        My <span className="text-indigo-400">Skills</span>
      </h2>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-10">
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-xl p-6 hover:scale-105 transition"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
