"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="section text-center">
      <h2 className="text-3xl font-bold mb-6">
        Contact Us
      </h2>

      <motion.form
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="max-w-xl mx-auto flex flex-col gap-4"
      >
        <input
          type="text"
          placeholder="Your Name"
className="border border-gray-300 p-3 rounded-lg bg-white"        />
        <input
          type="email"
          placeholder="Your Email"
className="border border-gray-300 p-3 rounded-lg bg-white"        />
        <textarea
          placeholder="Your Message"
className="border border-gray-300 p-3 rounded-lg bg-white"        />

        <button className="btn-primary">
          Send Message
        </button>
      </motion.form>
    </section>
  );
}