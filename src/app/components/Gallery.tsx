import React from 'react';
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';
import { motion } from 'motion/react';
import { SectionHeading } from './SectionHeading';

import nailsWhite from 'figma:asset/nails-white.png';
import traditionalBlue from 'figma:asset/traditional-blue.jpg';
import nailsRed from 'figma:asset/nails-red.png';
import hushNeon from 'figma:asset/hush-neon.png';
import traditionalGold from 'figma:asset/traditional-gold.png';

const IMAGES = [
  nailsWhite,
  traditionalBlue,
  nailsRed,
  hushNeon,
  traditionalGold,
  "https://images.unsplash.com/photo-1633681122703-3ce20f1e978d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yJTIwYnJpZ2h0JTIwZWxlZ2FudHxlbnwxfHx8fDE3Njg5MTU2NTF8MA&ixlib=rb-4.1.0&q=80&w=800"
];

export const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-gold-50/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading title="Our Masterpieces" subtitle="Gallery" />

        <ResponsiveMasonry
          columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}
        >
          <Masonry gutter="1.5rem">
            {IMAGES.map((image, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="overflow-hidden rounded-sm shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <img
                  src={image}
                  style={{ width: "100%", display: "block" }}
                  alt={`Gallery Image ${i + 1}`}
                  className="hover:scale-105 transition-transform duration-700 ease-out"
                />
              </motion.div>
            ))}
          </Masonry>
        </ResponsiveMasonry>
      </div>
    </section>
  );
};
