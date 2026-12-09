import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import PostDetail from '@/views/PostDetail.vue'
import About from '@/views/About.vue'
import Chat from '@/views/Chat.vue'

// 实验室按需加载，把题库和游戏代码从首屏 chunk 里分出去
const Lab = () => import('@/views/Lab.vue')

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/post/:id',
    name: 'PostDetail',
    component: PostDetail
  },
  {
    path: '/about',
    name: 'About',
    component: About
  },
  {
    path: '/chat',
    name: 'Chat',
    component: Chat
  },
  {
    path: '/lab',
    name: 'Lab',
    component: Lab
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router