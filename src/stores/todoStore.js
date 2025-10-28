import { ref, computed, watch, onMounted } from 'vue'
import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todoStore', () => {
  // 1. STATE (data mentah)
  const newTodo = ref('')
  const todos = ref([])
  const filter = ref('all') // Bisa 'all', 'active', atau 'completed'
  const localStorageKey = 'vue-todos'

  // GETTERS (computed properties)
  const incompleteTodo = computed(() => {
    return todos.value.filter((todo) => todo.completed === false).length
  })

  const filteredTodos = computed(() => {
    if (filter.value == 'active') {
      // hanya todo yang BELUM selesai
      return todos.value.filter((todo) => !todo.completed)
    }

    if (filter.value == 'completed') {
      // hanya todo yang SUDAH selesai
      return todos.value.filter((todo) => todo.completed)
    }

    // kembalikan semua todo
    return todos.value
  })

  // ACTIONS (functions)
  // Menambahkan todo
  function addTodo() {
    if (newTodo.value.trim() === '') return //Jangan tambah todo kosong

    todos.value.push({
      id: Date.now(),
      text: newTodo.value,
      completed: false,
    })

    newTodo.value = ''
  }

  function receiveDeleteEvent(todoId) {
    todos.value = todos.value.filter((todo) => todo.id !== todoId)
  }

  function receiveToggleCompletedEvent(todoId) {
    const selectedTodo = todos.value.find((todo) => todo.id === todoId)

    if (selectedTodo) {
      selectedTodo.completed = !selectedTodo.completed
    }
  }

  onMounted(() => {
    const data = JSON.parse(localStorage.getItem(localStorageKey))

    if (data) todos.value = data
  })

  // Argumen 1: Data ref yang mau diawasi (todos)
  // Argumen 2: Fungsi callback (dapat nilai baru-nya)
  watch(
    todos,
    (newValue) => {
      localStorage.setItem(localStorageKey, JSON.stringify(todos.value))
    },
    {
      deep: true, // Perlu opsi ini untuk mengawasi array/objek
    },
  )

  // WAJIB: Kembalikan (return) semua yang mau dipakai oleh komponen lain
  return {
    todos,
    newTodo,
    filter,
    filteredTodos,
    incompleteTodo,
    addTodo,
    receiveDeleteEvent,
    receiveToggleCompletedEvent,
  }
})
