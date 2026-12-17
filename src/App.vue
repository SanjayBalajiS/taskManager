
<script setup>
import { Authenticator } from '@aws-amplify/ui-vue';

import '@aws-amplify/ui-vue/styles.css';

import TaskManagerShell from './components/TaskManagerShell.vue';
</script>

<template>
  <authenticator>

    <template #default="{ user, signOut }">

      <TaskManagerShell
        :user="user"
        :sign-out="signOut"
      />

    </template>

  </authenticator>
</template>
