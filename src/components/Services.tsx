"use client";

import { motion } from "framer-motion";

const services = [
  "HVAC Installation",
  "Maintenance & Repair",
  "Air Quality Solutions",
  "Energy Efficiency",
  "Commercial HVAC",
  "Emergency Services",
];

export default function Services() {
  return (
    <section id="services" className="section">
      <h2 className="text-3xl font-bold mb-10 text-center">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, i) => (
             <motion.div
  key={i}
  whileHover={{ y: -5 }}
  className="card hover:border-[var(--accent-cyan)] transition-colors"
>
            <h3 className="font-semibold text-lg">{service}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}