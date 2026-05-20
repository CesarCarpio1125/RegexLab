import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Learn from '../views/Learn.vue'
import Examples from '../views/Examples.vue'
import Quiz from '../views/Quiz.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/learn', name: 'Learn', component: Learn },
  { path: '/examples', name: 'Examples', component: Examples },
  { path: '/quiz', name: 'Quiz', component: Quiz },
  { path: '/quiz/:mode', name: 'QuizMode', component: Quiz },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router