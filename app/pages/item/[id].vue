<script setup>
import { useFavoritesStore } from '~/stores/favoritesStore'

const route = useRoute()
const id = route.params.id

const { data: item, pending, error } = await useItem(id)

const favoritesStore = useFavoritesStore()

useHead({
  title: () => item.value ? item.value.strMeal : 'Recepta'
})

function toggleFavorite() {
  if (favoritesStore.isFavorite(item.value.idMeal)) {
    favoritesStore.removeFavorite(item.value.idMeal)
  } else {
    favoritesStore.addFavorite(item.value)
  }
}
</script>

<template>
  <section>
    <p v-if="pending">Carregant...</p>
    <p v-else-if="error">No s'ha pogut carregar la recepta.</p>
    <p v-else-if="!item">Aquesta recepta no existeix.</p>

    <div v-else class="detail">
      <img :src="item.strMealThumb" :alt="item.strMeal" class="thumb" />
      <h1>{{ item.strMeal }}</h1>
      <p><strong>Categoria:</strong> {{ item.strCategory }}</p>
      <p><strong>Origen:</strong> {{ item.strArea }}</p>

      <button @click="toggleFavorite">
        {{ favoritesStore.isFavorite(item.idMeal) ? 'Treure de favorits' : 'Afegir a favorits' }}
      </button>

      <h2>Instruccions</h2>
      <p class="instructions">{{ item.strInstructions }}</p>
    </div>
  </section>
</template>

<style scoped>
.thumb {
  max-width: 300px;
  border-radius: 8px;
}

.instructions {
  white-space: pre-line;
}
</style>
