import React from 'react';
import { motion } from 'motion/react';
import { SectionHeading } from './SectionHeading';
import aboutImage from 'figma:asset/5d0c3eabf7f9d34c9d576dc7c0a856a04719dc08.png'; // Logo asset for small integration

const IMAGE_URL = "https://images.unsplash.com/photo-1712213396688-c6f2d536671f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGx1eHVyeSUyMGhhaXIlMjBzYWxvbiUyMHN0eWxpbmd8ZW58MXx8fHwxNzY4OTE1NjUzfDA&ixlib=rb-4.1.0&q=80&w=800";

export const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 overflow-hidden rounded-sm shadow-2xl aspect-[4/5]">
              <img 
                src={IMAGE_URL} 
                alt="About Hush Beauty" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            {/* Decorative background element */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold-200 z-0 rounded-sm" />
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionHeading 
              title="The Art of Elegance" 
              subtitle="Our Story" 
              centered={false} 
            />
            
            <div className="space-y-6 text-dark-800 font-light leading-relaxed">
              <p>
                At <span className="font-serif font-medium text-gold-600">Hush Beauty</span>, we believe that beauty is more than just a visual experience—it is a feeling of confidence, grace, and self-care. Nestled in a sanctuary of calm, our studio is dedicated to providing premium beauty services that rejuvenate your spirit and enhance your natural allure.
              </p>
              <p>
                Founded with a passion for perfection, our team of expert stylists and therapists brings world-class techniques to every treatment. Whether you are visiting for a transformative hairstyle, a delicate manicure, or a revitalizing facial, we ensure every detail is tailored to your unique needs.
              </p>
              <p>
                We invite you to step away from the bustle of daily life and immerse yourself in a world where you are the priority. Let us pamper you with the luxury you deserve.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex flex-col">
                <span className="font-serif text-2xl">Sarah J.</span>
                <span className="text-xs uppercase tracking-widest text-gold-500">Founder & Lead Stylist</span>
              </div>
              {/* Signature or visual element could go here */}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
