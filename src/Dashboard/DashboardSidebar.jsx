import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  MessageSquare, 
  Users, 
  Settings, 
  LogOut,
  Star,
  Layers // <--- ضيفي دي هنا
} from 'lucide-react';

const DashboardSidebar = ({ activeTab, setActiveTab }) => {
  
  const menuItems = [
    { id: 'stats', name: 'Statistics', icon: <LayoutDashboard size={20} /> },
    { id: 'categories', name: 'Categories', icon: <Layers size={20} /> },
    { id: 'products', name: 'Products', icon: <Package size={20} /> },
    { id: 'orders', name: 'Orders', icon: <ShoppingCart size={20} /> },
    { id: 'reviews', name: 'Customer Reviews', icon: <Star size={20} /> }, // قسم التقييمات اللي طلبتيه
    { id: 'users', name: 'Customers', icon: <Users size={20} /> },
    { id: 'settings', name: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="h-screen w-64 bg-[#1a3a3a] text-white p-6 flex flex-col shadow-2xl">
      {/* Logo */}
      <div className="mb-12 px-2">
        <h1 className="text-2xl font-serif italic text-[#ccff00]">SHOPIZD</h1>
        <p className="text-[9px] tracking-[0.3em] uppercase opacity-50">Admin Panel</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium transition-all
              ${activeTab === item.id 
                ? 'bg-[#ccff00] text-black shadow-lg shadow-[#ccff00]/20' 
                : 'hover:bg-white/5 text-white/70 hover:text-white'}`}
          >
            {item.icon}
            {item.name}
          </motion.button>
        ))}
      </nav>

      {/* Logout */}
      <button className="flex items-center gap-4 px-4 py-3 text-white/50 hover:text-red-400 transition-colors mt-auto border-t border-white/10 pt-6">
        <LogOut size={20} />
        <span className="text-sm font-medium">Logout</span>
      </button>
    </div>
  );
};

export default DashboardSidebar;