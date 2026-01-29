import React, { useState, useEffect } from 'react';
import MenuItemCard from '../components/MenuItemCard';
import { menuAPI } from '../services/api';
import { useCart } from '../context/CartContext';

const categories = [
  'All',
  'pizza',
  'burger',
  'pasta',
  'salad',
  'dessert',
  'drink'
];

const MenuPage = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { setCartOpen, getCartCount } = useCart();

  useEffect(() => {
    loadMenuItems();
  }, [selectedCategory]);

  const loadMenuItems = async () => {
    try {
      setLoading(true);
      console.log('Loading menu items for category:', selectedCategory);
      
      const params = selectedCategory !== 'All' ? { category: selectedCategory } : {};
      const response = await menuAPI.getMenuItems(params);
      console.log('Menu items loaded:', response.data);
      setMenuItems(response.data);
    } catch (error) {
      console.error('Error loading menu items:', error);
      // Fallback to empty array
      setMenuItems([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Our Menu</h1>
        <button
          onClick={() => setCartOpen(true)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          View Cart ({getCartCount()})
        </button>
      </div>
      
      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full transition-colors ${
              selectedCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>
      
      {/* Menu Items Grid */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <span className="ml-4 text-gray-600">Loading menu...</span>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map(item => (
              <MenuItemCard key={item._id || item.name} item={item} />
            ))}
          </div>
          
          {menuItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">No menu items found. Please check if the backend is running.</p>
              <button
                onClick={loadMenuItems}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              >
                Retry
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MenuPage;

// import React, { useState, useEffect } from 'react';
// import MenuItemCard from '../components/MenuItemCard';
// import { useCart } from '../context/CartContext';

// // Inline sample data in case the import fails
// const inlineMenuItems = [
//   {
//     _id: '1',
//     name: 'Margherita Pizza',
//     description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil',
//     price: 12.99,
//     image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     category: 'pizza'
//   },
//   {
//     _id: '2',
//     name: 'Pepperoni Pizza',
//     description: 'Pizza topped with pepperoni and mozzarella cheese',
//     price: 14.99,
//     image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     category: 'pizza'
//   },
//   {
//     _id: '3',
//     name: 'Classic Burger',
//     description: 'Juicy beef patty with lettuce, tomato, and special sauce',
//     price: 9.99,
//     image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     category: 'burger'
//   },
//   {
//     _id: '4',
//     name: 'Veggie Burger',
//     description: 'Plant-based patty with avocado and fresh vegetables',
//     price: 10.99,
//     image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     category: 'burger'
//   },
//   {
//     _id: '5',
//     name: 'Spaghetti Carbonara',
//     description: 'Pasta with eggs, cheese, pancetta, and black pepper',
//     price: 11.99,
//     image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     category: 'pasta'
//   },
//   {
//     _id: '6',
//     name: 'Caesar Salad',
//     description: 'Fresh romaine lettuce with Caesar dressing, croutons, and parmesan',
//     price: 8.99,
//     image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     category: 'salad'
//   },
//   {
//     _id: '7',
//     name: 'Chocolate Lava Cake',
//     description: 'Warm chocolate cake with a molten chocolate center',
//     price: 6.99,
//     image: 'https://images.unsplash.com/photo-1624353365286-3f8d62dadadf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     category: 'dessert'
//   },
//   {
//     _id: '8',
//     name: 'Fresh Lemonade',
//     description: 'Refreshing homemade lemonade',
//     price: 3.99,
//     image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
//     category: 'drink'
//   }
// ];

// const categories = ['All', 'pizza', 'burger', 'pasta', 'salad', 'dessert', 'drink'];

// const MenuPage = () => {
//   const [menuItems, setMenuItems] = useState(inlineMenuItems);
//   const [selectedCategory, setSelectedCategory] = useState('All');
//   const { setCartOpen, getCartCount } = useCart();

//   useEffect(() => {
//     if (selectedCategory === 'All') {
//       setMenuItems(inlineMenuItems);
//     } else {
//       const filteredItems = inlineMenuItems.filter(item => 
//         item.category === selectedCategory
//       );
//       setMenuItems(filteredItems);
//     }
//   }, [selectedCategory]);

//   return (
//     <div>
//       <div className="flex justify-between items-center mb-8">
//         <h1 className="text-3xl font-bold text-gray-800">Our Menu</h1>
//         <button
//           onClick={() => setCartOpen(true)}
//           className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//         >
//           View Cart ({getCartCount()})
//         </button>
//       </div>
      
//       {/* Category Filters */}
//       <div className="flex flex-wrap gap-2 mb-8">
//         {categories.map(category => (
//           <button
//             key={category}
//             onClick={() => setSelectedCategory(category)}
//             className={`px-4 py-2 rounded-full transition-colors ${
//               selectedCategory === category
//                 ? 'bg-blue-600 text-white'
//                 : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//             }`}
//           >
//             {category.charAt(0).toUpperCase() + category.slice(1)}
//           </button>
//         ))}
//       </div>
      
//       {/* Menu Items Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {menuItems.map(item => (
//           <MenuItemCard key={item._id} item={item} />
//         ))}
//       </div>
      
//       {menuItems.length === 0 && (
//         <div className="text-center py-12">
//           <p className="text-gray-600">No items found in this category.</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MenuPage;
