import axios, { AxiosError } from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL, TOKEN_KEY } from '../constants';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<any>) => {
    if (error.response) {
      const { status, data } = error.response;

      // Handle 401 Unauthorized
      if (status === 401) {
        useAuthStore.getState().logout();
        window.location.href = '/login';
        toast.error('Session expired. Please login again.');
        return Promise.reject(error);
      }

      // Handle 403 Forbidden
      if (status === 403) {
        toast.error('You do not have permission to perform this action.');
        return Promise.reject(error);
      }

      // Handle 404 Not Found
      if (status === 404) {
        toast.error('Resource not found.');
        return Promise.reject(error);
      }

      // Handle 422 Validation Error (Pydantic)
      if (status === 422) {
        if (Array.isArray(data?.detail)) {
          const errorMsg = data.detail.map((err: any) => err.msg).join(', ');
          toast.error(errorMsg);
        } else if (data?.detail) {
          toast.error(data.detail);
        }
        return Promise.reject(error);
      }

      // Handle 500 Server Error
      if (status >= 500) {
        toast.error('Server error. Please try again later.');
        return Promise.reject(error);
      }

      // Show error message from API
      if (data?.detail) {
        toast.error(typeof data.detail === 'string' ? data.detail : 'An error occurred');
      }
    } else if (error.request) {
      toast.error('Network error. Please check your connection.');
    }

    return Promise.reject(error);
  }
);

export default apiClient;
