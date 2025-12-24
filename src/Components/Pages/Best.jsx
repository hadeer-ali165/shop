import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

const Best = () => {
  const [hoveredId, setHoveredId] = useState(null);

  // قائمة المنتجات الأكثر مبيعاً
  const bestProducts = [
    { 
      id: 101, 
      name: 'Signature Wireless Headphones', 
      price: 320, 
      rating: 4.9,
      reviews: 1240,
      tag: 'Most Wanted', 
      img: 'https://images.unsplash.com/photo-1546435770-a3e426da473b?q=80&w=800' 
    },
    { 
      id: 102, 
      name: 'Smart Watch Series X', 
      price: 450, 
      rating: 4.8,
      reviews: 850,
      tag: 'Sold Out Soon', 
      img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800' 
    },
    { 
      id: 103, 
      name: 'Mechanical Backlit Keyboard', 
      price: 180, 
      rating: 5.0,
      reviews: 2100,
      tag: 'Top Rated', 
      img: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=800' 
    }
  ];

  return (
    <div className="bg-[#fcfcfc] min-h-screen font-sans">
      
      {/* 1. Hero Section - جذاب وغامق */}
      <section className="relative h-[50vh] flex items-center justify-center bg-[#0a0a0a] overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=2000" className="w-full h-full object-cover" alt="Background" />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <TrendingUp size={18} className="text-[#ccff00]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-[#ccff00]">Trending Now</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif italic mb-4 tracking-tight">Best Sellers</h1>
          <p className="text-[13px] md:text-[15px] font-light text-white/60 uppercase tracking-[0.2em] max-w-xl mx-auto">
            The electronics everyone is talking about. Handpicked for quality and performance.
          </p>
        </div>
      </section>

      {/* 2. Trust Badges - تزيد من قوة الصفحة */}
      <div className="bg-white border-b border-gray-100 py-8 px-4 md:px-12 flex flex-wrap justify-center gap-10 md:gap-24">
        <div className="flex items-center space-x-3 text-gray-500">
          <ShieldCheck size={20} strokeWidth={1} />
          <span className="text-[10px] font-bold uppercase tracking-widest">2 Year Warranty</span>
        </div>
        <div className="flex items-center space-x-3 text-gray-500">
          <Zap size={20} strokeWidth={1} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Fast Delivery</span>
        </div>
        <div className="flex items-center space-x-3 text-gray-500">
          <Star size={20} strokeWidth={1} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Top Rated Support</span>
        </div>
      </div>

      {/* 3. Product Grid - نفس ستايل الهوفر المطلوب */}
      <section className="px-4 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {bestProducts.map((product) => (
            <div 
              key={product.id}
              className="group flex flex-col items-center"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image Wrapper */}
              <div className="relative w-full aspect-[4/5] bg-[#f7f7f7] overflow-hidden rounded-sm mb-6 shadow-sm">
                <span className="absolute top-4 left-4 z-10 bg-black text-white text-[9px] font-bold px-3 py-1 uppercase tracking-widest">
                  #{bestProducts.indexOf(product) + 1} Best Seller
                </span>
                
                <img 
                  src={product.img} 
                  alt={product.name}
                  className={`w-full h-full object-cover transition-transform duration-1000 ${hoveredId === product.id ? 'scale-110' : 'scale-100'}`}
                />

                {/* Hover Buttons */}
                <div className={`absolute inset-x-0 bottom-6 px-6 flex flex-col gap-2 transition-all duration-500 transform ${hoveredId === product.id ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <button className="w-full bg-[#ccff00] text-black py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition shadow-xl">
                    Add to Cart
                  </button>
                  <button className="w-full bg-white text-black py-3 text-[11px] font-bold border border-gray-100 uppercase tracking-widest">
                    Quick View
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} fill={i < 5 ? "#000" : "none"} />
                  ))}
                  <span className="text-[10px] font-bold ml-2 text-gray-400">({product.reviews})</span>
                </div>
                <h3 className="text-[16px] font-bold tracking-tight mb-2 uppercase">{product.name}</h3>
                <p className="text-[15px] font-serif italic text-blue-600">AED {product.price}.00</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Best;