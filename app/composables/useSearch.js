import { ref } from 'vue'
import { createCommunicationManager } from '~/services/communicationManager'

export function useSearch() {
  const query = ref('')
  const results = ref([])
  const loading = ref(false)
  const error = ref(null)

  const communicationManager = createCommunicationManager()

  async function search() {
    if (!query.value) {
      results.value = []
      return
    }

    loading.value = true
    error.value = null

    try {
      results.value = await communicationManager.searchItems(query.value)
    } catch (err) {
      error.value = 'No han pogut carregar els resultats.'
    } finally {
      loading.value = false
    }
  }

  return {
    query,
    results,
    loading,
    error,
    search
  }
}
