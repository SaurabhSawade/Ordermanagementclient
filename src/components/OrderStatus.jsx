import React from 'react';
import { FiPackage, FiClock, FiTruck, FiCheckCircle } from 'react-icons/fi';

/**
 * Backend status values:
 * pending | preparing | out-for-delivery | delivered
 */
const statusSteps = [
  {
    key: 'pending',
    label: 'Order Received',
    icon: FiPackage,
    color: 'bg-blue-500',
  },
  {
    key: 'preparing',
    label: 'Preparing',
    icon: FiClock,
    color: 'bg-yellow-500',
  },
  {
    key: 'out-for-delivery',
    label: 'Out for Delivery',
    icon: FiTruck,
    color: 'bg-orange-500',
  },
  {
    key: 'delivered',
    label: 'Delivered',
    icon: FiCheckCircle,
    color: 'bg-green-500',
  },
];

const OrderStatus = ({ order, liveStatus = null }) => {
  // Normalize status coming from backend / socket
  const currentStatus = (liveStatus || order.status || 'pending').toLowerCase();

  const getStatusIndex = (status) => {
    const index = statusSteps.findIndex(step => step.key === status);
    return index === -1 ? 0 : index; // safety fallback
  };

  const currentIndex = getStatusIndex(currentStatus);

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-2">
          Order #{order.orderNumber}
        </h3>
        <p className="text-gray-600">
          Estimated delivery:{' '}
          {new Date(order.estimatedDelivery).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>

      {/* Status Progress */}
      <div className="relative mb-12">
        {/* Base line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200"></div>

        {/* Active green line */}
        <div
          className="absolute top-5 left-0 h-0.5 bg-green-500 transition-all duration-500"
          style={{
            width: `${(currentIndex / (statusSteps.length - 1)) * 100}%`,
          }}
        ></div>

        {/* Steps */}
        <div className="flex justify-between relative z-10">
          {statusSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index <= currentIndex;
            const isCurrent = index === currentIndex;

            return (
              <div key={step.key} className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center
                    ${isActive ? step.color : 'bg-gray-300'}
                    ${isCurrent ? 'ring-4 ring-blue-500 ring-opacity-30' : ''}
                    transition-all duration-300`}
                >
                  <Icon
                    className={`w-5 h-5 ${
                      isActive ? 'text-white' : 'text-gray-500'
                    }`}
                  />
                </div>

                <span
                  className={`mt-2 text-sm font-medium text-center
                    ${isActive ? 'text-gray-800' : 'text-gray-500'}`}
                >
                  {step.label}
                </span>

                {isCurrent && (
                  <span className="mt-1 text-xs text-blue-600 font-medium">
                    Current Status
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Delivery */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h4 className="font-semibold mb-4">Delivery Details</h4>
          <div className="space-y-2 text-gray-600">
            <p><strong>Name:</strong> {order.customer.name}</p>
            <p><strong>Address:</strong> {order.customer.address}</p>
            <p><strong>Phone:</strong> {order.customer.phone}</p>
            {order.customer.email && (
              <p><strong>Email:</strong> {order.customer.email}</p>
            )}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h4 className="font-semibold mb-4">Order Summary</h4>
          <div className="space-y-3">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between">
                <span>
                  {item.quantity}x {item.name}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}

            <div className="border-t pt-3 mt-3">
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span className="text-lg text-blue-600">
                  ${order.totalAmount.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderStatus;

// import React from 'react';
// import { useSocket } from '../context/SocketContext';
// import { FiPackage, FiClock, FiTruck, FiCheckCircle } from 'react-icons/fi';

// const statusSteps = [
//   { status: 'Order Received', icon: FiPackage, color: 'bg-blue-500' },
//   { status: 'Preparing', icon: FiClock, color: 'bg-yellow-500' },
//   { status: 'Out for Delivery', icon: FiTruck, color: 'bg-orange-500' },
//   { status: 'Delivered', icon: FiCheckCircle, color: 'bg-green-500' },
// ];

// const OrderStatus = ({ order, liveStatus = null }) => {
//   const currentStatus = liveStatus || order.status;
  
//   const getStatusIndex = (status) => {
//     return statusSteps.findIndex(step => step.status === status);
//   };

//   const currentIndex = getStatusIndex(currentStatus);

//   return (
//     <div className="max-w-3xl mx-auto">
//       <div className="mb-8">
//         <h3 className="text-lg font-semibold mb-2">Order #{order.orderNumber}</h3>
//         <p className="text-gray-600">
//           Estimated delivery: {new Date(order.estimatedDelivery).toLocaleTimeString([], { 
//             hour: '2-digit', 
//             minute: '2-digit' 
//           })}
//         </p>
//       </div>
      
//       <div className="relative">
//         {/* Progress line */}
//         <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200"></div>
//         <div 
//           className="absolute top-5 left-0 h-0.5 bg-green-500 transition-all duration-500"
//           style={{ 
//             width: `${(currentIndex / (statusSteps.length - 1)) * 100}%` 
//           }}
//         ></div>
        
//         {/* Status steps */}
//         <div className="flex justify-between relative z-10">
//           {statusSteps.map((step, index) => {
//             const Icon = step.icon;
//             const isActive = index <= currentIndex;
//             const isCurrent = index === currentIndex;
            
//             return (
//               <div key={step.status} className="flex flex-col items-center">
//                 <div className={`w-10 h-10 rounded-full flex items-center justify-center 
//                   ${isActive ? step.color : 'bg-gray-300'} 
//                   ${isCurrent ? 'ring-4 ring-opacity-30 ring-blue-500' : ''}
//                   transition-all duration-300`}
//                 >
//                   <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
//                 </div>
//                 <span className={`mt-2 text-sm font-medium text-center 
//                   ${isActive ? 'text-gray-800' : 'text-gray-500'}`}
//                 >
//                   {step.status}
//                 </span>
//                 {isCurrent && (
//                   <span className="mt-1 text-xs text-blue-600 font-medium">
//                     Current Status
//                   </span>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>
      
//       {/* Order details */}
//       <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="bg-white p-6 rounded-lg shadow-sm">
//           <h4 className="font-semibold mb-4">Delivery Details</h4>
//           <div className="space-y-2 text-gray-600">
//             <p><strong>Name:</strong> {order.customer.name}</p>
//             <p><strong>Address:</strong> {order.customer.address}</p>
//             <p><strong>Phone:</strong> {order.customer.phone}</p>
//             {order.customer.email && (
//               <p><strong>Email:</strong> {order.customer.email}</p>
//             )}
//           </div>
//         </div>
        
//         <div className="bg-white p-6 rounded-lg shadow-sm">
//           <h4 className="font-semibold mb-4">Order Summary</h4>
//           <div className="space-y-3">
//             {order.items.map((item, index) => (
//               <div key={index} className="flex justify-between">
//                 <span>
//                   {item.quantity}x {item.name}
//                 </span>
//                 <span>${(item.price * item.quantity).toFixed(2)}</span>
//               </div>
//             ))}
//             <div className="border-t pt-3 mt-3">
//               <div className="flex justify-between font-semibold">
//                 <span>Total</span>
//                 <span className="text-lg">${order.totalAmount.toFixed(2)}</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OrderStatus;