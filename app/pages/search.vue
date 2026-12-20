<script setup>
import { useFavoritesStore } from '~/stores/favoritesStore'

useHead({
  title: 'Cercar receptes'
})

const { query, results, loading, error, search } = useSearch()
const favoritesStore = useFavoritesStore()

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
    <h1>Cercar receptes</h1>

    <SearchBar v-model="query" @search="search" />

    <p v-if="loading">Carregant...</p>
    <p v-else-if="error">{{ error }}</p>
    <p v-else-if="results.length === 0">No hi ha resultats.</p>

    <div v-else class="grid">
      <ItemCard v-for="item in results" :key="item.idMeal" :item="item">
        <template #actions>
          <button @click="toggleFavorite(item)">
            {{ favoritesStore.isFavorite(item.idMeal) ? 'Treure de favorits' : 'Afegir a favorits' }}
          </button>
        </template>
      </ItemCard>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
}
</style>
