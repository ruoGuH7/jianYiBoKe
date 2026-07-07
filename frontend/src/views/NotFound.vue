<template>
  <div class="not-found">
    <div class="glow-bg"></div>
    <div class="nf-content">
      <div class="nf-code">
        <span class="digit">4</span>
        <span class="digit digit-zero">0</span>
        <span class="digit">4</span>
      </div>
      <h2 class="nf-title">页面不见了</h2>
      <p class="nf-desc">你寻找的页面可能已被移除、更名或暂时不可用</p>
      <div class="nf-actions">
        <el-button type="primary" size="large" round @click="$router.push('/')">
          <el-icon><HomeFilled /></el-icon> 返回首页
        </el-button>
        <el-button size="large" round @click="$router.back()">
          <el-icon><Back /></el-icon> 返回上页
        </el-button>
      </div>
      <div class="nf-dots">
        <span v-for="i in 20" :key="i" class="dot" :style="{
          left: Math.random() * 100 + '%',
          top: Math.random() * 100 + '%',
          animationDelay: Math.random() * 3 + 's',
          animationDuration: 2 + Math.random() * 3 + 's'
        }"></span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { HomeFilled, Back } from '@element-plus/icons-vue'
</script>

<style scoped>
.not-found {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 75vh;
  position: relative;
  overflow: hidden;
}

.glow-bg {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(64,158,255,0.06) 0%, transparent 70%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: pulse-glow 4s ease-in-out infinite;
}

@keyframes pulse-glow {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
  50%      { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
}

.nf-content {
  text-align: center;
  position: relative;
  z-index: 1;
}

/* 404 大数字 */
.nf-code {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
}
.digit {
  font-size: 120px;
  font-weight: 900;
  line-height: 1;
  background: linear-gradient(135deg, #409eff 0%, #a855f7 50%, #f5576c 100%);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradient-shift 3s ease infinite;
  letter-spacing: -4px;
}
.digit-zero {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 6px solid transparent;
  background: linear-gradient(135deg, rgba(64,158,255,0.15), rgba(168,85,247,0.15)) padding-box,
              linear-gradient(135deg, #409eff, #a855f7) border-box;
  -webkit-text-fill-color: transparent;
  background-clip: padding-box, border-box;
  animation: float 3s ease-in-out infinite, gradient-shift 3s ease infinite;
}

@keyframes gradient-shift {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-14px); }
}

.nf-title {
  font-size: 26px;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 10px;
}
.nf-desc {
  color: #909399;
  font-size: 15px;
  margin-bottom: 32px;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
}

/* Buttons */
.nf-actions {
  display: flex;
  justify-content: center;
  gap: 14px;
  flex-wrap: wrap;
}
.nf-actions .el-button {
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* Floating dots */
.nf-dots {
  position: absolute;
  inset: -40px;
  pointer-events: none;
  z-index: -1;
}
.dot {
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #c0d5f0;
  animation: dotFloat 3s ease-in-out infinite;
}
@keyframes dotFloat {
  0%, 100% { opacity: 0.2; transform: translateY(0); }
  50%      { opacity: 0.8; transform: translateY(-12px); }
}
</style>
