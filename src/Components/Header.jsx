import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // استيراد Link للتبديل بين الصفحات
import { ShoppingBag, Heart, Search, ChevronDown, Menu, User, X } from 'lucide-react';

const Header = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // مراقبة السكرول لتغيير لون الهيدر للأبيض
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isWhiteBackground = isHovered || isScrolled || isMobileMenuOpen;

  return (
    <header 
      className="fixed top-0 left-0 w-full z-[100] transition-all duration-500 font-sans"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. Announcement Bar */}
      <div className="bg-[#b5c7f7] text-[#1a1a1a] py-2 text-center text-[10px] md:text-[11px] font-bold tracking-[0.1em] uppercase px-4">
        Free UAE Shipping on orders above AED 300 | Get 10% off your first order
      </div>

      {/* 2. Main Navigation */}
      <nav className={`
        px-4 md:px-12 py-4 md:py-6 flex items-center justify-between transition-all duration-500 border-b
        ${isWhiteBackground ? 'bg-white text-black border-gray-200 shadow-sm' : 'bg-transparent text-white border-white/10'}
      `}>
        
        {/* Left Side: Desktop Links (استخدام Link بدلاً من a) */}
        <div className="flex-1 hidden lg:flex items-center space-x-8 text-[12px] font-bold tracking-[0.15em] uppercase h-full">
          <Link to="/" className="hover:opacity-50 transition">Home</Link>
          <Link to="/shop-all" className="hover:opacity-50 transition">Shop All</Link>
          
          <div className="group relative cursor-pointer flex items-center h-full py-2">
            <span className="flex items-center">Categories <ChevronDown size={14} className="ml-1" /></span>
            <div className="absolute top-full left-0 hidden group-hover:block w-[240px] pt-4">
              <div className="bg-white text-black shadow-2xl py-5 border border-gray-100 rounded-sm">
                <Link to="/category/electronics" className="block px-8 py-3 hover:bg-gray-50 text-[11px] font-bold tracking-[0.2em]">Electronics</Link>
                <Link to="/category/beauty" className="block px-8 py-3 hover:bg-gray-50 text-[11px] font-bold tracking-[0.2em]">Beauty</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Icon */}
        <div className="flex-1 lg:hidden">
          <button onClick={() => setIsMobileMenuOpen(true)} className="p-2">
            <Menu size={24} />
          </button>
        </div>

        {/* Center: Logo (Link يرجعك للهوم) */}
        <div className="flex-shrink-0 text-center">
          <Link to="/">
            <h1 className="text-lg md:text-2xl font-serif tracking-[0.3em] md:tracking-[0.6em] font-light uppercase cursor-pointer whitespace-nowrap">
              S H O P I Z D
            </h1>
          </Link>
        </div>

        {/* Right Side: Icons & Links */}
        <div className="flex-1 flex items-center justify-end space-x-3 md:space-x-10">
          <div className="hidden xl:flex items-center space-x-8 text-[12px] font-bold tracking-[0.15em] uppercase">
            <Link to="/best-sellers" className="hover:opacity-50 transition">Best Sellers</Link>
            <Link to="/contact" className="hover:opacity-50 transition border-r pr-8 border-current/30">Contact Us</Link>
          </div>

          <div className="flex items-center space-x-3 md:space-x-5">
            <Search size={20} strokeWidth={1.5} className="cursor-pointer hover:opacity-50" />
            <Link to="/account">
              <User size={20} strokeWidth={1.5} className="hidden md:block cursor-pointer hover:opacity-50" />
            </Link>
            <div className="relative cursor-pointer hover:opacity-50">
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className={`absolute -top-2 -right-2 text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold border ${isWhiteBackground ? 'bg-black text-white border-black' : 'bg-white text-black border-white'}`}>
                0
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* 3. Mobile Sidebar Menu */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[110] transition-opacity duration-300 lg:hidden ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div 
          className={`fixed top-0 left-0 w-[80%] max-w-[300px] h-full bg-white text-black transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`} 
          onClick={e => e.stopPropagation()}
        >
          <div className="p-6">
            <div className="flex justify-between items-center mb-12 border-b pb-4 text-gray-400">
              <span className="text-[11px] tracking-widest font-bold">MENU</span>
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={24} className="text-black" /></button>
            </div>
            <div className="flex flex-col space-y-6 text-[14px] font-bold tracking-[0.2em] uppercase">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              <Link to="/shop-all" onClick={() => setIsMobileMenuOpen(false)}>Shop All</Link>
              <Link to="/best-sellers" onClick={() => setIsMobileMenuOpen(false)}>Best Sellers</Link>
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;