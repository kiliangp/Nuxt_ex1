<script setup>
import { useFavoritesStore } from '~/stores/favoritesStore'

useHead({
  title: 'Els meus favorits'
})

const favoritesStore = useFavoritesStore()
</script>

<template>
  <section>
    <h1>Els meus favorits</h1>

    <p v-if="favoritesStore.favorites.length === 0">
      Encara no has afegit cap recepta a favorits.
    </p>

    <div v-else class="grid">
      <ItemCard
        v-for="item in favoritesStore.favorites"
        :key="item.idMeal"
        :item="item"
      >
        <template #actions>
          <button @click="favoritesStore.removeFavorite(item.idMeal)">
            Treure de favorits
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
