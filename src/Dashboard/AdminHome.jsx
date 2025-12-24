import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, ShoppingBag, Star, ArrowUpRight } from 'lucide-react';

const AdminHome = () => {
  // بيانات تجريبية (سيتم استبدالها لاحقاً بالـ API من لارافيل)
  const stats = [
    { id: 1, name: 'Total Revenue', value: 'AED 12,450', icon: <TrendingUp className="text-green-500" />, change: '+12.5%' },
    { id: 2, name: 'Active Orders', value: '45', icon: <ShoppingBag className="text-blue-500" />, change: '+5' },
    { id: 3, name: 'Total Customers', value: '1,200', icon: <Users className="text-purple-500" />, change: '+18%' },
    { id: 4, name: 'Avg. Rating', value: '4.8', icon: <Star className="text-yellow-500" />, change: 'Stable' },
  ];

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      {/* الترحيب */}
      <header className="mb-10">
        <h2 className="text-3xl font-serif text-[#1a3a3a]">Welcome back, Admin</h2>
        <p className="text-gray-500 text-sm">Here's what's happening with SHOPIZD today.</p>
      </header>

      {/* كروت الإحصائيات السريعة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat) => (
          <motion.div 
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: stat.id * 0.1 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-start"
          >
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-widest font-bold mb-2">{stat.name}</p>
              <h3 className="text-2xl font-bold text-[#1a1a1a]">{stat.value}</h3>
              <span className="text-[10px] font-bold text-green-500 mt-2 block">{stat.change} vs last month</span>
            </div>
            <div className="p-3 bg-gray-50 rounded-xl">
              {stat.icon}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* رسم بياني تخيلي (Chart Placeholder) */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-8">
            <h4 className="font-bold text-[#1a3a3a]">Sales Performance</h4>
            <button className="text-xs font-bold text-blue-600 flex items-center gap-1 uppercase tracking-widest">
              View Report <ArrowUpRight size={14} />
            </button>
          </div>
          {/* هنا يتم وضع مكتبة Charts مثل Recharts لاحقاً */}
          <div className="h-64 w-full bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 italic">
            [ Sales Analytics Chart Placeholder ]
          </div>
        </div>

        {/* أحدث التقييمات - اللي طلبتيها */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h4 className="font-bold text-[#1a3a3a] mb-6">Recent Reviews</h4>
          <div className="space-y-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex gap-4 border-b border-gray-50 pb-4 last:border-0">
                <div className="w-10 h-10 rounded-full bg-[#b5c7f7] flex-shrink-0" />
                <div>
                  <h5 className="text-xs font-bold">Sarah Ahmed</h5>
                  <div className="flex text-yellow-500 my-1">
                    <Star size={10} fill="currentColor" />
                    <Star size={10} fill="currentColor" />
                    <Star size={10} fill="currentColor" />
                    <Star size={10} fill="currentColor" />
                    <Star size={10} />
                  </div>
                  <p className="text-[11px] text-gray-500 line-clamp-2">"Excellent build quality, I really love the minimalist design!"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;