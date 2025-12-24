import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Github, Chrome } from 'lucide-react';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen mt-20 flex items-center justify-center bg-[#d4e0c1] p-4 font-sans overflow-hidden">
      
      {/* Container الرئيسي  */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[1000px] h-[650px] bg-white rounded-3xl shadow-2xl overflow-hidden flex relative"
      >
        
        {/* 1. الجانب الجمالي (The Visual Side) */}
        <motion.div 
          animate={{ x: isLogin ? 0 : '100%' }}
          transition={{ type: "spring", stiffness: 50, damping: 15 }}
          className="hidden lg:flex w-1/2 bg-[#1a3a3a] relative z-20 flex-col justify-center p-12 text-white overflow-hidden"
        >
          {/* خلفية بتدرج لوني يجمع كل ألوان البراند */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a3a3a] via-[#d4e0c1]/20 to-[#b5c7f7]/20 opacity-50" />
          
          <div className="relative z-10">
            <motion.h1 
              key={isLogin ? 'h1-log' : 'h1-reg'}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-5xl font-serif italic mb-6"
            >
              {isLogin ? "Welcome Back." : "Start Your Journey."}
            </motion.h1>
            <p className="text-[#ccff00] text-sm tracking-[0.3em] uppercase mb-8 font-bold">
              Shopizd Electronics
            </p>
            <p className="text-white/60 text-lg font-light leading-relaxed mb-10">
              {isLogin 
                ? "Connect with the latest in invisible technology and smart living." 
                : "Join our exclusive community of tech enthusiasts and innovators."}
            </p>
            
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="border border-white/30 px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
            >
              {isLogin ? "Create Account" : "Sign In Instead"}
            </button>
          </div>

          {/* دوائر ديكورية بألوان البراند  */}
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#b5c7f7] rounded-full blur-[100px] opacity-20" />
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#ccff00] rounded-full blur-[100px] opacity-10" />
        </motion.div>

        {/* 2. جانب النماذج (The Form Side) */}
        <motion.div 
          animate={{ x: isLogin ? 0 : '-100%' }}
          transition={{ type: "spring", stiffness: 50, damping: 15 }}
          className="w-full lg:w-1/2 bg-white p-8 md:p-16 flex flex-col justify-center relative z-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-3xl font-serif mb-2 text-[#1a1a1a]">
                {isLogin ? "Sign In" : "Register"}
              </h2>
              <p className="text-gray-400 text-sm mb-10 italic">Please enter your details below.</p>

              <form className="space-y-5">
                {!isLogin && (
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input type="text" placeholder="Full Name" className="w-full bg-gray-50 border-none rounded-xl p-4 pl-12 text-sm focus:ring-2 focus:ring-[#b5c7f7] outline-none" />
                  </div>
                )}
                
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input type="email" placeholder="Email Address" className="w-full bg-gray-50 border-none rounded-xl p-4 pl-12 text-sm focus:ring-2 focus:ring-[#b5c7f7] outline-none" />
                </div>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input type="password" placeholder="Password" className="w-full bg-gray-50 border-none rounded-xl p-4 pl-12 text-sm focus:ring-2 focus:ring-[#b5c7f7] outline-none" />
                </div>

                {isLogin && (
                  <div className="text-right">
                    <a href="#" className="text-[11px] font-bold uppercase tracking-widest text-[#1a3a3a] hover:text-[#b5c7f7]">Forgot Password?</a>
                  </div>
                )}

                <button className="w-full bg-[#1a3a3a] text-white py-4 rounded-xl text-sm font-bold uppercase tracking-[0.2em] shadow-xl hover:bg-black transition-all flex items-center justify-center group">
                  {isLogin ? "Login Now" : "Create Account"}
                  <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>

              {/* Social Login */}
              <div className="mt-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-[1px] bg-gray-100 flex-1"></div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Or Continue With</span>
                  <div className="h-[1px] bg-gray-100 flex-1"></div>
                </div>
                
                <div className="flex gap-4">
                  <button className="flex-1 border border-gray-100 py-3 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-all">
                    <Chrome size={20} className="text-red-500" />
                  </button>
                  <button className="flex-1 border border-gray-100 py-3 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-all">
                    <Github size={20} className="text-black" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default Login;