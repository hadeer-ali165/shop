import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Trash2, MessageCircle, User, Package } from 'lucide-react';

const ReviewsManager = () => {
  // بيانات تجريبية للتعليقات
  const [reviews] = useState([
    { 
      id: 1, 
      userName: "Ahmed Mansour", 
      productName: "Retro Digital Camera", 
      rating: 5, 
      date: "2025-12-20", 
      comment: "الجودة ممتازة جداً والتوصيل كان سريع، أنصح بشراء الكاميرا دي لو بتحب التصوير الكلاسيكي." 
    },
    { 
      id: 2, 
      userName: "Sara El-Sayed", 
      productName: "Noise Cancelling Headphones", 
      rating: 4, 
      date: "2025-12-21", 
      comment: "عزل الصوت ممتاز، بس كنت أتمنى البطارية تقعد فترة أطول شوية. بشكل عام تجربة جيدة." 
    },
    { 
      id: 3, 
      userName: "Mohamed Ali", 
      productName: "Smart Minimalist Watch", 
      rating: 2, 
      date: "2025-12-22", 
      comment: "الشاشة مش واضحة أوي في الشمس، والبرنامج بتاعها محتاج تحديث." 
    },
  ]);

  // دالة لرسم النجوم بناءً على التقييم
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star 
        key={index} 
        size={14} 
        fill={index < rating ? "#ccff00" : "none"} 
        className={index < rating ? "text-[#ccff00]" : "text-gray-300"} 
      />
    ));
  };

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      <header className="mb-10">
        <h2 className="text-3xl font-serif text-[#1a3a3a]">Customer Reviews</h2>
        <p className="text-gray-500 text-sm">Monitor and manage what customers are saying about your products.</p>
      </header>

      {/* إحصائيات سريعة للتقييمات */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center text-yellow-500">
            <Star fill="currentColor" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-bold uppercase">Average Rating</p>
            <h4 className="text-xl font-bold">4.8 / 5</h4>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500">
            <MessageCircle fill="currentColor" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-bold uppercase">Total Reviews</p>
            <h4 className="text-xl font-bold">1,240</h4>
          </div>
        </div>
      </div>

      {/* قائمة التعليقات */}
      <div className="grid grid-cols-1 gap-4">
        {reviews.map((review) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            key={review.id}
            className="bg-white p-6 rounded-3xl border border-gray-100 hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between gap-6"
          >
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 shrink-0">
                <User size={24} />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h4 className="font-bold text-[#1a1a1a]">{review.userName}</h4>
                  <span className="text-[10px] text-gray-400">{review.date}</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex">{renderStars(review.rating)}</div>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    on <Package size={12} /> {review.productName}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed max-w-2xl">
                  "{review.comment}"
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end md:self-center">
              <button className="flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-red-50 rounded-xl transition-all text-xs font-bold">
                <Trash2 size={16} /> Delete Review
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsManager;