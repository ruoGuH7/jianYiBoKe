<template>
  <div class="auth-bg">
    <!-- 背景装饰光点 -->
    <div class="bg-orb orb-1"></div>
    <div class="bg-orb orb-2"></div>
    <div class="bg-orb orb-3"></div>

    <!-- 注册卡片 -->
    <div class="auth-card-wrapper">
      <div class="auth-card">
        <!-- 卡片内部柔光 -->
        <div class="card-glow"></div>

        <div class="card-header">
          <div class="logo-hex">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
              <circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="1.2"/>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
            </svg>
          </div>
          <h2 class="card-title">创建账号</h2>
          <p class="card-subtitle">加入我们，开始分享你的想法</p>
        </div>

        <el-form :model="form" :rules="rules" ref="formRef" class="auth-form">
          <div class="form-item-anim" style="--i: 0">
            <el-form-item prop="username">
              <el-input
                v-model="form.username"
                placeholder="用户名"
                :prefix-icon="User"
                size="large"
              />
            </el-form-item>
          </div>

          <div class="form-item-anim" style="--i: 1">
            <el-form-item prop="nickname">
              <el-input
                v-model="form.nickname"
                placeholder="昵称"
                :prefix-icon="EditPen"
                size="large"
              />
            </el-form-item>
          </div>

          <div class="form-item-anim" style="--i: 2">
            <el-form-item prop="email">
              <el-input
                v-model="form.email"
                placeholder="邮箱"
                :prefix-icon="Message"
                size="large"
              />
            </el-form-item>
          </div>

          <div class="form-item-anim" style="--i: 3">
            <el-form-item prop="password">
              <el-input
                v-model="form.password"
                type="password"
                show-password
                placeholder="密码（至少6位）"
                :prefix-icon="Lock"
                size="large"
              />
            </el-form-item>
          </div>

          <div class="form-item-anim" style="--i: 4">
            <el-form-item prop="confirmPassword">
              <el-input
                v-model="form.confirmPassword"
                type="password"
                show-password
                placeholder="确认密码"
                :prefix-icon="CircleCheck"
                size="large"
              />
            </el-form-item>
          </div>

          <div class="form-item-anim" style="--i: 5">
            <el-button
              class="auth-btn"
              :loading="loading"
              @click="handleRegister"
            >
              <span class="btn-text">
                <span>注 册</span>
                <svg class="btn-arrow" viewBox="0 0 24 24" width="20" height="20" fill="none">
                  <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </el-button>
          </div>

          <div class="form-item-anim" style="--i: 6">
            <div class="extra-links">
              <span class="link-hover" @click="$router.push('/login')">
                已有账号？<em>立即登录</em>
              </span>
              <span class="link-hover muted" @click="$router.push('/')">返回首页</span>
            </div>
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import { ElMessage } from 'element-plus'
import { User, EditPen, Message, Lock, CircleCheck } from '@element-plus/icons-vue'

const router = useRouter()
const authStore = useAuthStore()
const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  username: '',
  nickname: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const validateConfirmPassword = (rule, value, callback) => {
  if (value !== form.password) {
    callback(new Error('两次密码输入不一致'))
  } else {
    callback()
  }
}

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 50, message: '用户名长度3-50位', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度至少6位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

async function handleRegister() {
  try {
    await formRef.value.validate()
  } catch {
    return
  }
  loading.value = true
  try {
    const res = await authStore.doRegister({
      username: form.username,
      password: form.password,
      nickname: form.nickname,
      email: form.email
    })
    if (res.data.code === 200) {
      ElMessage.success('注册成功，请登录')
      router.push('/login')
    } else {
      ElMessage.error(res.data.message)
    }
  } catch {
    ElMessage.error('注册失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* ============================================
   背景 — 暖色调深色（与登录页一致）
   ============================================ */
.auth-bg {
  min-height: calc(70vh - 64px - 40px);
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(160deg, #1c1b22 0%, #25202e 35%, #1f1d26 100%);
  position: relative;
  border-radius: 20px;
  /* padding: 0px 20px; */
  overflow: hidden;
}

/* 背景装饰光点 */
.bg-orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(80px);
  opacity: 0.12;
}
.orb-1 {
  width: 400px; height: 400px;
  top: -120px; right: -100px;
  background: #a855f7;
  animation: orbFloat1 12s ease-in-out infinite;
}
.orb-2 {
  width: 300px; height: 300px;
  bottom: -80px; left: -80px;
  background: #f5576c;
  animation: orbFloat2 15s ease-in-out infinite;
}
.orb-3 {
  width: 250px; height: 250px;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  background: #f59e0b;
  animation: orbFloat3 10s ease-in-out infinite;
}

@keyframes orbFloat1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%      { transform: translate(-40px, 30px) scale(1.1); }
  66%      { transform: translate(20px, -20px) scale(0.9); }
}
@keyframes orbFloat2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%      { transform: translate(30px, -30px) scale(1.15); }
}
@keyframes orbFloat3 {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.08; }
  50%      { transform: translate(-50%, -50%) scale(1.2); opacity: 0.15; }
}

/* ============================================
   卡片 — 玻璃拟态 + 旋转渐变边框（注册页偏紫）
   ============================================ */
.auth-card-wrapper {
  position: relative;
  z-index: 1;
  padding: 3px;
  border-radius: 20px;
  background: conic-gradient(
    from var(--border-angle, 0deg),
    #a855f7, #f5576c, #f59e0b, #a855f7, #f5576c, #f59e0b
  );
  animation: borderSpin 6s linear infinite;
  box-shadow:
    0 0 60px rgba(168,85,247,0.12),
    0 0 120px rgba(245,87,108,0.06),
    0 20px 60px rgba(0,0,0,0.5);
}
@property --border-angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}
@keyframes borderSpin {
  to { --border-angle: 360deg; }
}

.auth-card {
  width: 440px;
  max-width: 94vw;
  min-height: 480px;
  border-radius: 18px;
  background: rgba(20, 18, 26, 0.92);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255,255,255,0.06);
  padding: 40px 38px 36px;
  color: #e8e4ef;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* 卡片内部柔光 — 偏紫 */
.card-glow {
  position: absolute;
  top: -60%;
  left: 20%;
  width: 60%;
  height: 120%;
  background: radial-gradient(ellipse at center, rgba(168,85,247,0.04) 0%, transparent 70%);
  pointer-events: none;
}

/* ============================================
   卡片头部
   ============================================ */
.card-header {
  text-align: center;
  margin-bottom: 28px;
  position: relative;
  z-index: 1;
}

/* Logo 图标 */
.logo-hex {
  width: 52px; height: 52px;
  margin: 0 auto 14px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(168,85,247,0.12), rgba(245,87,108,0.1));
  border: 1px solid rgba(255,255,255,0.08);
  color: #a855f7;
  animation: logoPulse 3s ease-in-out infinite;
}
.logo-hex svg { width: 26px; height: 26px; }

@keyframes logoPulse {
  0%, 100% { box-shadow: 0 0 16px rgba(168,85,247,0.12); }
  50%      { box-shadow: 0 0 30px rgba(168,85,247,0.25); }
}

.card-title {
  font-size: 26px;
  font-weight: 800;
  margin: 0 0 8px;
  background: linear-gradient(135deg, #ede0f5 0%, #a855f7 35%, #f5576c 65%, #e8d5e8 100%);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: titleShimmer 4s ease-in-out infinite;
  letter-spacing: 1px;
}
@keyframes titleShimmer {
  0%, 100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}

.card-subtitle {
  font-size: 13px;
  color: rgba(255,255,255,0.3);
  margin: 0;
  letter-spacing: 0.5px;
}

/* ============================================
   表单
   ============================================ */
.auth-form {
  position: relative;
  z-index: 1;
  width: 100%;
}

.form-item-anim {
  opacity: 0;
  animation: fadeSlideIn 0.55s ease-out forwards;
  animation-delay: calc(var(--i) * 0.08s + 0.15s);
}
@keyframes fadeSlideIn {
  from { opacity: 0; transform: translateY(14px); filter: blur(4px); }
  to   { opacity: 1; transform: translateY(0); filter: blur(0); }
}

.auth-form :deep(.el-form-item) {
  margin-bottom: 16px;
}

/* 输入框 */
.auth-form :deep(.el-input--large) {
  font-size: 15px;
}
.auth-form :deep(.el-input__wrapper) {
  background: rgba(255,255,255,0.03);
  box-shadow: none !important;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.08);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  padding: 2px 14px;
}
.auth-form :deep(.el-input__wrapper:hover) {
  border-color: rgba(255,255,255,0.16);
  background: rgba(255,255,255,0.05);
}
.auth-form :deep(.el-input__wrapper.is-focus) {
  border-color: #a855f7 !important;
  background: rgba(168,85,247,0.05);
  box-shadow:
    0 0 0 3px rgba(168,85,247,0.08),
    0 0 20px rgba(168,85,247,0.12) !important;
}
.auth-form :deep(.el-input__inner) {
  color: #e8e4ef;
}
.auth-form :deep(.el-input__inner::placeholder) {
  color: rgba(255,255,255,0.18);
}
.auth-form :deep(.el-input__prefix) {
  color: rgba(255,255,255,0.25);
  margin-right: 6px;
  transition: color 0.3s;
}
.auth-form :deep(.el-input__wrapper.is-focus .el-input__prefix) {
  color: #a855f7;
}
.auth-form :deep(.el-input__suffix) {
  color: rgba(255,255,255,0.25);
}
.auth-form :deep(.el-input__suffix:hover) {
  color: rgba(255,255,255,0.5);
}
.auth-form :deep(.el-form-item__error) {
  color: #f87171;
  font-size: 12px;
  margin-top: 4px;
}

/* ============================================
   注册按钮 — 紫/粉/金渐变
   ============================================ */
.auth-btn {
  width: 100%;
  height: 48px;
  margin-top: 4px;
  border: none !important;
  border-radius: 14px !important;
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 2px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #a855f7 0%, #f5576c 50%, #f59e0b 100%) !important;
  background-size: 200% 200% !important;
  animation: btnGradient 4s ease infinite;
  box-shadow:
    0 8px 32px rgba(168,85,247,0.25),
    inset 0 1px 0 rgba(255,255,255,0.12);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

.auth-btn::after {
  content: '';
  position: absolute;
  top: 0; left: -75%;
  width: 50%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent);
  transform: skewX(-25deg);
  animation: btnShine 3s ease-in-out infinite;
}

@keyframes btnGradient {
  0%, 100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}
@keyframes btnShine {
  0%, 100% { left: -75%; }
  50%      { left: 125%; }
}

.auth-btn:hover {
  transform: translateY(-2px);
  box-shadow:
    0 12px 40px rgba(168,85,247,0.4),
    0 0 80px rgba(245,87,108,0.15),
    inset 0 1px 0 rgba(255,255,255,0.18) !important;
}
.auth-btn:active {
  transform: translateY(0) scale(0.98);
}

.btn-text {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  position: relative;
  z-index: 1;
}
.btn-arrow {
  transition: transform 0.3s ease;
}
.auth-btn:hover .btn-arrow {
  transform: translateX(4px);
}

.auth-btn.is-loading { pointer-events: none; }
.auth-btn :deep(.el-icon) { color: #fff; }

/* ============================================
   底部链接
   ============================================ */
.extra-links {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  font-size: 13px;
}
.link-hover {
  color: rgba(255,255,255,0.35);
  cursor: pointer;
  transition: all 0.3s;
  user-select: none;
}
.link-hover em {
  font-style: normal;
  color: #a855f7;
  transition: color 0.3s;
}
.link-hover:hover { color: #fff; }
.link-hover:hover em { color: #f5576c; }
.link-hover.muted { color: rgba(255,255,255,0.2); }
.link-hover.muted:hover { color: rgba(255,255,255,0.45); }

/* ============================================
   响应式
   ============================================ */
@media (max-width: 500px) {
  .auth-card {
    padding: 32px 22px 28px;
    border-radius: 16px;
    min-height: 440px;
  }
  .auth-card-wrapper { border-radius: 18px; }
  .card-title { font-size: 22px; }
  .extra-links { flex-direction: column; align-items: center; gap: 8px; }
}

/* @property 回退 */
@supports not (background: conic-gradient(from var(--border-angle, 0deg), red, blue)) {
  .auth-card-wrapper {
    animation: borderSpinFallback 4s linear infinite;
  }
}
@keyframes borderSpinFallback {
  0%   { background: conic-gradient(from 0deg, #a855f7, #f5576c, #f59e0b, #a855f7, #f5576c, #f59e0b); }
  100% { background: conic-gradient(from 360deg, #a855f7, #f5576c, #f59e0b, #a855f7, #f5576c, #f59e0b); }
}
</style>
