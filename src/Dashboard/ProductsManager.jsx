import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, Package, X, Loader2, Image as ImageIcon, Layers } from 'lucide-react';

const ProductsManager = () => {
  // 1. بيانات منتجات وهمية احترافية للعرض
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Premium Leather Watch',
      price: 299,
      stock: 12,
      category: { name: 'Accessories' },
      image_url: 'https://images.unsplash.com/photo-1524592091214-8c97af7c4a17?q=80&w=500&auto=format&fit=crop',
      description: 'Handcrafted leather watch with minimalist design.'
    },
    {
      id: 2,
      name: 'Wireless Noise Cancelling Headphones',
      price: 450,
      stock: 5,
      category: { name: 'Tech' },
      image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500&auto=format&fit=crop',
      description: 'Deep bass and crystal clear sound quality.'
    },
    {
      id: 3,
      name: 'Minimalist Office Chair',
      price: 890,
      stock: 8,
      category: { name: 'Furniture' },
      image_url: 'https://images.unsplash.com/photo-1505843490701-5be5d2b01cc6?q=80&w=500&auto=format&fit=crop',
      description: 'Ergonomic design for long working hours.'
    }
  ]);

  const [categories, setCategories] = useState([
    { id: 1, name: 'Accessories' },
    { id: 2, name: 'Tech' },
    { id: 3, name: 'Furniture' }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  const [formData, setFormData] = useState({
    id: null,
    name: '',
    category_id: '',
    price: '',
    stock: '',
    description: '',
    main_image: null,
    additional_images: []
  });

  // تم تعطيل الـ API لغرض العرض
  const fetchData = () => { /* تم الاستغناء عنها بالبيانات الثابتة */ };

  const handleDelete = (id) => {
    if (window.confirm("هل أنت متأكد من حذف هذا المنتج؟ (تجربة العرض)")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // محاكاة تأخير التحميل لإبهار العميلة
    setTimeout(() => {
      if (isEditing) {
        setProducts(products.map(p => 
          p.id === formData.id ? { ...p, ...formData, category: categories.find(c => c.id == formData.category_id) } : p
        ));
      } else {
        const newProduct = {
          ...formData,
          id: Math.random(),
          image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500&auto=format&fit=crop', // صورة افتراضية عند الإضافة
          category: categories.find(c => c.id == formData.category_id)
        };
        setProducts([newProduct, ...products]);
      }
      setIsLoading(false);
      setIsModalOpen(false);
      resetForm();
    }, 1000);
  };

  const resetForm = () => {
    setFormData({ id: null, name: '', category_id: '', price: '', stock: '', description: '', main_image: null, additional_images: [] });
    setIsEditing(false);
  };

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen font-sans">
      <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-4xl font-serif text-[#1a3a3a]">Products</h2>
          <p className="text-gray-400 text-sm mt-1">Manage your inventory and product gallery.</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => { resetForm(); setIsModalOpen(true); }}
          className="bg-[#1a3a3a] text-white px-6 py-3 rounded-2xl flex items-center gap-2 font-bold shadow-xl shadow-[#1a3a3a]/20 hover:bg-black transition-all"
        >
          <Plus size={20} /> Add New Product
        </motion.button>
      </header>

      {/* Grid of Products */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {products.map((prod) => (
            <motion.div 
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              key={prod.id} 
              className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden group relative"
            >
              <div className="h-64 bg-gray-100 relative overflow-hidden">
                <img 
                  src={prod.image_url} 
                  alt={prod.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4 flex gap-2 translate-y-[-10px] group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <button onClick={() => { setIsEditing(true); setFormData({...prod, category_id: prod.category_id || ''}); setIsModalOpen(true); }} className="p-2.5 bg-white/95 backdrop-blur rounded-xl text-blue-600 shadow-lg hover:bg-blue-600 hover:text-white transition-colors"><Edit size={18} /></button>
                  <button onClick={() => handleDelete(prod.id)} className="p-2.5 bg-white/95 backdrop-blur rounded-xl text-red-600 shadow-lg hover:bg-red-600 hover:text-white transition-colors"><Trash2 size={18} /></button>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-[#1a3a3a] leading-tight">{prod.name}</h3>
                  <span className="text-[#1a3a3a] font-black text-lg">${prod.price}</span>
                </div>
                <p className="text-xs text-gray-400 flex items-center gap-1 mb-4">
                  <Layers size={12} className="text-[#ccff00]" /> {prod.category?.name || 'Uncategorized'}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Stock: {prod.stock}</span>
                  <span className="flex items-center gap-1 text-[10px] bg-[#ccff00]/20 text-[#1a3a3a] px-3 py-1 rounded-full font-bold">
                    <span className="w-1 h-1 bg-[#1a3a3a] rounded-full animate-ping"></span> Active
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
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-[#1a3a3a]/40 backdrop-blur-md" />
            
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-white p-8 rounded-[3.5rem] shadow-2xl w-full max-w-2xl relative z-10 max-h-[90vh] overflow-y-auto custom-scrollbar">
              <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 text-gray-400 hover:text-black transition-all hover:rotate-90 duration-300"><X size={24} /></button>
              
              <h2 className="text-3xl font-serif text-[#1a3a3a] mb-6">{isEditing ? 'Update Collection Item' : 'Add New Masterpiece'}</h2>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider ml-1">Product Title</label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-gray-50 border-2 border-transparent focus:border-[#ccff00] focus:bg-white rounded-2xl p-4 mt-2 outline-none transition-all" placeholder="Enter product name..." />
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider ml-1">Collection</label>
                  <select required value={formData.category_id} onChange={(e) => setFormData({...formData, category_id: e.target.value})} className="w-full bg-gray-50 border-2 border-transparent focus:border-[#ccff00] focus:bg-white rounded-2xl p-4 mt-2 outline-none appearance-none transition-all">
                    <option value="">Select Category</option>
                    {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider ml-1">Price ($)</label>
                    <input type="number" required value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="w-full bg-gray-50 border-2 border-transparent focus:border-[#ccff00] focus:bg-white rounded-2xl p-4 mt-2 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider ml-1">Inventory</label>
                    <input type="number" required value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} className="w-full bg-gray-50 border-2 border-transparent focus:border-[#ccff00] focus:bg-white rounded-2xl p-4 mt-2 outline-none transition-all" />
                  </div>
                </div>

                <div className="md:col-span-2 border-2 border-dashed border-gray-100 rounded-[2rem] p-6 text-center hover:border-[#ccff00] transition-colors group">
                  <div className="flex flex-col items-center">
                    <div className="p-4 bg-gray-50 rounded-full text-gray-400 group-hover:bg-[#ccff00] group-hover:text-[#1a3a3a] transition-colors mb-2">
                      <ImageIcon size={24} />
                    </div>
                    <p className="text-sm font-bold text-[#1a3a3a]">Upload Visual Assets</p>
                    <p className="text-xs text-gray-400 mt-1">Select main and gallery images</p>
                    <input type="file" className="hidden" id="file-upload" multiple />
                    <label htmlFor="file-upload" className="mt-4 cursor-pointer text-xs bg-[#1a3a3a] text-white px-4 py-2 rounded-xl font-bold">Browse Files</label>
                  </div>
                </div>

                <div className="md:col-span-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider ml-1">Description</label>
                  <textarea rows="3" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full bg-gray-50 border-2 border-transparent focus:border-[#ccff00] focus:bg-white rounded-2xl p-4 mt-2 outline-none transition-all" placeholder="Tell the story of this product..."></textarea>
                </div>

                <button disabled={isLoading} type="submit" className="md:col-span-2 bg-[#1a3a3a] text-white py-5 rounded-2xl font-bold shadow-2xl shadow-[#1a3a3a]/20 hover:bg-black transition-all flex justify-center items-center gap-2 disabled:opacity-70">
                  {isLoading ? <Loader2 className="animate-spin" /> : (isEditing ? 'Update Masterpiece' : 'Confirm & Save')}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductsManager;