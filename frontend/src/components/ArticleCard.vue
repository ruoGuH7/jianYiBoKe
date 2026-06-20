<template>
  <el-card class="article-card" shadow="hover" @click="$router.push(`/article/${article.id}`)">
    <template v-if="article.coverImage">
      <img :src="article.coverImage" class="cover-image" />
    </template>
    <div class="card-body">
      <h2 class="title">{{ article.title }}</h2>
      <p class="summary">{{ article.summary || '暂无摘要' }}</p>
      <div class="meta">
        <span class="category" v-if="article.categoryName">
          <el-tag size="small" type="success">{{ article.categoryName }}</el-tag>
        </span>
        <span class="author">{{ article.nickname || article.username }}</span>
        <span class="time">{{ formatTime(article.createTime) }}</span>
        <span class="views">{{ article.viewCount }} 阅读</span>
      </div>
      <div class="tags" v-if="article.tags && article.tags.length">
        <el-tag v-for="tag in article.tags" :key="tag.id" size="small" class="tag-item" type="info">
          {{ tag.name }}
        </el-tag>
      </div>
    </div>
  </el-card>
</template>

<script setup>
defineProps({
  article: {
    type: Object,
    required: true
  }
})

function formatTime(time) {
  if (!time) return ''
  return time.replace('T', ' ').substring(0, 16)
}
</script>

<style scoped>
.article-card {
  margin-bottom: 20px;
  cursor: pointer;
}
.cover-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 15px;
}
.title {
  font-size: 20px;
  margin-bottom: 10px;
  color: #333;
}
.title:hover {
  color: #409EFF;
}
.summary {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 12px;
}
.meta {
  display: flex;
  align-items: center;
  gap: 15px;
  font-size: 13px;
  color: #999;
  margin-bottom: 10px;
}
.tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
</style>
