import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form Data:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

  return (
    <div className="bg-background-light py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Hubungi Kami"
          subtitle="Kami siap membantu Anda. Kirimkan pesan atau temukan kami di lokasi."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-lg shadow-lg p-8 md:p-10"
          >
            <h3 className="text-2xl font-bold text-primary mb-6">Kirim Pesan</h3>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FormInput
                label="Nama Lengkap"
                name="fullName"
                register={register}
                errors={errors}
                rules={{ required: 'Nama lengkap wajib diisi.' }}
              />
              <FormInput
                label="Email"
                name="email"
                type="email"
                register={register}
                errors={errors}
                rules={{
                  required: 'Email wajib diisi.',
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                    message: 'Alamat email tidak valid.',
                  },
                }}
              />
              <FormInput
                label="Subjek"
                name="subject"
                register={register}
                errors={errors}
                rules={{ required: 'Subjek wajib diisi.' }}
              />
              <FormInput
                label="Pesan Anda"
                name="message"
                type="textarea"
                register={register}
                errors={errors}
                rules={{ required: 'Pesan wajib diisi.' }}
              />
              <Button type="submit" variant="primary" size="md" className="w-full mt-4">
                Kirim Pesan
              </Button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-8"
          >
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-10">
              <h3 className="text-2xl font-bold text-primary mb-6">Informasi Kontak</h3>
              <ul className="space-y-6 text-text-light text-lg">
                <li className="flex items-start gap-4">
                  <Mail size={28} className="text-accent flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-primary block">Email Kami:</span>
                    <a href="mailto:info@bisnissaya.com" className="hover:underline">info@bisnissaya.com</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Phone size={28} className="text-accent flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-primary block">Telepon Kami:</span>
                    <a href="tel:+6281234567890" className="hover:underline">+62 812 3456 7890</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin size={28} className="text-accent flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-primary block">Alamat Kami:</span>
                    <address className="not-italic">
                      Jl. Contoh No. 123, <br />
                      Kecamatan, Kota, <br />
                      Provinsi, 12345
                    </address>
                  </div>
                </li>
              </ul>
            </div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden h-80 md:h-96"
            >
              <h3 className="text-2xl font-bold text-primary p-8 pb-4">Lokasi Kami</h3>
              <div className="w-full h-full bg-gray-200 flex items-center justify-center text-text-light text-center p-4">
                <p>Placeholder Peta Lokasi</p>
                {/* You can embed a real map here (e.g., Google Maps iframe) */}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;