<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const completedTasks = computed(() => store.getters.completedTasks)

function toggleTask(id) {
  store.dispatch('toggleTask', id)
}
function deleteTask(id) {
  store.dispatch('deleteTask', id)
}
</script>

<template>
  <div class="tasks-container">

    <h2>Completed Tasks</h2>

    <ul class="task-section">
      <li v-for="task in completedTasks" :key="task.id"
        class="task-item completed">
      <input type="checkbox" :checked="task.completed" @change="toggleTask(task.id)"/>

        <span class="task-title">{{ task.title }}</span>

        <button class="delete-button" @click="deleteTask(task.id)" >
          Delete
        </button>
      </li>
    </ul>

    <p v-if="completedTasks.length === 0">
      No completed tasks available.
    </p>

  </div>
</template>
