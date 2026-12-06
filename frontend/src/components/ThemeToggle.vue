<template>
  <div class="theme-toggle">
    <theme-button :value="initialTheme" size="2" @change="handleThemeChange"></theme-button>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import config from '../../main.config.js'
import './theme-button-element.js'

const THEME_KEY = 'preferred-theme'

const getInitialTheme = () => {
  if (typeof window === 'undefined') {
    return 'light'
  }

  const savedTheme = localStorage.getItem(THEME_KEY)
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const initialTheme = getInitialTheme()

const getLightBackground = () => (config.site?.useSpecialLightPalette ? '#D3F2DE' : 'aliceblue')
const getDarkBackground = () => (config.site?.useSpecialDarkPalette ? '#28314E' : '#424242')

const applyTheme = (theme) => {
  const isDark = theme === 'dark'
  document.documentElement.classList.toggle('dark', isDark)
  document.body.style.backgroundColor = isDark ? getDarkBackground() : getLightBackground()
}

const handleThemeChange = (e) => {
  const theme = e.detail === 'dark' ? 'dark' : 'light'
  applyTheme(theme)
  localStorage.setItem(THEME_KEY, theme)
}

onMounted(() => {
  applyTheme(initialTheme)
})
</script>

<style scoped>
/* 组件内部用的是 em + 绝对定位（size=2 → 180em × 70em = 120 × 47px），
   宿主元素必须有同样尺寸，否则按钮会以 0 宽为基准向右溢出屏幕 */
.theme-toggle {
  position: relative;
  width: 120px;
  height: 47px;
}

/* 桌面端右侧留白较多，向左收一点更居中；手机端不收，避免贴边被裁 */
@media (min-width: 768px) {
  .theme-toggle {
    left: -45px;
  }
}
</style>
