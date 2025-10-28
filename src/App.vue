<script setup>
// impor 2 komponen ini khusus untuk navigasi
import { RouterLink, RouterView } from 'vue-router'
import { useTodoStore } from './stores/todoStore'

const store = useTodoStore()
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <RouterLink class="navbar-brand" to="/">Vue Todo App</RouterLink>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <RouterLink class="nav-link" to="/">Home</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/about">About</RouterLink>
          </li>
        </ul>

        <span class="navbar-text">
          <span class="badge bg-light text-dark rounded-pill p-2">
            Sisa Tugas: {{ store.incompleteTodo }}
          </span>
        </span>
      </div>
    </div>
  </nav>

  <main class="container mt-4">
    <RouterView />
  </main>
</template>

<style scoped>
.nav-link.router-link-exact-active {
  color: #fff !important;
  font-weight: bold;
}
</style>
