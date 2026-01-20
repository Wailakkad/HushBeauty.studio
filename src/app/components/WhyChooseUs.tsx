import React from 'react';
import { motion } from 'motion/react';
import { Star, ShieldCheck, Clock, Heart } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Hygiene First",
    desc: "We adhere to the strictest sterilization protocols for your safety."
  },
  {
    icon: Star,
    title: "Expert Stylists",
    desc: "Our team consists of certified professionals with years of experience."
  },
  {
    icon: Heart,
    title: "Premium Products",
    desc: "We only use top-tier, skin-friendly international beauty brands."
  },
  {
    icon: Clock,
    title: "Relaxing Ambiance",
    desc: "Your time with us is a retreat. Enjoy a calm, stress-free environment."
  }
];

export const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Why Choose Hush" 
          subtitle="Our Promise" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mt-12">
          {REASONS.map((reason, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-50 text-gold-500 mb-6">
                <reason.icon size={32} strokeWidth={1} />
              </div>
              <h4 className="text-lg font-serif font-medium mb-3">{reason.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed max-w-[200px] mx-auto">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
