<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue', 'search'])

function onInput(event) {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <form class="search-bar" @submit.prevent="emit('search')">
    <input
      type="text"
      placeholder="Cerca una recepta..."
      :value="props.modelValue"
      @input="onInput"
    />
    <button type="submit">Cercar</button>
  </form>
</template>

<style scoped>
.search-bar {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.search-bar input {
  flex: 1;
  padding: 0.5rem;
}
</style>
