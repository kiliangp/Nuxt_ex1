<template>
  <div class="app">
    <header class="menu">
      <NuxtLink to="/">Inici</NuxtLink>
      <NuxtLink to="/search">Cercar</NuxtLink>
      <NuxtLink to="/favorites">Favorits</NuxtLink>
    </header>

    <main class="content">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.menu {
  display: flex;
  gap: 1.5rem;
  padding: 1rem;
  background-color: #2c3e50;
}

.menu a {
  color: white;
  text-decoration: none;
  font-weight: bold;
}

.menu a.router-link-exact-active {
  color: #42b883;
}

.content {
  padding: 1.5rem;
  max-width: 900px;
  margin: 0 auto;
}
</style>
