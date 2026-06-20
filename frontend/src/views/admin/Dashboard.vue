<template>
  <div class="dashboard">
    <h2>仪表盘</h2>
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-number">{{ stats.articleCount }}</div>
            <div class="stat-label">文章总数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-number">{{ stats.categoryCount }}</div>
            <div class="stat-label">分类数量</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-number">{{ stats.tagCount }}</div>
            <div class="stat-label">标签数量</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-number">{{ stats.commentCount }}</div>
            <div class="stat-label">评论总数</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-card style="margin-top: 20px">
      <template #header>快捷操作</template>
      <div class="quick-actions">
        <el-button type="primary" @click="$router.push('/admin/articles/create')">写文章</el-button>
        <el-button @click="$router.push('/admin/articles')">管理文章</el-button>
        <el-button @click="$router.push('/admin/categories')">管理分类</el-button>
        <el-button @click="$router.push('/admin/tags')">管理标签</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { getAdminArticlePage } from '@/api/article'
import { getCategories } from '@/api/category'
import { getTags } from '@/api/tag'

const stats = reactive({
  articleCount: 0,
  categoryCount: 0,
  tagCount: 0,
  commentCount: 0
})

onMounted(async () => {
  try {
    const [articleRes, catRes, tagRes] = await Promise.all([
      getAdminArticlePage({ page: 1, size: 1 }),
      getCategories(),
      getTags()
    ])
    if (articleRes.data.code === 200) stats.articleCount = articleRes.data.data.total
    if (catRes.data.code === 200) stats.categoryCount = catRes.data.data.length
    if (tagRes.data.code === 200) stats.tagCount = tagRes.data.data.length
  } catch { }
})
</script>

<style scoped>
.dashboard h2 {
  margin-bottom: 20px;
}
.stat-item {
  text-align: center;
  padding: 20px 0;
}
.stat-number {
  font-size: 36px;
  font-weight: 700;
  color: #409EFF;
}
.stat-label {
  font-size: 14px;
  color: #999;
  margin-top: 8px;
}
.quick-actions {
  display: flex;
  gap: 12px;
}
</style>
