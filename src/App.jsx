import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components
import Navbar from './components/Navbar';
import Cart from './components/Cart';          // ✅ ADD THIS
import MenuPage from './pages/MenuPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import { CartProvider } from './context/CartContext';
import { SocketProvider } from './context/SocketContext';

function App() {
  return (
    <SocketProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <Cart />   {/* ✅ GLOBAL CART MOUNT */}

            <div className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<MenuPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/track/:orderNumber" element={<OrderTrackingPage />} />
                <Route path="/track" element={<OrderTrackingPage />} />
              </Routes>
            </div>

            <ToastContainer position="bottom-right" />
          </div>
        </Router>
      </CartProvider>
    </SocketProvider>
  );
}

export default App;