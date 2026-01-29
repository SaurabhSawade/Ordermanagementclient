import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ordersAPI } from '../services/api';
import { useSocket } from '../context/SocketContext';
import OrderStatus from '../components/OrderStatus';
import { toast } from 'react-toastify';

const OrderTrackingPage = () => {
  const { orderNumber: paramOrderNumber } = useParams();
  const navigate = useNavigate();
  const { orderUpdates, subscribeToOrder, unsubscribeFromOrder } = useSocket();
  
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trackingNumber, setTrackingNumber] = useState(paramOrderNumber || '');
  const [liveStatus, setLiveStatus] = useState(null);

  useEffect(() => {
    if (paramOrderNumber) {
      loadOrder(paramOrderNumber);
    }
  }, [paramOrderNumber]);

  useEffect(() => {
    if (order) {
      subscribeToOrder(order._id);
      
      return () => {
        unsubscribeFromOrder(order._id);
      };
    }
  }, [order, subscribeToOrder, unsubscribeFromOrder]);

  useEffect(() => {
    if (order && orderUpdates[order._id]) {
      setLiveStatus(orderUpdates[order._id]);
      toast.info(`Order status updated: ${orderUpdates[order._id]}`);
    }
  }, [orderUpdates, order]);

  const loadOrder = async (orderNumber) => {
    try {
      setLoading(true);
      const response = await ordersAPI.getOrderByNumber(orderNumber);
      setOrder(response.data);
      setLiveStatus(response.data.status);
    } catch (error) {
      console.error('Error loading order:', error);
      toast.error('Order not found. Please check your order number.');
    } finally {
      setLoading(false);
    }
  };

  const handleTrack = (e) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      navigate(`/track/${trackingNumber.trim()}`);
    }
  };

  if (loading && paramOrderNumber) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!paramOrderNumber) {
    return (
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Track Your Order
        </h1>
        
        <div className="bg-white p-8 rounded-lg shadow-sm">
          <form onSubmit={handleTrack} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter Your Order Number
              </label>
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="e.g., ORD123456"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
              <p className="mt-2 text-sm text-gray-500">
                You can find your order number in the confirmation email.
              </p>
            </div>
            
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Track Order
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Not Found</h2>
        <p className="text-gray-600 mb-8">
          We couldn't find an order with number: <strong>{paramOrderNumber}</strong>
        </p>
        <button
          onClick={() => navigate('/track')}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Try Another Order Number
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Order Tracking</h1>
          <p className="text-gray-600 mt-2">
            Real-time updates on your food delivery
          </p>
        </div>
        <button
          onClick={() => navigate('/')}
          className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
        >
          Order Again
        </button>
      </div>
      
      <OrderStatus order={order} liveStatus={liveStatus} />
      
      {/* Real-time status indicator */}
      {liveStatus && (
        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center">
            <div className="shrink-0">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-blue-800">
                Live tracking active
              </p>
              <p className="text-sm text-blue-600">
                You'll receive real-time updates as your order progresses
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderTrackingPage;