<template>
  <div class="article-detail">
    <el-card v-loading="loading">
      <div v-if="article">
        <div class="cover-image-wrapper" v-if="article.coverImage">
          <img :src="article.coverImage" class="cover-image" />
        </div>
        <h1 class="title">{{ article.title }}</h1>
        <div class="meta">
          <span>{{ article.nickname || article.username }}</span>
          <span>{{ formatTime(article.createTime) }}</span>
          <span>{{ article.viewCount }} 阅读</span>
          <el-tag v-if="article.categoryName" size="small" type="success">{{ article.categoryName }}</el-tag>
        </div>
        <div class="tags" v-if="article.tags && article.tags.length">
          <el-tag v-for="tag in article.tags" :key="tag.id" size="small" class="tag-item">
            {{ tag.name }}
          </el-tag>
        </div>
        <el-divider />
        <div class="content article-content" v-html="renderContent(article.content)"></div>
      </div>
    </el-card>
    <el-card style="margin-top: 20px">
      <CommentList :comments="comments" :article-id="id" @refresh="loadComments" />
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getArticleById } from '@/api/article'
import { getComments } from '@/api/comment'
import CommentList from '@/components/CommentList.vue'
import { ElMessage } from 'element-plus'
import { marked } from 'marked'

const route = useRoute()
const id = route.params.id
const article = ref(null)
const comments = ref([])
const loading = ref(true)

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
    }
  } catch { }
}

function formatTime(time) {
  if (!time) return ''
  return time.replace('T', ' ').substring(0, 16)
}

// 渲染文章内容：自动检测 HTML 或 Markdown
function renderContent(content) {
  if (!content) return ''
  // 如果内容以 HTML 标签开头，视为旧数据直接返回
  if (/^\s*</.test(content)) return content
  // 否则当作 Markdown 转为 HTML
  return marked.parse(content)
}

onMounted(() => {
  loadArticle()
  loadComments()
})
</script>

<style scoped>
.article-detail {
  max-width: 860px;
  margin: 0 auto;
}
.cover-image-wrapper {
  margin-bottom: 20px;
  border-radius: 8px;
  overflow: hidden;
}
.cover-image {
  display: flex;
  width: 100%;
  max-height: 550px;
  object-fit: cover;
  display: block;
}
.title {
  font-size: 28px;
  margin-bottom: 15px;
}
.meta {
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: 14px;
  color: #999;
  margin-bottom: 10px;
}
.tags {
  display: flex;
  gap: 8px;
}
.content {
  min-height: 200px;
}
</style>
