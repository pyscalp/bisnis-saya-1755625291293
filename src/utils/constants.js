import { Building, Globe, Smartphone, Users, Zap, Package, Truck, CreditCard, Image, Monitor } from 'lucide-react';

// Service data
export const servicesData = [
  {
    icon: Building,
    title: 'Pengembangan Web',
    description: 'Membangun website modern dan responsif yang menarik perhatian dan berfungsi optimal di semua perangkat.',
  },
  {
    icon: Smartphone,
    title: 'Aplikasi Mobile',
    description: 'Menciptakan aplikasi mobile inovatif untuk iOS dan Android, memberikan pengalaman pengguna yang luar biasa.',
  },
  {
    icon: Globe,
    title: 'Pemasaran Digital',
    description: 'Strategi pemasaran digital komprehensif untuk meningkatkan visibilitas online dan menjangkau target audiens Anda.',
  },
  {
    icon: Users,
    title: 'Konsultasi Bisnis',
    description: 'Memberikan saran ahli untuk mengoptimalkan operasi bisnis, meningkatkan efisiensi, dan mendorong pertumbuhan.',
  },
  {
    icon: Zap,
    title: 'Solusi Cloud',
    description: 'Implementasi dan manajemen solusi cloud yang aman dan skalabel untuk infrastruktur IT Anda.',
  },
  {
    icon: Package,
    title: 'Manajemen Proyek',
    description: 'Memastikan proyek Anda berjalan lancar dari awal hingga akhir, tepat waktu dan sesuai anggaran.',
  },
];

// Testimonial data
export const testimonialsData = [
  {
    quote: 'Layanan Bisnis Saya sangat profesional dan responsif. Website baru kami luar biasa!',
    author: 'Budi Santoso',
    title: 'CEO, PT Maju Bersama',
  },
  {
    quote: 'Mereka membantu kami mencapai target pemasaran digital yang sebelumnya sulit dicapai. Sangat direkomendasikan!',
    author: 'Siti Aminah',
    title: 'Marketing Director, CV Kreatif',
  },
  {
    quote: 'Tim yang berdedikasi dan hasil yang melampaui ekspektasi. Kami sangat puas dengan aplikasi mobile yang mereka buat.',
    author: 'Joko Susilo',
    title: 'Founder, Startup Inovasi',
  },
];

// Team data
export const teamMembersData = [
  {
    name: 'Andi Pratama',
    title: 'CEO & Founder',
    imageUrl: 'https://via.placeholder.com/150/004d40/e0f2f1?text=Andi', // Placeholder image
    linkedinUrl: 'https://linkedin.com/in/andipratama',
    email: 'andi@bisnissaya.com',
  },
  {
    name: 'Dewi Lestari',
    title: 'Chief Technology Officer',
    imageUrl: 'https://via.placeholder.com/150/00bfa5/ffffff?text=Dewi', // Placeholder image
    linkedinUrl: 'https://linkedin.com/in/dewilestari',
    email: 'dewi@bisnissaya.com',
  },
  {
    name: 'Rizky Ramadhan',
    title: 'Head of Marketing',
    imageUrl: 'https://via.placeholder.com/150/004d40/e0f2f1?text=Rizky', // Placeholder image
    linkedinUrl: 'https://linkedin.com/in/rizkyramadhan',
    email: 'rizky@bisnissaya.com',
  },
];

// Gallery data
export const galleryItems = [
  { src: '/images/gallery-1.svg', alt: 'Proyek Desain Web' },
  { src: '/images/gallery-2.svg', alt: 'Aplikasi Mobile E-commerce' },
  { src: '/images/gallery-3.svg', alt: 'Kampanye Pemasaran Digital' },
  { src: '/images/gallery-4.svg', alt: 'Sistem Manajemen Klien' },
  { src: '/images/gallery-5.svg', alt: 'Infrastruktur Cloud' },
  { src: '/images/gallery-6.svg', alt: 'Analisis Data Bisnis' },
  { src: '/images/gallery-1.svg', alt: 'UI/UX Design' },
  { src: '/images/gallery-2.svg', alt: 'Branding Identity' },
];

// Pricing plan data (simplified)
export const pricingPlans = [
  {
    name: 'Basic',
    price: 'Rp 5 Juta',
    features: [
      'Website Landing Page',
      'Desain Responsif',
      'Form Kontak Dasar',
      'Dukungan Email',
    ],
    icon: Monitor,
  },
  {
    name: 'Standard',
    price: 'Rp 15 Juta',
    features: [
      'Website Multi-Halaman',
      'Desain Kustom',
      'Integrasi Media Sosial',
      'SEO Dasar',
      'Dukungan Prioritas',
    ],
    icon: CreditCard,
  },
  {
    name: 'Premium',
    price: 'Rp 30 Juta+',
    features: [
      'Aplikasi Web Kustom',
      'Fitur Interaktif Lanjutan',
      'Integrasi API',
      'Strategi SEO Komprehensif',
      'Dukungan 24/7',
      'Konsultasi Bisnis',
    ],
    icon: Truck,
  },
];