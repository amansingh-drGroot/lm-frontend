<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Sign in to your account
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          Or
          <NuxtLink to="/signup" class="font-medium text-teal-600 hover:text-teal-500">
            create a new customer account
          </NuxtLink>
        </p>
      </div>
      <div class="mt-8 space-y-6">
        <div class="rounded-md shadow-sm -space-y-px">
          <div>
            <label for="email" class="sr-only">Email address</label>
            <input
              id="email"
              v-model="email"
              name="email"
              type="email"
              required
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-teal-500 focus:border-teal-500 focus:z-10 sm:text-sm"
              placeholder="Email address"
            />
          </div>
          <div>
            <label for="password" class="sr-only">Password</label>
            <input
              id="password"
              v-model="password"
              name="password"
              type="password"
              required
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-teal-500 focus:border-teal-500 focus:z-10 sm:text-sm"
              placeholder="Password"
            />
          </div>
        </div>

        <div v-if="error" class="rounded-md bg-red-50 p-4">
          <div class="text-sm text-red-800">{{ error }}</div>
        </div>

        <div>
          <button
            @click="handleLogin"
            :disabled="loading"
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:opacity-50"
          >
            <span v-if="loading">Signing in...</span>
            <span v-else>Sign in</span>
          </button>
        </div>

        <div class="flex items-center justify-center">
          <div class="text-sm">
            <button
              @click="loginAsAdmin = !loginAsAdmin"
              class="font-medium text-teal-600 hover:text-teal-500"
            >
              {{ loginAsAdmin ? 'Login as Customer' : 'Login as Admin' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

const auth = useAuth()
const router = useRouter()

const email = ref('')
const password = ref('')
const loginAsAdmin = ref(false)
const loading = ref(false)
const error = ref('')

// Redirect if already authenticated
if (auth.isAuthenticated.value) {
  const role = auth.userRole.value
  if (role === 'admin') {
    router.push('/admin/dashboard')
  } else {
    router.push('/customer/dashboard')
  }
}

const handleLogin = async () => {
  error.value = ''
  loading.value = true

  try {
    let result
    if (loginAsAdmin.value) {
      result = await auth.loginAsAdmin(email.value, password.value)
    } else {
      result = await auth.loginAsCustomer(email.value, password.value)
    }

    if (result.success) {
      const role = loginAsAdmin.value ? 'admin' : 'customer'
      const redirectPath = role === 'admin' ? '/admin/dashboard' : '/customer/dashboard'
      router.push(redirectPath)
    } else {
      error.value = result.error || 'Login failed'
    }
  } catch (err: any) {
    error.value = err.message || 'An error occurred'
  } finally {
    loading.value = false
  }
}
</script>

