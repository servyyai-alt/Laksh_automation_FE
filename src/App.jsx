import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ScrollToTop from './components/common/ScrollToTop';

const App = () => {
  return (
    <AuthProvider>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-waterBg">
        {/* Sticky Global Navigation */}
        <Navbar />

        {/* Page Content Router */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:slug" element={<ProductDetails />} />
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>

        {/* Floating WhatsApp Action Button */}
        <FloatingWhatsApp />

        {/* Dark Fluid Footer */}
        <Footer />
      </div>
    </AuthProvider>
  );
};

export default App;
