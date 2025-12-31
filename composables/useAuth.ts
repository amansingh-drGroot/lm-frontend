import type { LoginResponse, SignupResponse } from '~/types'

export const useAuth = () => {
  const api = useApi()
  const router = useRouter()

  const isAuthenticated = computed(() => {
    if (process.client) {
      return !!localStorage.getItem('auth_token')
    }
    return false
  })

  const userRole = computed(() => {
    if (process.client) {
      return localStorage.getItem('user_role') || null
    }
    return null
  })

  const setAuth = (token: string, role: 'admin' | 'customer', userData?: { email?: string; name?: string; phone?: string }) => {
    if (process.client) {
      localStorage.setItem('auth_token', token)
      localStorage.setItem('user_role', role)
      if (userData) {
        if (userData.email) localStorage.setItem('user_email', userData.email)
        if (userData.name) localStorage.setItem('user_name', userData.name)
        if (userData.phone) localStorage.setItem('user_phone', userData.phone)
      }
    }
  }

  const clearAuth = () => {
    if (process.client) {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user_role')
      localStorage.removeItem('user_email')
      localStorage.removeItem('user_name')
      localStorage.removeItem('user_phone')
    }
  }

  const loginAsAdmin = async (email: string, password: string) => {
    try {
      const response = await api.adminLogin(email, password)
      setAuth(response.token, 'admin', { email: response.email })
      return { success: true, data: response }
    } catch (error: any) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Login failed' 
      }
    }
  }

  const loginAsCustomer = async (email: string, password: string) => {
    try {
      const response = await api.customerLogin(email, password)
      setAuth(response.token, 'customer', { 
        email: response.email, 
        name: response.name || undefined,
        phone: response.phone || undefined
      })
      return { success: true, data: response }
    } catch (error: any) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Login failed' 
      }
    }
  }

  const signup = async (data: { name: string; email: string; password: string; phone: string }) => {
    try {
      const response = await api.customerSignup(data)
      setAuth(response.token, 'customer', { 
        email: data.email, 
        name: response.name,
        phone: response.phone
      })
      return { success: true, data: response }
    } catch (error: any) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Signup failed' 
      }
    }
  }

  const logout = () => {
    clearAuth()
    router.push('/login')
  }

  return {
    isAuthenticated,
    userRole,
    loginAsAdmin,
    loginAsCustomer,
    signup,
    logout,
    clearAuth
  }
}

