<template>
  <header class="blog-header">
    <div class="header-bg"></div>
    <div class="container header-inner">
      <div class="logo" @click="$router.push('/')">
        <span class="logo-icon">✦</span>
        <h1>我的博客</h1>
      </div>
      <nav class="nav-links">
        <el-button link class="nav-btn" @click="$router.push('/')">
          <span class="nav-dot"></span>首页
        </el-button>
      </nav>
      <div class="header-actions">
        <template v-if="authStore.isLoggedIn">
          <span class="user-info">
            <span class="user-avatar">{{ (authStore.user?.nickname || authStore.user?.username || '?')[0] }}</span>
            {{ authStore.user?.nickname || authStore.user?.username }}
          </span>
          <el-button class="btn-admin" size="small" @click="$router.push('/admin')">
            <el-icon><Monitor /></el-icon> 管理后台
          </el-button>
          <el-button class="btn-logout" size="small" @click="handleLogout">退出</el-button>
        </template>
        <template v-else>
          <el-button class="btn-outline" size="small" @click="$router.push('/login')">登录</el-button>
          <el-button class="btn-primary" size="small" @click="$router.push('/register')">注册</el-button>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useAuthStore } from '@/store/auth'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { Monitor } from '@element-plus/icons-vue'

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
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(20px) saturate(180%);
  background: rgba(172, 134, 229, 0.749);
  border-bottom: 1px solid rgba(64, 158, 255, 0.1);
  box-shadow: 0 2px 24px rgba(0, 0, 0, 0.06);
}

.header-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(64,158,255,0.03) 0%, rgba(168,85,247,0.03) 50%, transparent 100%);
  pointer-events: none;
}

.header-inner {
  display: flex;
  align-items: center;
  height: 64px;
  gap: 32px;
  position: relative;
  z-index: 1;
}

/* Logo */
.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
}
.logo-icon {
  font-size: 22px;
  background: linear-gradient(135deg, #409eff, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: float 3s ease-in-out infinite;
}
.logo h1 {
  font-size: 20px;
  font-weight: 700;
  background: linear-gradient(135deg, #2c3e50 0%, #409eff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 1px;
}

/* Nav */
.nav-links {
  flex: 1;
}
.nav-btn {
  font-size: 15px;
  font-weight: 500;
  color: var(--text-secondary, #606266) !important;
  transition: all 0.3s;
  position: relative;
}
.nav-btn:hover {
  color: #409eff !important;
}
.nav-dot {
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #409eff;
  margin-right: 6px;
  vertical-align: middle;
  opacity: 0;
  transform: translateX(-8px);
  transition: all 0.3s;
}
.nav-btn:hover .nav-dot {
  opacity: 1;
  transform: translateX(0);
}

/* Actions */
.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #555;
  margin-right: 4px;
}
.user-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: linear-gradient(135deg, #409eff, #a855f7);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

/* Button styles */
.btn-admin {
  background: linear-gradient(135deg, #409eff, #66b1ff);
  border: none;
  color: #fff;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.btn-admin:hover {
  background: linear-gradient(135deg, #3a8ee6, #409eff);
  box-shadow: 0 4px 16px rgba(64,158,255,0.35);
  transform: translateY(-1px);
}

.btn-logout {
  border-radius: 8px;
  font-weight: 500;
  color: #909399;
  border: 1px solid #e4e7ed;
  transition: all 0.3s;
}
.btn-logout:hover {
  color: #f56c6c;
  border-color: #f56c6c;
  background: rgba(245,108,108,0.04);
}

.btn-outline {
  border-radius: 8px;
  font-weight: 500;
  border: 1px solid #d0d5dd;
  color: #555;
  transition: all 0.3s;
}
.btn-outline:hover {
  border-color: #409eff;
  color: #409eff;
  background: rgba(64,158,255,0.04);
}

.btn-primary {
  background: linear-gradient(135deg, #409eff, #a855f7);
  border: none;
  color: #fff;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s;
}
.btn-primary:hover {
  box-shadow: 0 4px 20px rgba(64,158,255,0.4);
  transform: translateY(-1px);
}
</style>
