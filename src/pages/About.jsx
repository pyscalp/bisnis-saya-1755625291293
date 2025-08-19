import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import TeamMemberCard from '../components/TeamMemberCard';
import { teamMembersData } from '../utils/constants';
import { Lightbulb, Target, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-background-light py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Tentang Bisnis Saya"
          subtitle="Kami adalah tim profesional yang berdedikasi untuk membantu bisnis Anda mencapai potensi penuhnya melalui solusi teknologi inovatif."
        />

        {/* Company Story */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-lg shadow-lg p-8 md:p-12"
          >
            <h3 className="text-3xl font-bold text-primary mb-6 text-center">Kisah Kami</h3>
            <div className="prose max-w-none text-text-light text-lg leading-relaxed">
              <p className="mb-4">
                Didirikan pada tahun 20XX, Bisnis Saya lahir dari visi untuk menjembatani kesenjangan antara potensi bisnis dan teknologi yang tepat. Kami percaya bahwa setiap bisnis, besar maupun kecil, berhak mendapatkan akses ke solusi digital berkualitas tinggi yang dapat mendorong pertumbuhan dan efisiensi.
              </p>
              <p className="mb-4">
                Sejak awal, kami telah berkomitmen untuk inovasi, integritas, dan kepuasan klien. Kami memulai dengan tim kecil yang bersemangat, dan seiring berjalannya waktu, kami telah tumbuh menjadi penyedia solusi digital terkemuka, melayani berbagai industri dengan pendekatan yang personal dan hasil yang terukur.
              </p>
              <p>
                Perjalanan kami ditandai dengan pembelajaran berkelanjutan dan adaptasi terhadap lanskap teknologi yang terus berubah. Kami bangga dengan setiap proyek yang kami selesaikan dan hubungan jangka panjang yang kami bangun dengan klien kami.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="mb-16">
          <SectionHeader
            title="Misi, Visi, dan Nilai Kami"
            subtitle="Prinsip-prinsip yang memandu setiap langkah dan keputusan kami."
            className="mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <Lightbulb size={48} className="text-accent mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-primary mb-3">Visi</h4>
              <p className="text-text-light">
                Menjadi mitra teknologi terpercaya yang memberdayakan bisnis untuk berinovasi dan unggul di pasar global.
              </p>
            </Card>
            <Card className="text-center">
              <Target size={48} className="text-accent mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-primary mb-3">Misi</h4>
              <p className="text-text-light">
                Menyediakan solusi digital yang inovatif, efektif, dan berkelanjutan, didukung oleh keahlian dan layanan pelanggan yang luar biasa.
              </p>
            </Card>
            <Card className="text-center">
              <Users size={48} className="text-accent mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-primary mb-3">Nilai</h4>
              <ul className="list-disc list-inside text-text-light text-left inline-block">
                <li>Inovasi</li>
                <li>Integritas</li>
                <li>Kolaborasi</li>
                <li>Keunggulan</li>
                <li>Fokus Klien</li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Our Team */}
        <section>
          <SectionHeader
            title="Tim Kami"
            subtitle="Temui para ahli di balik kesuksesan Bisnis Saya."
            className="mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembersData.map((member, index) => (
              <TeamMemberCard
                key={index}
                name={member.name}
                title={member.title}
                imageUrl={member.imageUrl}
                linkedinUrl={member.linkedinUrl}
                email={member.email}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;