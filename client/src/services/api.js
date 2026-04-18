import axios from 'axios';

// Create Axios Instance
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    // We can inject a bearer token here if required, though withCredentials covers http-only cookies
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Handle token refresh logic here if 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        // Assume an endpoint exists to refresh token
        // const { data } = await axios.post('http://localhost:5000/api/auth/refresh');
        // localStorage.setItem('token', data.token);
        // api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
        // return api(originalRequest);
        
        // If refresh fails, redirect to login
        return Promise.reject(error);
      } catch (refreshError) {
        // localStorage.removeItem('token');
        // window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
