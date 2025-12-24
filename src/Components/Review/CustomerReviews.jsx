import React from 'react';
import { ScrollReveal } from '../ScrollReveal';
import { motion } from 'framer-motion';

const AboutUs = () => {
  return (
    <section className="bg-[#d4e0c1] py-20 md:py-32 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        
        {/* العنوان العلوي - يظهر أولاً */}
        <ScrollReveal>
          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl tracking-[0.4em] uppercase text-[#1a1a1a]">
              Our Story
            </h2>
            <div className="w-12 h-[1px] bg-[#1a1a1a] mx-auto opacity-30"></div>
          </div>
        </ScrollReveal>

        {/* النص الرئيسي والنجوم - يظهران بتأثير متتابع */}
        <div className="space-y-8">
          <ScrollReveal>
            <h3 className="text-3xl md:text-5xl font-serif italic leading-tight text-[#1a1a1a] px-4">
              “At SHOPIZD, we don’t just sell gadgets; we curate experiences that blend modern innovation with timeless design.”
            </h3>
          </ScrollReveal>

          {/* حركة بسيطة للنجوم */}
          <ScrollReveal>
            <div className="flex justify-center space-x-1 text-[#0f3d2e]">
               {[...Array(5)].map((_, i) => (
                 <motion.span 
                   key={i} 
                   initial={{ opacity: 0, scale: 0 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   transition={{ delay: 0.5 + (i * 0.1) }} // تظهر النجوم واحدة تلو الأخرى
                   className="text-[10px]"
                 >
                   ★
                 </motion.span>
               ))}
            </div>
          </ScrollReveal>

          {/* الفقرة النصية تظهر بنعومة من الأسفل */}
          <ScrollReveal>
            <p className="text-[15px] md:text-[18px] leading-relaxed font-light text-[#1a1a1a]/80 max-w-2xl mx-auto px-4">
              Born in the heart of the UAE, our mission is to simplify your modern lifestyle. We meticulously select each item to ensure it meets our high standards of functionality and aesthetic appeal, making sure your home stays as smart as it is beautiful.
            </p>
          </ScrollReveal>
        </div>

        {/* التذليل يظهر في النهاية */}
        <ScrollReveal>
          <div className="pt-8 border-t border-[#1a1a1a]/10 w-fit mx-auto">
            <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-[#1a1a1a]/60">
              Est. 2025 | Based in Dubai
            </p>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default AboutUs;