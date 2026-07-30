import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { secureStore } from '../storage/secureStore';

// Retrieve baseURL from environment variables or default
const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.doordash.com/v1';

const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request Interceptor: inject Bearer Token if present
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await secureStore.get('auth_token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('apiClient interceptor error fetching token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: handle standard errors globally
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized errors (e.g., token expired)
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        // Here you would implement token refresh logic if supported.
        // For now, if unauthorized, we can delete the invalid token.
        await secureStore.delete('auth_token');
        // Optionally dispatch logout or broadcast event.
      } catch (refreshError) {
        console.error('apiClient refresh token failed:', refreshError);
      }
    }

    // Format standardized API errors for easier UI handling
    const formattedError = {
      message: error.response?.data?.message || error.message || 'An unexpected error occurred.',
      status: error.response?.status,
      data: error.response?.data,
    };

    return Promise.reject(formattedError);
  }
);

export const api = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    apiClient.get<T, AxiosResponse<T>>(url, config).then((res) => res.data),

  post: <T>(url: string, data?: any, config?: AxiosRequestConfig) =>
    apiClient.post<T, AxiosResponse<T>>(url, data, config).then((res) => res.data),

  put: <T>(url: string, data?: any, config?: AxiosRequestConfig) =>
    apiClient.put<T, AxiosResponse<T>>(url, data, config).then((res) => res.data),

  patch: <T>(url: string, data?: any, config?: AxiosRequestConfig) =>
    apiClient.patch<T, AxiosResponse<T>>(url, data, config).then((res) => res.data),

  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    apiClient.delete<T, AxiosResponse<T>>(url, config).then((res) => res.data),
};

export default api;
