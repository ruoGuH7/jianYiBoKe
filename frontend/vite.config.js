
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // GitHub Pages 部署路径
  base: '/jianYiBoKe/',
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag === 'theme-button'
        }
      }
    })
  ],
  // 微信内置浏览器 / 安卓老 WebView 的 JS 引擎偏旧，降低语法目标避免脚本直接报错
  build: {
    target: ['es2019', 'chrome87', 'safari13', 'edge88', 'firefox78'],
    cssTarget: ['chrome87', 'safari13']
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5173
  }
})
