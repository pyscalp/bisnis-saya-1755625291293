import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import GalleryItem from '../components/GalleryItem';
import Modal from '../components/Modal';
import Button from '../components/Button';
import { galleryItems } from '../utils/constants';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all', 'web', 'mobile', 'marketing'

  const categories = [
    { name: 'Semua', value: 'all' },
    { name: 'Desain Web', value: 'web' },
    { name: 'Aplikasi Mobile', value: 'mobile' },
    { name: 'Pemasaran Digital', value: 'marketing' },
  ];

  const filteredItems = galleryItems.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'web') return item.alt.includes('Web') || item.alt.includes('UI/UX');
    if (filter === 'mobile') return item.alt.includes('Mobile');
    if (filter === 'marketing') return item.alt.includes('Pemasaran');
    return true;
  });

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="bg-background-light py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Galeri Proyek Kami"
          subtitle="Jelajahi portofolio kami yang beragam, menampilkan karya-karya terbaik kami."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <Button
              key={cat.value}
              variant={filter === cat.value ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilter(cat.value)}
              className="min-w-[120px]"
            >
              {cat.name}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredItems.map((item, index) => (
            <GalleryItem
              key={index}
              src={item.src}
              alt={item.alt}
              onClick={() => openModal(item)}
            />
          ))}
        </div>

        {/* Lightbox Modal */}
        <Modal isOpen={!!selectedImage} onClose={closeModal}>
          {selectedImage && (
            <div className="text-center">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full h-auto max-h-[70vh] object-contain mx-auto rounded-lg shadow-lg"
              />
              <p className="mt-4 text-xl font-semibold text-primary">{selectedImage.alt}</p>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default Gallery;