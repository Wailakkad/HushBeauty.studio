import React from 'react';
import { motion } from 'motion/react';

const BG_IMAGE = "https://i.pinimg.com/736x/74/9c/85/749c85fd4090c12d4566bf757ce4ad4e.jpg";

export const CallToAction = () => {
  return (
    <section className="relative py-32 flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      >
        <div className="absolute inset-0 bg-dark-900/60" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-serif text-white mb-6"
        >
          Ready to Glow?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/80 text-lg md:text-xl font-light mb-10"
        >
          Your journey to relaxation and radiance begins with a single click. Book your exclusive appointment today.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <a
            href="#reservation"
            className="inline-block px-10 py-4 bg-gold-500 text-white uppercase tracking-widest text-sm font-medium hover:bg-white hover:text-gold-500 transition-all duration-300"
          >
            Secure Your Spot
          </a>
        </motion.div>
      </div>
    </section>
  );
};
