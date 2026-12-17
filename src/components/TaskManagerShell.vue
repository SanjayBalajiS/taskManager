
<script setup>
import { onMounted } from 'vue';
import { useStore } from 'vuex';

const props = defineProps({
  user: Object,
  signOut: Function
});

const store = useStore();

onMounted(async () => {
  try {
    await store.dispatch('fetchTasks');
  } catch (error) {
    console.error('Could not load tasks:', error);
  }
});
</script>

<template>
  <main class="app-container">

    <header class="header-card app-header">
      <h1>Task Management</h1>

      <p>
        Welcome {{ user?.signInDetails?.loginId }}
      </p>

      <button @click="signOut">
        Sign Out
      </button>
    </header>

    <nav class="navigation">
      <router-link to="/">Dashboard</router-link>

      <router-link to="/tasks">All Tasks</router-link>

      <router-link to="/completed">
        Completed Tasks
      </router-link>

      <router-link to="/pending">
        Pending Tasks
      </router-link>
    </nav>

    <router-view />

  </main>
</template>
