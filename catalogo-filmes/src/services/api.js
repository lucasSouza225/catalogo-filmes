import axios from 'axios';
import config from '../config';

const api = axios.create({
  baseURL: config.api.baseUrl,
  params: {
    api_key: config.api.key,
    language: 'pt-BR',
  },
});

// Interceptor para logging (desenvolvimento)
api.interceptors.request.use(request => {
  if (import.meta.env.DEV) {
    console.log('📦 Request:', request.method.toUpperCase(), request.url);
  }
  return request;
});

api.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;