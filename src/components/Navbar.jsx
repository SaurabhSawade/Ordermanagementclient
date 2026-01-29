import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiShoppingCart, FiHome, FiPackage, FiMenu, FiX } from "react-icons/fi";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { getCartCount, setCartOpen } = useCart();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Menu", icon: <FiHome className="w-5 h-5" /> },
    { path: "/track", label: "Track Order", icon: <FiPackage className="w-5 h-5" /> }
  ];

  return (
    <nav className="bg-white shadow-md relative z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg" />
            <span className="text-xl font-bold text-gray-800">FoodExpress</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
                  location.pathname === item.path
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}

            {/* Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <FiShoppingCart className="w-5 h-5" />
              <span>Cart</span>

              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-xs w-6 h-6 flex items-center justify-center rounded-full">
                  {getCartCount()}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(prev => !prev)}
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center space-x-3 px-4 py-3"
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}

            <button
              onClick={() => {
                setCartOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center space-x-3 px-4 py-3 text-blue-600"
            >
              <FiShoppingCart />
              <span>Open Cart</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

// import React, { useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { FiShoppingCart, FiHome, FiPackage, FiMenu, FiX } from 'react-icons/fi';
// import { useCart } from '../context/CartContext';
// import Cart from './Cart';

// const Navbar = () => {
//   const { getCartCount } = useCart();
//   const location = useLocation();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const navItems = [
//     { path: '/', label: 'Menu', icon: <FiHome className="w-5 h-5" /> },
//     { path: '/track', label: 'Track Order', icon: <FiPackage className="w-5 h-5" /> },
//   ];

//   return (
//     <>
//       <nav className="bg-white shadow-md">
//         <div className="container mx-auto px-4">
//           <div className="flex items-center justify-between h-16">
//             {/* Logo */}
//             <Link to="/" className="flex items-center space-x-2">
//               <div className="w-8 h-8 bg-blue-600 rounded-lg"></div>
//               <span className="text-xl font-bold text-gray-800">FoodExpress</span>
//             </Link>

//             {/* Desktop Navigation */}
//             <div className="hidden md:flex items-center space-x-6">
//               {navItems.map((item) => (
//                 <Link
//                   key={item.path}
//                   to={item.path}
//                   className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
//                     location.pathname === item.path
//                       ? 'bg-blue-50 text-blue-600'
//                       : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
//                   }`}
//                 >
//                   {item.icon}
//                   <span>{item.label}</span>
//                 </Link>
//               ))}
              
//               {/* Cart Button */}
//               <div className="relative">
//                 <button
//                   onClick={() => setIsMenuOpen(!isMenuOpen)}
//                   className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                 >
//                   <FiShoppingCart className="w-5 h-5" />
//                   <span>Cart</span>
//                   {getCartCount() > 0 && (
//                     <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
//                       {getCartCount()}
//                     </span>
//                   )}
//                 </button>
                
//                 {/* Cart Dropdown */}
//                 {isMenuOpen && (
//                   <>
//                     <div
//                       className="fixed inset-0 z-40"
//                       onClick={() => setIsMenuOpen(false)}
//                     />
//                     <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-lg z-50">
//                       <Cart />
//                     </div>
//                   </>
//                 )}
//               </div>
//             </div>

//             {/* Mobile menu button */}
//             <button
//               className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-800"
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//             >
//               {isMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
//             </button>
//           </div>

//           {/* Mobile Navigation */}
//           {isMenuOpen && (
//             <div className="md:hidden py-4 border-t">
//               <div className="flex flex-col space-y-3">
//                 {navItems.map((item) => (
//                   <Link
//                     key={item.path}
//                     to={item.path}
//                     className={`flex items-center space-x-3 px-4 py-3 rounded-lg ${
//                       location.pathname === item.path
//                         ? 'bg-blue-50 text-blue-600'
//                         : 'text-gray-600 hover:bg-gray-50'
//                     }`}
//                     onClick={() => setIsMenuOpen(false)}
//                   >
//                     {item.icon}
//                     <span>{item.label}</span>
//                   </Link>
//                 ))}
                
//                 <div className="px-4 py-3">
//                   <Cart />
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </nav>
//     </>
//   );
// };

// export default Navbar;