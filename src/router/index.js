import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Add_student.vue'

const routes = [
  {
    path: '/',
    name: 'addstudent',
    component: HomeView
  },
  {
    path: '/showstudent',
    name: 'showstudent',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/Show_student.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
