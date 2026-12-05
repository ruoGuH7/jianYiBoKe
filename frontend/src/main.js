import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
//引入中文包
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
// Markdown 编辑器样式
import 'md-editor-v3/lib/style.css'

// 已移除登录/注册功能，顺手清理旧版本遗留的本地登录态
localStorage.removeItem('token')
localStorage.removeItem('user')

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(ElementPlus, { locale: zhCn })
app.mount('#app')
