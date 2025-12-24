import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { motion } from 'framer-motion';

// استيراد ملفات الستايل
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const TestimonialSlider = () => {
  const reviews = [
    {
      id: 1,
      name: "Sarah J.",
      role: "Digital Creator",
      text: "The Mini Printer is OBSESSED! I can print my memories instantly from my phone. The setup was so easy.",
      img: "https://images.unsplash.com/photo-1555529669-2269763671c0?w=800&q=80",
      rating: 5
    },
    {
      id: 2,
      name: "Mark T.",
      role: "Tech Enthusiast",
      text: "Best noise-cancelling headphones I've ever owned. The battery life actually lasts for days as promised.",
      img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      rating: 5
    }
  ];

  return (
    <section className="bg-[#d9e8d1] py-24 px-4 overflow-hidden"> 
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="max-w-7xl mx-auto"
      >
        <motion.h2 
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center font-serif text-4xl text-[#1a3a3a] mb-16 italic"
        >
          Get the rest of the story
        </motion.h2>

        <Swiper
          modules={[Pagination, Autoplay, EffectFade]}
          effect={'fade'}
          speed={1000}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="rounded-xl shadow-2xl overflow-hidden"
        >
          {reviews.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="flex flex-col md:flex-row min-h-[600px]">
                
                {/* الجزء الخاص بالصورة مع أنيميشن التكبير التدريجي */}
                <div className="md:w-1/2 relative h-[400px] md:h-auto overflow-hidden">
                  <motion.img 
                    initial={{ scale: 1.2 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 1.5 }}
                    src={item.img} 
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>

                {/* الجزء الخاص بالنص مع أنيميشن "Content Reveal" */}
                <div className="md:w-1/2 bg-[#1a3a3a] p-10 md:p-20 flex flex-col justify-center items-center text-center text-white relative">
                  
                  {/* النجوم تظهر كأنها تتساقط */}
                  <motion.div 
                    initial={{ y: -20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex text-[#ccff00] mb-8 text-xl"
                  >
                    {"★".repeat(item.rating).split("").map((s, i) => <span key={i}>{s}</span>)}
                  </motion.div>
                  
                  {/* النص يظهر بحركة "Slide Up" ملحوظة */}
                  <motion.div
                    initial={{ y: 40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                  >
                    <blockquote className="text-2xl md:text-3xl font-serif leading-relaxed mb-10 italic px-4">
                      "{item.text}"
                    </blockquote>
                  </motion.div>

                  {/* الاسم يظهر من الأسفل */}
                  <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="text-[10px] tracking-[0.4em] uppercase text-[#ccff00] font-bold"
                  >
                    {item.name} <span className="text-white/40 mx-2">|</span> {item.role}
                  </motion.p>

                  {/* عنصر ديكوري خلفي (اختياري لزيادة الشكل التكنولوجي) */}
                  <div className="absolute top-10 right-10 text-[100px] font-serif italic text-white/5 pointer-events-none">
                    ”
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>

      <style jsx global>{`
        .swiper-pagination-bullet {
          width: 40px !important;
          border-radius: 2px !important;
          height: 4px !important;
          background: #ffffff !important;
          transition: all 0.5s ease;
        }
        .swiper-pagination-bullet-active {
          background: #ccff00 !important;
          width: 60px !important;
        }
        .swiper-pagination {
          bottom: 30px !important;
        }
      `}</style>
    </section>
  );
};

export default TestimonialSlider;