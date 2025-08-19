import React from 'react';
import { motion } from 'framer-motion';

const GalleryItem = ({ src, alt, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md"
      onClick={onClick}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-primary bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-white text-lg font-semibold text-center px-4">{alt}</p>
      </div>
    </motion.div>
  );
};

export default GalleryItem;