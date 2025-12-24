import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, Layers, X, Loader2 } from 'lucide-react';

const CategoriesManager = () => {
  // 1. بيانات تجريبية (Mock Data) بدلاً من مصفوفة فارغة
  const [categories, setCategories] = useState([
    { id: 1, name: 'Minimalist Furniture' },
    { id: 2, name: 'Tech Accessories' },
    { id: 3, name: 'Home Decor' },
    { id: 4, name: 'Kitchen Essentials' },
    { id: 5, name: 'Office Setup' }
  ]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState({ name: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // 2. تم تعطيل جلب البيانات من السيرفر
  /*
  const API_URL = 'http://127.0.0.1:8000/api/categories';
  useEffect(() => { fetchCategories(); }, []);
  */

  const handleDelete = (id) => {
    if (window.confirm("هل أنت متأكد من حذف هذا القسم؟ (تجربة العرض)")) {
      // حذف محلي للتجربة فقط
      setCategories(categories.filter(cat => cat.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // محاكاة تأخير بسيط للتحميل لإبهار العميلة بالـ Loading Spinner
    setTimeout(() => {
      if (isEditing) {
        setCategories(categories.map(cat => 
          cat.id === currentCategory.id ? { ...cat, name: currentCategory.name } : cat
        ));
      } else {
        const newCat = {
          id: Math.random(), // ID عشوائي للتجربة
          name: currentCategory.name
        };
        setCategories([...categories, newCat]);
      }
      
      setIsLoading(false);
      setIsModalOpen(false);
      setCurrentCategory({ name: '' });
    }, 800); 
  };

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen font-sans">
      <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-serif text-[#1a3a3a]"
          >
            Categories
          </motion.h2>
          <p className="text-gray-400 text-sm mt-1">Manage your product collections effortlessly.</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => { setIsEditing(false); setCurrentCategory({ name: '' }); setIsModalOpen(true); }}
          className="bg-[#1a3a3a] text-white px-6 py-3 rounded-2xl flex items-center gap-2 text-sm font-bold shadow-xl shadow-[#1a3a3a]/10 hover:bg-black transition-all"
        >
          <Plus size={20} /> Add New Collection
        </motion.button>
      </header>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {categories.map((cat) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
              whileHover={{ y: -8 }} 
              key={cat.id} 
              className="bg-white p-7 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden group"
            >
              <div className="flex justify-between items-start relative z-10">
                <div className="p-4 bg-[#f8fafc] rounded-2xl text-[#1a3a3a] group-hover:bg-[#ccff00] transition-colors duration-500">
                  <Layers size={28} />
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => { setIsEditing(true); setCurrentCategory(cat); setIsModalOpen(true); }} className="p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"><Edit size={18} /></button>
                  <button onClick={() => handleDelete(cat.id)} className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                </div>
              </div>
              
              <div className="mt-6 relative z-10">
                <h3 className="text-xl font-bold text-[#1a3a3a]">{cat.name}</h3>
                <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-50">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</span>
                  <span className="flex items-center gap-1.5 text-[11px] bg-[#ccff00]/20 text-[#1a3a3a] px-3 py-1 rounded-full font-bold">
                     <span className="w-1.5 h-1.5 bg-[#1a3a3a] rounded-full animate-pulse"></span> Live
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Modal Section */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-[#1a3a3a]/40 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="bg-white p-10 rounded-[3.5rem] shadow-2xl w-full max-w-md relative z-10 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-[#ccff00]"></div>

              <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 text-gray-400 hover:text-black hover:rotate-90 transition-all duration-300">
                <X size={24} />
              </button>
              
              <div className="mb-8">
                <h2 className="text-3xl font-serif text-[#1a3a3a] mb-2">
                  {isEditing ? 'Edit Collection' : 'New Collection'}
                </h2>
                <p className="text-gray-500 text-sm">Define a new category for your store.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1">Category Label</label>
                  <input 
                    type="text"
                    required
                    autoFocus
                    value={currentCategory.name}
                    onChange={(e) => setCurrentCategory({...currentCategory, name: e.target.value})}
                    className="w-full bg-gray-50 border-2 border-transparent focus:border-[#ccff00] focus:bg-white focus:ring-0 rounded-2xl p-4 text-[#1a3a3a] font-semibold transition-all outline-none"
                    placeholder="e.g. Minimalist Tech"
                  />
                </div>
                
                <button 
                  disabled={isLoading}
                  type="submit" 
                  className="w-full bg-[#1a3a3a] text-white py-4 rounded-2xl font-bold shadow-xl shadow-gray-200 hover:shadow-[#ccff00]/20 hover:bg-black transition-all flex justify-center items-center gap-2 disabled:opacity-70"
                >
                  {isLoading ? <Loader2 className="animate-spin" size={20} /> : (isEditing ? 'Update Details' : 'Confirm & Create')}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CategoriesManager;