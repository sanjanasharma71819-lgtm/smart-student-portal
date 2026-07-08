import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// Request interceptor to attach bearer token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Student API services
export const studentService = {
  getStudents: (params) => api.get('/students', { params }),
  getStudentById: (id) => api.get(`/students/${id}`),
  createStudent: (data) => api.post('/students', data),
  updateStudent: (id, data) => api.put(`/students/${id}`, data),
  deleteStudent: (id) => api.delete(`/students/${id}`),
  seedStudents: () => api.post('/students/seed'),
  exportCsvUrl: (params) => {
    const queryParams = new URLSearchParams(params);
    queryParams.set('exportFormat', 'csv');
    return `${API_URL}/students?${queryParams.toString()}`;
  },
};

// Dashboard API services
export const dashboardService = {
  getStats: () => api.get('/dashboard'),
};

// Contact API services
export const contactService = {
  submitForm: (data) => api.post('/contact', data),
};

// External API services
export const externalService = {
  getWeather: (lat, lon) => api.get('/external/weather', { params: { lat, lon } }),
  getQuote: () => api.get('/external/quote'),
};

export default api;
