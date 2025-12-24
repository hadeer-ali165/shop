import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
      {/* الجزء العلوي: Banner الخصم البسيط */}
      <div className="bg-[#e0e7ff] text-[#1a1a1a] py-3 text-center text-[11px] font-bold uppercase tracking-widest mb-16">
        New customers save 15% with code WELCOME15
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-12">
          
          {/* العمود 1: المنتجات */}
          <div>
            <h4 className="font-bold text-[13px] mb-6 uppercase tracking-wider">Products</h4>
            <ul className="space-y-4 text-[13px] text-gray-600">
              <li className="hover:text-black cursor-pointer">Shop All</li>
              <li className="hover:text-black cursor-pointer">Cameras & Lenses</li>
              <li className="hover:text-black cursor-pointer">Audio Gear</li>
              <li className="hover:text-black cursor-pointer">Portable Printers</li>
              <li className="hover:text-black cursor-pointer">Tech Bundles</li>
            </ul>
          </div>

          {/* العمود 2: الدعم */}
          <div>
            <h4 className="font-bold text-[13px] mb-6 uppercase tracking-wider">Support</h4>
            <ul className="space-y-4 text-[13px] text-gray-600">
              <li className="hover:text-black cursor-pointer">FAQs</li>
              <li className="hover:text-black cursor-pointer">Shipping & Returns</li>
              <li className="hover:text-black cursor-pointer">Warranty Info</li>
              <li className="hover:text-black cursor-pointer">Wholesale Inquiries</li>
              <li className="hover:text-black cursor-pointer">Contact Us</li>
            </ul>
          </div>

          {/* العمود 3: الشركة */}
          <div>
            <h4 className="font-bold text-[13px] mb-6 uppercase tracking-wider">Company</h4>
            <ul className="space-y-4 text-[13px] text-gray-600">
              <li className="hover:text-black cursor-pointer">Our Story</li>
              <li className="hover:text-black cursor-pointer">Careers</li>
              <li className="hover:text-black cursor-pointer">Sustainability</li>
              <li className="hover:text-black cursor-pointer">Tech for Good</li>
            </ul>
          </div>

          {/* العمود 4: الاشتراك في النيوزلتر */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-[13px] mb-6 uppercase tracking-wider italic">Stay in touch.</h4>
            <p className="text-[13px] text-gray-500 mb-6 leading-relaxed">
              Don't miss new products and promotions — join our tech community.
            </p>
            <form className="flex gap-0 max-w-sm">
              <input 
                type="email" 
                placeholder="Your email"
                className="flex-1 border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black"
              />
              <button className="bg-[#b5c7f7] text-black px-6 py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                Sign me up
              </button>
            </form>

            {/* أيقونات السوشيال ميديا */}
            <div className="flex gap-6 mt-12">
               {/* يمكنك استبدالهم بـ React Icons مثل FaFacebook, FaInstagram */}
               <span className="cursor-pointer opacity-80 hover:opacity-100 transition-opacity">Facebook</span>
               <span className="cursor-pointer opacity-80 hover:opacity-100 transition-opacity">Instagram</span>
               <span className="cursor-pointer opacity-80 hover:opacity-100 transition-opacity">Pinterest</span>
               <span className="cursor-pointer opacity-80 hover:opacity-100 transition-opacity">TikTok</span>
            </div>
          </div>
        </div>

        {/* الجزء السفلي: الحقوق والروابط القانونية */}
        <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-400 uppercase tracking-widest">
          <p>© 2025 TechStore, Inc.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <span className="hover:text-black cursor-pointer">Privacy Policy</span>
            <span className="hover:text-black cursor-pointer">Terms of Use</span>
            <span className="hover:text-black cursor-pointer">Credits</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;