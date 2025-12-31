export default defineNuxtRouteMiddleware((to, from) => {
  const auth = useAuth()
  
  if (!auth.isAuthenticated.value) {
    return navigateTo('/login')
  }
  
  if (auth.userRole.value !== 'customer') {
    return navigateTo('/admin/dashboard')
  }
})

