<template>
  <div class="public-layout">
    <BlogHeader />
    <main class="main-content container">
      <router-view />
    </main>
    <BlogFooter />
  </div>
</template>

<script setup>
import BlogHeader from '@/components/BlogHeader.vue'
import BlogFooter from '@/components/BlogFooter.vue'
</script>

<style scoped>
.public-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.main-content {
  flex: 1;
  padding-top: 20px;
  padding-bottom: 40px;
}
</style>
