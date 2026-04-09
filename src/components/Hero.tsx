"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
        <section className="section pt-32 text-center bg-[var(--light-gray)]">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-6xl font-bold"
      >
        Reliable <span className="text-[var(--primary-light)]">HVAC</span> Solutions for Every Season
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 text-lg text-gray-600"
      >
        Heating, cooling, and air quality services you can trust.
      </motion.p>

      <motion.a
        href="#contact"
        whileHover={{ scale: 1.05 }}
        className="btn-primary inline-block mt-8"
      >
        Get a Free Quote
      </motion.a>
    </section>
  );
}