import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Cpu, Wifi } from 'lucide-react';
import { useRef } from 'react';

const BrandStory = () => {
  const containerRef = useRef(null);
  
  // نراقب السكرول بالنسبة لهذا السكشن فقط
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // حركة الأيقونات: تبدأ قريبة من المنتصف وتتحرك للأطراف مع السكرول (Parallax)
  const xLeft = useTransform(scrollYProgress, [0, 0.5], [-20, -180]);
  const xRight = useTransform(scrollYProgress, [0, 0.5], [20, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.5], [0, 1, 0.1]);
  const textScale = useTransform(scrollYProgress, [0.2, 0.5], [0.8, 1]);

  return (
    <section 
      ref={containerRef}
      className="py-40 bg-white border-y border-gray-50 overflow-hidden relative flex items-center justify-center"
    >
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        
        {/* أيقونة Cpu - تتحرك لليسار */}
        <motion.div 
          style={{ x: xLeft, opacity }}
          className="hidden lg:block absolute left-1/2 top-1/2 -translate-y-1/2 text-blue-500/10 pointer-events-none"
        >
          <Cpu size={200} strokeWidth={0.3} />
        </motion.div>

        {/* النص الرئيسي - يتوسع ويكبر عند الوصول إليه */}
        <motion.div
          style={{ scale: textScale }}
          className="relative z-20"
        >
          <span className="text-[#b5c7f7] text-[10px] font-bold uppercase tracking-[0.5em] block mb-6">
            Our Philosophy
          </span>
          <p className="text-3xl md:text-4xl font-serif leading-[1.4] text-[#1a1a1a] italic">
            "Technology is at its best when it becomes <span className="text-[#b5c7f7] not-italic">invisible</span>. Shopizd brings you gadgets that blend seamlessly into your home."
          </p>
        </motion.div>

        {/* أيقونة Wifi - تتحرك لليمين */}
        <motion.div 
          style={{ x: xRight, opacity }}
          className="hidden lg:block absolute right-1/2 top-1/2 -translate-y-1/2 text-blue-500/10 pointer-events-none"
        >
          <Wifi size={200} strokeWidth={0.3} />
        </motion.div>

      </div>
      
      {/* خلفية جمالية: رقم السكشن أو كلمة خفيفة جداً */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[120px] font-serif italic text-gray-50 select-none -z-0">
        01
      </div>
    </section>
  );
};

export default BrandStory;