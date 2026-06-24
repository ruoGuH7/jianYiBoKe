import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login, register } from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(sessionStorage.getItem('token') || '')
  const user = ref(JSON.parse(sessionStorage.getItem('user') || 'null'))

  const isLoggedIn = computed(() => !!token.value)

  async function doLogin(credentials) {
    const res = await login(credentials)
    if (res.data.code === 200) {
      token.value = res.data.data.token
      user.value = res.data.data.user
      sessionStorage.setItem('token', token.value)
      sessionStorage.setItem('user', JSON.stringify(user.value))
    }
    return res
  }

  async function doRegister(data) {
    return await register(data)
  }

  function logout() {
    token.value = ''
    user.value = null
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')
  }

  return { token, user, isLoggedIn, doLogin, doRegister, logout }
})
