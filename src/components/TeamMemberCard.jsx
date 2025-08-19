import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Mail } from 'lucide-react';

const TeamMemberCard = ({ name, title, imageUrl, linkedinUrl, email }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300"
    >
      <img
        src={imageUrl}
        alt={name}
        loading="lazy"
        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-accent"
      />
      <h3 className="text-xl font-semibold text-primary mb-1">{name}</h3>
      <p className="text-text-light mb-4">{title}</p>
      <div className="flex justify-center space-x-4">
        {linkedinUrl && (
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors duration-300">
            <Linkedin size={24} />
          </a>
        )}
        {email && (
          <a href={`mailto:${email}`} className="text-primary hover:text-accent transition-colors duration-300">
            <Mail size={24} />
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default TeamMemberCard;