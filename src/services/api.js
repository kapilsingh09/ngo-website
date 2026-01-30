import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error:', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * Create a donation order
 * @param {Object} donationData - { name, email, phone, amount }
 * @returns {Promise} Order details
 */
export const createDonationOrder = async (donationData) => {
  try {
    const response = await api.post('/donations/create-order', donationData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Verify payment after successful Razorpay transaction
 * @param {Object} paymentData - { razorpayOrderId, razorpayPaymentId, razorpaySignature }
 * @returns {Promise} Verification result
 */
export const verifyPayment = async (paymentData) => {
  try {
    const response = await api.post('/donations/verify-payment', paymentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all donations (Admin)
 * @returns {Promise} List of donations
 */
export const getDonations = async () => {
  try {
    const response = await api.get('/donations');
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default api;
