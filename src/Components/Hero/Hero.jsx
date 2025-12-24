import React from 'react';
import { Link } from 'react-router-dom';
const Hero = () => {
  return (
    <section className="relative h-[90vh] md:h-screen w-full overflow-hidden bg-black">
      {/* 1. Background Image */}
      <img 
        src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=2000" 
        className="absolute inset-0 w-full h-full object-cover object-center opacity-80 transition-opacity duration-700"
        alt="Hero Background"
      />
      
      {/* 2. الطبقة الغامقة (Dark Overlay) */}
      {/* استخدمنا هنا تدرجاً يبدأ من الأسود القوي في الأسفل ويخف تدريجياً للأعلى ليبرز النص والزر */}
      <div className="absolute inset-0 bg-black/40" /> {/* طبقة سوداء خفيفة على كامل الصورة */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" /> {/* تدرج جانبي لزيادة وضوح الكلام */}

      {/* 3. Hero Content */}
      <div className="relative z-10 flex flex-col items-start justify-end h-full px-6 md:px-20 pb-20 md:pb-32 max-w-7xl text-white">
        
        {/* H1 - تصغير الخط في الموبايل */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif mb-4 md:mb-6 leading-[1.1] tracking-tight">
          Trending <br className="hidden sm:block" /> Electronics & <br className="sm:hidden" /> Gadgets.
        </h1>

        {/* Paragraph - تحسين القراءة */}
        <p className="text-base md:text-xl font-light mb-8 md:mb-10 max-w-sm md:max-w-xl tracking-wide opacity-90 leading-relaxed">
          Carefully selected items from various categories for your modern lifestyle.
        </p>

        {/* Button */}
        <Link to="/shop-all">
        <button className="bg-[#b5c7f7] text-black w-full sm:w-auto px-10 md:px-14 py-4 md:py-5 text-xs md:text-sm uppercase tracking-[0.2em] font-bold hover:bg-white transition-all duration-300 shadow-xl active:scale-95">
          Shop All
        </button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;