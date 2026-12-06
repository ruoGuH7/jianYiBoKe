<template>
  <section class="py-14 md:py-20" id="articles">
    <div class="flex items-end justify-between gap-4 mb-6 md:mb-10">
      <h2 class="text-2xl md:text-3xl font-bold dark:text-white">{{ heading }}</h2>
      <span class="text-xs md:text-sm text-gray-500 dark:text-gray-400 shrink-0">
        {{ articles.length }} 篇 · 知识点持续更新
      </span>
    </div>

    <div v-if="isLoading" class="text-sm text-gray-500 dark:text-gray-400">正在加载文章...</div>
    <div v-else-if="loadError" class="text-sm text-red-500">文章加载失败：{{ loadError }}</div>

    <template v-else>
      <transition-group name="article-list" tag="div" class="grid grid-cols-1 gap-4 md:gap-6">
        <router-link
          v-for="post in visibleArticles"
          :key="post.id"
          :to="`/article/${post.id}`"
          class="flex flex-col md:flex-row gap-4 md:gap-6 p-4 md:p-6 bg-white/40 dark:bg-gray-800/40 backdrop-blur-md rounded-2xl md:rounded-[2.5rem] border border-white/20 hover:bg-white/60 dark:hover:bg-gray-700/50 transition-all group"
        >
          <div class="w-full md:w-48 h-32 shrink-0 overflow-hidden rounded-2xl bg-slate-200/60 dark:bg-gray-700/60">
            <img
              v-if="post.coverImage"
              :src="post.coverImage"
              :alt="post.title"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div v-else class="w-full h-full flex items-center justify-center text-2xl font-bold text-white/70 bg-gradient-to-br from-blue-500 to-violet-500">
              {{ post.title.slice(0, 1) }}
            </div>
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-2">
              <span v-if="post.categoryName" class="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-300">
                {{ post.categoryName }}
              </span>
              <span class="text-xs text-gray-400">{{ formatTime(post.createTime) }}</span>
            </div>
            <h3 class="text-lg md:text-xl font-bold dark:text-white mb-2 line-clamp-2">{{ post.title }}</h3>
            <p class="text-gray-500 dark:text-gray-400 line-clamp-2 text-sm">{{ post.summary || '暂无摘要' }}</p>
            <p class="mt-4 text-blue-500 font-medium text-sm md:text-base">阅读全文 →</p>
          </div>
        </router-link>
      </transition-group>

      <div class="mt-10 md:mt-12 text-center" v-if="hasMore">
        <router-link
          to="/articles"
          class="inline-block px-8 md:px-12 py-3 md:py-4 rounded-full bg-white dark:bg-black text-black dark:text-white font-bold shadow-lg hover:scale-105 transition-transform border border-gray-200 dark:border-gray-700"
        >
          查看全部 {{ articles.length }} 篇 →
        </router-link>
      </div>
    </template>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { getArticlePage } from '../api/article'

const props = defineProps({
  // 0 表示不限制，展示全部
  limit: { type: Number, default: 0 },
  heading: { type: String, default: '我的文章' }
})

const articles = ref([])
const isLoading = ref(true)
const loadError = ref('')

const visibleArticles = computed(() =>
  props.limit > 0 ? articles.value.slice(0, props.limit) : articles.value
)
const hasMore = computed(() => props.limit > 0 && articles.value.length > props.limit)

function formatTime(time) {
  if (!time) return ''
  return time.replace('T', ' ').substring(0, 10)
}

onMounted(async () => {
  try {
    const res = await getArticlePage({ page: 1, size: 100 })
    if (res.data.code === 200) {
      articles.value = res.data.data.rows
    } else {
      loadError.value = res.data.message
    }
  } catch (error) {
    loadError.value = error instanceof Error ? error.message : '未知错误'
  } finally {
    isLoading.value = false
  }
})
</script>
