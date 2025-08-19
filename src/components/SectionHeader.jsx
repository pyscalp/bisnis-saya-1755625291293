import React from 'react';
import { motion } from 'framer-motion';

const SectionHeader = ({ title, subtitle, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className={`text-center mb-12 ${className}`}
    >
      <h2 className="text-4xl font-bold text-primary mb-3">{title}</h2>
      <p className="text-lg text-text-light max-w-2xl mx-auto">{subtitle}</p>
    </motion.div>
  );
};

export default SectionHeader;