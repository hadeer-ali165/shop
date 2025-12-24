import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from "./ProductCard";

const BestSellers = () => {
  const products = [
    {
      id: 1,
      name: "Smart Printer",
      sub: "Pocket Size",
      mainImg: "https://images.unsplash.com/photo-1616119334020-00aa92f3977c?w=400&q=80", 
      hoverImg: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80",
      reviews: 128
    },
    {
      id: 2,
      name: "Retro Camera",
      sub: "Digital Photography",
      mainImg: "https://images.unsplash.com/photo-1510127034890-c2f8559b1e35?w=400&q=80", 
      hoverImg: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80",
      reviews: 450
    },
    {
      id: 3,
      name: "Wireless Buds",
      sub: "Noise Isolation",
      mainImg: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
      hoverImg: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&q=80",
      reviews: 890
    }
  ];

  // 1. حاوية الأنيميشن بتأثير تتابعي قوي
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // فرق زمني واضح بين كل كارت
      }
    }
  };

  // 2. حركة الكارت "الملحوظة": ظهور مع دوران ورفع (Pop & Tilt)
  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 100,      // يبدأ من مكان منخفض جداً
      rotateX: 45,  // زاوية ميلان للامام وكأنه نائم
      scale: 0.8    // يبدأ بحجم أصغر
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0, 
      scale: 1,
      transition: { 
        duration: 1.2, 
        ease: [0.215, 0.61, 0.355, 1] // Cubic Bezier لحركة انسيابية قوية
      }
    }
  };

  return (
    <section className="py-24 bg-[#f9f9f9] overflow-hidden" style={{ perspective: "1000px" }}>
      <div className="container mx-auto px-6">
        
        {/* العنوان بحركة "الظهور من الخط" */}
        <div className="overflow-hidden mb-20 text-center">
          <motion.h2 
            initial={{ y: 100 }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-serif italic text-[#1a1a1a]"
          >
            Best Sellers
          </motion.h2>
        </div>

        {/* الشبكة بتأثير الـ 3D والـ Stagger */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {products.map((item) => (
            <motion.div 
              key={item.id} 
              variants={itemVariants}
              style={{ transformStyle: "preserve-3d" }}
            >
              <ProductCard product={item} />
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
};

export default BestSellers;