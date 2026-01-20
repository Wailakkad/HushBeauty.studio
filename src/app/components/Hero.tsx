import React from 'react';
import { motion } from 'motion/react';
import heroBg from 'figma:asset/7167bbe1d76b0a4fde50d975faaa3a1ec2e38510.png'; // Using provided screenshot for reference if needed, but better to use Unsplash for high quality background
// Actually I will use the Unsplash image for the hero background as it is higher quality for full screen
// The user provided the instagram screenshot which isn't great for a hero BG. 
// I'll use the one I found: https://images.unsplash.com/photo-1633681122703-3ce20f1e978d

const HERO_IMAGE = "https://images.unsplash.com/photo-1633681122703-3ce20f1e978d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yJTIwYnJpZ2h0JTIwZWxlZ2FudHxlbnwxfHx8fDE3Njg5MTU2NTF8MA&ixlib=rb-4.1.0&q=80&w=1920";

export const Hero = () => {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Parallax-like effect (fixed) */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      >
        <div className="absolute inset-0 bg-black/40" /> {/* Overlay */}
      </div>

      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/90 text-sm md:text-base uppercase tracking-[0.3em] mb-6"
        >
          Welcome to Hush Beauty
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 leading-tight"
        >
          Reveal Your <br/>
          <span className="italic text-gold-200">Inner Radiance</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-white/80 text-lg md:text-xl max-w-2xl mb-12 font-light"
        >
          Experience the pinnacle of luxury beauty treatments in a serene, elegant atmosphere designed for your relaxation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a 
            href="#reservation"
            className="group relative px-8 py-4 bg-transparent border border-white text-white uppercase tracking-widest overflow-hidden hover:text-dark-900 transition-colors duration-300"
          >
            <span className="relative z-10">Book Appointment</span>
            <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ease-out" />
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-white uppercase tracking-widest opacity-70">Scroll</span>
        <div className="w-[1px] h-12 bg-white/30">
          <motion.div 
            animate={{ y: [0, 50, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-full h-1/2 bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
};
