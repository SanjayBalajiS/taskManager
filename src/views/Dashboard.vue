
<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const tasks = computed(() => store.getters.allTasks)
const completedTasks = computed(() => store.getters.completedTasks)
const pendingTasks = computed(() => store.getters.pendingTasks)
</script>

<template>
  <div class="dashboard-container">

    <h2>Dashboard</h2>

    <div class="stats-container">
      <h2>All Tasks: {{ tasks.length }}</h2>
      <h2>Completed: {{ completedTasks.length }}</h2>
      <h2>Pending: {{ pendingTasks.length }}</h2>
    </div>

  </div>
</template>
