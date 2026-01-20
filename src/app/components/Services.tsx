import React from 'react';
import { motion } from 'motion/react';
import { SectionHeading } from './SectionHeading';
import { Sparkles, Scissors, PenTool, Eye, User, HeartHandshake } from 'lucide-react';

const SERVICES = [
  {
    id: 1,
    title: "Nails & Manicure",
    description: "Impeccable nail care including gel, acrylics, and custom artistry designed to last.",
    icon: Sparkles,
  },
  {
    id: 2,
    title: "Hair Styling",
    description: "From precision cuts to vibrant coloring and restorative treatments for healthy shine.",
    icon: Scissors,
  },
  {
    id: 3,
    title: "Luxury Extensions",
    description: "Seamless, high-quality extensions adding volume and length for a glamorous look.",
    icon: HeartHandshake, // Metaphorical icon
  },
  {
    id: 4,
    title: "Spa Pedicure",
    description: "Relaxing foot treatments that exfoliate, hydrate, and perfect your toes.",
    icon: User, // Using a generic icon representing body care
  },
  {
    id: 5,
    title: "Microblading",
    description: "Semi-permanent eyebrow styling creating natural, defined arches that frame your face.",
    icon: PenTool,
  },
  {
    id: 6,
    title: "Professional Makeup",
    description: "Flawless application for weddings, events, or photoshoots enhancing your features.",
    icon: Eye,
  }
];

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-gold-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Curated Services" 
          subtitle="Expertise & Care" 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-10 shadow-sm hover:shadow-xl transition-all duration-300 group rounded-sm border border-transparent hover:border-gold-100"
            >
              <div className="w-14 h-14 bg-gold-50 rounded-full flex items-center justify-center mb-6 text-gold-500 group-hover:bg-gold-500 group-hover:text-white transition-colors duration-300">
                <service.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif mb-3 group-hover:text-gold-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-dark-800/70 font-light text-sm leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 flex items-center text-xs font-bold uppercase tracking-widest text-gold-500 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-300">
                <span>Book Now</span>
                <span className="ml-2">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
