"use client";

import { motion } from "framer-motion";

const events = [
  {
    year: "2024",
    title: "Techfest Volunteer",
    desc: "Worked with IIT Bombay Techfest team on large scale tech events."
  },
  {
    year: "2024",
    title: "IIT Delhi Campus Ambassador",
    desc: "Selected to represent IIT Delhi for outreach and tech programs."
  },
  {
    year: "2025",
    title: "College Conference Website",
    desc: "Designed and developed a responsive event website using HTML, CSS, and JavaScript, including schedule,registration, and speaker bio modules."
  },
  {
    year: "2025",
    title: "ML Research Projects",
    desc: "Developed deep learning systems for medical image classification."
  },
  {
    year: "2026",
    title: "Android Applications",
    desc: "Built a real-time Java application with Firebase backend, improving data synchronization reliability across users."
  }
];

export default function Timeline() {
  return (
    <section className="relative max-w-5xl mx-auto px-10">

      <h2 className="text-5xl font-bold text-center mb-20">
        My <span className="text-indigo-400">Journey</span>
      </h2>

      {/* Vertical Line */}
      <div className="absolute left-1/2 top-32 bottom-0 w-1 bg-white/10 -translate-x-1/2" />

      <div className="space-y-24">

        {events.map((event, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className={`relative flex items-center ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            <div className="w-full md:w-5/12 bg-white/5 border border-white/10 rounded-2xl p-6">
              <span className="text-indigo-400 font-semibold">
                {event.year}
              </span>
              <h3 className="text-2xl font-semibold mt-2">
                {event.title}
              </h3>
              <p className="text-gray-300 mt-2">
                {event.desc}
              </p>
            </div>

            {/* Center Dot */}
            <div className="absolute left-1/2 w-4 h-4 bg-indigo-500 rounded-full -:-translate-x-1/2" />
          </motion.div>
        ))}

      </div>
    </section>
  );
}
