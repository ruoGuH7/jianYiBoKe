<template>
  <header class="blog-header">
    <div class="container header-inner">
      <div class="logo" @click="$router.push('/')">
        <h1>我的博客</h1>
      </div>
      <nav class="nav-links">
        <el-button link @click="$router.push('/')">首页</el-button>
      </nav>
      <div class="header-actions">
        <template v-if="authStore.isLoggedIn">
          <span class="user-info">{{ authStore.user?.nickname || authStore.user?.username }}</span>
          <el-button type="primary" size="small" @click="$router.push('/admin')">管理后台</el-button>
          <el-button size="small" @click="handleLogout">退出</el-button>
        </template>
        <template v-else>
          <el-button size="small" @click="$router.push('/login')">登录</el-button>
          <el-button type="primary" size="small" @click="$router.push('/register')">注册</el-button>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useAuthStore } from '@/store/auth'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'

const authStore = useAuthStore()
const router = useRouter()

function handleLogout() {
  ElMessageBox.confirm('确认退出登录吗？', '提示', { type: 'warning' })
    .then(() => {
      authStore.logout()
      router.push('/')
    })
    .catch(() => {})
}
</script>

<style scoped>
.blog-header {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}
.header-inner {
  display: flex;
  align-items: center;
  height: 60px;
  gap: 30px;
  background: #99b7e1;
}
.logo {
  cursor: pointer;
}
.logo h1 {
  font-size: 22px;
  color: hsl(0, 15%, 6%);
}
.nav-links {
  flex: 1;
}
.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.user-info {
  color: #666;
  font-size: 14px;
}
</style>
