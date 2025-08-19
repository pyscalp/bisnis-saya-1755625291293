import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const TestimonialCard = ({ quote, author, title }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-lg p-8 text-center flex flex-col items-center justify-between h-full"
    >
      <div className="flex text-yellow-500 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={20} fill="currentColor" stroke="none" />
        ))}
      </div>
      <p className="text-lg text-text italic mb-6 flex-grow">"{quote}"</p>
      <div className="text-primary font-semibold">
        <p className="text-xl">{author}</p>
        <p className="text-sm text-text-light">{title}</p>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;