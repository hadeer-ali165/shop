import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, User, Globe, Camera, Phone, MapPin, Lock, Loader2, CheckCircle } from 'lucide-react';

const Settings = () => {
    // 1. بيانات وهمية للعرض (Mock Data)
    const [adminData, setAdminData] = useState({ 
        name: 'Sarah Ahmed', 
        email: 'admin@boutique.com', 
        password: '', 
        password_confirmation: '' 
    });
    
    const [storeData, setStoreData] = useState({ 
        phone: '+20 123 456 7890', 
        email: 'contact@boutique.com', 
        address: '123 Fashion Street, Cairo, Egypt', 
        logo: null 
    });

    const [logoPreview, setLogoPreview] = useState('https://ui-avatars.com/api/?name=Boutique+Store&background=1a3a3a&color=ccff00&size=128');
    const [loading, setLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    // محاكاة حفظ التعديلات
    const handleSaveChanges = () => {
        if (adminData.password && adminData.password !== adminData.password_confirmation) {
            alert("كلمة المرور غير متطابقة!");
            return;
        }

        setLoading(true);

        // محاكاة انتظار السيرفر
        setTimeout(() => {
            setLoading(false);
            setShowSuccess(true);
            
            // إخفاء رسالة النجاح بعد 3 ثواني
            setTimeout(() => setShowSuccess(false), 3000);
            
            setAdminData({ ...adminData, password: '', password_confirmation: '' });
        }, 1500);
    };

    return (
        <div className="p-8 bg-[#f8fafc] min-h-screen font-sans">
            <header className="mb-10 flex justify-between items-end">
                <div>
                    <h2 className="text-4xl font-serif text-[#1a3a3a]">Settings</h2>
                    <p className="text-gray-400 text-sm mt-1">Refine your store's identity and secure your account.</p>
                </div>
                {showSuccess && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        className="flex items-center gap-2 text-green-600 font-bold bg-green-50 px-4 py-2 rounded-xl border border-green-100"
                    >
                        <CheckCircle size={18} /> Changes Saved Successfully
                    </motion.div>
                )}
            </header>

            <div className="max-w-4xl space-y-8">
                
                {/* 1. Admin Profile & Security */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden relative"
                >
                    <div className="flex items-center gap-3 mb-8 border-b border-gray-50 pb-6">
                        <div className="p-2 bg-[#f8fafc] rounded-lg text-[#1a3a3a]">
                            <User size={20} />
                        </div>
                        <h3 className="font-bold text-xl text-[#1a3a3a]">Master Account</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Administrator Name</label>
                                <input 
                                    type="text" 
                                    value={adminData.name}
                                    onChange={(e) => setAdminData({...adminData, name: e.target.value})}
                                    className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-[#ccff00] focus:bg-white rounded-2xl outline-none transition-all font-semibold" 
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Primary Email</label>
                                <input 
                                    type="email" 
                                    value={adminData.email}
                                    onChange={(e) => setAdminData({...adminData, email: e.target.value})}
                                    className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-[#ccff00] focus:bg-white rounded-2xl outline-none transition-all font-semibold" 
                                />
                            </div>
                        </div>

                        <div className="space-y-4 bg-[#1a3a3a]/5 p-6 rounded-[2rem] border border-[#1a3a3a]/5">
                            <div className="flex items-center gap-2 text-[#1a3a3a] mb-2 font-bold text-sm">
                                <Lock size={16} />
                                <span>Security Update</span>
                            </div>
                            <input 
                                type="password" 
                                value={adminData.password}
                                onChange={(e) => setAdminData({...adminData, password: e.target.value})}
                                placeholder="New Password" 
                                className="w-full p-4 bg-white rounded-xl border border-gray-100 outline-none focus:ring-2 focus:ring-[#ccff00] text-sm" 
                            />
                            <input 
                                type="password" 
                                value={adminData.password_confirmation}
                                onChange={(e) => setAdminData({...adminData, password_confirmation: e.target.value})}
                                placeholder="Verify New Password" 
                                className="w-full p-4 bg-white rounded-xl border border-gray-100 outline-none focus:ring-2 focus:ring-[#ccff00] text-sm" 
                            />
                        </div>
                    </div>
                </motion.div>

                {/* 2. Store Configuration */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100"
                >
                    <div className="flex items-center gap-3 mb-8 border-b border-gray-50 pb-6">
                        <div className="p-2 bg-[#f8fafc] rounded-lg text-[#1a3a3a]">
                            <Globe size={20} />
                        </div>
                        <h3 className="font-bold text-xl text-[#1a3a3a]">Brand Identity</h3>
                    </div>
                    
                    <div className="flex flex-col md:flex-row gap-10 mb-8">
                        <div className="relative group mx-auto md:mx-0">
                            <div className="w-40 h-40 bg-gray-50 rounded-[2.5rem] flex items-center justify-center overflow-hidden border-2 border-dashed border-gray-200 group-hover:border-[#ccff00] transition-colors">
                                <img src={logoPreview} alt="Logo" className="w-full h-full object-cover p-2" />
                            </div>
                            <button 
                                onClick={() => alert("Logo upload feature simulated!")}
                                className="absolute -bottom-3 -right-3 bg-[#1a3a3a] text-white p-3 rounded-2xl shadow-xl hover:bg-[#ccff00] hover:text-black transition-all hover:scale-110"
                            >
                                <Camera size={20} />
                            </button>
                        </div>

                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-1">
                                    <Phone size={12}/> Customer Support Line
                                </label>
                                <input 
                                    type="text" 
                                    value={storeData.phone}
                                    onChange={(e) => setStoreData({...storeData, phone: e.target.value})}
                                    className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-[#ccff00] focus:bg-white rounded-2xl outline-none transition-all font-semibold" 
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Support Email</label>
                                <input 
                                    type="email" 
                                    value={storeData.email}
                                    onChange={(e) => setStoreData({...storeData, email: e.target.value})}
                                    className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-[#ccff00] focus:bg-white rounded-2xl outline-none transition-all font-semibold" 
                                />
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-1">
                                   <MapPin size={12}/> Physical Showroom Address
                                </label>
                                <input 
                                    type="text" 
                                    value={storeData.address}
                                    onChange={(e) => setStoreData({...storeData, address: e.target.value})}
                                    className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-[#ccff00] focus:bg-white rounded-2xl outline-none transition-all font-semibold" 
                                />
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Save Button */}
                <div className="flex justify-end pt-4">
                    <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSaveChanges}
                        disabled={loading}
                        className={`bg-[#1a3a3a] text-white px-12 py-5 rounded-[2rem] font-bold flex items-center gap-3 shadow-2xl shadow-[#1a3a3a]/20 transition-all ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-black'}`}
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                        {loading ? 'Processing...' : 'Apply Global Settings'}
                    </motion.button>
                </div>
            </div>
        </div>
    );
};

export default Settings;