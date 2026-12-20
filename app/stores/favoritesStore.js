import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref([])

  if (import.meta.client) {
    const saved = localStorage.getItem('favorites')
    if (saved) {
      favorites.value = JSON.parse(saved)
    }

    watch(favorites, (value) => {
      localStorage.setItem('favorites', JSON.stringify(value))
    }, { deep: true })
  }

  function isFavorite(id) {
    return favorites.value.some(item => item.idMeal === id)
  }

  function addFavorite(item) {
    if (!isFavorite(item.idMeal)) {
      favorites.value.push(item)
    }
  }

  function removeFavorite(id) {
    favorites.value = favorites.value.filter(item => item.idMeal !== id)
  }

  return {
    favorites,
    isFavorite,
    addFavorite,
    removeFavorite
  }
})
