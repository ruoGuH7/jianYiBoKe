import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/PublicLayout.vue'),
    children: [
      { path: '', name: 'Home', component: () => import('@/views/HomeView.vue') },
      { path: 'article/:id', name: 'ArticleDetail', component: () => import('@/views/ArticleDetail.vue') }
    ]
  },
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    children: [
      { path: '', name: 'Dashboard', component: () => import('@/views/admin/Dashboard.vue'), meta: { title: '仪表盘' } },
      { path: 'articles', name: 'ArticleManage', component: () => import('@/views/admin/ArticleManage.vue'), meta: { title: '文章管理' } },
      { path: 'articles/create', name: 'ArticleCreate', component: () => import('@/views/admin/ArticleEdit.vue'), meta: { title: '写文章' } },
      { path: 'articles/:id/edit', name: 'ArticleEdit', component: () => import('@/views/admin/ArticleEdit.vue'), meta: { title: '编辑文章' } },
      { path: 'categories', name: 'CategoryManage', component: () => import('@/views/admin/CategoryManage.vue'), meta: { title: '分类管理' } },
      { path: 'tags', name: 'TagManage', component: () => import('@/views/admin/TagManage.vue'), meta: { title: '标签管理' } }
    ]
  },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: () => import('@/views/NotFound.vue') }
]

const router = createRouter({
  // hash 模式：静态文件放到任意目录、甚至直接双击 dist/index.html 都能正常路由
  history: createWebHashHistory(),
  routes
})

export default router
