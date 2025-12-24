import React, { useState } from 'react';
import DashboardSidebar from './DashboardSidebar'; // المكون الذي صنعناه سابقاً
import AdminHome from './AdminHome';           // صفحة الإحصائيات
import ProductsManager from './ProductsManager';
import OrdersManager from './OrdersManager';
import ReviewsManager from './ReviewsManager';
import CustomersManager from './CustomersManager';
import Settings from './Settings';
import CategoriesManager from './CategoriesManager';
// import ProductsManager from './ProductsManager'; // صفحة إدارة المنتجات (سنصنعها لاحقاً)

const DashboardLayout = () => {
  // حالة للتحكم في أي صفحة تظهر حالياً
  const [activeTab, setActiveTab] = useState('stats');

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      
      {/* 1. القائمة الجانبية ثابتة */}
      <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 2. المحتوى المتغير على اليمين */}
      <main className="flex-1 overflow-y-auto">
        {/* نغير المكون المعروض بناءً على قيمة activeTab */}
        {activeTab === 'stats' && <AdminHome />}
        
        {activeTab === 'products' && <ProductsManager />}
        {activeTab === 'orders' && <OrdersManager />}
        {activeTab === 'reviews' && <ReviewsManager />}
        {activeTab === 'users' && <CustomersManager />}
        {activeTab === 'settings' && <Settings />}
        {activeTab === 'categories' && <CategoriesManager />}
        {/* يمكنك إضافة باقي الأقسام هنا بنفس الطريقة */}
      </main>

    </div>
  );
};

export default DashboardLayout;