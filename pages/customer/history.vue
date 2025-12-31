<template>
  <div>
    <div class="px-4 py-5 sm:px-6">
      <h1 class="text-2xl font-bold text-gray-900">Membership History</h1>
    </div>

    <div v-if="loading" class="text-center py-12">
      <div class="text-gray-500">Loading history...</div>
    </div>

    <div v-else-if="error" class="rounded-md bg-red-50 p-4 mx-4">
      <div class="text-sm text-red-800">{{ error }}</div>
    </div>

    <div v-else class="px-4">
      <div v-if="history && history.history.length > 0" class="bg-white shadow overflow-hidden sm:rounded-md">
        <ul class="divide-y divide-gray-200">
          <li v-for="item in history.history" :key="item.id">
            <div class="px-4 py-4 sm:px-6">
              <div class="flex items-center justify-between">
                <div class="flex items-center">
                  <div>
                    <p class="text-sm font-medium text-gray-900">{{ item.pack_name }}</p>
                    <p class="text-sm text-gray-500">
                      Status: <span class="font-medium">{{ item.status }}</span>
                    </p>
                  </div>
                </div>
                <div class="text-right">
                  <p v-if="item.assigned_at" class="text-sm text-gray-500">
                    Assigned: {{ formatDate(item.assigned_at) }}
                  </p>
                  <p v-if="item.expires_at" class="text-sm text-gray-500">
                    Expires: {{ formatDate(item.expires_at) }}
                  </p>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>

      <div v-else class="bg-white shadow rounded-lg p-6 text-center">
        <p class="text-gray-500">No membership history found.</p>
      </div>

      <!-- Pagination -->
      <div v-if="history && history.pagination.total > history.pagination.limit" class="mt-4 flex items-center justify-between">
        <div class="text-sm text-gray-700">
          Showing {{ (history.pagination.page - 1) * history.pagination.limit + 1 }} to
          {{ Math.min(history.pagination.page * history.pagination.limit, history.pagination.total) }} of
          {{ history.pagination.total }} results
        </div>
        <div class="flex space-x-2">
          <button
            @click="loadPage(currentPage - 1)"
            :disabled="currentPage === 1"
            class="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            Previous
          </button>
          <button
            @click="loadPage(currentPage + 1)"
            :disabled="currentPage * history.pagination.limit >= history.pagination.total"
            class="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            Next
          </button>
        </div>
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

const history = ref<any>(null)
const loading = ref(true)
const error = ref('')
const currentPage = ref(1)

onMounted(async () => {
  await loadHistory()
})

const loadHistory = async (page = 1) => {
  loading.value = true
  error.value = ''
  currentPage.value = page
  try {
    history.value = await api.getSubscriptionHistory(page, 10)
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Failed to load history'
  } finally {
    loading.value = false
  }
}

const loadPage = (page: number) => {
  if (page >= 1) {
    loadHistory(page)
  }
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString()
}
</script>

