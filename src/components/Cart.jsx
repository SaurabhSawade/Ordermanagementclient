import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { FiTrash2, FiPlus, FiMinus, FiX } from 'react-icons/fi';

const Cart = () => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    getCartTotal,
    clearCart,
    cartOpen,
    setCartOpen 
  } = useCart();

  if (!cartOpen) return null;

  if (cart.length === 0) {
    return (
      <div className="p-8 text-center">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Your Cart</h3>
          <button
            onClick={() => setCartOpen(false)}
            className="p-1 hover:bg-gray-100 rounded-full"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>
        <div className="py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiPlus className="w-8 h-8 text-gray-400" />
          </div>
          <h4 className="text-lg font-semibold text-gray-600 mb-2">Your cart is empty</h4>
          <p className="text-gray-500 mb-6">Add some delicious items from our menu!</p>
          <button
            onClick={() => setCartOpen(false)}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={() => setCartOpen(false)}
      />
      
      {/* Cart Panel */}
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-xl">
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-6 border-b">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-800">Your Cart</h3>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <p className="text-gray-600 mt-1">{cart.length} item{cart.length !== 1 ? 's' : ''} in cart</p>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item._id} className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h4 className="font-medium text-gray-800">{item.name}</h4>
                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">${item.price.toFixed(2)} each</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                        >
                          <FiMinus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                        >
                          <FiPlus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-bold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="border-t p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold">Total</span>
              <span className="text-2xl font-bold text-blue-600">
                ${getCartTotal().toFixed(2)}
              </span>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={clearCart}
                className="w-full bg-gray-100 text-gray-800 py-3 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Clear Cart
              </button>
              
              <Link
                to="/checkout"
                onClick={() => setCartOpen(false)}
                className="block w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors text-center font-medium"
              >
                Proceed to Checkout
              </Link>
              
              <button
                onClick={() => setCartOpen(false)}
                className="w-full text-gray-600 py-2 text-center hover:text-gray-800"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

// import React from 'react';
// import { useCart } from '../context/CartContext';
// import { Link } from 'react-router-dom';
// import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';

// const Cart = () => {
//   const { 
//     cart, 
//     removeFromCart, 
//     updateQuantity, 
//     getCartTotal,
//     clearCart,
//     setCartOpen 
//   } = useCart();

//   if (cart.length === 0) {
//     return (
//       <div className="p-8 text-center">
//         <h3 className="text-lg font-semibold text-gray-600">Your cart is empty</h3>
//         <p className="text-gray-500 mt-2">Add some delicious items from our menu!</p>
//       </div>
//     );
//   }

//   return (
//     <div className="max-h-96 overflow-y-auto">
//       <div className="p-4">
//         <div className="flex justify-between items-center mb-4">
//           <h3 className="text-lg font-semibold">Your Order</h3>
//           <button
//             onClick={clearCart}
//             className="text-sm text-red-600 hover:text-red-800"
//           >
//             Clear All
//           </button>
//         </div>
        
//         {cart.map((item) => (
//           <div key={item._id} className="flex items-center justify-between py-3 border-b">
//             <div className="flex-1">
//               <h4 className="font-medium">{item.name}</h4>
//               <p className="text-gray-600">${item.price.toFixed(2)} each</p>
//             </div>
            
//             <div className="flex items-center space-x-3">
//               <div className="flex items-center space-x-2">
//                 <button
//                   onClick={() => updateQuantity(item._id, item.quantity - 1)}
//                   className="p-1 rounded-full hover:bg-gray-100"
//                 >
//                   <FiMinus className="w-4 h-4" />
//                 </button>
//                 <span className="w-8 text-center">{item.quantity}</span>
//                 <button
//                   onClick={() => updateQuantity(item._id, item.quantity + 1)}
//                   className="p-1 rounded-full hover:bg-gray-100"
//                 >
//                   <FiPlus className="w-4 h-4" />
//                 </button>
//               </div>
              
//               <span className="w-16 text-right font-medium">
//                 ${(item.price * item.quantity).toFixed(2)}
//               </span>
              
//               <button
//                 onClick={() => removeFromCart(item._id)}
//                 className="p-1 text-red-600 hover:text-red-800"
//               >
//                 <FiTrash2 className="w-4 h-4" />
//               </button>
//             </div>
//           </div>
//         ))}
        
//         <div className="mt-6 pt-4 border-t">
//           <div className="flex justify-between items-center mb-6">
//             <span className="text-lg font-semibold">Total</span>
//             <span className="text-xl font-bold text-blue-600">
//               ${getCartTotal().toFixed(2)}
//             </span>
//           </div>
          
//           <div className="space-y-3">
//             <button
//               onClick={() => setCartOpen(false)}
//               className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
//             >
//               Continue Shopping
//             </button>
            
//             <Link
//               to="/checkout"
//               onClick={() => setCartOpen(false)}
//               className="block w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors text-center"
//             >
//               Proceed to Checkout
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Cart;