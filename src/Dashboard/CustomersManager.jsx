import React, { useState } from 'react';
import { motion } from 'framer-motion';
// لازم تضيفي كلمة Users هنا جوه الأقواس
import { User, Mail, Calendar, MoreVertical, Search, ShieldCheck, Users } from 'lucide-react';
const CustomersManager = () => {
  // بيانات تجريبية للعملاء
  const [customers] = useState([
    { id: 1, name: "Amira Ali", email: "amira@example.com", joined: "2025-10-15", orders: 5, status: "Active" },
    { id: 2, name: "Omar Khalid", email: "omar.k@example.com", joined: "2025-11-02", orders: 2, status: "Active" },
    { id: 3, name: "Laila Hassan", email: "laila.h@example.com", joined: "2025-12-01", orders: 12, status: "Vip" },
  ]);

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif text-[#1a3a3a]">Customers Directory</h2>
          <p className="text-gray-500 text-sm">Manage your customer base and view their purchase history.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
            <Users className="text-[#ccff00]" size={20} />
            <span className="text-sm font-bold">1,240 Total Users</span>
        </div>
      </header>

      {/* شريط البحث */}
      <div className="mb-6 relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Search by name or email..." 
          className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#b5c7f7] outline-none text-sm"
        />
      </div>

      {/* جدول العملاء */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-[11px] uppercase tracking-widest text-gray-400">
              <th className="px-6 py-5 font-bold">Customer</th>
              <th className="px-6 py-5 font-bold">Email</th>
              <th className="px-6 py-5 font-bold">Joined Date</th>
              <th className="px-6 py-5 font-bold text-center">Orders</th>
              <th className="px-6 py-5 font-bold">Status</th>
              <th className="px-6 py-5 font-bold text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 text-sm">
            {customers.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#b5c7f7] rounded-full flex items-center justify-center text-[#1a3a3a] font-bold text-xs">
                      {user.name.charAt(0)}
                    </div>
                    <span className="font-bold text-[#1a1a1a]">{user.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-500 flex items-center gap-2">
                  <Mail size={14} /> {user.email}
                </td>
                <td className="px-6 py-4 text-gray-500 flex items-center gap-2">
                  <Calendar size={14} /> {user.joined}
                </td>
                <td className="px-6 py-4 text-center font-bold">{user.orders}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 w-fit
                    ${user.status === 'Vip' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'}`}>
                    {user.status === 'Vip' && <ShieldCheck size={12} />}
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical size={18} className="text-gray-400" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomersManager;