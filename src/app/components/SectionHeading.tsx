import React from 'react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ 
  title, 
  subtitle, 
  centered = true,
  light = false
}) => {
  return (
    <div className={clsx("mb-12", centered && "text-center")}>
      {subtitle && (
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={clsx(
            "block text-sm uppercase tracking-widest font-medium mb-3",
            light ? "text-gold-200" : "text-gold-500"
          )}
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={clsx(
          "text-4xl md:text-5xl font-serif font-medium",
          light ? "text-white" : "text-dark-900"
        )}
      >
        {title}
      </motion.h2>
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={clsx(
          "h-1 mt-6 bg-gold-500",
          centered ? "mx-auto" : ""
        )}
      />
    </div>
  );
};
