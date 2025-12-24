import React from 'react';
import { Link } from 'react-router-dom';

const ShopAllHeader = () => {
  return (
    <section className="relative h-[95vh] md:h-[95vh] w-full overflow-hidden bg-[#0a0a0a]">
      {/* 1. الخلفية الغامقة - صورة إلكترونيات بستايل Dark & Moody */}
      <img 
        src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=2000" 
        className="absolute inset-0 w-full h-full object-cover opacity-40"
        alt="Dark Tech Background"
      />
      
      {/* 2. تدرج لوني أسود (Overlay) لزيادة الفخامة ووضوح النص */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/60" />

      {/* 3. المحتوى الأساسي باللون الأبيض والرمادي الفاتح */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 pt-20">
        
        {/* Breadcrumbs - ألوان فاتحة متناسبة مع الخلفية الغامقة */}
        <nav className="mb-6 pt-10 flex items-center space-x-3 text-[11px] md:text-[13px] uppercase tracking-[0.3em] font-bold text-white/30">
          <Link to="/" className="hover:text-white transition duration-300">Home</Link>
          <span className="text-[8px] opacity-20">●</span>
          <span className="text-white tracking-[0.4em]">Shop All</span>
        </nav>

        {/* Title - ستايل Serif Italic بلون أبيض نقي */}
        <div className="relative mb-8">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif italic leading-none text-white tracking-tight">
            The Full <br className="hidden md:block" /> Collection.
          </h1>
          {/* لمسة فنية باللون الأزرق الخافت (Electric Blue) */}
          <span className="absolute -top-4 -right-8 text-[10px] md:text-[12px] font-bold uppercase tracking-[0.5em] text-[#b5c7f7] opacity-40 rotate-90 hidden md:block">
            Digital Era
          </span>
        </div>

        {/* Subtitle - نص رمادي خفيف */}
        <p className="text-[14px] md:text-[16px] font-light max-w-lg tracking-[0.1em] text-white/60 leading-relaxed uppercase mb-12">
          Experience the future of tech with our <br className="hidden md:block" /> premium electronic essentials.
        </p>

        {/* خط فاصل رمادي أنيق */}
        <div className="w-24 h-[1px] bg-white/10 mb-12"></div>

        {/* إحصائيات سريعة بألوان فاتحة */}
        <div className="flex items-center space-x-5 md:space-x-10">
            <div className="text-center group cursor-default">
                <p className="text-xl md:text-2xl font-serif italic text-white">120+</p>
                <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/30 group-hover:text-[#b5c7f7] transition-colors">Products</p>
            </div>
            
            <div className="text-center group cursor-default">
                <p className="text-xl md:text-2xl font-serif italic text-white">4.9/5</p>
                <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/30 group-hover:text-[#b5c7f7] transition-colors">Rating</p>
            </div>
        </div>

      </div>

      {/* لمسة إضافية: توهج خفيف في الأسفل (Glowing effect) ليوحي بالإلكترونيات */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#b5c7f7]/20 to-transparent" />
    </section>
  );
};

export default ShopAllHeader;