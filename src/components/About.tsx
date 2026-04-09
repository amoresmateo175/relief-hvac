"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="section text-center">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-3xl font-bold mb-6"
      >
        About Relief HVAC
      </motion.h2>

<p className="text-gray-500 max-w-2xl mx-auto">        We specialize in delivering high-quality HVAC solutions for homes and businesses.
        Our mission is to provide comfort, efficiency, and reliability year-round.
      </p>
    </section>
  );
}