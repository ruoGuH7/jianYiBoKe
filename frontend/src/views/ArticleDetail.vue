<template>
  <div class="article-detail">
    <!-- Reading Progress Bar -->
    <div class="reading-progress" :style="{ width: progressPercent + '%' }"></div>

    <el-card v-loading="loading" class="article-main-card">
      <div v-if="article">
        <!-- Cover Image -->
        <div class="cover-image-wrapper" v-if="article.coverImage">
          <img :src="article.coverImage" class="cover-image" />
          <div class="cover-gradient"></div>
        </div>

        <!-- Category badge -->
        <div class="category-row" v-if="article.categoryName">
          <span class="cat-badge">{{ article.categoryName }}</span>
        </div>

        <!-- Title -->
        <h1 class="title">{{ article.title }}</h1>

        <!-- Meta bar -->
        <div class="meta-bar">
          <div class="meta-left">
            <span class="author-avatar-sm">{{ (article.nickname || article.username || '?')[0] }}</span>
            <span class="meta-author">{{ article.nickname || article.username }}</span>
            <span class="meta-sep">·</span>
            <span class="meta-time">
              <el-icon><Clock /></el-icon> {{ formatTime(article.createTime) }}
            </span>
            <span class="meta-sep">·</span>
            <span class="meta-views">
              <el-icon><View /></el-icon> {{ article.viewCount }} 阅读
            </span>
            <span class="meta-sep">·</span>
            <span class="meta-comments">
              <el-icon><ChatDotSquare /></el-icon> {{ article.commentCount || 0 }} 评论
            </span>
          </div>
        </div>

        <!-- Tags -->
        <div class="tags-row" v-if="article.tags && article.tags.length">
          <el-tag v-for="tag in article.tags" :key="tag.id" size="small" class="tag-item" effect="plain">
            # {{ tag.name }}
          </el-tag>
        </div>

        <el-divider class="custom-divider" />

        <!-- Article body -->
        <div class="content article-content" v-html="renderContent(article.content)"></div>

        <!-- Bottom bar -->
        <el-divider class="custom-divider" />
        <div class="article-footer-meta">
          <span>最后更新：{{ formatTime(article.updateTime || article.createTime) }}</span>
        </div>
      </div>
    </el-card>

    <!-- Comments -->
    <el-card class="comment-card">
      <CommentList :comments="comments" :article-id="id" @refresh="loadComments" />
    </el-card>

    <!-- Back to top -->
    <transition name="fade">
      <div v-show="showBackTop" class="back-top" @click="scrollToTop">
        <el-icon><ArrowUp /></el-icon>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { getArticleById } from '@/api/article'
import { getComments } from '@/api/comment'
import CommentList from '@/components/CommentList.vue'
import { ElMessage } from 'element-plus'
import { marked } from 'marked'
import { Clock, View, ArrowUp, ChatDotSquare } from '@element-plus/icons-vue'

const route = useRoute()
const id = route.params.id
const article = ref(null)
const comments = ref([])
const loading = ref(true)
const progressPercent = ref(0)
const showBackTop = ref(false)

async function loadArticle() {
  loading.value = true
  try {
    const res = await getArticleById(id)
    if (res.data.code === 200) {
      article.value = res.data.data
    } else {
      ElMessage.error(res.data.message)
    }
  } catch {
    ElMessage.error('加载文章失败')
  } finally {
    loading.value = false
  }
}

async function loadComments() {
  try {
    const res = await getComments(id)
    if (res.data.code === 200) {
      comments.value = res.data.data
      // Sync comment count to article data
      if (article.value) {
        article.value.commentCount = res.data.data.length
      }
    }
  } catch { }
}

function formatTime(time) {
  if (!time) return ''
  return time.replace('T', ' ').substring(0, 16)
}

function renderContent(content) {
  if (!content) return ''
  if (/^\s*</.test(content)) return content
  return marked.parse(content)
}

// Reading progress
function handleScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
  progressPercent.value = scrollHeight > 0 ? Math.min((scrollTop / scrollHeight) * 100, 100) : 0
  showBackTop.value = scrollTop > 400
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  loadArticle()
  loadComments()
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.article-detail {
  max-width: 860px;
  margin: 0 auto;
}

/* --- Reading Progress --- */
.reading-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, #409eff, #a855f7, #f5576c);
  z-index: 200;
  transition: width 0.1s linear;
  border-radius: 0 2px 2px 0;
}

/* --- Main Card --- */
.article-main-card {
  border-radius: 16px !important;
  overflow: hidden;
}

/* Cover */
.cover-image-wrapper {
  position: relative;
  margin: -20px -20px 24px;
  border-radius: 16px 16px 0 0;
  overflow: hidden;
}
.cover-image {
  width: 100%;
  max-height: 420px;
  object-fit: cover;
  display: block;
}
.cover-gradient {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: linear-gradient(transparent, rgba(255,255,255,0.9));
  pointer-events: none;
}

/* Category */
.category-row {
  margin-bottom: 14px;
}
.cat-badge {
  display: inline-block;
  padding: 4px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  background: linear-gradient(135deg, rgba(64,158,255,0.1), rgba(168,85,247,0.1));
  color: #409eff;
  border: 1px solid rgba(64,158,255,0.15);
}

/* Title */
.title {
  font-size: 30px;
  font-weight: 800;
  line-height: 1.4;
  margin-bottom: 18px;
  color: #1a1a2e;
  letter-spacing: 0.5px;
}

/* Meta bar */
.meta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 14px;
}
.meta-left {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #909399;
}
.author-avatar-sm {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: linear-gradient(135deg, #409eff, #66b1ff);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
}
.meta-author {
  font-weight: 600;
  color: #555;
}
.meta-sep {
  color: #ddd;
  font-weight: 700;
}
.meta-time,
.meta-views,
.meta-comments {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.meta-time .el-icon,
.meta-views .el-icon,
.meta-comments .el-icon {
  font-size: 14px;
}

/* Tags */
.tags-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 4px;
}
.tag-item {
  background: #f5f7fa !important;
  border: none !important;
  color: #7c8a9e !important;
  border-radius: 6px !important;
}

/* Divider */
.custom-divider {
  margin: 28px 0;
  border-color: #f2f3f5;
}

/* Article footer */
.article-footer-meta {
  text-align: center;
  font-size: 12px;
  color: #c0c8d4;
}

/* Comment card */
.comment-card {
  margin-top: 24px;
  border-radius: 16px !important;
}

/* Back to top */
.back-top {
  position: fixed;
  right: 30px;
  bottom: 40px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, #409eff, #a855f7);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 18px;
  box-shadow: 0 4px 20px rgba(64,158,255,0.35);
  z-index: 50;
  transition: all 0.3s;
}
.back-top:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 30px rgba(64,158,255,0.45);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

@media (max-width: 768px) {
  .title {
    font-size: 24px;
  }
  .back-top {
    right: 16px;
    bottom: 20px;
  }
}
</style>
