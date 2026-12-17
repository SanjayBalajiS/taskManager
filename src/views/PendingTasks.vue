z
<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const pendingTasks = computed(() => store.getters.pendingTasks)

function toggleTask(id) {
  store.dispatch('toggleTask', id)
}

function deleteTask(id) {
  store.dispatch('deleteTask', id)
}
</script>

<template>
  <div class="tasks-container">
    <h2>Pending Tasks</h2>
    <ul class="task-section">
      <li v-for="task in pendingTasks" :key="task.id" class="task-item">
        <input type="checkbox" :checked="task.completed" @change="toggleTask(task.id)"/>

        <span class="task-title">{{ task.title }}</span>

        <button class="delete-button" @click="deleteTask(task.id)"  >
          Delete
        </button>
      </li>
    </ul>

    <p v-if="pendingTasks.length === 0">
      No pending tasks available.
    </p>

  </div>
</template>
