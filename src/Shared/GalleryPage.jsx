import React, { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

const GalleryPage = () => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const images = [
    'https://i.ibb.co/LhsvPfmr/10.jpg',
    'https://i.ibb.co/VcQ8zRV6/9.jpg',
    'https://i.ibb.co/fYx5Cy3H/8.jpg',
    'https://i.ibb.co/vxbwR2Zd/7.jpg',
    'https://i.ibb.co/CKJWrtDr/6.jpg',
    'https://i.ibb.co/N6mxzpWk/1.jpg',
    'https://i.ibb.co/Vc3QghTj/5.jpg',
    'https://i.ibb.co/b5gQn9cR/4.jpg',
    'https://i.ibb.co/Q7pMKJp6/3.jpg',
    'https://i.ibb.co/NdM8NXn9/2.jpg',
  ];

  const slides = images.map((src) => ({ src }));

  const handleImageClick = (i) => {
    setIndex(i);
    setOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Page Title */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-green-600">Gallery</h1>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Gallery ${i + 1}`}
            onClick={() => handleImageClick(i)}
            className="w-full h-48 object-cover rounded cursor-pointer hover:scale-105 transition duration-300"
          />
        ))}
      </div>

      {/* Lightbox */}
      {open && (
        <Lightbox
          open={open}
          close={() => setOpen(false)}
          index={index}
          slides={slides}
        />
      )}
    </div>
  );
};

export default GalleryPage;
