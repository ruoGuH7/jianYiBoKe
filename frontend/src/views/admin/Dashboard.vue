<template>
  <div class="dashboard">
    <div class="page-title-row">
      <h2>仪表盘</h2>
      <p class="page-subtitle">博客数据概览</p>
    </div>

    <!-- Stat Cards -->
    <div class="stat-grid">
      <div class="stat-card" v-for="item in statItems" :key="item.label" :style="{ '--accent': item.color }">
        <div class="stat-card-inner">
          <div class="stat-icon-box">
            <el-icon :size="22"><component :is="item.icon" /></el-icon>
          </div>
          <div class="stat-info">
            <span class="stat-val">{{ item.value }}</span>
            <span class="stat-lbl">{{ item.label }}</span>
          </div>
        </div>
        <div class="stat-card-bg"></div>
      </div>
    </div>

    <!-- Quick Actions -->
    <el-card class="quick-card">
      <template #header>
        <div class="quick-header">
          <span class="quick-title">快捷操作</span>
        </div>
      </template>
      <div class="quick-actions">
        <el-button type="primary" class="action-btn" @click="$router.push('/admin/articles/create')">
          <el-icon><Edit /></el-icon> 写文章
        </el-button>
        <el-button class="action-btn-outline" @click="$router.push('/admin/articles')">
          <el-icon><Document /></el-icon> 管理文章
        </el-button>
        <el-button class="action-btn-outline" @click="$router.push('/admin/categories')">
          <el-icon><Collection /></el-icon> 管理分类
        </el-button>
        <el-button class="action-btn-outline" @click="$router.push('/admin/tags')">
          <el-icon><PriceTag /></el-icon> 管理标签
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { reactive, computed, onMounted } from 'vue'
import { getAdminArticlePage } from '@/api/article'
import { getCategories } from '@/api/category'
import { getTags } from '@/api/tag'
import { getCommentCount } from '@/api/comment'
import { Document, Collection, PriceTag, Edit, ChatDotSquare } from '@element-plus/icons-vue'

const stats = reactive({
  articleCount: 0,
  categoryCount: 0,
  tagCount: 0,
  commentCount: 0
})

const statItems = computed(() => [
  { label: '文章总数', value: stats.articleCount, icon: Document, color: '#409eff' },
  { label: '分类数量', value: stats.categoryCount, icon: Collection, color: '#a855f7' },
  { label: '标签数量', value: stats.tagCount, icon: PriceTag, color: '#f59e0b' },
  { label: '评论总数', value: stats.commentCount, icon: ChatDotSquare, color: '#10b981' },
])

onMounted(async () => {
  try {
    const [articleRes, catRes, tagRes, commentCountRes] = await Promise.all([
      getAdminArticlePage({ page: 1, size: 1 }),
      getCategories(),
      getTags(),
      getCommentCount()
    ])
    if (articleRes.data.code === 200) stats.articleCount = articleRes.data.data.total
    if (catRes.data.code === 200) stats.categoryCount = catRes.data.data.length
    if (tagRes.data.code === 200) stats.tagCount = tagRes.data.data.length
    if (commentCountRes.data.code === 200) stats.commentCount = commentCountRes.data.data
  } catch { }
})
</script>

<style scoped>
.dashboard {
  max-width: 1100px;
}

.page-title-row {
  margin-bottom: 28px;
}
.page-title-row h2 {
  font-size: 22px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0 0 4px;
}
.page-subtitle {
  color: #909399;
  font-size: 13px;
  margin: 0;
}

/* --- Stat Grid --- */
.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 28px;
}
.stat-card {
  position: relative;
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  overflow: hidden;
  cursor: default;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid #ebeef5;
}
.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.08);
}
.stat-card-bg {
  position: absolute;
  top: -30px;
  right: -30px;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--accent, #409eff) 0%, transparent 70%);
  opacity: 0.08;
  pointer-events: none;
  transition: all 0.4s;
}
.stat-card:hover .stat-card-bg {
  opacity: 0.14;
  transform: scale(1.3);
}

.stat-card-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.stat-icon-box {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: rgba(0,0,0,0.03);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent, #409eff);
}
.stat-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.stat-val {
  font-size: 32px;
  font-weight: 800;
  color: #1a1a2e;
  line-height: 1;
}
.stat-lbl {
  font-size: 13px;
  color: #909399;
  font-weight: 500;
}

/* --- Quick Actions --- */
.quick-card {
  border-radius: 16px !important;
}
.quick-header {
  display: flex;
  align-items: center;
}
.quick-title {
  font-weight: 700;
  font-size: 15px;
  color: #1a1a2e;
}
.quick-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.action-btn {
  border-radius: 10px !important;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px !important;
}
.action-btn-outline {
  border-radius: 10px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px !important;
  color: #555;
  border: 1px solid #d0d5dd;
  transition: all 0.3s;
}
.action-btn-outline:hover {
  border-color: #409eff;
  color: #409eff;
  background: rgba(64,158,255,0.04);
}

@media (max-width: 900px) {
  .stat-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 500px) {
  .stat-grid {
    grid-template-columns: 1fr;
  }
}
</style>
