<template>
  <el-card class="article-card" shadow="hover" @click="$router.push(`/article/${article.id}`)">
    <div class="card-glow"></div>
    <template v-if="article.coverImage">
      <div class="cover-wrapper">
        <img :src="article.coverImage" class="cover-image" loading="lazy" />
        <div class="cover-overlay"></div>
      </div>
    </template>
    <div class="card-body">
      <div class="category-row" v-if="article.categoryName">
        <el-tag size="small" class="cat-tag">{{ article.categoryName }}</el-tag>
      </div>
      <h2 class="title">{{ article.title }}</h2>
      <p class="summary">{{ article.summary || '暂无摘要' }}</p>
      <div class="meta">
        <span class="meta-author">
          <span class="author-avatar">{{ (article.nickname || article.username || '?')[0] }}</span>
          {{ article.nickname || article.username }}
        </span>
        <span class="meta-divider">·</span>
        <span class="meta-time">{{ formatTime(article.createTime) }}</span>
        <span class="meta-divider">·</span>
        <span class="meta-views">
          <el-icon><View /></el-icon> {{ article.viewCount }} 阅读
        </span>
        <span class="meta-divider">·</span>
        <span class="meta-comments">
          <el-icon><ChatDotSquare /></el-icon> {{ article.commentCount || 0 }} 评论
        </span>
      </div>
      <div class="tags" v-if="article.tags && article.tags.length">
        <el-tag v-for="tag in article.tags" :key="tag.id" size="small" class="tag-item">
          # {{ tag.name }}
        </el-tag>
      </div>
    </div>
    <div class="card-arrow">
      <el-icon><ArrowRight /></el-icon>
    </div>
  </el-card>
</template>

<script setup>
import { View, ArrowRight, ChatDotSquare } from '@element-plus/icons-vue'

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
  margin-bottom: 24px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  border: 1px solid #ebeef5 !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.article-card:hover {
  transform: translateY(-6px);
  border-color: rgba(64, 158, 255, 0.15) !important;
}

.card-glow {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 30% 20%, rgba(64,158,255,0.06) 0%, transparent 50%),
              radial-gradient(circle at 70% 80%, rgba(168,85,247,0.04) 0%, transparent 50%);
  opacity: 0;
  transition: opacity 0.4s;
  pointer-events: none;
}
.article-card:hover .card-glow {
  opacity: 1;
}

.cover-wrapper {
  position: relative;
  margin: -20px -20px 16px;
  overflow: hidden;
  border-radius: 12px 12px 0 0;
}
.cover-image {
  width: 100%;
  height: 220px;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
.article-card:hover .cover-image {
  transform: scale(1.04);
}
.cover-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.03) 100%);
}

.card-body {
  position: relative;
  z-index: 1;
}

.category-row {
  margin-bottom: 10px;
}
.cat-tag {
  background: linear-gradient(135deg, rgba(64,158,255,0.1), rgba(168,85,247,0.1)) !important;
  border: 1px solid rgba(64,158,255,0.2) !important;
  color: #409eff !important;
  font-weight: 600;
  border-radius: 6px !important;
}

.title {
  font-size: 20px;
  margin-bottom: 10px;
  color: #2c3e50;
  line-height: 1.4;
  transition: color 0.3s;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.article-card:hover .title {
  background: linear-gradient(135deg, #409eff, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.summary {
  color: #7c8a9e;
  font-size: 14px;
  line-height: 1.7;
  margin-bottom: 14px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #b0b8c6;
  margin-bottom: 10px;
  flex-wrap: wrap;
}
.meta-author {
  display: flex;
  align-items: center;
  gap: 5px;
}
.author-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(135deg, #409eff, #66b1ff);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
}
.meta-divider {
  font-weight: 700;
}
.meta-views,
.meta-comments {
  display: flex;
  align-items: center;
  gap: 3px;
}
.meta-views .el-icon,
.meta-comments .el-icon {
  font-size: 14px;
}

.tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.tag-item {
  background: #f5f7fa !important;
  border: none !important;
  color: #7c8a9e !important;
  border-radius: 6px !important;
  font-size: 11px !important;
  transition: all 0.3s;
}
.tag-item:hover {
  background: rgba(64,158,255,0.08) !important;
  color: #409eff !important;
}

.card-arrow {
  position: absolute;
  right: 20px;
  bottom: 20px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(64,158,255,0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: translateX(-8px);
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
.card-arrow .el-icon {
  color: #409eff;
  font-size: 14px;
}
.article-card:hover .card-arrow {
  opacity: 1;
  transform: translateX(0);
}
</style>
