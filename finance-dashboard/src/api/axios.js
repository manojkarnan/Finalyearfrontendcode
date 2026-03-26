import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Auto-redirect on 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth
export const loginUser = (data) => api.post('/login', data)
export const registerUser = (data) => api.post('/register', data)

// Transactions
export const getTransactions = () => api.get('/transactions')
export const addTransaction = (data) => api.post('/add-transaction', data)
export const deleteTransaction = (id) => api.delete(`/transaction/${id}`)

// Loan prediction
export const predictLoan = (data) => api.post('/loan-predict', data)

export default api
