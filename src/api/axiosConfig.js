import axios from 'axios';

const API_URL =
  import.meta.env.VITE_API_URL || '/api';
// Jika VITE_API_URL ada (di produksi/Vercel), gunakan itu.
// Jika tidak, gunakan proxy '/api' (untuk development lokal).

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
