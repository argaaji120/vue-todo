<script setup>
import TodoItem from './../components/TodoItem.vue'
import { useTodoStore } from '@/stores/todoStore'

// Aktifkan store-nya. Ini REAKTIF!
const store = useTodoStore()
</script>

<template>
  <h1>Aplikasi Todo Vue 3</h1>

  <!-- versi shortcut untuk menulis v-bind -->
  <!-- <h1 :id="headingId">{{ message }}</h1>  -->

  <form @submit.prevent="store.addTodo" class="mb-3">
    <div class="input-group">
      <input
        type="text"
        class="form-control"
        placeholder="Mau mengerjakan apa hari ini?"
        v-model="store.newTodo"
      />
      <button class="btn btn-primary" type="submit">Tambah</button>
    </div>
  </form>

  <!-- shortcut untuk menulis v-on -->
  <!-- <button @click="addTodo">Add</button> -->

  <p v-if="!store.todos.length">Belum ada todo, ayo tambahkan</p>
  <div v-else>
    <div class="btn-group mb-3" role="group">
      <button
        class="btn btn-outline-secondary"
        :class="{ active: store.filter === 'all' }"
        @click="store.filter = 'all'"
      >
        Semua
      </button>
      <button
        class="btn btn-outline-secondary"
        :class="{ active: store.filter === 'active' }"
        @click="store.filter = 'active'"
      >
        Aktif
      </button>
      <button
        class="btn btn-outline-secondary"
        :class="{ active: store.filter === 'completed' }"
        @click="store.filter = 'completed'"
      >
        Selesai
      </button>
    </div>

    <ul class="list-group">
      <TodoItem
        v-for="todo in store.filteredTodos"
        :key="todo.id"
        :todo="todo"
        @delete="store.receiveDeleteEvent"
        @toggle-completed="store.receiveToggleCompletedEvent"
      />
    </ul>

    <p
      v-if="store.filteredTodos.length === 0 && store.filter === 'active'"
      class="mt-3 text-center text-muted"
    >
      Hore, semua tugas selesai!
    </p>

    <p
      v-if="store.filteredTodos.length === 0 && store.filter === 'completed'"
      class="mt-3 text-center text-muted"
    >
      Waduh belum ada yang selesai nih. Ayo semangat!
    </p>
  </div>
</template>

<style scoped></style>
