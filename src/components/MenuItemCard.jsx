import React from 'react';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const MenuItemCard = ({ item }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img 
        src={item.image} 
        alt={item.name}
        className="w-full h-48 object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80";
        }}
      />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800 truncate">{item.name}</h3>
          <span className="text-lg font-bold text-blue-600 whitespace-nowrap">${item.price.toFixed(2)}</span>
        </div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
        <div className="flex items-center justify-between">
          <span className="inline-block bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full capitalize">
            {item.category}
          </span>
          <button
            onClick={handleAddToCart}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;

// import React from 'react';
// import { useCart } from '../context/CartContext';
// import { toast } from 'react-toastify';

// const MenuItemCard = ({ item }) => {
//   const { addToCart } = useCart();

//   const handleAddToCart = () => {
//     addToCart(item);
//     toast.success(`${item.name} added to cart!`);
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
//       <img 
//         src={item.image} 
//         alt={item.name}
//         className="w-full h-48 object-cover"
//       />
//       <div className="p-4">
//         <div className="flex justify-between items-start mb-2">
//           <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
//           <span className="text-lg font-bold text-blue-600">${item.price.toFixed(2)}</span>
//         </div>
//         <p className="text-gray-600 mb-4">{item.description}</p>
//         <div className="flex items-center justify-between">
//           <span className="inline-block bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">
//             {item.category}
//           </span>
//           <button
//             onClick={handleAddToCart}
//             className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//           >
//             Add to Cart
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MenuItemCard;