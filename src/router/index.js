
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue')
  },
  {
    path: '/tasks',
    name: 'AllTasks',
    component: () => import('../views/AllTasks.vue')
  },
  {
    path: '/completed',
    name: 'CompletedTasks',
    component: () => import('../views/CompletedTasks.vue')
  },
  {
    path: '/pending',
    name: 'PendingTasks',
    component: () => import('../views/PendingTasks.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
