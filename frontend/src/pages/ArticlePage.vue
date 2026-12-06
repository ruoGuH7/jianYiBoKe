<template>
  <div class="relative py-6 md:py-10">
    <div class="reading-progress" :style="{ width: progressPercent + '%' }"></div>

    <div v-if="loading" class="py-24 text-center text-sm text-gray-500 dark:text-gray-400">
      正在加载文章...
    </div>

    <div v-else-if="error" class="rounded-[2.5rem] bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl border border-white/40 dark:border-gray-700/40 p-10 text-center">
      <p class="text-lg font-bold dark:text-white mb-3">文章不存在</p>
      <p class="text-sm text-gray-500 dark:text-gray-400 mb-6">{{ error }}</p>
      <router-link to="/articles" class="inline-block px-6 py-3 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors">
        返回文章列表
      </router-link>
    </div>

    <article
      v-else-if="article"
      class="rounded-[1.75rem] sm:rounded-[2.5rem] bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl border border-white/40 dark:border-gray-700/40 p-4 sm:p-6 md:p-10 shadow-[0_16px_40px_rgba(15,23,42,0.12)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
    >
      <div class="flex items-center justify-between gap-4 mb-6">
        <router-link to="/articles" class="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors">
          ← 返回文章
        </router-link>
        <span v-if="article.categoryName" class="text-xs px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-300">
          {{ article.categoryName }}
        </span>
      </div>

      <h1 class="text-2xl sm:text-3xl md:text-5xl font-extrabold leading-tight tracking-tight dark:text-white">
        {{ article.title }}
      </h1>

      <p v-if="article.summary" class="mt-3 md:mt-4 text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
        {{ article.summary }}
      </p>

      <div class="mt-6 flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
        <img :src="config.author.avatar" :alt="config.author.name" class="w-8 h-8 rounded-full object-cover shadow-sm" />
        <span class="font-medium text-gray-700 dark:text-gray-200">{{ config.author.name }}</span>
        <span>·</span>
        <span>{{ formatTime(article.createTime) }}</span>
        <span>·</span>
        <span>{{ article.viewCount || 0 }} 阅读</span>
      </div>

      <div v-if="article.coverImage" class="mt-6 md:mt-8 overflow-hidden rounded-[1.25rem] sm:rounded-[2rem] border border-white/40 dark:border-gray-700/40">
        <img :src="article.coverImage" :alt="article.title" class="w-full max-h-[240px] md:max-h-[420px] object-cover" />
      </div>

      <div ref="contentEl" class="article-content mt-10" v-html="renderedContent"></div>

      <div v-if="article.tags?.length" class="mt-10 flex flex-wrap gap-2">
        <router-link
          v-for="tag in article.tags"
          :key="tag.id"
          to="/articles"
          class="text-xs px-3 py-1.5 rounded-full bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
        >
          # {{ tag.name }}
        </router-link>
      </div>

      <div class="mt-12 pt-6 border-t border-gray-200/70 dark:border-gray-700/60 flex flex-wrap items-center justify-between gap-3 text-sm">
        <router-link to="/articles" class="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors">
          ← 返回文章列表
        </router-link>
        <button class="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors" @click="scrollToTop">
          回到顶部 ↑
        </button>
      </div>
    </article>

    <transition name="fade">
      <button
        v-show="showBackTop"
        class="fixed right-6 bottom-8 w-11 h-11 rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-lg border border-gray-200 dark:border-gray-700 hover:-translate-y-0.5 transition-transform"
        aria-label="回到顶部"
        @click="scrollToTop"
      >
        ↑
      </button>
    </transition>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { marked } from 'marked'
import { getArticleById } from '../api/article'
import config from '../../main.config.js'

const route = useRoute()
const article = ref(null)
const loading = ref(true)
const error = ref('')
const progressPercent = ref(0)
const showBackTop = ref(false)
const contentEl = ref(null)

const renderedContent = computed(() => {
  if (!article.value?.content) return ''
  if (/^\s*</.test(article.value.content)) return article.value.content
  return marked.parse(article.value.content)
})

function formatTime(time) {
  if (!time) return ''
  return time.replace('T', ' ').substring(0, 10)
}

async function loadArticle() {
  loading.value = true
  error.value = ''
  try {
    const res = await getArticleById(route.params.id)
    if (res.data.code === 200) {
      article.value = res.data.data
      document.title = `${article.value.title} · ${config.site.title}`
    } else {
      article.value = null
      error.value = res.data.message
    }
  } catch (e) {
    article.value = null
    error.value = e instanceof Error ? e.message : '加载失败'
  } finally {
    loading.value = false
    await nextTick()
    decorateTables()
  }
}

// 首列很短（序号、A/B/C、P0 之类）的表格收紧首列，把宽度让给正文
function decorateTables() {
  const root = contentEl.value
  if (!root) return
  root.querySelectorAll('table').forEach((table) => {
    if (!table.parentElement?.classList.contains('table-scroll')) {
      const wrapper = document.createElement('div')
      wrapper.className = 'table-scroll'
      table.parentElement.insertBefore(wrapper, table)
      wrapper.appendChild(table)
    }
    const head = table.querySelector('thead th')
    const firstCells = Array.from(table.querySelectorAll('tbody tr td:first-child'))
    const maxLen = firstCells.reduce((m, cell) => Math.max(m, cell.textContent.trim().length), 0)
    const isIndex = !!head && head.textContent.trim() === '#'
    const isLead = firstCells.length > 0 && maxLen <= 8
    table.classList.toggle('table-tight', isIndex || isLead)

    // 手机端：两到三列的表格收进屏幕宽度，更多列仍保留横向滚动
    const firstRow = table.querySelector('thead tr') || table.querySelector('tr')
    const colCount = firstRow ? firstRow.children.length : 0
    table.classList.toggle('table-narrow', colCount > 0 && colCount <= 3)
  })
}

function handleScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
  progressPercent.value = scrollHeight > 0 ? Math.min((scrollTop / scrollHeight) * 100, 100) : 0
  showBackTop.value = scrollTop > 400
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch(
  () => route.params.id,
  () => {
    article.value = null
    loadArticle()
    window.scrollTo({ top: 0 })
  }
)

onMounted(() => {
  loadArticle()
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  document.title = config.site.title
  window.removeEventListener('scroll', handleScroll)
})
</script>
