const BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"

// Generic API request handler
const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        ...options.headers,
      },
      mode: 'cors',
      ...options,
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`)
    }

    // Handle 204 No Content responses (for DELETE operations)
    if (response.status === 204) {
      return null
    }

    return await response.json()
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error)
    throw error
  }
}

// Users API
export const getUsers = async () => {
  return await apiRequest('/users/')
}

export const createUser = async (userData) => {
  return await apiRequest('/users/', {
    method: "POST",
    body: JSON.stringify(userData)
  })
}

export const updateUser = async (id, userData) => {
  return await apiRequest(`/users/${id}/`, {
    method: "PUT",
    body: JSON.stringify(userData)
  })
}

export const deleteUser = async (id) => {
  return await apiRequest(`/users/${id}/`, {
    method: "DELETE"
  })
}

// Categories API
export const getCategories = async () => {
  return await apiRequest('/categories/')
}

export const createCategory = async (categoryData) => {
  return await apiRequest('/categories/', {
    method: "POST",
    body: JSON.stringify(categoryData)
  })
}

export const updateCategory = async (id, categoryData) => {
  return await apiRequest(`/categories/${id}/`, {
    method: "PUT",
    body: JSON.stringify(categoryData)
  })
}

export const deleteCategory = async (id) => {
  return await apiRequest(`/categories/${id}/`, {
    method: "DELETE"
  })
}

// Products API
export const getProducts = async () => {
  return await apiRequest('/products/')
}

export const createProduct = async (productData) => {
  return await apiRequest('/products/', {
    method: "POST",
    body: JSON.stringify(productData)
  })
}

export const updateProduct = async (id, productData) => {
  return await apiRequest(`/products/${id}/`, {
    method: "PUT",
    body: JSON.stringify(productData)
  })
}

export const deleteProduct = async (id) => {
  return await apiRequest(`/products/${id}/`, {
    method: "DELETE"
  })
}

// Customers API
export const getCustomers = async () => {
  return await apiRequest('/customers/')
}

export const createCustomer = async (customerData) => {
  return await apiRequest('/customers/', {
    method: "POST",
    body: JSON.stringify(customerData)
  })
}

export const updateCustomer = async (id, customerData) => {
  return await apiRequest(`/customers/${id}/`, {
    method: "PUT",
    body: JSON.stringify(customerData)
  })
}

export const deleteCustomer = async (id) => {
  return await apiRequest(`/customers/${id}/`, {
    method: "DELETE"
  })
}

// Subscriptions API
export const getSubscriptions = async () => {
  return await apiRequest('/subscriptions/')
}

export const createSubscription = async (subscriptionData) => {
  return await apiRequest('/subscriptions/', {
    method: "POST",
    body: JSON.stringify(subscriptionData)
  })
}

export const updateSubscription = async (id, subscriptionData) => {
  return await apiRequest(`/subscriptions/${id}/`, {
    method: "PUT",
    body: JSON.stringify(subscriptionData)
  })
}

export const deleteSubscription = async (id) => {
  return await apiRequest(`/subscriptions/${id}/`, {
    method: "DELETE"
  })
}