import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ProductCard = ({ product }) => {
  if (!product) return null;

  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const images = [
    product.mainImg,
    product.hoverImg,
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80" 
  ];

  return (
    <div className="w-full max-w-[300px] bg-transparent mx-auto group">
      <div 
        className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#f5f5f5]"
        onMouseEnter={() => {
          setIsHovered(true);
          if (currentImgIndex === 0) setCurrentImgIndex(1);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          setCurrentImgIndex(0);
        }}
      >
        {/* نظام عرض الصور السلس - AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImgIndex}
            src={images[currentImgIndex]}
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ opacity: 1, scale: isHovered ? 1.05 : 1 }}
            exit={{ opacity: 0.8 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Overlay ناعم عند الـ Hover */}
        <div className={`absolute inset-0 bg-black/5 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />

        {/* مؤشر الصور الجانبي (Vertical Pagination) بدلاً من الدوائر التقليدية */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-30 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0">
          {images.map((_, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setCurrentImgIndex(idx)}
              className={`w-1 h-8 rounded-full transition-all duration-300 ${
                currentImgIndex === idx ? 'bg-black h-12' : 'bg-black/20'
              }`}
            />
          ))}
        </div>

        {/* الأزرار بستايل Glassmorphism عصري */}
        <div className={`absolute inset-x-4 bottom-6 flex flex-col gap-2 z-40 transition-all duration-500 transform ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <button className="w-full backdrop-blur-md bg-white/80 text-black py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-sm">
            Quick Add +
          </button>
        </div>
      </div>

      {/* تفاصيل المنتج تحت الكارت بلمسة Minimalist */}
      <div className="pt-5 flex flex-col items-center">
         {/* خط صغير للبراند */}
        <span className="text-[9px] uppercase tracking-[0.3em] text-gray-400 mb-1">SHOPIZD Edition</span>
        
        <h3 className="font-serif text-[16px] text-[#1a1a1a] tracking-tight mb-1 group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-3">
          <span className="text-[14px] font-bold">AED 299.00</span>
          <span className="text-[12px] text-gray-300 line-through">AED 350.00</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;