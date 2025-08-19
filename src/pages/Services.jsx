import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import Card from '../components/Card';
import Button from '../components/Button';
import { servicesData, pricingPlans } from '../utils/constants';
import { Check } from 'lucide-react';

const Services = () => {
  return (
    <div className="bg-background-light py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Layanan Kami"
          subtitle="Kami menawarkan berbagai solusi digital yang komprehensif untuk membantu bisnis Anda berkembang."
        />

        {/* All Services Grid */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="mb-16">
          <SectionHeader
            title="Rencana Harga Fleksibel"
            subtitle="Pilih paket yang paling sesuai dengan kebutuhan dan anggaran bisnis Anda."
            className="mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className="flex flex-col items-center text-center p-8">
                <div className="text-accent mb-6">
                  <plan.icon size={64} className="mx-auto" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-3">{plan.name}</h3>
                <p className="text-4xl font-extrabold text-accent mb-6">{plan.price}</p>
                <ul className="text-text-light text-lg space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center justify-center">
                      <Check size={20} className="text-green-500 mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="primary" size="md">
                  Pilih Paket Ini
                </Button>
              </Card>
            ))}
          </div>
        </section>

        {/* Features/Why Choose Us Section */}
        <section>
          <SectionHeader
            title="Mengapa Memilih Kami?"
            subtitle="Keunggulan yang membuat kami menjadi pilihan terbaik untuk mitra digital Anda."
            className="mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <h3 className="text-2xl font-bold text-primary mb-4">Pendekatan Berorientasi Hasil</h3>
              <p className="text-text-light">
                Fokus kami adalah pada hasil yang terukur. Kami bekerja sama dengan Anda untuk menetapkan tujuan yang jelas dan memastikan solusi kami memberikan dampak nyata pada bisnis Anda.
              </p>
            </Card>
            <Card>
              <h3 className="text-2xl font-bold text-primary mb-4">Tim Ahli Berpengalaman</h3>
              <p className="text-text-light">
                Tim kami terdiri dari para profesional berpengalaman di berbagai bidang teknologi, siap menghadapi tantangan paling kompleks sekalipun.
              </p>
            </Card>
            <Card>
              <h3 className="text-2xl font-bold text-primary mb-4">Dukungan Penuh</h3>
              <p className="text-text-light">
                Kami tidak hanya membangun solusi, tetapi juga menyediakan dukungan berkelanjutan untuk memastikan sistem Anda berjalan lancar dan optimal.
              </p>
            </Card>
            <Card>
              <h3 className="text-2xl font-bold text-primary mb-4">Inovasi Berkelanjutan</h3>
              <p className="text-text-light">
                Kami selalu mengikuti tren teknologi terbaru dan mengintegrasikan inovasi ke dalam solusi kami untuk memberikan keunggulan kompetitif bagi klien.
              </p>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;