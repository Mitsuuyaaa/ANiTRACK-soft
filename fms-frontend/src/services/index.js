import api from '../api/axiosConfig'

export const authService = {
  login:    (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
}

export const productService = {
  getAll:     ()         => api.get('/products'),
  getById:    (id)       => api.get(`/products/${id}`),
  create:     (data)     => api.post('/products', data),
  update:     (id, data) => api.put(`/products/${id}`, data),
  deactivate: (id)       => api.delete(`/products/${id}`),
}

export const inventoryService = {
  getAll:      ()     => api.get('/inventory'),
  getLowStock: ()     => api.get('/inventory/low-stock'),
  getByProduct:(id)   => api.get(`/inventory/product/${id}`),
  adjust:      (data) => api.patch('/inventory/adjust', data),
}

export const salesService = {
  getAll:     ()         => api.get('/sales'),
  getByRange: (from, to) => api.get(`/sales/range?from=${from}&to=${to}`),
  recordSale: (data)     => api.post('/sales', data),
}

export const dashboardService = {
  getSummary: () => api.get('/dashboard/summary'),
}

export const userService = {
  getAll:       ()   => api.get('/users'),
  getById:      (id) => api.get(`/users/${id}`),
  toggleStatus: (id) => api.patch(`/users/${id}/toggle`),
  delete:       (id) => api.delete(`/users/${id}`),
}