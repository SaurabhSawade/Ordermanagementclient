import axios from 'axios';

// Check if we're in development or production
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://ordermanagmentserver.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Menu API
export const menuAPI = {
  getMenuItems: (category) => 
    api.get('/menu', { params: { category } }),
  
  getMenuItem: (id) => 
    api.get(`/menu/${id}`),
};

// Orders API
export const ordersAPI = {
  placeOrder: (orderData) => 
    api.post('/orders', orderData),
  
  getOrder: (id) => 
    api.get(`/orders/${id}`),
  
  getOrderByNumber: (orderNumber) => 
    api.get(`/orders/track/${orderNumber}`),
  
  updateOrderStatus: (id, status) => 
    api.put(`/orders/${id}/status`, { status }),
  
  getAllOrders: () => 
    api.get('/orders'),
};

export default api;