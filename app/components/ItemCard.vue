<script setup>
defineProps({
  item: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="card">
    <NuxtLink :to="`/item/${item.idMeal}`">
      <img :src="item.strMealThumb" :alt="item.strMeal" class="thumb" />
      <h3>{{ item.strMeal }}</h3>
    </NuxtLink>

    <div class="actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 0.75rem;
  text-align: center;
}

.thumb {
  width: 100%;
  border-radius: 6px;
}

.card a {
  text-decoration: none;
  color: inherit;
}

.actions {
  margin-top: 0.5rem;
}
</style>
