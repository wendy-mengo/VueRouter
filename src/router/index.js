import ShowId from '@/components/ShowId.vue'
import HomeView from '@/components/HomeView.vue'
import AboutView from '@/components/AboutView.vue'

import { createWebHistory, createRouter } from 'vue-router'
const routes = [
  { path: '/', component: AboutView },
  { path: '/testing', component: HomeView },
  { path: '/testing/:id', component: ShowId}
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
