"use client";

import MagneticButton from "./MagneticButton";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const roles = [
  "Software Engineer",
  "Application Developer",
  "AI Enthusiast",
];

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  // Mouse parallax
  useEffect(() => {
    const move = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 50,
        y: (e.clientY / window.innerHeight - 0.5) * 50,
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // Typing animation
  useEffect(() => {
    const currentRole = roles[roleIndex];

    if (charIndex < currentRole.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + currentRole[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 80);
      return () => clearTimeout(timeout);
    } else {
      const reset = setTimeout(() => {
        setText("");
        setCharIndex(0);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 1500);
      return () => clearTimeout(reset);
    }
  }, [charIndex, roleIndex]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">

      {/* Animated Background Orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-30 animate-pulse" />
      </div>

      <div className="relative max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center px-10 z-10">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Hi, I’m{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
              Om Naktode
            </span>
          </h1>

          {/* Typing subtitle */}
          <p className="mt-6 text-2xl text-indigo-300 h-10 drop-shadow-[0_0_12px_rgba(99,102,241,0.8)]">
            {text}
            <span className="animate-pulse">|</span>
          </p>

          <p className="mt-4 text-gray-300 max-w-xl">
            I build intelligent systems and scalable software that solve real-world problems.
          </p>

          {/* PERFECTLY ALIGNED BUTTON GRID */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="mt-10 grid grid-cols-2 gap-6 max-w-lg mx-auto md:mx-0"

          >
            <MagneticButton>
              <button className="w-full h-14 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition glow-indigo shadow-lg shadow-indigo-500/30 text-center flex items-center justify-center">

                View Projects
              </button>
            </MagneticButton>

            <MagneticButton>
              <a
                href="https://drive.google.com/file/d/16Rtgy8LxGFSCpD--70Yn9pBfFmWuifjR/view?usp=sharing"
                target="_blank"
                className="w-full h-14 px-8 py-4 rounded-xl bg-white/10 border border-white/20 hover:border-indigo-400 transition glow-indigo text-center flex items-center justify-center"
>
                View Resume
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="https://leetcode.com/u/omnaktode/"
                target="_blank"
                className="w-full h-14 px-8 py-4 rounded-xl border border-gray-600 hover:border-yellow-400 transition text-yellow-300 glow-yellow text-center flex items-center justify-center"
>
                LeetCode
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="https://www.linkedin.com/in/om-naktode/"
                target="_blank"
                className="w-full h-14 px-8 py-4 rounded-xl border border-gray-600 hover:border-blue-400 transition text-blue-300 glow-blue text-center flex items-center justify-center"
>
                LinkedIn
              </a>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Floating Orb */}
        <motion.div
          animate={{ x: mouse.x, y: mouse.y }}
          transition={{ type: "spring", stiffness: 40, damping: 20 }}
          className="flex items-center justify-center"
        >
          <div className="w-72 h-72 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400 blur-2xl opacity-80" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 10 }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        className="absolute bottom-8 text-gray-400"
      >
        ↓ Scroll
      </motion.div>
    </section>
  );
}
