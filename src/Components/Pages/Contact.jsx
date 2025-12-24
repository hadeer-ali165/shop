import React from 'react';
import { Mail, Phone, MapPin, MessageSquare, Clock, Globe } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-[#fcfcfc] min-h-screen pt-28 pb-20 font-sans">
      
      {/* 1. Header Section - بسيط وراقي */}
      <div className="text-center px-6 mb-20">
        <h1 className="text-5xl md:text-7xl font-serif italic mb-6 text-[#1a1a1a]">Get in Touch.</h1>
        <p className="text-[12px] md:text-[14px] font-light uppercase tracking-[0.3em] text-gray-400 max-w-2xl mx-auto">
          We’re here to help you with any questions about our products or your order.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* 2. Contact Form - تصميم نظيف وعصري */}
          <div className="bg-white p-8 md:p-12 shadow-[0_4px_25px_rgba(0,0,0,0.03)] rounded-sm border border-gray-50">
            <h2 className="text-[18px] font-bold uppercase tracking-widest mb-8 flex items-center">
              <MessageSquare size={18} className="mr-3 text-[#b5c7f7]" /> Send a Message
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Full Name</label>
                  <input type="text" className="w-full bg-[#f9f9f9] border-none p-4 text-[13px] focus:ring-1 focus:ring-[#b5c7f7] transition-all outline-none" placeholder="Enter your name" />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Email Address</label>
                  <input type="email" className="w-full bg-[#f9f9f9] border-none p-4 text-[13px] focus:ring-1 focus:ring-[#b5c7f7] transition-all outline-none" placeholder="Enter your email" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Subject</label>
                <input type="text" className="w-full bg-[#f9f9f9] border-none p-4 text-[13px] focus:ring-1 focus:ring-[#b5c7f7] transition-all outline-none" placeholder="How can we help?" />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Message</label>
                <textarea rows="5" className="w-full bg-[#f9f9f9] border-none p-4 text-[13px] focus:ring-1 focus:ring-[#b5c7f7] transition-all outline-none resize-none" placeholder="Write your message here..."></textarea>
              </div>
              <button className="w-full bg-black text-white py-4 text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-[#b5c7f7] hover:text-black transition-all duration-500 shadow-lg">
                Send Inquiry
              </button>
            </form>
          </div>

          {/* 3. Info Side - معلومات التواصل */}
          <div className="flex flex-col justify-center space-y-12">
            
            {/* Contact Details */}
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white shadow-sm flex items-center justify-center rounded-full border border-gray-100 flex-shrink-0">
                  <Mail size={20} className="text-black" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-[13px] font-bold uppercase tracking-widest mb-1">Email Us</h3>
                  <p className="text-[14px] text-gray-500">support@shopizd.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white shadow-sm flex items-center justify-center rounded-full border border-gray-100 flex-shrink-0">
                  <Phone size={20} className="text-black" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-[13px] font-bold uppercase tracking-widest mb-1">Call Us</h3>
                  <p className="text-[14px] text-gray-500">+971 50 123 4567</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white shadow-sm flex items-center justify-center rounded-full border border-gray-100 flex-shrink-0">
                  <MapPin size={20} className="text-black" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-[13px] font-bold uppercase tracking-widest mb-1">Our Studio</h3>
                  <p className="text-[14px] text-gray-500">Dubai Design District, Building 4, UAE</p>
                </div>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Extra Info */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <Clock size={16} className="text-[#b5c7f7]" />
                  <span className="text-[11px] font-bold uppercase tracking-widest">Opening Hours</span>
                </div>
                <p className="text-[13px] text-gray-400">Mon - Fri: 9am - 6pm</p>
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <Globe size={16} className="text-[#b5c7f7]" />
                  <span className="text-[11px] font-bold uppercase tracking-widest">Global Support</span>
                </div>
                <p className="text-[13px] text-gray-400">24/7 Online Assistance</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 4. Simple Footer-like Map Placeholder */}
      <div className="mt-28 px-4 md:px-12 h-[300px] w-full grayscale opacity-60 hover:grayscale-0 transition-all duration-1000">
        <div className="w-full h-full bg-[#f0f0f0] flex items-center justify-center border border-dashed border-gray-200">
          <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-400">Interactive Map Preview</span>
        </div>
      </div>
    </div>
  );
};

export default Contact;