import axios, { type AxiosInstance, type AxiosError } from 'axios'
import type { 
  LoginResponse, 
  SignupResponse, 
  ErrorResponse,
  PaginatedResponse,
  Customer,
  CustomerDetailResponse,
  SubscriptionPack,
  PackDetailResponse,
  Subscription,
  CustomerSubscriptionResponse,
  SubscriptionHistoryResponse,
  DashboardResponse
} from '~/types'

let apiClient: AxiosInstance | null = null

export const useApi = () => {
  // Get runtime config within the composable (Nuxt context)
  const config = useRuntimeConfig()
  
  // Create axios client lazily
  if (!apiClient) {
    apiClient = axios.create({
      baseURL: config.public.apiBase || 'http://localhost:8080',
      headers: {
        'Content-Type': 'application/json'
      }
    })

    // Request interceptor to add JWT token
    apiClient.interceptors.request.use((requestConfig) => {
      if (process.client) {
        const token = localStorage.getItem('auth_token')
        if (token) {
          requestConfig.headers.Authorization = `Bearer ${token}`
        }
      }
      return requestConfig
    })

    // Response interceptor to handle errors
    apiClient.interceptors.response.use(
      (response) => response,
      (error: AxiosError<ErrorResponse>) => {
        if (error.response?.status === 401) {
          // Unauthorized - clear token and redirect to login
          if (process.client) {
            localStorage.removeItem('auth_token')
            localStorage.removeItem('user_role')
            // Use window.location instead of navigateTo in interceptor
            if (typeof window !== 'undefined') {
              window.location.href = '/login'
            }
          }
        }
        return Promise.reject(error)
      }
    )
  }
  // Authentication APIs
  const adminLogin = async (email: string, password: string): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/api/admin/login', { email, password })
    return response.data
  }

  const customerLogin = async (email: string, password: string): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/api/customer/login', { email, password })
    return response.data
  }

  const customerSignup = async (data: { name: string; email: string; password: string; phone: string }): Promise<SignupResponse> => {
    const response = await apiClient.post<SignupResponse>('/api/customer/signup', data)
    return response.data
  }

  // Dashboard APIs
  const getDashboard = async (): Promise<DashboardResponse> => {
    const response = await apiClient.get<DashboardResponse>('/api/v1/admin/dashboard')
    return response.data
  }

  // Customer Management APIs
  const listCustomers = async (page = 1, limit = 10, search?: string): Promise<PaginatedResponse<Customer>> => {
    const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() })
    if (search) params.append('search', search)
    const response = await apiClient.get<PaginatedResponse<Customer>>(`/api/v1/admin/customers?${params}`)
    return response.data
  }

  const getCustomer = async (id: string): Promise<CustomerDetailResponse> => {
    const response = await apiClient.get<CustomerDetailResponse>(`/api/v1/admin/customers/${id}`)
    return response.data
  }

  const createCustomer = async (data: { name: string; email: string; phone: string }): Promise<CustomerDetailResponse> => {
    const response = await apiClient.post<CustomerDetailResponse>('/api/v1/admin/customers', data)
    return response.data
  }

  const updateCustomer = async (id: string, data: { name?: string; phone?: string }): Promise<CustomerDetailResponse> => {
    const response = await apiClient.put<CustomerDetailResponse>(`/api/v1/admin/customers/${id}`, data)
    return response.data
  }

  const deleteCustomer = async (id: string): Promise<SuccessResponse> => {
    const response = await apiClient.delete<SuccessResponse>(`/api/v1/admin/customers/${id}`)
    return response.data
  }

  // Subscription Pack APIs
  const listPacks = async (page = 1, limit = 10): Promise<PaginatedResponse<SubscriptionPack>> => {
    const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() })
    const response = await apiClient.get<PaginatedResponse<SubscriptionPack>>(`/api/v1/admin/subscription-packs?${params}`)
    return response.data
  }

  const getPack = async (id: string): Promise<PackDetailResponse> => {
    const response = await apiClient.get<PackDetailResponse>(`/api/v1/admin/subscription-packs/${id}`)
    return response.data
  }

  const createPack = async (data: { name: string; description?: string; sku: string; price: number; validity_months: number }): Promise<PackDetailResponse> => {
    const response = await apiClient.post<PackDetailResponse>('/api/v1/admin/subscription-packs', data)
    return response.data
  }

  const updatePack = async (id: string, data: { name?: string; description?: string; sku?: string; price?: number; validity_months?: number }): Promise<PackDetailResponse> => {
    const response = await apiClient.put<PackDetailResponse>(`/api/v1/admin/subscription-packs/${id}`, data)
    return response.data
  }

  const deletePack = async (id: string): Promise<SuccessResponse> => {
    const response = await apiClient.delete<SuccessResponse>(`/api/v1/admin/subscription-packs/${id}`)
    return response.data
  }

  // Subscription Management APIs
  const listSubscriptions = async (page = 1, limit = 10, status?: string): Promise<PaginatedResponse<Subscription>> => {
    const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() })
    if (status) params.append('status', status)
    const response = await apiClient.get<PaginatedResponse<Subscription>>(`/api/v1/admin/subscriptions?${params}`)
    return response.data
  }

  const approveSubscription = async (id: string): Promise<SuccessResponse> => {
    const response = await apiClient.post<SuccessResponse>(`/api/v1/admin/subscriptions/${id}/approve`)
    return response.data
  }

  const assignSubscription = async (customerId: string, packId: string): Promise<SuccessResponse> => {
    const response = await apiClient.post<SuccessResponse>(`/api/v1/admin/customers/${customerId}/assign-subscription`, { pack_id: packId })
    return response.data
  }

  const unassignSubscription = async (customerId: string, subscriptionId: string): Promise<SuccessResponse> => {
    const response = await apiClient.delete<SuccessResponse>(`/api/v1/admin/customers/${customerId}/subscription/${subscriptionId}`)
    return response.data
  }

  // Customer Self-Service APIs
  const getCurrentSubscription = async (): Promise<CustomerSubscriptionResponse> => {
    const response = await apiClient.get<CustomerSubscriptionResponse>('/api/v1/customer/subscription')
    return response.data
  }

  const requestSubscription = async (sku: string): Promise<{ success: boolean; message: string; subscription: any }> => {
    const response = await apiClient.post('/api/v1/customer/subscription', { sku })
    return response.data
  }

  const deactivateSubscription = async (): Promise<{ success: boolean; message: string; deactivated_at?: string }> => {
    const response = await apiClient.delete('/api/v1/customer/subscription')
    return response.data
  }

  const getSubscriptionHistory = async (page = 1, limit = 10): Promise<SubscriptionHistoryResponse> => {
    const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() })
    const response = await apiClient.get<SubscriptionHistoryResponse>(`/api/v1/customer/subscription-history?${params}`)
    return response.data
  }

  return {
    // Auth
    adminLogin,
    customerLogin,
    customerSignup,
    // Dashboard
    getDashboard,
    // Customers
    listCustomers,
    getCustomer,
    createCustomer,
    updateCustomer,
    deleteCustomer,
    // Packs
    listPacks,
    getPack,
    createPack,
    updatePack,
    deletePack,
    // Subscriptions
    listSubscriptions,
    approveSubscription,
    assignSubscription,
    unassignSubscription,
    // Customer self-service
    getCurrentSubscription,
    requestSubscription,
    deactivateSubscription,
    getSubscriptionHistory
  }
}

interface SuccessResponse {
  success: boolean
  message: string
}

