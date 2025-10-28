<script setup>
const props = defineProps(['todo'])
const emit = defineEmits(['delete', 'toggle-completed'])

function sendDeleteEvent() {
  emit('delete', props.todo.id)
}

function sendToggleCompletedEvent() {
  emit('toggle-completed', props.todo.id)
}
</script>

<template>
  <li class="list-group-item d-flex justify-content-between align-items-center">
    <div class="form-check">
      <input
        class="form-check-input"
        type="checkbox"
        :checked="props.todo.completed"
        @change="sendToggleCompletedEvent"
        :id="'todo-' + props.todo.id"
      />
      <label
        class="form-check-label"
        :class="{ completed: props.todo.completed }"
        :for="'todo-' + props.todo.id"
      >
        {{ props.todo.text }}
      </label>
    </div>

    <button class="btn btn-danger btn-sm" @click="sendDeleteEvent">Hapus</button>
  </li>
</template>

<style scoped>
.completed {
  text-decoration: line-through;
  color: #999;
}
</style>
