import axios from "axios"

// Create axios instance
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  timeout: 10000,
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token")
      window.location.href = "/login"
    }
    return Promise.reject(error)
  },
)

// API functions
export const authAPI = {
  login: (credentials) => api.post("/auth/login", credentials),
  register: (userData) => api.post("/auth/register", userData),
  getProfile: () => api.get("/auth/me"),
  updateProfile: (data) => api.put("/auth/profile", data),
  changePassword: (data) => api.post("/auth/change-password", data),
}

export const servicesAPI = {
  getAll: (params) => api.get("/services", { params }),
  getById: (id) => api.get(`/services/${id}`),
  getCategories: () => api.get("/services/categories"),
  search: (query) => api.get(`/services/search/suggestions?q=${query}`),
  addReview: (serviceId, reviewData) => api.post(`/services/${serviceId}/reviews`, reviewData),
}

export const bookingsAPI = {
  create: (bookingData) => api.post("/bookings", bookingData),
  getAll: (params) => api.get("/bookings", { params }),
  getById: (id) => api.get(`/bookings/${id}`),
  cancel: (id, reason) => api.put(`/bookings/${id}/cancel`, { reason }),
  reschedule: (id, data) => api.put(`/bookings/${id}/reschedule`, data),
  getAnalytics: () => api.get("/bookings/analytics/dashboard"),
}

export const userAPI = {
  getDashboard: () => api.get("/users/dashboard"),
  updateAddress: (address) => api.put("/users/address", address),
  addMoney: (amount) => api.post("/users/wallet/add-money", { amount }),
  getTransactions: () => api.get("/users/wallet/transactions"),
}

export const adminAPI = {
  getDashboard: () => api.get("/admin/dashboard"),
  getUsers: (params) => api.get("/admin/users", { params }),
  getBookings: (params) => api.get("/admin/bookings", { params }),
  updateUserStatus: (userId, isActive) => api.put(`/admin/users/${userId}/status`, { isActive }),
}

export default api
