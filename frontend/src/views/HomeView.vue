<template>
  <div class="home-container">
    <!-- Hero Search Bar -->
    <div class="search-section">
      <div class="search-card">
        <div class="search-glow"></div>
        <el-form :inline="true" :model="queryParams" class="search-form">
          <el-form-item label="">
            <el-input
              v-model="queryParams.keyword"
              placeholder="搜索文章标题或摘要..."
              clearable
              class="search-input"
              @keyup.enter="handleSearch"
            >
              <template #prefix>
                <el-icon class="search-icon"><Search /></el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item label="">
            <el-select v-model="queryParams.categoryId" placeholder="全部分类" clearable class="search-select">
              <el-option v-for="cat in articleStore.categories" :key="cat.id" :label="cat.name" :value="cat.id" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" class="btn-search" @click="handleSearch">
              <el-icon><Search /></el-icon> 搜索
            </el-button>
            <el-button class="btn-reset" @click="resetSearch">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>

    <!-- Content + Sidebar -->
    <div class="content-area">
      <div class="article-list">
        <div v-if="tableData.length === 0 && !loading" class="empty-state">
          <div class="empty-icon-wrap">
            <el-icon><Document /></el-icon>
          </div>
          <p>暂无文章</p>
          <span>还没有发布任何文章，敬请期待</span>
        </div>
        <transition-group name="list" tag="div">
          <ArticleCard v-for="article in tableData" :key="article.id" :article="article" />
        </transition-group>
        <Pagination
          v-model:current-page="queryParams.page"
          v-model:page-size="queryParams.size"
          :total="total"
          @change="loadData"
        />
      </div>
      <aside class="sidebar">
        <!-- Categories Card -->
        <div class="sidebar-card categories-card">
          <div class="sidebar-card-header">
            <el-icon><Collection /></el-icon>
            <span>文章分类</span>
          </div>
          <div class="sidebar-tags">
            <div
              v-for="cat in articleStore.categories"
              :key="cat.id"
              class="category-chip"
              :class="{ active: queryParams.categoryId === cat.id }"
              @click="filterByCategory(cat.id)"
            >
              <span class="chip-name">{{ cat.name }}</span>
              <span class="chip-count">{{ cat.articleCount || 0 }}</span>
            </div>
          </div>
          <div v-if="articleStore.categories.length === 0" class="sidebar-empty">
            暂无分类
          </div>
        </div>

        <!-- Stats Card -->
        <div class="sidebar-card stats-card">
          <div class="sidebar-card-header">
            <el-icon><DataBoard /></el-icon>
            <span>站点统计</span>
          </div>
          <div class="stats-row">
            <div class="stat-mini">
              <span class="stat-val">{{ total }}</span>
              <span class="stat-lbl">文章</span>
            </div>
            <div class="stat-mini">
              <span class="stat-val">{{ articleStore.categories.length }}</span>
              <span class="stat-lbl">分类</span>
            </div>
            <div class="stat-mini">
              <span class="stat-val">{{ articleStore.tags?.length || 0 }}</span>
              <span class="stat-lbl">标签</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getArticlePage } from '@/api/article'
import { useArticleStore } from '@/store/article'
import ArticleCard from '@/components/ArticleCard.vue'
import Pagination from '@/components/Pagination.vue'
import { ElMessage } from 'element-plus'
import { Search, Document, Collection, DataBoard } from '@element-plus/icons-vue'

const articleStore = useArticleStore()
const tableData = ref([])
const total = ref(0)
const loading = ref(false)
const queryParams = reactive({
  page: 1,
  size: 10,
  keyword: '',
  categoryId: null,
  tagId: null
})

async function loadData() {
  loading.value = true
  try {
    const res = await getArticlePage(queryParams)
    if (res.data.code === 200) {
      tableData.value = res.data.data.rows
      total.value = res.data.data.total
    } else {
      ElMessage.error(res.data.message)
    }
  } catch {
    ElMessage.error('加载文章失败')
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  queryParams.page = 1
  loadData()
}

function resetSearch() {
  queryParams.keyword = ''
  queryParams.categoryId = null
  queryParams.tagId = null
  queryParams.page = 1
  loadData()
}

function filterByCategory(catId) {
  queryParams.categoryId = queryParams.categoryId === catId ? null : catId
  handleSearch()
}

onMounted(async () => {
  await Promise.all([articleStore.fetchCategories(), articleStore.fetchTags()])
  loadData()
})
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* --- Search Section --- */
.search-section {
  margin-bottom: 28px;
}
.search-card {
  position: relative;
  background: #fff;
  border-radius: 16px;
  padding: 24px 28px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.04);
  border: 1px solid #ebeef5;
  overflow: hidden;
}
.search-glow {
  position: absolute;
  top: -80px;
  right: -60px;
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(64,158,255,0.06) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}
.search-form {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0;
  position: relative;
  z-index: 1;
}
.search-form .el-form-item {
  margin-bottom: 0;
  margin-right: 12px;
}
.search-input {
  width: 280px;
}
.search-input :deep(.el-input__wrapper) {
  border-radius: 10px !important;
  background: #f8fafc;
  box-shadow: none !important;
  border: 1px solid #e8ecf1;
  transition: all 0.3s;
}
.search-input :deep(.el-input__wrapper:hover) {
  border-color: #c0c8d4;
}
.search-input :deep(.el-input__wrapper.is-focus) {
  border-color: #409eff;
  box-shadow: 0 0 0 3px rgba(64,158,255,0.08) !important;
}
.search-icon {
  color: #b0b8c6;
}
.search-select {
  width: 160px;
}
.search-select :deep(.el-input__wrapper) {
  border-radius: 10px !important;
  background: #f8fafc;
  box-shadow: none !important;
  border: 1px solid #e8ecf1;
}
.btn-search {
  border-radius: 10px !important;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.btn-reset {
  border-radius: 10px;
  font-weight: 500;
  color: #909399;
  border: 1px solid #e4e7ed;
}

/* --- Content Area --- */
.content-area {
  display: flex;
  gap: 28px;
  align-items: flex-start;
}
.article-list {
  flex: 1;
  min-width: 0;
}

/* --- Empty State --- */
.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: #b0b8c6;
}
.empty-icon-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f5f7fa, #eef1f6);
  font-size: 32px;
  color: #c0c8d4;
  margin-bottom: 16px;
}
.empty-state p {
  font-size: 16px;
  font-weight: 600;
  color: #909399;
  margin-bottom: 4px;
}
.empty-state span {
  font-size: 13px;
}

/* --- Transitions --- */
.list-enter-active {
  transition: all 0.5s ease;
}
.list-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

/* --- Sidebar --- */
.sidebar {
  width: 300px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  position: sticky;
  top: 84px;
}

.sidebar-card {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  border: 1px solid #ebeef5;
  box-shadow: 0 2px 12px rgba(0,0,0,0.03);
}
.sidebar-card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f2f3f5;
}
.sidebar-card-header .el-icon {
  font-size: 18px;
  color: #409eff;
}

/* Category Chips */
.sidebar-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.category-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 20px;
  background: #f8fafc;
  border: 1px solid #eef1f6;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 13px;
  color: #606266;
}
.category-chip:hover {
  border-color: #c0d5f0;
  background: #f0f6ff;
  color: #409eff;
}
.category-chip.active {
  background: linear-gradient(135deg, #409eff, #a855f7);
  border-color: transparent;
  color: #fff;
}
.chip-count {
  background: rgba(0,0,0,0.06);
  border-radius: 10px;
  padding: 1px 7px;
  font-size: 11px;
  font-weight: 600;
}
.category-chip.active .chip-count {
  background: rgba(255,255,255,0.25);
  color: #fff;
}

.sidebar-empty {
  color: #c0c8d4;
  font-size: 13px;
  text-align: center;
  padding: 12px 0;
}

/* Stats */
.stats-row {
  display: flex;
  gap: 0;
}
.stat-mini {
  flex: 1;
  text-align: center;
  padding: 8px 0;
  position: relative;
}
.stat-mini + .stat-mini {
  border-left: 1px solid #f2f3f5;
}
.stat-val {
  display: block;
  font-size: 22px;
  font-weight: 700;
  background: linear-gradient(135deg, #409eff, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.stat-lbl {
  display: block;
  font-size: 11px;
  color: #b0b8c6;
  margin-top: 2px;
}

@media (max-width: 768px) {
  .content-area {
    flex-direction: column;
  }
  .sidebar {
    width: 100%;
    position: static;
  }
  .search-input {
    width: 100% !important;
  }
  .search-select {
    width: 100% !important;
  }
}
</style>
