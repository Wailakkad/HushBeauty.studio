import React from 'react';
import { motion } from 'motion/react';
import { SectionHeading } from './SectionHeading';

import nailsWhite from 'figma:asset/nails-white.png';
import hushNeon from 'figma:asset/hush-neon.png';
import traditionalGold from 'figma:asset/traditional-gold.png';

const TREATMENTS = [
  {
    id: 1,
    name: "Signature Nails",
    price: "From $60",
    image: nailsWhite,
    desc: "Exquisite nail art and premium gel applications for a sophisticated look."
  },
  {
    id: 2,
    name: "Hush Experience",
    price: "From $150",
    image: hushNeon,
    desc: "Immerse yourself in our signature luxury environment with personalized care."
  },
  {
    id: 3,
    name: "Royal Styling",
    price: "From $450",
    image: traditionalGold,
    desc: "Complete luxury transformation with our most exclusive styling services."
  }
];

export const FeaturedTreatments = () => {
  return (
    <section className="py-24 bg-dark-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading
          title="Signature Treatments"
          subtitle="Experience Luxury"
          light={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TREATMENTS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-6 rounded-sm">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-gold-200 text-sm uppercase tracking-widest">Book Now</span>
                </div>
              </div>
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-xl font-serif text-white group-hover:text-gold-300 transition-colors">
                  {item.name}
                </h3>
                <span className="text-gold-400 font-medium">{item.price}</span>
              </div>
              <p className="text-white/60 text-sm font-light leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
