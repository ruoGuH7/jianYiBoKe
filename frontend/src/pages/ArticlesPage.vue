<template>
  <div class="relative py-6 md:py-10">
    <div class="mb-8 md:mb-12">
      <router-link
        to="/"
        class="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
      >
        ← 返回首页
      </router-link>
    </div>

    <ArticleSection :limit="0" heading="全部文章" />
  </div>
</template>

<script setup>
import ArticleSection from '../components/ArticleSection.vue'
</script>
