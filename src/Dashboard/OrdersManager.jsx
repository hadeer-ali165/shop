import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Package, Truck, CheckCircle, Clock } from 'lucide-react';

const OrdersManager = () => {
  // بيانات تجريبية للطلبات
  const [orders] = useState([
    { id: "#ORD-7721", customer: "Amira Ali", date: "2025-12-20", total: 1250, status: "Pending", items: 2 },
    { id: "#ORD-7722", customer: "Omar Khalid", date: "2025-12-21", total: 549, status: "Shipped", items: 1 },
    { id: "#ORD-7723", customer: "Laila Hassan", date: "2025-12-22", total: 890, status: "Delivered", items: 3 },
  ]);

  // دالة لتحديد لون الحالة
  const getStatusStyle = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-green-50 text-green-600 border-green-100';
      case 'Shipped': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Pending': return 'bg-yellow-50 text-yellow-600 border-yellow-100';
      default: return 'bg-gray-50 text-gray-600';
    }
  };

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      <header className="mb-10">
        <h2 className="text-3xl font-serif text-[#1a3a3a]">Orders Management</h2>
        <p className="text-gray-500 text-sm">Track and manage your customer purchases.</p>
      </header>

      {/* جدول الطلبات */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-[11px] uppercase tracking-widest text-gray-400">
              <th className="px-6 py-5 font-bold">Order ID</th>
              <th className="px-6 py-5 font-bold">Customer</th>
              <th className="px-6 py-5 font-bold">Date</th>
              <th className="px-6 py-5 font-bold">Amount</th>
              <th className="px-6 py-5 font-bold">Status</th>
              <th className="px-6 py-5 font-bold text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 text-sm">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 font-bold text-[#1a3a3a]">{order.id}</td>
                <td className="px-6 py-4 text-gray-600">{order.customer}</td>
                <td className="px-6 py-4 text-gray-500">{order.date}</td>
                <td className="px-6 py-4 font-bold">AED {order.total}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusStyle(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button className="p-2 bg-gray-50 text-gray-400 hover:text-[#1a3a3a] rounded-lg transition-all">
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ملخص سريع أسفل الجدول */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-[#1a3a3a] text-white p-6 rounded-2xl flex items-center gap-4">
          <Clock className="text-[#ccff00]" />
          <div>
            <p className="text-xs opacity-60 uppercase font-bold">Pending Orders</p>
            <h4 className="text-xl font-bold">12 Orders</h4>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center gap-4">
          <Truck className="text-blue-500" />
          <div>
            <p className="text-xs text-gray-400 uppercase font-bold">In Transit</p>
            <h4 className="text-xl font-bold text-[#1a1a1a]">8 Orders</h4>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center gap-4">
          <CheckCircle className="text-green-500" />
          <div>
            <p className="text-xs text-gray-400 uppercase font-bold">Completed</p>
            <h4 className="text-xl font-bold text-[#1a1a1a]">156 Orders</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrdersManager;