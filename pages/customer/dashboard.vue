<template>
  <div>
    <div class="px-4 py-5 sm:px-6">
      <h1 class="text-2xl font-bold text-gray-900">My Membership</h1>
    </div>

    <div v-if="loading" class="text-center py-12">
      <div class="text-gray-500">Loading subscription...</div>
    </div>

    <div v-else-if="error" class="rounded-md bg-red-50 p-4 mx-4">
      <div class="text-sm text-red-800">{{ error }}</div>
    </div>

    <div v-else-if="subscription" class="px-4">
      <div class="bg-white shadow rounded-lg overflow-hidden">
        <div class="px-4 py-5 sm:p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg leading-6 font-medium text-gray-900">{{ subscription.subscription.pack.name }}</h3>
            <span
              :class="{
                'bg-green-100 text-green-800': subscription.subscription.status === 'active',
                'bg-yellow-100 text-yellow-800': subscription.subscription.status === 'requested',
                'bg-gray-100 text-gray-800': subscription.subscription.status === 'inactive'
              }"
              class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
            >
              {{ subscription.subscription.status }}
            </span>
          </div>
          
          <dl class="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
            <div>
              <dt class="text-sm font-medium text-gray-500">SKU</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ subscription.subscription.pack.sku }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">Price</dt>
              <dd class="mt-1 text-sm text-gray-900">${{ subscription.subscription.pack.price.toFixed(2) }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">Validity</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ subscription.subscription.pack.validity_months }} months</dd>
            </div>
            <div v-if="subscription.subscription.assigned_at">
              <dt class="text-sm font-medium text-gray-500">Assigned At</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ formatDate(subscription.subscription.assigned_at) }}</dd>
            </div>
            <div v-if="subscription.subscription.expires_at">
              <dt class="text-sm font-medium text-gray-500">Expires At</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ formatDate(subscription.subscription.expires_at) }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">Status</dt>
              <dd class="mt-1 text-sm text-gray-900">
                <span :class="subscription.subscription.is_valid ? 'text-green-600' : 'text-red-600'">
                  {{ subscription.subscription.is_valid ? 'Valid' : 'Invalid' }}
                </span>
              </dd>
            </div>
          </dl>

          <div v-if="subscription.subscription.status === 'active'" class="mt-6">
            <button
              @click="handleDeactivate"
              :disabled="deactivating"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
            >
              <span v-if="deactivating">Deactivating...</span>
              <span v-else>Deactivate Subscription</span>
            </button>
          </div>
        </div>
      </div>

      <div v-if="!subscription" class="mt-6 bg-white shadow rounded-lg p-6 text-center">
        <p class="text-gray-500 mb-4">You don't have an active membership.</p>
        <NuxtLink
          to="/customer/request"
          class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-teal-600 hover:bg-teal-700"
        >
          Request a Membership
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'customer',
  middleware: 'customer'
})

const api = useApi()
const router = useRouter()

const subscription = ref<any>(null)
const loading = ref(true)
const error = ref('')
const deactivating = ref(false)

onMounted(async () => {
  await loadSubscription()
})

const loadSubscription = async () => {
  loading.value = true
  error.value = ''
  try {
    subscription.value = await api.getCurrentSubscription()
  } catch (err: any) {
    if (err.response?.status === 404) {
      subscription.value = null
    } else {
      error.value = err.response?.data?.message || 'Failed to load subscription'
    }
  } finally {
    loading.value = false
  }
}

const handleDeactivate = async () => {
  if (!confirm('Are you sure you want to deactivate your subscription?')) {
    return
  }

  deactivating.value = true
  try {
    await api.deactivateSubscription()
    await loadSubscription()
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Failed to deactivate subscription'
  } finally {
    deactivating.value = false
  }
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString()
}
</script>

