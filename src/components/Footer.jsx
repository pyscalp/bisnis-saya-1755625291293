import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div>
          <h3 className="text-2xl font-bold mb-4 text-accent">Bisnis Saya</h3>
          <p className="text-sm text-secondary">
            Solusi terdepan untuk kebutuhan bisnis Anda. Kami berkomitmen untuk memberikan layanan terbaik.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-accent">Tautan Cepat</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="text-secondary hover:text-white transition-colors duration-300">Beranda</Link></li>
            <li><Link to="/about" className="text-secondary hover:text-white transition-colors duration-300">Tentang Kami</Link></li>
            <li><Link to="/services" className="text-secondary hover:text-white transition-colors duration-300">Layanan</Link></li>
            <li><Link to="/gallery" className="text-secondary hover:text-white transition-colors duration-300">Galeri</Link></li>
            <li><Link to="/contact" className="text-secondary hover:text-white transition-colors duration-300">Kontak</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-accent">Hubungi Kami</h4>
          <ul className="space-y-2 text-secondary">
            <li className="flex items-center gap-2">
              <Mail size={18} />
              <span>info@bisnissaya.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} />
              <span>+62 812 3456 7890</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={18} />
              <span>Jl. Contoh No. 123, Jakarta</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-accent">Ikuti Kami</h4>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-white transition-colors duration-300">
              <Facebook size={24} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-white transition-colors duration-300">
              <Twitter size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-white transition-colors duration-300">
              <Linkedin size={24} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-white transition-colors duration-300">
              <Instagram size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 pt-8 border-t border-secondary text-center text-sm text-secondary">
        &copy; {new Date().getFullYear()} Bisnis Saya. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;