import './App.css'
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Header from './Components/Header'
import Footer from './Components/Footer/Footer'
import Home from './Components/Pages/Home';
import ShopAll from './Components/Pages/ShopAll';
import Best from './Components/Pages/Best';
import Contact from './Components/Pages/Contact';
import Login from './Components/Account/Login';
import DashboardLayout from './Dashboard/DashboardLayout';

// 1. هنعمل مكون صغير (Layout) للموقع العام
const MainLayout = () => (
  <>
    <Header />
    <Outlet /> {/* هنا هيظهر محتوى الصفحات (Home, Shop, etc.) */}
    <Footer />
  </>
);

function App() {
  return (
    <Router>
      <Routes>
        
        {/* 2. مجموعة صفحات الموقع (تستخدم الهيدر والفوتر) */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home/>} />
          <Route path="/shop-all" element={<ShopAll/>} /> 
          <Route path="/best-sellers" element={<Best/>} /> 
          <Route path="/contact" element={<Contact/>} /> 
          <Route path="/account" element={<Login/>} /> 
        </Route>

        {/* 3. صفحة الداشبورد (منفصلة تماماً - بدون هيدر وفوتر) */}
        <Route path="/admin" element={<DashboardLayout />} />

      </Routes>
    </Router>
  )
}

export default App;