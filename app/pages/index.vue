<script setup>
import { ref } from 'vue'
import { createCommunicationManager } from '~/services/communicationManager'
import { useFavoritesStore } from '~/stores/favoritesStore'

useHead({
  title: 'El col·leccionista de receptes'
})

const communicationManager = createCommunicationManager()
const favoritesStore = useFavoritesStore()

const { data: categories } = await useAsyncData('categories', () => communicationManager.getCategories())

const selectedCategory = ref(null)
const items = ref([])
const loading = ref(false)
const error = ref(null)

async function showCategory(category) {
  selectedCategory.value = category
  loading.value = true
  error.value = null

  try {
    items.value = await communicationManager.getItemsByCategory(category)
  } catch (err) {
    error.value = 'No s\'han pogut carregar les receptes.'
  } finally {
    loading.value = false
  }
}

function toggleFavorite(item) {
  if (favoritesStore.isFavorite(item.idMeal)) {
    favoritesStore.removeFavorite(item.idMeal)
  } else {
    favoritesStore.addFavorite(item)
  }
}
</script>

<template>
  <section>
    <h1>El col·leccionista de receptes</h1>
    <p>Explora receptes per categoria:</p>

    <div class="categories">
      <button
        v-for="category in categories"
        :key="category.idCategory"
        @click="showCategory(category.strCategory)"
      >
        {{ category.strCategory }}
      </button>
    </div>

    <div v-if="selectedCategory">
      <h2>{{ selectedCategory }}</h2>

      <p v-if="loading">Carregant...</p>
      <p v-else-if="error">{{ error }}</p>
      <p v-else-if="items.length === 0">No hi ha receptes en aquesta categoria.</p>

      <div v-else class="grid">
        <ItemCard v-for="item in items" :key="item.idMeal" :item="item">
          <template #actions>
            <button @click="toggleFavorite(item)">
              {{ favoritesStore.isFavorite(item.idMeal) ? 'Treure de favorits' : 'Afegir a favorits' }}
            </button>
          </template>
        </ItemCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.categories {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0;
}

.categories button {
  padding: 0.4rem 0.8rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
}
</style>
