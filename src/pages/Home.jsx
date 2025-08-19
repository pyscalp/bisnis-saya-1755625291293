import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import { servicesData, testimonialsData } from '../utils/constants';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 md:py-32 lg:py-40 min-h-[calc(100vh-80px)] flex items-center justify-center text-center">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto"
          >
            <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="block text-secondary">Transformasi Digital</span> Bisnis Anda Dimulai Di Sini
            </motion.h1>
            <motion.p variants={itemVariants} className="text-lg md:text-xl mb-10 text-secondary">
              Kami menyediakan solusi teknologi terdepan untuk membantu bisnis Anda tumbuh dan bersaing di era digital.
            </motion.p>
            <motion.div variants={itemVariants}>
              <Button as={Link} to="/contact" variant="accent" size="lg">
                Mulai Proyek Anda
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 md:py-24 bg-background-light">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Layanan Unggulan Kami"
            subtitle="Kami menawarkan berbagai layanan yang dirancang untuk memenuhi kebutuhan spesifik bisnis Anda."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.slice(0, 3).map((service, index) => ( // Show first 3 services
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button as={Link} to="/services" variant="outline" size="md">
              Lihat Semua Layanan
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Apa Kata Klien Kami"
            subtitle="Dengarkan langsung dari mereka yang telah merasakan dampak positif dari layanan kami."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonialsData.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                author={testimonial.author}
                title={testimonial.title}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold mb-6 text-accent"
          >
            Siap Memulai Proyek Anda?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl mb-10 max-w-3xl mx-auto text-secondary"
          >
            Jangan ragu untuk menghubungi kami. Tim ahli kami siap membantu Anda mewujudkan visi bisnis Anda.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button as={Link} to="/contact" variant="secondary" size="lg">
              Hubungi Kami Sekarang
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;