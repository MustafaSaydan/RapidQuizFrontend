import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/hazir/:category',
      name: 'countdown',
      component: () => import('@/views/CountdownView.vue'),
    },
    {
      path: '/oyun/:sessionId',
      name: 'quiz',
      component: () => import('@/views/QuizView.vue'),
    },
    {
      path: '/sonuc/:sessionId',
      name: 'result',
      component: () => import('@/views/ResultView.vue'),
    },
    {
      path: '/isim/:sessionId',
      name: 'nickname',
      component: () => import('@/views/NicknameView.vue'),
    },
    {
      path: '/skorlar/:category?',
      name: 'leaderboard',
      component: () => import('@/views/LeaderboardView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'notFound',
      component: () => import('@/views/ErrorView.vue'),
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router
