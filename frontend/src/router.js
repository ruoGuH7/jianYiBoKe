
import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'

const AboutPage = () => import('./pages/AboutPage.vue')
const ArticlePage = () => import('./pages/ArticlePage.vue')
const ArticlesPage = () => import('./pages/ArticlesPage.vue')

const router = createRouter({
  history: createWebHashHistory('/jianYiBoKe/'),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/about', name: 'about', component: AboutPage },
    { path: '/articles', name: 'articles', component: ArticlesPage },
    { path: '/article/:id', name: 'article', component: ArticlePage },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return {
        el: to.hash,
        top: 84,
        behavior: 'smooth'
      }
    }
    return { top: 0, behavior: 'smooth' }
  }
})

export const preloadAboutPage = () => import('./pages/AboutPage.vue')

export default router
