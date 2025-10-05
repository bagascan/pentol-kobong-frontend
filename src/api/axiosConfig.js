import axios from 'axios';

let API_URL;

if (import.meta.env.PROD) {
  // Di lingkungan produksi (Vercel), VITE_API_URL wajib ada.
  API_URL = import.meta.env.VITE_API_URL;
  if (!API_URL) {
    console.error("FATAL ERROR: VITE_API_URL environment variable is not set in production!");
  }
} else {
  // Di lingkungan development, gunakan proxy.
  API_URL = '/api';
}

// Buat instance axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
      config.headers['Authorization'] = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
