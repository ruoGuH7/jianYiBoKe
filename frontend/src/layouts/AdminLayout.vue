<template>
  <el-container class="admin-layout">
    <!-- Sidebar -->
    <el-aside width="240px" class="admin-sidebar">
      <div class="sidebar-header">
        <div class="logo-area">
          <span class="logo-icon">✦</span>
          <div>
            <h2>博客管理</h2>
            <p class="logo-sub">Admin Console</p>
          </div>
        </div>
      </div>

      <div class="sidebar-user" v-if="authStore.user">
        <div class="user-avatar-circle">
          {{ (authStore.user?.nickname || authStore.user?.username || '?')[0] }}
        </div>
        <div class="user-info-text">
          <span class="user-name">{{ authStore.user?.nickname || authStore.user?.username }}</span>
          <span class="user-role">管理员</span>
        </div>
      </div>

      <el-menu
        :default-active="route.path"
        router
        background-color="transparent"
        text-color="rgba(255,255,255,0.65)"
        active-text-color="#fff"
        class="sidebar-menu"
      >
        <el-menu-item index="/admin" class="menu-item-custom">
          <template #title>
            <div class="menu-item-content">
              <span class="menu-icon-wrap"><el-icon><DataBoard /></el-icon></span>
              <span>仪表盘</span>
            </div>
          </template>
        </el-menu-item>
        <el-menu-item index="/admin/articles" class="menu-item-custom">
          <template #title>
            <div class="menu-item-content">
              <span class="menu-icon-wrap"><el-icon><Document /></el-icon></span>
              <span>文章管理</span>
            </div>
          </template>
        </el-menu-item>
        <el-menu-item index="/admin/categories" class="menu-item-custom">
          <template #title>
            <div class="menu-item-content">
              <span class="menu-icon-wrap"><el-icon><Collection /></el-icon></span>
              <span>分类管理</span>
            </div>
          </template>
        </el-menu-item>
        <el-menu-item index="/admin/tags" class="menu-item-custom">
          <template #title>
            <div class="menu-item-content">
              <span class="menu-icon-wrap"><el-icon><PriceTag /></el-icon></span>
              <span>标签管理</span>
            </div>
          </template>
        </el-menu-item>
      </el-menu>

      <div class="sidebar-footer">
        <div class="menu-item-custom footer-item" @click="goHome">
          <span class="menu-icon-wrap"><el-icon><HomeFilled /></el-icon></span>
          <span>返回前台</span>
        </div>
      </div>
    </el-aside>

    <!-- Main Area -->
    <el-container class="admin-main-area">
      <el-header class="admin-header">
        <div class="header-left">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/admin' }">管理后台</el-breadcrumb-item>
            <el-breadcrumb-item v-if="route.meta.title">{{ route.meta.title }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="header-right">
          <span class="header-welcome">欢迎回来，{{ authStore.user?.nickname || authStore.user?.username }}</span>
          <el-button class="btn-logout-admin" size="small" @click="handleLogout">
            <el-icon><SwitchButton /></el-icon> 退出
          </el-button>
        </div>
      </el-header>
      <el-main class="admin-main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import { ElMessageBox } from 'element-plus'
import { HomeFilled, SwitchButton } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

function goHome() {
  router.push('/')
}

function handleLogout() {
  ElMessageBox.confirm('确认退出登录吗？', '提示', { type: 'warning' })
    .then(() => {
      authStore.logout()
      router.push('/login')
    })
    .catch(() => {})
}
</script>

<style scoped>
.admin-layout {
  height: 100vh;
}

/* --- Sidebar --- */
.admin-sidebar {
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%) !important;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}
.admin-sidebar::before {
  content: '';
  position: absolute;
  top: -100px;
  right: -100px;
  width: 250px;
  height: 250px;
  background: radial-gradient(circle, rgba(64,158,255,0.1) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

/* Logo */
.sidebar-header {
  padding: 20px 20px 16px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.logo-area {
  display: flex;
  align-items: center;
  gap: 10px;
}
.logo-icon {
  font-size: 26px;
  background: linear-gradient(135deg, #409eff, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.logo-area h2 {
  font-size: 17px;
  color: #fff;
  margin: 0;
  font-weight: 700;
}
.logo-sub {
  font-size: 10px;
  color: rgba(255,255,255,0.35);
  margin: 0;
  letter-spacing: 2px;
  text-transform: uppercase;
}

/* User area */
.sidebar-user {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.user-avatar-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #409eff, #a855f7);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  flex-shrink: 0;
}
.user-info-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.user-name {
  color: #fff;
  font-size: 13px;
  font-weight: 600;
}
.user-role {
  color: rgba(255,255,255,0.4);
  font-size: 11px;
}

/* Menu */
.sidebar-menu {
  flex: 1;
  padding: 8px 0;
  border-right: none !important;
}
.sidebar-menu :deep(.el-menu-item) {
  margin: 2px 10px;
  border-radius: 10px;
  height: 46px;
  line-height: 46px;
  transition: all 0.3s;
  font-size: 14px;
}
.sidebar-menu :deep(.el-menu-item:hover) {
  background: rgba(255,255,255,0.06) !important;
  color: #fff !important;
}
.sidebar-menu :deep(.el-menu-item.is-active) {
  background: linear-gradient(135deg, rgba(64,158,255,0.25), rgba(168,85,247,0.2)) !important;
  color: #fff !important;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}
.menu-item-content {
  display: flex;
  align-items: center;
  gap: 10px;
}
.menu-icon-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: rgba(255,255,255,0.06);
  font-size: 16px;
  transition: all 0.3s;
}
.sidebar-menu :deep(.el-menu-item.is-active) .menu-icon-wrap {
  background: rgba(255,255,255,0.15);
}

/* Sidebar footer */
.sidebar-footer {
  padding: 12px;
  border-top: 1px solid rgba(255,255,255,0.06);
}
.footer-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  cursor: pointer;
  color: rgba(255,255,255,0.5);
  font-size: 13px;
  transition: all 0.3s;
}
.footer-item:hover {
  background: rgba(255,255,255,0.06);
  color: #fff;
}

/* --- Header --- */
.admin-header {
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(14px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(0,0,0,0.05);
  padding: 0 24px;
  height: 56px;
}
.header-left :deep(.el-breadcrumb__inner) {
  font-weight: 500;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 14px;
}
.header-welcome {
  color: #909399;
  font-size: 13px;
}
.btn-logout-admin {
  border-radius: 8px;
  color: #909399;
  border: 1px solid #e4e7ed;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: all 0.3s;
}
.btn-logout-admin:hover {
  color: #f56c6c;
  border-color: #f56c6c;
  background: rgba(245,108,108,0.04);
}

/* --- Main --- */
.admin-main {
  background: #f0f2f5;
  min-height: 0;
  padding: 24px;
}
</style>
