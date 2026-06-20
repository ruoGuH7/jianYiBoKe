<template>
  <div class="home-container">
    <!-- Search Bar -->
    <el-card class="search-card">
      <el-form :inline="true" :model="queryParams">
        <el-form-item label="关键词">
          <el-input v-model="queryParams.keyword" placeholder="搜索文章标题或摘要" clearable style="width: 250px" />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="queryParams.categoryId" placeholder="全部分类" clearable style="width: 150px">
            <el-option v-for="cat in articleStore.categories" :key="cat.id" :label="cat.name" :value="cat.id" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- Sidebar + Article List -->
    <div class="content-area">
      <div class="article-list">
        <div v-if="tableData.length === 0" class="empty-state">
          <el-empty description="暂无文章" />
        </div>
        <ArticleCard v-for="article in tableData" :key="article.id" :article="article" />
        <Pagination
          v-model:current-page="queryParams.page"
          v-model:page-size="queryParams.size"
          :total="total"
          @change="loadData"
        />
      </div>
      <aside class="sidebar">
        <el-card class="sidebar-card">
          <template #header><strong>分类</strong></template>
          <div class="sidebar-tags">
            <el-tag
              v-for="cat in articleStore.categories"
              :key="cat.id"
              class="sidebar-tag"
              :type="queryParams.categoryId === cat.id ? 'primary' : 'info'"
              @click="filterByCategory(cat.id)"
            >
              {{ cat.name }} ({{ cat.articleCount || 0 }})
            </el-tag>
          </div>
        </el-card>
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

const articleStore = useArticleStore()
const tableData = ref([])
const total = ref(0)
const queryParams = reactive({
  page: 1,
  size: 10,
  keyword: '',
  categoryId: null,
  tagId: null
})

async function loadData() {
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
  await articleStore.fetchCategories()
  loadData()
})
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
.search-card {
  margin-bottom: 20px;
}
.content-area {
  display: flex;
  gap: 20px;
}
.article-list {
  flex: 1;
  min-width: 0;
}
.sidebar {
  width: 280px;
  flex-shrink: 0;
}
.sidebar-card {
  position: sticky;
  top: 80px;
}
.sidebar-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.sidebar-tag {
  cursor: pointer;
}
.empty-state {
  padding: 60px 0;
}
@media (max-width: 768px) {
  .content-area {
    flex-direction: column;
  }
  .sidebar {
    width: 100%;
  }
}
</style>
